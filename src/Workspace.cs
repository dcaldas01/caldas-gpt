using System.Diagnostics;
using System.Runtime.InteropServices;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Windows.Automation;
using ACondition=System.Windows.Automation.Condition;

namespace Caldas;
sealed partial class Chat
{
    string? folder;
    sealed record TargetWindow(int Id,IntPtr Handle,string Name);
    TargetWindow? chosenWindow;
    readonly Dictionary<string,TargetWindow> targets=new();
    static bool SafeProcess(string name)=>!new[]{"cmd","powershell","pwsh","windowsterminal","conhost","regedit","taskmgr","credentialuibroker","keepass","1password","bitwarden","lastpass","dashlane","wezterm","mintty","ssh","wsl","runas","mmc","code","devenv","cursor","codex"}.Contains(name.ToLowerInvariant());
    static readonly HashSet<string> TextFormats=new(StringComparer.OrdinalIgnoreCase){".txt",".md",".csv",".json",".xml",".log",".css",".html",".js",".ts",".py",".cs",".java",".cpp",".sql",".yaml",".yml",".toml"};
    async Task ConfigureWorkspace(JsonElement request){
        bool en=English(request);
        string op=request.GetProperty("op").GetString()!;
        string value=request.TryGetProperty("value",out var field)?field.GetString()??"":"";
        switch(op){
            case "reset":folder=null;chosenWindow=null;targets.Clear();break;
            case "pick":
                using(var dialog=new FolderBrowserDialog{UseDescriptionForTitle=true,Description=en?"Choose one folder for this chat":"Escolhe uma pasta para esta conversa"}){
                    if(dialog.ShowDialog(this)!=DialogResult.OK)return;
                    var dir=new DirectoryInfo(dialog.SelectedPath);
                    if(dir.Parent==null||dir.FullName.StartsWith(@"\\")||(dir.Attributes&FileAttributes.ReparsePoint)!=0){
                        Send(new{toast=en?"Choose a local subfolder, not a drive or link.":"Escolhe uma subpasta local em vez de um disco ou atalho."});return;
                    }
                    folder=dir.FullName;Send(new{picked="files",label=dir.Name});
                }
                break;
            case "list":
                targets.Clear();
                foreach(var proc in Process.GetProcesses()){
                    using(proc)try{
                        if(proc.Id==Environment.ProcessId||proc.MainWindowHandle==0||string.IsNullOrWhiteSpace(proc.MainWindowTitle)||!SafeProcess(proc.ProcessName))continue;
                        targets[Guid.NewGuid().ToString("N")]=new(proc.Id,proc.MainWindowHandle,proc.ProcessName+" · "+LimitText(proc.MainWindowTitle,100));
                    }catch{}
                }
                Send(new{windows=targets.Select(p=>new{key=p.Key,name=p.Value.Name}).OrderBy(p=>p.name).ToArray()});
                break;
            case "select":
                if(targets.TryGetValue(value,out var selected)){chosenWindow=selected;Send(new{picked="window",label=selected.Name});}
                break;
            case "clear":if(value=="files")folder=null;else if(value=="window")chosenWindow=null;break;
            case "browser":await EnsureBrowser(en);break;
            case "sites":await GetSites();break;
            case "directory":Process.Start(new ProcessStartInfo(OfficialDirectory){UseShellExecute=true});break;
            case "link":
                if(Sites.TryGetValue(value,out var site))Process.Start(new ProcessStartInfo(site.Url){UseShellExecute=true});
                break;
        }
    }

