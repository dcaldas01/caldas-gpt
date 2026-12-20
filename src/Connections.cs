using System.Diagnostics;
using System.Text.Json;
using System.Text.Json.Nodes;

namespace Caldas;
sealed partial class Chat
{
    sealed record SiteLink(string Name,string Id,string Url,bool Connected,bool Enabled,string Publisher,string Category);
    Dictionary<string,SiteLink> Sites=new();
    const string OfficialDirectory="https://chatgpt.com/apps";
    static string SetupUrl(string? url){
        if(!Uri.TryCreate(url,UriKind.Absolute,out var uri)||uri.Scheme!="https"||!uri.IsDefaultPort||uri.UserInfo.Length!=0)return OfficialDirectory;
        return uri.Host=="chatgpt.com"&&(uri.AbsolutePath.StartsWith("/apps/")||uri.AbsolutePath.StartsWith("/plugins/"))?uri.AbsoluteUri:OfficialDirectory;
    }
    bool findingSites;
    async Task GetSites(){
        if(findingSites)return;
        findingSites=true;
        var found=new Dictionary<string,SiteLink>();
        void Publish(bool partial){
            Sites=new(found);
            Send(new{sites=found.Select(x=>new{key=x.Key,name=x.Value.Name,connected=x.Value.Connected,enabled=x.Value.Enabled,publisher=x.Value.Publisher,category=x.Value.Category}).ToArray(),partial});
        }
        try{
            var path=LocateCodex()??throw new IOException();
            using var timeout=CancellationTokenSource.CreateLinkedTokenSource(lifetime.Token);
            timeout.CancelAfter(TimeSpan.FromSeconds(110));
            using var rpc=new Rpc(path,Workspace("Connections"),true,timeout.Token);
            await rpc.Init();
            var installed=await rpc.Call("app/installed",new{forceRefresh=true});
            if(installed["apps"] is not JsonArray apps)throw new IOException();
            foreach(var app in apps){
                var id=app?["id"]?.ToString();
                if(string.IsNullOrWhiteSpace(id))continue;
                var name=app?["runtimeName"]?.ToString()??id;
                bool enabled=app?["enabled"]?.GetValue<bool>()==true;
                found["app:"+id]=new(name,id,OfficialDirectory,enabled&&app?["callable"]?.GetValue<bool>()==true,enabled,"","");
            }
            Publish(true);
            string? cursor=null;
            var seen=new HashSet<string>();
            do{
                var result=await rpc.Call("app/list",new{cursor,forceRefetch=false});
                var items=result["data"]?.AsArray()??throw new IOException();
                var records=await Task.Run(()=>{
                    var batch=new List<SiteLink>();
                    foreach(var item in items){
                        var id=item?["id"]?.ToString();var name=item?["name"]?.ToString();
                        if(string.IsNullOrEmpty(id)||string.IsNullOrWhiteSpace(name))continue;
                        var publisher=item?["branding"]?["developer"]?.ToString()??"";
                        var category=item?["branding"]?["category"]?.ToString()??"";
                        var enabled=item?["isEnabled"]?.GetValue<bool>()!=false;
                        bool connected=found.TryGetValue("app:"+id,out var live)&&live.Connected;
                        batch.Add(new(name,id,SetupUrl(item?["installUrl"]?.ToString()),connected&&enabled,enabled,publisher,category));
                    }
                    return batch;
                },timeout.Token);
                foreach(var site in records)found["app:"+site.Id]=site;
                cursor=result["nextCursor"]?.ToString();
                if(!string.IsNullOrEmpty(cursor)&&!seen.Add(cursor))throw new IOException();
            }while(!string.IsNullOrEmpty(cursor));
            Publish(false);
        }catch(Exception){Send(new{sites=Array.Empty<object>(),sitesError=true});}
        finally{findingSites=false;}
    }
    async Task AddConnectors(Rpc rpc,string[] selected,List<ActionSpec> handlers,bool en,CancellationToken cancel){
        await rpc.Init();
        var result=await rpc.Call("thread/start",new{ephemeral=true,sandbox="read-only",approvalPolicy="never",cwd=Workspace("Connections")});
        var threadId=result["thread"]!["id"]!.ToString();
        int i=0;
        foreach(var service in selected){
            var site=Sites[service];
            if(!site.Connected||!site.Enabled)throw new InvalidOperationException(en?"Refresh your connections.":"Atualiza as ligações.");
            string? cursor=null;var inventory=new Dictionary<string,JsonObject>();
            do{
                var statuses=await rpc.Call("mcpServerStatus/list",new{threadId,serverName="codex_apps",connectorId=site.Id,cursor});
                if(statuses["data"] is not JsonArray dataRows)break;
                foreach(var row in dataRows){
                    if(row?["name"]?.ToString()!="codex_apps"||row["tools"] is not JsonObject tools)continue;
                    foreach(var (name,tool) in tools){
                        if(tool is not JsonObject spec||spec["inputSchema"] is not JsonObject)continue;
                        var identity=tool["_meta"]?["connector_id"]?.ToString()??tool["_meta"]?["connectorId"]?.ToString();
                        if(identity!=site.Id)continue;
                        inventory[name]=spec;
                    }
                }
                cursor=statuses["nextCursor"]?.ToString();
            }while(!string.IsNullOrEmpty(cursor));
            if(inventory.Count==0)throw new InvalidOperationException(en?"No tools available for "+site.Name+". Refresh Apps.":"Sem ferramentas disponíveis para "+site.Name+". Atualiza as Aplicações.");
            string prefix="app_"+(++i);
            string display=LimitText(site.Name,80);
            var actions=string.Join(", ",inventory.Keys.OrderBy(n=>n));
            handlers.Add(new(prefix+"_describe",display,"Discover "+display+" operations. Use an empty action string to list all names, then an exact action name to inspect its JSON input schema. Names: "+LimitText(actions,1200),Fields("action"),args=>{
                var action=Arg(args,"action");
                if(!inventory.TryGetValue(action,out var spec))return Task.FromResult(actions);
                return Task.FromResult(Json(new{action,description=spec["description"],inputSchema=spec["inputSchema"]}));
            }));
            handlers.Add(new(prefix+"_run",display,"Run one "+display+" action. First use "+prefix+"_describe. Supply exactly the action name and the input as a JSON-encoded object in arguments_json. Each operation requires human approval. Never supply secrets.",Fields("action","arguments_json"),async args=>{
                string name=Arg(args,"action");
                if(!inventory.TryGetValue(name,out var spec))throw new ActionFailure("Unknown operation. Describe available operations first.");
                if(JsonNode.Parse(Arg(args,"arguments_json")) is not JsonObject input)throw new ActionFailure("JSON object required.");
                string review=JsonSerializer.Serialize(input,new JsonSerializerOptions{WriteIndented=true,Encoder=System.Text.Encodings.Web.JavaScriptEncoder.UnsafeRelaxedJsonEscaping});
                if(review.Length>18000)throw new ActionFailure("Request too large for human review.");
                Approve(en,display+" · "+name,display+"\r\n"+name+"\r\n"+LimitText(spec["description"]?.ToString()??"",350)+"\r\n\r\n"+review,cancel);
                var response=await rpc.Call("mcpServer/tool/call",new{threadId,server="codex_apps",tool=name,arguments=input});
                if(response["isError"]?.GetValue<bool>()==true)throw new ActionFailure("The connector could not complete the request. Check account permissions.");
                return (response["structuredContent"]??response["content"])?.ToJsonString()??"No data returned.";
            }));
        }
    }
}
