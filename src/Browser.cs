using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;
using System.Text.Json;
using System.Text.Json.Nodes;

namespace Caldas;
sealed partial class Chat
{
    Form? browserPanel;
    WebView2? page;
    TextBox? address;
    int pageVersion;
    static bool IsWeb(string raw)=>Uri.TryCreate(raw,UriKind.Absolute,out var uri)&&uri.Scheme=="https"&&uri.UserInfo.Length==0&&!uri.IsLoopback&&!System.Net.IPAddress.TryParse(uri.Host,out _)&&uri.Host.Contains('.')&&!uri.Host.EndsWith(".local",StringComparison.OrdinalIgnoreCase);
    async Task<CoreWebView2> EnsureBrowser(bool en){
        if(browserPanel!=null&&!browserPanel.IsDisposed&&page?.CoreWebView2!=null){
            browserPanel.Show();if(browserPanel.WindowState==FormWindowState.Minimized)browserPanel.WindowState=FormWindowState.Normal;
            return page.CoreWebView2;
        }
        var win=new Form{Text=en?"Caldas GPT · Browser":"Caldas GPT · Navegador",Width=980,Height=760,StartPosition=FormStartPosition.CenterScreen,BackColor=BackColor,Icon=Icon};
        var top=new TableLayoutPanel{Dock=DockStyle.Top,Height=52,ColumnCount=4,Padding=new Padding(8)};
        var url=new TextBox{Dock=DockStyle.Fill,Font=new Font("Segoe UI",12),PlaceholderText="https://…"};
        Button ControlButton(string name,int size)=>new(){Text=name,Width=size,Height=31,ForeColor=Color.White,FlatStyle=FlatStyle.Flat};
        var back=ControlButton("←",37);var reload=ControlButton("↻",37);var go=ControlButton(en?"Go":"Ir",56);
        foreach(var width in new[]{44,44,0,64})top.ColumnStyles.Add(width==0?new ColumnStyle(SizeType.Percent,100):new ColumnStyle(SizeType.Absolute,width));
        top.Controls.AddRange([back,reload,url,go]);
        var view=new WebView2{Dock=DockStyle.Fill,DefaultBackgroundColor=BackColor,AllowExternalDrop=false};
        win.Controls.Add(view);win.Controls.Add(top);
        browserPanel=win;page=view;address=url;
        win.FormClosed+=(_,_)=>{if(browserPanel==win){browserPanel=null;page=null;address=null;pageVersion++;}};
        win.Show();
        var env=await CoreWebView2Environment.CreateAsync(null,Path.Combine(data,"Browser"));
        await view.EnsureCoreWebView2Async(env);
        var core=view.CoreWebView2;
        core.Settings.IsWebMessageEnabled=false;
        core.Settings.AreHostObjectsAllowed=false;
        core.Settings.IsPasswordAutosaveEnabled=false;
        core.Settings.IsGeneralAutofillEnabled=false;
        core.Settings.AreDefaultScriptDialogsEnabled=false;
        core.PermissionRequested+=(_,e)=>e.State=CoreWebView2PermissionState.Deny;
        core.DownloadStarting+=(_,e)=>e.Cancel=true;
        core.LaunchingExternalUriScheme+=(_,e)=>e.Cancel=true;
        core.NewWindowRequested+=(_,e)=>{e.Handled=true;if(IsWeb(e.Uri))core.Navigate(e.Uri);};
        core.NavigationStarting+=(_,e)=>{if(!IsWeb(e.Uri)&&e.Uri!="about:blank"){e.Cancel=true;return;}pageVersion++;};
        core.SourceChanged+=(_,_)=>{url.Text=core.Source;pageVersion++;};
        back.Click+=(_,_)=>{if(core.CanGoBack)core.GoBack();};
        reload.Click+=(_,_)=>core.Reload();
        go.Click+=(_,_)=>{
            string target=url.Text.Trim();
            if(!target.Contains("://"))target="https://"+target;
            if(IsWeb(target))core.Navigate(target);
            else MessageBox.Show(win,en?"Enter a public HTTPS address.":"Introduz um endereço HTTPS público.");
        };
        url.KeyDown+=(_,e)=>{if(e.KeyCode==Keys.Enter){e.SuppressKeyPress=true;go.PerformClick();}};
        url.Focus();
        return core;
    }