    static string ResolveFile(string root,string relative,bool creating=false){
        if(relative==".")relative="";
        if(Path.IsPathRooted(relative)||relative.Contains(':')||relative.Any(char.IsControl))throw new ActionFailure("Only relative paths in the selected folder are available.");
        var safe=root;
        foreach(var part in relative.Split(new[]{'/','\\'},StringSplitOptions.RemoveEmptyEntries)){
            if(part.StartsWith('.')||part.EndsWith('.')||part.Trim()!=part||part.IndexOfAny(Path.GetInvalidFileNameChars())>=0||
                System.Text.RegularExpressions.Regex.IsMatch(part,@"^(CON|AUX|NUL|PRN|COM[0-9]|LPT[0-9])(\.|$)",System.Text.RegularExpressions.RegexOptions.IgnoreCase))
                throw new ActionFailure("Hidden, reserved and parent paths are unavailable.");
            safe=Path.Combine(safe,part);
            if((File.Exists(safe)||Directory.Exists(safe))&&(File.GetAttributes(safe)&(FileAttributes.ReparsePoint|FileAttributes.Hidden|FileAttributes.System))!=0)
                throw new ActionFailure("Links, system files and hidden paths are unavailable.");
        }
        if((File.GetAttributes(root)&FileAttributes.ReparsePoint)!=0||!Directory.Exists(root))throw new ActionFailure("Choose the folder again.");
        var full=Path.GetFullPath(safe);
        if(!full.Equals(root,StringComparison.OrdinalIgnoreCase)&&!full.StartsWith(root+Path.DirectorySeparatorChar,StringComparison.OrdinalIgnoreCase))throw new ActionFailure("Outside the selected folder.");
        if(creating&&(File.Exists(full)||Directory.Exists(full)))throw new ActionFailure("Already exists. Choose a new name. Never overwrite.");
        return full;
    }
    void FolderTools(List<ActionSpec> list,string root,bool en,CancellationToken ct){
        var label=en?"Read selected folder":"Ler pasta escolhida";
        list.Add(new("list_folder",label,"List up to 200 non-hidden items under the chosen folder. Use . for its root. Only relative paths.",Fields("path"),async a=>{
            string path=ResolveFile(root,Arg(a,"path"));
            return await Task.Run(()=>Json(new DirectoryInfo(path).EnumerateFileSystemInfos().Where(f=>!f.Name.StartsWith('.')&&(f.Attributes&(FileAttributes.Hidden|FileAttributes.System|FileAttributes.ReparsePoint))==0).Take(200).Select(f=>new{f.Name,kind=f is DirectoryInfo?"folder":"file"})),ct);
        }));
        list.Add(new("read_text",en?"Read text file":"Ler ficheiro de texto","Read a UTF-8 text file under the chosen folder. Relative path. No secrets or credentials.",Fields("path"),async a=>{
            var path=ResolveFile(root,Arg(a,"path"));
            if(!TextFormats.Contains(Path.GetExtension(path))||new FileInfo(path).Length>300000)throw new ActionFailure("Use a supported text file up to 300 KB.");
            Approve(en,en?"Read and share file content":"Ler e partilhar conteúdo",path,ct);
            path=ResolveFile(root,Arg(a,"path"));
            return LimitText(await File.ReadAllTextAsync(path,ct));
        }));
        list.Add(new("create_document",en?"Create a document":"Criar documento","Create one new .txt, .md or .csv document. Never overwrites. Provide relative path and full text.",Fields("path","text"),async a=>{
            var path=ResolveFile(root,Arg(a,"path"),true);string text=Arg(a,"text");
            if(Path.GetExtension(path).ToLowerInvariant() is not (".txt" or ".md" or ".csv")||text.Length>100000)throw new ActionFailure("New documents must be .txt, .md or .csv, with up to 100000 characters.");
            Approve(en,en?"Save new file":"Guardar novo ficheiro",path+"\r\n\r\n"+text,ct);
            path=ResolveFile(root,Arg(a,"path"),true);
            await using var fs=new FileStream(path,FileMode.CreateNew,FileAccess.Write,FileShare.None);
            await fs.WriteAsync(Encoding.UTF8.GetBytes(text),ct);
            return "Saved "+Path.GetFileName(path);
        }));
    }

