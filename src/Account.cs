using System.Diagnostics;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Text.RegularExpressions;

namespace Caldas;
sealed partial class Chat
{
    readonly HashSet<string> available = new() {"gpt-6.3-astra"};
    bool refreshing;
    readonly CancellationTokenSource lifetime=new();

    static object? Window(JsonNode? w) => w==null?null:new {
        minutes=w["windowDurationMins"]?.GetValue<int>(),
        remaining=w["usedPercent"] is JsonNode used ? Math.Clamp(100-used.GetValue<double>(),0,100) : (double?)null,
        resets=w["resetsAt"]?.GetValue<long>()
    };
    async Task RefreshAccount(){
        if(refreshing)return;
        refreshing=true;
        try{
            var path=LocateCodex();
            if(path==null){Send(new{unavailable="O Codex não foi encontrado neste computador."});return;}
            var folder=Directory.CreateDirectory(Path.Combine(data,"Chat")).FullName;
            var psi=new ProcessStartInfo(path) {
                WorkingDirectory=folder, UseShellExecute=false, CreateNoWindow=true,
                RedirectStandardInput=true, RedirectStandardOutput=true, RedirectStandardError=true,
                StandardInputEncoding=new UTF8Encoding(false),StandardOutputEncoding=Encoding.UTF8
            };
            foreach(string arg in new[]{"app-server","--stdio","--disable","apps","--disable","hooks","--disable","computer_use"}) psi.ArgumentList.Add(arg);
            using var server=Process.Start(psi)!;
            server.BeginErrorReadLine();
            using var deadline=CancellationTokenSource.CreateLinkedTokenSource(lifetime.Token);
            deadline.CancelAfter(TimeSpan.FromSeconds(25));
            using var guard=deadline.Token.Register(()=>{try{server.Kill(true);}catch{}});
            int id=0;
            async Task<JsonNode?> Call(string method,object args){
                var msg=JsonSerializer.Serialize(new{method,@params=args,id=++id});
                await server.StandardInput.WriteLineAsync(msg);
                while(await server.StandardOutput.ReadLineAsync(deadline.Token) is string s){
                    var rpc=JsonNode.Parse(s);
                    if(rpc?["id"]?.ToString()==id.ToString())return rpc["result"];
                }
                throw new EndOfStreamException();
            }
            try{
                await Call("initialize",new{clientInfo=new{name="caldas_gpt",title="Caldas GPT",version="1.0"}});
                await server.StandardInput.WriteLineAsync("{\"method\":\"initialized\",\"params\":{}}");
                string? cursor=null;
                var models=new Dictionary<string,object>();
                do{
                    var page=await Call("model/list",new{includeHidden=false,cursor});
                    if(page?["data"] is not JsonArray list)break;
                    foreach(var item in list){
                        if(item==null || item["hidden"]?.GetValue<bool>()==true)continue;
                        var slug=item["model"]?.ToString()??"";
                        if(!Regex.IsMatch(slug,@"^[a-zA-Z0-9._-]{1,100}$"))continue;
                        var levels=item["supportedReasoningEfforts"]?.AsArray().Select(z=>z?["reasoningEffort"]?.ToString()).Where(z=>z!=null).ToArray();
                        models[slug]=new{id=slug,name=item["displayName"]?.ToString()??slug,levels,standard=item["defaultReasoningEffort"]?.ToString()};
                    }
                    cursor=page["nextCursor"]?.ToString();
                }while(!string.IsNullOrEmpty(cursor));
                if(models.Count>0){
                    available.Clear(); available.UnionWith(models.Keys);
                    Send(new{models=models.Values});
                }
                var response=await Call("account/rateLimits/read",new{});
                var rate=response?["rateLimitsByLimitId"]?["codex"]??response?["rateLimits"];
                if(rate==null)throw new InvalidDataException();
                var credits=rate["credits"];
                Send(new{usage=new{
                    windows=new[]{Window(rate["primary"]),Window(rate["secondary"])},
                    credits=credits?["unlimited"]?.GetValue<bool>()==true?"∞":credits?["balance"]?.ToString(),
                    plan=rate["planType"]?.ToString()
                }});
            }finally{
                try {server.StandardInput.Close(); await server.WaitForExitAsync(deadline.Token);} catch {}
            }
        }catch(Exception){Send(new{unavailable="Sem dados atuais. Verifica a ligação e a sessão do Codex."});}
        finally{refreshing=false;}
    }
}