    // Fixed DOM operations only. The model never supplies script or selectors.
    const string ControlScript="""
        const nodes=[...document.querySelectorAll('a[href],button,input,textarea,[role=button]')].filter(e=>{
          if(e.disabled||e.closest('[hidden],[inert]')||!e.getClientRects().length)return false;
          if(e.tagName==='INPUT'&&!['text','search','submit','button'].includes(e.type))return false;
          if(/pass|senha|secret|card|token|payment|credit|cc-|one-time|otp|verification/i.test([e.autocomplete,e.name,e.id,e.placeholder,e.getAttribute('aria-label')].join(' ')))return false;
          return getComputedStyle(e).visibility==='visible';
        }).slice(0,120);
        const info=(e,id)=>({id:String(id),tag:e.localName,label:(e.innerText||e.getAttribute('aria-label')||e.placeholder||e.title||'').trim().slice(0,120),href:e.localName==='a'?e.href.slice(0,400):'',edit:e.localName==='textarea'||(e.localName==='input'&&['text','search'].includes(e.type))});
        """;
    void BrowserTools(List<ActionSpec> list,bool en,CancellationToken ct){
        int captured=-1;
        Dictionary<string,JsonObject> elements=new();
        async Task<string> Snapshot(CoreWebView2 core){
            if(!IsWeb(core.Source))throw new ActionFailure("Open an HTTPS page first.");
            captured=pageVersion;
            var raw=await core.ExecuteScriptAsync("(()=>{"+ControlScript+"return {title:document.title,url:location.href,controls:nodes.map(info),text:(document.body?.innerText||'').slice(0,10000)}})()").WaitAsync(ct);
            if(pageVersion!=captured)throw new ActionFailure("Page changed. Read it again.");
            var doc=JsonNode.Parse(raw)!.AsObject();
            elements=doc["controls"]!.AsArray().ToDictionary(x=>x!["id"]!.ToString(),x=>x!.AsObject());
            return doc.ToJsonString();
        }
        list.Add(new("visit_page",en?"Open website":"Abrir site","Navigate the dedicated browser to a public HTTPS URL and read the page and its numbered controls. Use a search engine URL for research.",Fields("url"),async a=>{
            string u=Arg(a,"url");
            if(u.Length>2500||!IsWeb(u))throw new ActionFailure("Public HTTPS URLs only.");
            Approve(en,en?"Visit and read this site":"Visitar e ler este site",u,ct);
            var core=await EnsureBrowser(en);
            var done=new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously);
            void Finished(object? o,CoreWebView2NavigationCompletedEventArgs e)=>done.TrySetResult(e.IsSuccess);
            core.NavigationCompleted+=Finished;
            try{
                core.Navigate(u);
                if(!await done.Task.WaitAsync(TimeSpan.FromSeconds(32),ct))throw new ActionFailure("Navigation failed.");
                if(Uri.Compare(new Uri(u),new Uri(core.Source),UriComponents.SchemeAndServer,UriFormat.SafeUnescaped,StringComparison.OrdinalIgnoreCase)!=0)
                    Approve(en,en?"Read redirected page":"Ler página de destino",core.Source,ct);
                return await Snapshot(core);
            }finally{if(page?.CoreWebView2==core)core.NavigationCompleted-=Finished;}
        }));
        list.Add(new("read_page",en?"Read page":"Ler página","Read the current dedicated browser page, including its text and numbered controls.",Fields(),async a=>{
            var core=await EnsureBrowser(en);var url=core.Source;
            Approve(en,en?"Read page":"Ler página",url,ct);
            if(core.Source!=url)throw new ActionFailure("Page changed.");
            return await Snapshot(core);
        }));
        async Task<string> Interact(JsonObject a,bool type){
            var core=page?.CoreWebView2;string key=Arg(a,"id"),value=Arg(a,"text");
            if(core==null||pageVersion!=captured||!elements.TryGetValue(key,out var item)||value.Length>4000)throw new ActionFailure("Read the page again before acting.");
            if(type&&item["edit"]?.GetValue<bool>()!=true)throw new ActionFailure("This is not an editable field.");
            var label=type?(en?"Fill browser field":"Preencher campo no navegador"):(en?"Click browser control":"Clicar no navegador");
            Approve(en,label,core.Source+"\r\n"+item["label"]+"\r\n"+item["href"]+(type?"\r\n"+value:""),ct);
            if(pageVersion!=captured)throw new ActionFailure("Page changed.");
            string script="(()=>{"+ControlScript+"const old="+Json(item)+",e=nodes[old.id];if(!e)return false;const now=info(e,old.id);if(Object.keys(now).some(k=>now[k]!==old[k]))return false;"+
                (type?"e.focus();e.value="+Json(value)+";e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));":"e.click();")+"return true})()";
            captured=-1;
            var res=await core.ExecuteScriptAsync(script).WaitAsync(ct);
            return res=="true"?"Action requested. Read the page again to confirm the new state.":"Control unavailable or changed. Read the page again.";
        }
        list.Add(new("click_page",en?"Click webpage":"Clicar na página","Click a numbered control from the current page. Requires user review.",Fields("id"),a=>Interact(a,false)));
        list.Add(new("fill_page",en?"Fill webpage":"Preencher página","Fill a plain text or search field from the current page. Do not enter secrets.",Fields("id","text"),a=>Interact(a,true)));
    }
}