    static AutomationElement RootWindow(TargetWindow t){
        using var p=Process.GetProcessById(t.Id);
        if(p.MainWindowHandle!=t.Handle||!SafeProcess(p.ProcessName))throw new ActionFailure("Window changed. Select it again.");
        return AutomationElement.FromHandle(t.Handle);
    }
    static bool Sensitive(AutomationElement e){
        var info=e.Current;
        if(info.IsPassword||info.ProcessId==Environment.ProcessId)return true;
        var name=(info.Name+" "+info.AutomationId).ToLowerInvariant();
        return new[]{"password","passcode","senha","palavra-passe","verification code","security code","credit card","api key","chave de api","access token","one-time","otp-code"}.Any(name.Contains);
    }
    sealed record ElementRef(AutomationElement Element,string Name,string Kind);
    void WindowTools(List<ActionSpec> list,TargetWindow t,bool en,CancellationToken ct){
        var map=new Dictionary<string,ElementRef>();
        var label=en?"Inspect selected window":"Ver janela escolhida";
        list.Add(new("inspect_window",label,"Read visible Windows accessibility controls and text in the user-selected window. Use returned IDs for actions. Passwords and unsupported controls are excluded.",Fields(),async a=>{
            Approve(en,label,t.Name,ct);
            return await Task.Run(()=>{
                var root=RootWindow(t);map.Clear();
                var result=new List<object>();
                var walker=TreeWalker.ControlViewWalker;int n=0;
                void Walk(AutomationElement parent,int depth){
                    if(depth>18)return;
                    for(var e=walker.GetFirstChild(parent);e!=null&&n<500&&result.Count<160;e=walker.GetNextSibling(e)){
                        ct.ThrowIfCancellationRequested();n++;
                        if(Sensitive(e))continue;
                        var info=e.Current;
                        if(info.IsOffscreen)continue;
                        var kind=info.ControlType.ProgrammaticName.Replace("ControlType.","");
                        var name=info.Name??"";
                        if(!string.IsNullOrWhiteSpace(name)||kind=="Edit"){
                            var key="w"+n;
                            map[key]=new(e,name,kind);
                            result.Add(new{id=key,kind,name=LimitText(name,220),canInvoke=info.IsEnabled&&e.TryGetCurrentPattern(InvokePattern.Pattern,out _),canEdit=kind=="Edit"&&e.TryGetCurrentPattern(ValuePattern.Pattern,out _)});
                        }
                        Walk(e,depth+1);
                    }
                }
                Walk(root,0);return Json(result);
            },ct).WaitAsync(TimeSpan.FromSeconds(15),ct);
        }));
        async Task<string> Act(JsonObject a,bool type){
            var key=Arg(a,"id");
            if(!map.TryGetValue(key,out var item))throw new ActionFailure("Inspect the window first.");
            string value=Arg(a,"text");
            var label=type?(en?"Replace field contents":"Substituir conteúdo do campo"):(en?"Press control":"Premir controlo");
            if(type&&(value.Length>4000||value.Any(char.IsControl)))throw new ActionFailure("Single line fields only.");
            Approve(en,label,t.Name+"\r\n"+item.Kind+" · "+item.Name+(type?"\r\n\r\n"+value:""),ct);
            await Task.Run(()=>{
                var root=RootWindow(t);var e=item.Element;
                if(Sensitive(e)||e.Current.IsOffscreen||e.Current.Name!=item.Name||!e.Current.IsEnabled)throw new ActionFailure("Control changed.");
                var ancestor=e;bool found=false;
                for(int i=0;i<24&&ancestor!=null;i++){
                    if(Automation.Compare(ancestor,root)){found=true;break;}
                    ancestor=TreeWalker.ControlViewWalker.GetParent(ancestor);
                }
                if(!found)throw new ActionFailure("Control is outside the chosen window.");
                ct.ThrowIfCancellationRequested();
                if(type&&item.Kind=="Edit"&&e.TryGetCurrentPattern(ValuePattern.Pattern,out var v)&&!((ValuePattern)v).Current.IsReadOnly)((ValuePattern)v).SetValue(value);
                else if(!type&&e.TryGetCurrentPattern(InvokePattern.Pattern,out var inv))((InvokePattern)inv).Invoke();
                else throw new ActionFailure("This control does not support that action.");
            },ct).WaitAsync(TimeSpan.FromSeconds(15),ct);
            map.Clear();return "Action requested. Inspect again to verify.";
        }
        list.Add(new("press_control",en?"Press control":"Premir controlo","Invoke a visible control by ID from inspect_window. User approval required. Never use to approve other prompts.",Fields("id"),a=>Act(a,false)));
        list.Add(new("fill_control",en?"Fill field":"Preencher campo","Replace a non-sensitive text field by ID. No passwords, commands or secrets. Requires approval.",Fields("id","text"),a=>Act(a,true)));
    }
}
