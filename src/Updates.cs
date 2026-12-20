using System.Diagnostics;
using System.IO.Compression;
using System.Net.Http;
using System.Reflection;
using System.Security.Cryptography;
using System.Security.Principal;
using System.Text.Json;
using System.Text.RegularExpressions;

namespace Caldas;
sealed partial class Chat
{
    const string Project="dcaldas01/caldas-gpt";
    const string Releases="https://github.com/"+Project+"/releases";
    static readonly Version CurrentVersion=Version.Parse(Assembly.GetExecutingAssembly().GetName().Version!.ToString(3));
    static readonly HttpClient UpdatesClient=new(new HttpClientHandler{AllowAutoRedirect=false,UseCookies=false});
    sealed record Package(Version Version,string Url,long Size,string Digest);
    Package? offer;
    bool checkingUpdates,installing;

    static Package? ParseLatest(JsonElement release,Version current){
        if(release.GetProperty("draft").GetBoolean()||release.GetProperty("prerelease").GetBoolean())return null;
        var tag=release.GetProperty("tag_name").GetString()??"";
        if(!Regex.IsMatch(tag,@"^v[0-9]+\.[0-9]+\.[0-9]+$")||!Version.TryParse(tag[1..],out var version)||tag!="v"+version)
            throw new InvalidDataException();
        if(version<=current)return null;
        var name=$"Caldas-GPT-{version}-win-x64.zip";
        var url=$"{Releases}/download/{tag}/{name}";
        foreach(var asset in release.GetProperty("assets").EnumerateArray()){
            if(asset.GetProperty("name").GetString()!=name||asset.GetProperty("state").GetString()!="uploaded")continue;
            var digest=asset.GetProperty("digest").GetString()??"";
            var size=asset.GetProperty("size").GetInt64();
            if(asset.GetProperty("browser_download_url").GetString()!=url||size is <=0 or >100_000_000||
               !Regex.IsMatch(digest,@"\Asha256:[a-f0-9]{64}\z"))throw new InvalidDataException();
            return new(version,url,size,digest[7..]);
        }
        throw new InvalidDataException();
    }

    static async Task<HttpResponseMessage> Fetch(string url,CancellationToken ct){
        using var request=new HttpRequestMessage(HttpMethod.Get,url);
        request.Headers.UserAgent.ParseAdd("CaldasGPT/"+CurrentVersion);
        return await UpdatesClient.SendAsync(request,HttpCompletionOption.ResponseHeadersRead,ct);
    }
    static async Task<Package?> Latest(Version current,CancellationToken ct){
        using var response=await Fetch("https://api.github.com/repos/"+Project+"/releases/latest",ct);
        response.EnsureSuccessStatusCode();
        await response.Content.LoadIntoBufferAsync(2_000_000).WaitAsync(ct);
        using var doc=JsonDocument.Parse(await response.Content.ReadAsByteArrayAsync(ct));
        return ParseLatest(doc.RootElement,current);
    }

    static async Task Download(Package item,string stage,CancellationToken ct){
        using var initial=await Fetch(item.Url,ct);
        var target=initial.Headers.Location;
        if(target!=null&&(!target.IsAbsoluteUri||target.Scheme!="https"||!target.IsDefaultPort||target.UserInfo!=""||
            target.Host is not ("release-assets.githubusercontent.com" or "objects.githubusercontent.com")))throw new InvalidDataException();
        using var response=target!=null?await Fetch(target.AbsoluteUri,ct):initial;
        response.EnsureSuccessStatusCode();
        await using var remote=await response.Content.ReadAsStreamAsync(ct);
        using var buffer=new MemoryStream((int)item.Size);
        var block=new byte[65536];
        int n;
        while((n=await remote.ReadAsync(block,ct))>0){
            if(buffer.Length+n>item.Size)throw new InvalidDataException();
            buffer.Write(block,0,n);
        }
        if(buffer.Length!=item.Size||!SHA256.HashData(buffer.GetBuffer().AsSpan(0,(int)item.Size)).SequenceEqual(Convert.FromHexString(item.Digest)))
            throw new InvalidDataException();
        buffer.Position=0;
        using var archive=new ZipArchive(buffer,ZipArchiveMode.Read);
        var binary=archive.Entries.Single(entry=>entry.FullName=="Caldas GPT.exe");
        if(binary.Length is <=0 or >150_000_000)throw new InvalidDataException();
        await using(var file=new FileStream(stage,FileMode.CreateNew,FileAccess.Write,FileShare.None)){
            await using var source=binary.Open();
            await source.CopyToAsync(file,ct);
            if(file.Length!=binary.Length)throw new InvalidDataException();
        }
        var info=FileVersionInfo.GetVersionInfo(stage);
        if(info.ProductName!="Caldas GPT"||info.ProductVersion?.Split('+')[0]!=item.Version.ToString())throw new InvalidDataException();
    }

    // Only the running executable can be replaced. Keep the previous binary for recovery.
    static void ReplaceAndStart(string running,string stage){
        var backup=running+"."+CurrentVersion+"."+Guid.NewGuid().ToString("N")[..8]+".bak";
        File.Move(running,backup);
        try{
            File.Move(stage,running);
            try{
                using var process=Process.Start(new ProcessStartInfo(running){UseShellExecute=false,WorkingDirectory=Path.GetDirectoryName(running)!})??throw new IOException();
            }catch{File.Move(running,stage);throw;}
        }catch{File.Move(backup,running);throw;}
    }

    async Task Updates(JsonElement request){
        string op=request.GetProperty("op").GetString()!;
        bool manual=op=="check";
        if(op=="page"){Process.Start(new ProcessStartInfo(Releases+"/latest"){UseShellExecute=true});return;}
        if(op=="install"){
            var item=offer;
            if(item==null||request.GetProperty("version").GetString()!=item.Version.ToString()||active!=null||checkingUpdates){
                Send(new{update="failed"});return;
            }
            installing=true;
            var running=Application.ExecutablePath;
            var stage=Path.Combine(Path.GetDirectoryName(running)!,".caldas-"+Guid.NewGuid().ToString("N")+".exe");
            try{
                using var user=WindowsIdentity.GetCurrent();
                if(new WindowsPrincipal(user).IsInRole(WindowsBuiltInRole.Administrator)||running.StartsWith(@"\\")||
                    File.GetAttributes(running).HasFlag(FileAttributes.ReparsePoint))throw new UnauthorizedAccessException();
                using var timer=CancellationTokenSource.CreateLinkedTokenSource(lifetime.Token);
                timer.CancelAfter(TimeSpan.FromMinutes(3));
                await Download(item,stage,timer.Token);
                timer.Token.ThrowIfCancellationRequested();
                ReplaceAndStart(running,stage);
                Close();
            }catch(Exception){
                if(!lifetime.IsCancellationRequested)Send(new{update="failed"});
            }finally{
                installing=false;
                try{if(File.Exists(stage))File.Delete(stage);}catch(IOException){}catch(UnauthorizedAccessException){}
            }
            return;
        }
        if(checkingUpdates){if(manual)Send(new{update="checking"});return;}
        checkingUpdates=true;
        try{
            using var timeout=CancellationTokenSource.CreateLinkedTokenSource(lifetime.Token);
            timeout.CancelAfter(TimeSpan.FromSeconds(18));
            offer=await Latest(CurrentVersion,timeout.Token);
            Send(new{update=offer==null?"current":"available",manual,current=CurrentVersion.ToString(),version=offer?.Version.ToString()});
        }catch(Exception){
            if(!lifetime.IsCancellationRequested)Send(new{update="offline",manual});
        }finally{checkingUpdates=false;}
    }
}
