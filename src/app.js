'use strict';
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const icons={
 grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
 desktop:'M3 4h18v13H3zM12 17v4m-5 0h10',
 sliders:'M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 folder:'M2 5h8l2 3h10v12H2z',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',

 panel:'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2M9 4v16',
 plus:'M5 12h14M12 5v14',close:'M6 6l12 12M6 18 18 6',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
 down:'m6 9 6 6 6-6',send:'M12 20V4m-7 7 7-7 7 7',
 stop:'M6 6h12v12H6z',
 check:'m4 12 5 5L20 6',
 temp:'M12 3a9 9 0 0 1 9 9M3 12a9 9 0 0 1 9-9M3 12c0 2 .6 3.8 1.6 5L3 21l4.8-1a9 9 0 0 0 13.2-8',
 more:'M5 12h.01M12 12h.01M19 12h.01',
 settings:'m9 4 1-2h4l1 2 2 1 2.4-.1 2 3.6L20 11v2l1.4 2.5-2 3.6L17 19l-2 1-1 2h-4l-1-2-2-1-2.4.1-2-3.6L4 13v-2L2.6 8.5l2-3.6L7 5zM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
 refresh:'M20 5v5h-5M4 19v-5h5M4 10a8.3 8.3 0 0 1 16-1M4 15a8.3 8.3 0 0 0 16-1',
 brain:'M12 6a3 3 0 1 0-6-1q-3 .8-2 5a4 4 0 0 0 .1 7A4 4 0 0 0 12 18ZM12 6a3 3 0 1 1 6-1q3 .8 2 5a4 4 0 0 1-.1 7A4 4 0 0 1 12 18M6 5q0 2 2 2m10-2q0 2-2 2m-4 3q0 3-3 4m3-4q0 3 3 4',
 file:'M14 3H5v18h14V8l-5-5v5h5M8 12h8m-8 4h6',
 pen:'m15 5 4 4M4 20l5-1L21 7q1-1 0-2l-2-2q-1-1-2 0L5 15zM12 20h9',
 code:'m7 6-5 6 5 6m10-12 5 6-5 6m-3-15-4 18',
 bulb:'M9 17c0-3-4-3-4-8a7 7 0 1 1 14 0c0 5-4 5-4 8ZM10 21h4',
 learn:'m1 9 11-5 11 5-11 5zM5 11v6q7 5 14 0v-6m3-1v6',
 coins:'M15 9A6 6 0 1 1 3 9a6 6 0 1 1 12 0ZM9 15a6 6 0 1 0 6-6m-6-2v4m6 2v4',
 copy:'M9 9h11v12H9zM15 6V3H4v12h2',
 trash:'M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3m-5 4v7m4-7v7',
 save:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5'
};
function icon(k){
 return '<svg viewBox="0 0 24 24" fill="'+(k==='stop'?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(k==='more'?3.4:1.75)+'" stroke-linecap="round" stroke-linejoin="round" '+(k==='temp'?'stroke-dasharray="3.1 3"':'')+' aria-hidden="true"><path d="'+icons[k]+'"/></svg>';
}
// Only translate interface strings. Never translate user data or model responses.
const english={
 "Aplicações":"Apps","Ferramentas":"Tools",
  "Fechar barra lateral": "Close sidebar",
  "Nova conversa": "New chat",
  "Pesquisar conversas": "Search chats",
  "Recentes": "Recent chats",
  "Utilização restante": "Remaining usage",
  "Atualizar utilização e modelos": "Refresh usage and models",
  "Perfil": "Profile",
  "Definições": "Settings",
  "Mostrar barra lateral": "Open sidebar",
  "Limites": "Limits",
  "Conversa temporária": "Temporary chat",
  "Opções da conversa": "Chat options",
  "Como posso ajudar?": "How can I help?",
  "Esta conversa não fica no histórico.": "This chat will not appear in your history.",
  "Remover ficheiro": "Remove file",
  "Pergunta o que quiseres...": "Ask anything...",
  "Mensagem": "Message",
  "Anexar um ficheiro de texto": "Attach a text file",
  "Nível de raciocínio": "Reasoning effort",
  "Rápido": "Fast",
  "Enviar mensagem": "Send message",
  "Escrever": "Write",
  "Programar": "Code",
  "Ter ideias": "Brainstorm",
  "Aprender": "Learn",
  "O Caldas GPT pode cometer erros. Confirma as informações importantes.": "Caldas GPT can make mistakes. Check important information.",
  "Fechar": "Close",
  "Cancelar": "Cancel",
  "Sem espaço para guardar. Exporta a conversa antes de fechar.": "Storage is full. Export the chat before closing it.",
  "Codex para Windows": "Codex for Windows",
  "Sem raciocínio": "Off",
  "Mínimo": "Minimal",
  "Equilibrado": "Balanced",
  "Profundo": "High",
  "Muito profundo": "Extra high",
  "Máximo": "Maximum",
  " não encontrado.": " not found.",
  "A verificar a ligação…": "Checking connection…",
  "Inicia sessão para continuar.": "Sign in to continue.",
  "Atualiza ": "Update ",
  "O serviço demorou a responder.": "The service took too long to respond.",
  "Não foi possível ler os dados.": "Could not read the data.",
  "Ligado": "Connected",
  "Sem ligação ao Codex.": "Could not connect to Codex.",
  "Sem dados.": "No data available.",
  "Ver utilização e ligação": "View usage and connection",
  "Configurar ": "Set up ",
  "Raciocínio": "Reasoning effort",
  "hoje": "today",
  "amanhã": "tomorrow",
  "Renova ": "Resets ",
  " às ": " at ",
  "Configurar ligação": "Set up connection",
  "O serviço não comunicou limites.": "The service did not report any limits.",
  "5 horas": "5 hours",
  "Semanal": "Weekly",
  "Sessão": "Session",
  "Diário": "Daily",
  "Mensal": "Monthly",
  "Limite": "Limit",
  "Créditos": "Credits",
  "Última resposta · ": "Last reply · ",
  " tokens de entrada e ": " input tokens and ",
  " de saída": " output tokens",
  "Dados anteriores · ": "Previous data · ",
  "Ligações": "Connections",
  "Gerir": "Manage",
  "Configurar": "Set up",
  "Atualizado às ": "Updated at ",
  "A atualizar…": "Refreshing…",
  "Atualizar agora": "Refresh now",
  " modelos": " models",
  " limites": " limits",
  "Abre o Codex para Windows e entra com a tua conta do ChatGPT.": "Open Codex for Windows and sign in with your ChatGPT account.",
  "Usa o Claude Code para Windows e a tua sessão local. Para entrar pelo terminal, executa claude auth login.": "Use Claude Code for Windows with your local session. To sign in from a terminal, run claude auth login.",
  "Usa o Antigravity CLI com a tua conta Google. Para entrar pelo terminal, executa agy login. O Google AI Plus pode ter apenas um limite semanal.": "Use Antigravity CLI with your Google account. To sign in from a terminal, run agy login. Google AI Plus may only report a weekly limit.",
  "Iniciar sessão": "Sign in",
  "Guia de instalação": "Installation guide",
  "Se o teu plano inclui limites, atualiza a ferramenta oficial.": "If your plan includes limits, update the official tool.",
  "A leitura dos dados foi parcial. Atualiza a ferramenta oficial e volta a tentar.": "Some data could not be read. Update the official tool and try again.",
  "A sessão é gerida pela ferramenta oficial. Mantém-na atualizada e confirma a conta antes de enviares mensagens.": "The official tool manages your session. Keep it up to date and check the active account before sending messages.",
  "Atualizar ligações": "Refresh connections",
  "Copiar diagnóstico": "Copy diagnostics",
  "Diagnóstico copiado": "Diagnostics copied",
  "O teu nome": "Your name",
  "Nome do perfil": "Profile name",
  "Começar": "Get started",
  "Guardar": "Save",
  "Boas-vindas ao Caldas GPT": "Welcome to Caldas GPT",
  "Alterar nome": "Change name",
  "Como queres que te chamemos?": "What should we call you?",
  "Este nome fica apenas neste computador.": "Your name stays on this computer.",
  "Espera pela resposta ou interrompe o pedido.": "Wait for the reply or stop the request first.",
  "Sair da conversa temporária?": "Leave temporary chat?",
  "As mensagens desta conversa serão descartadas.": "Messages in this chat will be discarded.",
  "Sair": "Leave",
  "Sair da conversa temporária": "Leave temporary chat",
  "Opções de ": "Options for ",
  "Sem resultados.": "No results.",
  "As tuas conversas vão aparecer aqui.": "Your chats will appear here.",
  "Exportar conversa": "Export chat",
  "Tu": "You",
  "Mudar nome": "Rename",
  "Nome da conversa": "Chat name",
  "Apagar conversa": "Delete chat",
  "Apagar conversa?": "Delete chat?",
  "Esta ação apaga a conversa deste computador.": "This will delete the chat from this computer.",
  "Apagar": "Delete",
  "As mensagens, o contexto e os anexos seguem para o serviço escolhido através da ferramenta oficial. As conversas temporárias ficam fora do histórico local do Caldas GPT. Cada serviço aplica as suas próprias regras de retenção.": "Messages, context and attachments go to the selected service through its official tool. Temporary chats stay out of Caldas GPT’s local history. Each service has its own retention policy.",
  "Licenças": "Licenses",
  "Apagar histórico local": "Clear local history",
  "Apagar histórico?": "Clear history?",
  "Todas as conversas guardadas nesta aplicação serão apagadas.": "This will delete all chats saved in this app.",
  "Apagar tudo": "Delete all",
  "Copiar código": "Copy code",
  "Copiar resposta": "Copy reply",
  "Gerar outra resposta": "Regenerate reply",
  "A pensar…": "Thinking…",
  "Pedido interrompido.": "Request stopped.",
  "Tentar novamente": "Try again",
  "Parar resposta": "Stop generating",
  "Escolhe um ficheiro de texto com até 80 KB.": "Choose a text file up to 80 KB.",
  "Não foi possível ler o texto do ficheiro.": "Could not read the text file.",
  "Ajuda-me a escrever uma mensagem sobre ": "Help me write a message about ",
  "Escreve um programa que ": "Write a program that ",
  "Dá-me cinco ideias originais para ": "Give me five original ideas for ",
  "Explica-me passo a passo como funciona ": "Explain step by step how this works: ",
  "Mudar de serviço?": "Switch services?",
  "Ao continuar, o histórico recente desta conversa e os anexos serão enviados para ": "Continuing will send this chat’s recent history and attachments to ",
  ". Podes iniciar uma nova conversa para evitar partilhar o histórico.": ". To keep this history private, start a new chat instead.",
  "Continuar": "Continue",
  "Analisa este ficheiro.": "Analyze this file.",
  "O histórico recente e os anexos serão enviados para ": "Recent history and attachments will be sent to ",
  "Texto copiado": "Text copied",
  "Conversa exportada": "Chat exported",
  "O pedido demorou demasiado. Tenta novamente.": "The request timed out. Try again.",
  "Não foi possível iniciar o serviço. Verifica a instalação e a sessão nas definições.": "Could not start the service. Check the installation and sign-in status in Settings.",
  "Não foi possível concluir a operação.": "Could not complete the action.",
  "Instala ou atualiza o Codex para Windows e inicia sessão com o ChatGPT.": "Install or update Codex for Windows and sign in with ChatGPT.",
  "Este modelo não está disponível. Atualiza a lista e escolhe outro modelo.": "This model is unavailable. Refresh the list and choose another model.",
  "A mensagem é demasiado grande. Envia um texto mais curto.": "The message is too long. Send a shorter message.",
  "Não foi possível iniciar o Codex.": "Could not start Codex.",
  "Atingiste o limite de utilização da tua conta. Tenta mais tarde.": "You have reached your account’s usage limit. Try again later.",
  "Abre o Codex, inicia sessão com o ChatGPT e volta a tentar.": "Open Codex, sign in with ChatGPT and try again.",
  "O modelo escolhido não está disponível nesta sessão. Verifica o acesso no Codex.": "This model is unavailable in this session. Check your access in Codex.",
  "Não foi possível obter uma resposta. Verifica a ligação à Internet e a sessão no Codex.": "No reply received. Check your internet connection and your Codex session.",
  "Instala primeiro o serviço em Definições → Ligações.": "Install the service first in Settings → Connections.",
  "Atualiza os modelos em Ligações e seleciona um modelo disponível.": "Refresh models under Connections and choose an available model.",
  "Envia uma mensagem mais curta.": "Send a shorter message.",
  "Inicia sessão no serviço selecionado e atualiza as ligações.": "Sign in to the selected service and refresh connections.",
  "Atualiza a ferramenta oficial deste serviço e tenta novamente.": "Update the official tool for this service and try again.",
  "O serviço não devolveu uma resposta. Verifica o modelo, a sessão e a quota em Ligações.": "The service did not return a reply. Check the model, sign-in status and quota under Connections.",
  "Claude · Predefinido": "Claude · Default",
  "Idioma": "Language"
};
let locale=read('locale',navigator.language.toLowerCase().startsWith('pt')?'pt-PT':'en-US');
const tr=key=>locale==='en-US'&&Object.hasOwn(english,key)?english[key]:key;
const localize=[];
for(const node of all('body *')){
 for(const a of ['title','placeholder','aria-label']){
  const value=node.getAttribute(a);
  if(value&&Object.hasOwn(english,value)) localize.push(()=>node.setAttribute(a,tr(value)));
 }
 for(const child of node.childNodes){
  if(child.nodeType!==3)continue;
  const value=child.data;
  if(Object.hasOwn(english,value))localize.push(()=>{child.data=tr(value)});
 }
}
function staticText(){document.documentElement.lang=locale;localize.forEach(fn=>fn())}
staticText();
function languages(){
 const bar=el('div','tabs language');
 bar.setAttribute('role','group');bar.setAttribute('aria-label',tr('Idioma'));
 for(const [code,name] of [['pt-PT','Português'],['en-US','English']]){
  const b=btn(name,()=>{
   if(locale===code)return;
   const pending=$('#profileName')?.value;
   locale=code;write('locale',code);staticText();showName();applyModel();drawAccount();historyList();render();
   $('#temp').title=current.temp?tr('Sair da conversa temporária'):tr('Conversa temporária');
   $('#temp').setAttribute('aria-label',$('#temp').title);
   $('h1').textContent=current.temp?tr('Conversa temporária'):tr('Como posso ajudar?');
   if(pending!==undefined){chooseName();const f=$('#profileName');f.value=pending;f.oninput();f.focus()}
   else settings();
  },locale===code?'active':'');
  b.lang=code;b.setAttribute('aria-pressed',String(locale===code));bar.append(b);
 }
 return bar;
}

all('[data-i]').forEach(x=>{x.insertAdjacentHTML('afterbegin',icon(x.dataset.i));if(x.title)x.setAttribute('aria-label',x.title)});
const el=(tag,cls='',text='')=>{let e=document.createElement(tag);e.className=cls;e.textContent=text;return e};
const btn=(text,action,cls='',symbol='')=>{const b=el('button',cls,text);b.onclick=action;if(symbol)b.insertAdjacentHTML('afterbegin',icon(symbol));return b};
const ico=(k,title,action)=>{const b=btn('',action,'icon',k);b.title=title;b.setAttribute('aria-label',title);return b};
const post=(type,fields={})=>chrome.webview.postMessage({type,locale,...fields});
const promptBox=$('#prompt'),pop=$('#popup'),dialog=$('dialog'),content=$('#content');
let timeout;
function toast(message){$('#toast').textContent=message;$('#toast').hidden=false;clearTimeout(timeout);timeout=setTimeout(()=>$('#toast').hidden=true,3600)}
const narrow=matchMedia('(max-width:930px)');
function collapse(value){document.body.classList.toggle('collapsed',value)}
collapse(narrow.matches);narrow.onchange=()=>collapse(narrow.matches);
$('#expand').onclick=()=>collapse(false);
$('#collapse').onclick=$('#shade').onclick=()=>collapse(true);
function dismiss(){pop.hidden=true;pop.anchor=null;pop.classList.remove("catalog")}
function menu(anchor,items,label){
 if(!pop.hidden&&pop.anchor===anchor){dismiss();return}
 pop.anchor=anchor;pop.replaceChildren();if(label)pop.append(el('div','caption',label));
 for(const [text,fn,selected,detail] of items){
  let b=btn('',()=>{dismiss();fn()},selected?'chosen':'');
  let s=el('span','',text);if(detail)s.append(el('small','',detail));b.append(s);
  if(selected)b.insertAdjacentHTML('beforeend',icon('check'));pop.append(b)
 }
 pop.hidden=false;
 let rect=anchor.getBoundingClientRect();
 pop.style.left=Math.max(8,Math.min(rect.left,innerWidth-pop.offsetWidth-12))+'px';
 pop.style.top=Math.max(8,Math.min(innerHeight-pop.offsetHeight-10,rect.bottom+pop.offsetHeight+12<innerHeight?rect.bottom+6:rect.top-pop.offsetHeight-6))+'px';
 pop.querySelector('.chosen')?.scrollIntoView({block:'nearest'});
}
document.addEventListener('pointerdown',e=>{if(!pop.contains(e.target)&&!pop.anchor?.contains(e.target))dismiss()});
window.onresize=dismiss;
function modal(title,...parts){dismiss();$('h2').textContent=title;content.replaceChildren(...parts);if(!dialog.open)dialog.showModal()}
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(!downloading&&profileName&&e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
function confirmAction(title,question,ok,fn,field){
 let end=el('div','row end');
 const submit=()=>{dialog.close();fn()};
 end.append(btn(tr('Cancelar'),()=>dialog.close()),btn(ok,submit,'primary'));
 modal(title,el('p','',question),...(field?[field]:[]),end);
 if(field){field.select();field.onkeydown=e=>{if(e.key==='Enter')submit()}}
}
function read(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function write(key,x){try{localStorage.setItem(key,JSON.stringify(x))}catch{toast(tr('Sem espaço para guardar. Exporta a conversa antes de fechar.'))}}
const alias='caldas-6.4-astra',original='gpt-6.3-astra';
const titles={codex:'Codex',claude:'Claude',gemini:'Gemini'};
const labels={codex:'Codex',claude:'Claude Code',gemini:'Gemini · Antigravity'};
const tools={codex:'Codex para Windows',claude:'Claude Code',gemini:'Antigravity CLI (agy)'};
const allServices=Object.keys(titles);
const accounts=Object.fromEntries(allServices.map(k=>[k,{state:'loading',models:[],usage:null,updated:0}]));
const tokens={};
let selected=read('model',alias), effort=read('effort','low'),service=read('service','codex');
if(!allServices.includes(service))service='codex';
let tab=service,profileName=read('name',''),refreshing=false,renewal,updated=0;
accounts.codex.models=read('models',[{id:original,name:'GPT-6.3 Astra'}]);
const names={none:'Sem raciocínio',minimal:'Mínimo',low:'Rápido',medium:'Equilibrado',high:'Profundo',xhigh:'Muito profundo',max:'Máximo'};
const id=()=>service==='codex'&&selected===alias?original:selected;
const modelName=()=>service==='codex'&&selected===alias?'GPT-6.4 Astra':tr(accounts[service].models.find(m=>m.id===selected)?.name||selected);
const levels=()=>{const l=accounts.codex.models.find(x=>x.id===id())?.levels?.filter(x=>Object.hasOwn(names,x));return l?.length?l:['low','medium','high']};
function applyModel(){
 $('#model span').textContent=modelName();$('#model').title=labels[service]+' · '+modelName();
 $('#effort').hidden=service!=='codex';
 if(!levels().includes(effort))effort=levels()[0];
 $('#effort span').textContent=tr(names[effort]);
 write('service',service);write('model',selected);write('effort',effort);
}
function pickModel(k,p){
 dismiss();if(busy)return;
 if(service!==p)resetScope();selected=k;service=tab=p;applyModel();drawAccount();promptBox.focus()
}
function tabs(current,action){
 const t=el('div','tabs');
 for(const k of allServices){
  const b=btn(titles[k],()=>action(k),k===current?'active':'');
  b.dataset.provider=k;b.setAttribute('aria-pressed',String(k===current));t.append(b)
 }
 return t;
}
function status(k){
 const a=accounts[k];
 return ({missing:tr(tools[k])+tr(' não encontrado.'),loading:tr('A verificar a ligação…'),login:tr('Inicia sessão para continuar.'),version:tr('Atualiza ')+tr(tools[k])+'.',timeout:tr('O serviço demorou a responder.'),format:tr('Não foi possível ler os dados.'),ready:tr('Ligado'),unavailable:tr('Sem ligação ao Codex.')})[a.state]||tr('Sem dados.');
}
function modelMenu(p){
 const a=accounts[p],anchor=$('#model');
 pop.anchor=anchor;pop.replaceChildren();pop.hidden=false;pop.classList.add('catalog');
 pop.append(tabs(p,modelMenu));
 let list=el('div','choices');
 let entries=p==='codex'?[{id:alias,name:'GPT-6.4 Astra'},...a.models]:a.models;
 for(const x of entries){
  let on=p===service&&selected===x.id;
  const b=btn(tr(x.name),()=>pickModel(x.id,p),on?'chosen':'');
  b.title=x.id===alias?x.name:x.id;
  if(on)b.insertAdjacentHTML('beforeend',icon('check'));list.append(b)
 }
 if(!entries.length)list.append(el('p','',status(p)));
 pop.append(list);
 const foot=btn(a.state==='ready'?tr('Ver utilização e ligação'):tr('Configurar ')+titles[p],()=>connectPanel(p),'link');
 pop.append(foot);
 let r=anchor.getBoundingClientRect();
 pop.style.left=Math.max(9,Math.min(r.left,innerWidth-pop.offsetWidth-12))+'px';
 pop.style.top=(r.bottom+5)+'px';
 pop.dataset.provider=p;
 list.querySelector('.chosen')?.scrollIntoView({block:'nearest'});
}
$('#model').onclick=()=>!pop.hidden&&pop.anchor===$('#model')?dismiss():modelMenu(service);
$('#effort').onclick=()=>menu($('#effort'),levels().map(k=>[tr(names[k]),()=>{effort=k;applyModel()},k===effort]),tr('Raciocínio'));
function refresh(){
 if(refreshing||!profileName)return;
 refreshing=true;$('#refresh').classList.add('spin');post('refresh');
}
$('#refresh').onclick=refresh;
function renew(t){
 if(!t)return '';
 const date=new Date(t*1000), now=new Date(), tomorrow=new Date();tomorrow.setDate(now.getDate()+1);
 let day=date.toDateString()===now.toDateString()?tr('hoje'):date.toDateString()===tomorrow.toDateString()?tr('amanhã'):date.toLocaleDateString(locale,{day:'numeric',month:'short'});
 return tr('Renova ')+day+tr(' às ')+date.toLocaleTimeString(locale,{hour:'2-digit',minute:'2-digit'});
}
function meters(k,full=false){
 let a=accounts[k],box=el('div'),rows=a.usage?.windows?.filter(Boolean)||[];
 if(a.state!=='ready'&&!rows.length){
  box.append(el('p','state',status(k)));
  if(!full&&a.state!=='loading')box.append(btn(tr('Configurar ligação'),()=>connectPanel(k),'link'));
  return box;
 }
 if(!rows.length)box.append(el('p','state',tr('O serviço não comunicou limites.')));
 for(let w of rows){
  let v=w.remaining,label=w.label?.split(' · ').map(tr).join(' · ')||(w.minutes===300?tr('5 horas'):w.minutes===10080?tr('Semanal'):w.minutes+' min');
  let m=el('div','meter'),r=el('div','row'),bar=el('div','track'),fill=el('div');
  r.append(el('span','',label),el('b','',v==null?(w.count??'—'):v.toLocaleString(locale)+'%'));m.append(r);
  if(v!=null){fill.style.width=v+'%';bar.append(fill);m.append(bar)}
  if(w.resets)m.append(el('small','',renew(w.resets)));box.append(m)
 }
 if(k==='codex'){
  const c=el('div','credit',tr('Créditos'));c.insertAdjacentHTML('afterbegin',icon('coins'));const value=a.usage?.credits;
  c.append(el('b','',value==null?'—':Number.isFinite(Number(value))?Number(value).toLocaleString(locale,{maximumFractionDigits:3}):value));box.append(c)
 }
 if(tokens[k]){
  let t=tokens[k];box.append(el('small','spent',tr('Última resposta · ')+t.input.toLocaleString(locale)+tr(' tokens de entrada e ')+t.output.toLocaleString(locale)+tr(' de saída')))
 }
 if(a.state!=='ready')box.append(el('small','',tr('Dados anteriores · ')+time(k)));
 return box;
}
function time(k){return new Date(accounts[k].updated).toLocaleTimeString(locale,{hour:'2-digit',minute:'2-digit'})}
function drawAccount(){
 const t=tabs(tab,k=>{tab=k;drawAccount()});
 $('#providers').replaceChildren(...t.children);$('#meters').replaceChildren(meters(tab));
 const w=accounts[service].usage?.windows?.find(x=>x?.remaining!=null);
 $('#compact span').textContent=w?titles[service]+' · '+w.remaining+'%':tr('Limites');
 clearTimeout(renewal);
 const due=Math.min(...Object.values(accounts).flatMap(a=>(a.usage?.windows||[]).map(x=>x?.resets*1000)).filter(t=>t>Date.now()));
 if(Number.isFinite(due))renewal=setTimeout(refresh,Math.min(due-Date.now()+5000,2147483647));
 let plan=accounts[service].usage?.plan;
 $('#plan').textContent=service==='codex'&&plan?'ChatGPT '+plan[0].toUpperCase()+plan.slice(1):plan||titles[service];
 if(dialog.open&&$('h2').textContent===tr('Utilização restante'))details();
 if(dialog.open&&$('h2').textContent===tr('Ligações'))connectPanel(content.dataset.provider);
 if(!pop.hidden&&pop.anchor===$('#model'))modelMenu(pop.dataset.provider);
}
function details(){
 const cards=allServices.map(k=>{
  const a=accounts[k],card=el('div','providerCard'),row=el('div','row');
  row.append(el('b','',labels[k]),btn(a.state==='ready'?tr('Gerir'):tr('Configurar'),()=>connectPanel(k),'link'));
  card.append(row,meters(k,true));
  if(a.updated&&a.state==='ready')card.append(el('small','stamp',tr('Atualizado às ')+time(k)));return card
 });
 modal(tr('Utilização restante'),...cards,btn(refreshing?tr('A atualizar…'):tr('Atualizar agora'),()=>{refresh();details()},'','refresh'));
}
function diagnostic(){
 return ['Caldas GPT 3.1 · Windows x64',...allServices.map(k=>{
  const a=accounts[k];
  return [titles[k],a.version||'—',a.state,a.step||'',a.problem||'',a.models.length+tr(' modelos'),(a.usage?.windows?.filter(Boolean).length||0)+tr(' limites')].filter(Boolean).join(' · ')
 })].join('\n')
}
function connectPanel(k){
 const a=accounts[k],connected=a.state==='ready',setup=el('div','providerCard');
 content.dataset.provider=k;
 setup.append(el('b','',labels[k]),el('p','',status(k)+(connected?' · '+a.models.length+tr(' modelos'):'')));
 if(connected)setup.append(meters(k,true));
 let guide={
  codex:tr('Abre o Codex para Windows e entra com a tua conta do ChatGPT.'),
  claude:tr('Usa o Claude Code para Windows e a tua sessão local. Para entrar pelo terminal, executa claude auth login.'),
  gemini:tr('Usa o Antigravity CLI com a tua conta Google. Para entrar pelo terminal, executa agy login. O Google AI Plus pode ter apenas um limite semanal.')
 };
 const buttons=el('div','connectButtons');
 if(a.installed||k==='codex'&&a.state==='unavailable')buttons.append(btn(tr('Iniciar sessão'),()=>post('connect',{service:k,help:false}),'primary'));
 buttons.append(btn(tr('Guia de instalação'),()=>post('connect',{service:k,help:true}),'outline'));
 if(a.problem)setup.append(el('small','',a.problem==='limits'?tr('Se o teu plano inclui limites, atualiza a ferramenta oficial.'):tr('A leitura dos dados foi parcial. Atualiza a ferramenta oficial e volta a tentar.')));
 modal(tr('Ligações'),tabs(k,connectPanel),setup,el('p','',guide[k]),buttons,el('small','stamp',tr('A sessão é gerida pela ferramenta oficial. Mantém-na atualizada e confirma a conta antes de enviares mensagens.')),
 btn(refreshing?tr('A atualizar…'):tr('Atualizar ligações'),()=>{refresh();connectPanel(k)},'','refresh'),
 btn(tr('Copiar diagnóstico'),()=>{post('copy',{text:diagnostic()});const b=content.lastElementChild;b.textContent=tr('Diagnóstico copiado')},'','copy'));
}
function showName(){
 $('#who').textContent=profileName||tr('Perfil');$('.avatar').textContent=Array.from(profileName||'·')[0].toLocaleUpperCase(locale);
}
function chooseName(){
 const first=!profileName;
 const field=el('input');field.maxLength=36;field.placeholder=tr('O teu nome');field.autocomplete='off';field.value=profileName;field.id='profileName';field.setAttribute('aria-label',tr('Nome do perfil'));
 const mark=el('img','welcome');mark.src='logo.png';mark.alt='';
 const end=el('div','row end'),ok=btn(first?tr('Começar'):tr('Guardar'),()=>{
  let next=field.value.trim();if(!next){field.focus();return}
  profileName=next;write('name',next);showName();dialog.classList.remove('first');dialog.close();promptBox.focus();if(first)refresh()
 },'primary');
 field.oninput=()=>ok.disabled=!field.value.trim();field.oninput();
 if(!first)end.append(btn(tr('Cancelar'),settings));
 end.append(ok);
 dialog.classList.toggle('first',first);
 modal(first?tr('Boas-vindas ao Caldas GPT'):tr('Alterar nome'),...(first?[mark,languages()]:[]),el('p','',first?tr('Como queres que te chamemos?'):tr('Nome do perfil')),field,el('small','stamp',tr('Este nome fica apenas neste computador.')),end);
 field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)ok.click()};field.focus();field.select()
}
dialog.oncancel=e=>{if(!profileName)e.preventDefault()};
$('#compact').onclick=$('#details').onclick=details;
applyModel();drawAccount();showName();
setInterval(()=>{if(!document.hidden)refresh()},300000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-updated>60000)refresh()});
window.addEventListener('focus',()=>{if(Date.now()-updated>120000)refresh()});
const blank=(temp=false)=>({key:crypto.randomUUID(),title:tr('Nova conversa'),temp,messages:[]});
// Per-chat capabilities are deliberately excluded from local storage.
const lang=(pt,en)=>locale==='en-US'?en:pt;
const scope=new Map();
let directory=[],fetching=false,loadError=false,filterMode='all',searchText='',loaded=false;
const workspace=(op,value='')=>post('workspace',{op,value});
function resetScope(){
 scope.clear();workspace('reset');paintScope();
}
function paintScope(){
 const zone=$('#scopes');zone.replaceChildren();
 for(const [key,value] of scope){
  const b=btn(value,()=>{if(busy)return;scope.delete(key);workspace('clear',key);paintScope();resize()},'chip');
  b.insertAdjacentHTML('beforeend',icon('close'));b.title=value;b.disabled=busy;zone.append(b)
 }
 zone.hidden=scope.size===0;$('#work').classList.toggle('on',scope.size>0);
 $('#work').disabled=busy;$('#directory').disabled=busy;
}
function toggleScope(key,label){
 if(!canSwitch())return;
 if(scope.has(key)){scope.delete(key);workspace('clear',key)}
 else scope.set(key,label);
 paintScope();resize()
}
function toolPanel(){
 if(!canSwitch())return;
 const rows=el('div','actionsList');
 const definitions=[
  ['files','folder',lang('Escolher pasta','Choose folder'),lang('Listar ficheiros, ler texto e criar documentos novos.','List files, read text and create new documents.'),'pick'],
  ['window','desktop',lang('Controlar uma janela','Control a window'),lang('Ver texto e interagir com botões e campos do Windows.','Read text and interact with Windows buttons and fields.'),'list'],
  ['browser','globe',lang('Navegador','Browser'),lang('Abrir sites, ler páginas, clicar e preencher campos.','Visit websites, read pages, click and fill fields.'),'browser'],
  ['apps','grid',lang('Aplicações','Apps'),lang('Gmail, GitHub e outras ligações da tua conta.','Gmail, GitHub and other connections on your account.'),'sites']
 ];
 for(const [k,s,title,desc,action] of definitions){
  const on=scope.has(k);
  let row=btn('',()=>{
   if(k==='apps'){openDirectory();return}
   if(on){toggleScope(k,title);toolPanel();return}
   if(k==='browser'){toggleScope(k,title);dialog.close();promptBox.focus();return}
   workspace(action);
  },on?'active':'',s);
  const c=el('span','',title);c.append(el('small','',on?scope.get(k):desc));row.append(c);
  row.insertAdjacentHTML('beforeend',icon(on?'check':'plus'));rows.append(row)
 }
 if(scope.has('browser'))rows.append(btn(lang('Abrir o navegador agora','Open the browser now'),()=>{dialog.close();workspace('browser')},'link','globe'));
 const end=el('div','row end');
 if(scope.size)end.append(btn(lang('Só conversa','Chat only'),()=>{resetScope();dialog.close();resize()}));
 end.append(btn(lang('Concluído','Done'),()=>{dialog.close();promptBox.focus()},'primary'));
 modal(lang('Ferramentas','Tools'),rows,el('small','stamp',labels[service]+lang(' recebe os resultados nesta conversa. Escolher uma pasta permite listar os nomes dos ficheiros. Revê os pedidos de acesso.',' receives results in this chat. Choosing a folder allows file names to be listed. Review access requests.')),end);
}
function pickWindow(items){
 const box=el('div','actionsList');
 for(const item of items)box.append(btn(item.name,()=>workspace('select',item.key),'','desktop'));
 if(!items.length)box.append(el('p','',lang('Não encontrei janelas compatíveis.','No compatible windows found.')));
 modal(lang('Escolher janela','Choose window'),el('small','',lang('Não escolhas janelas com dados confidenciais.','Do not choose windows containing confidential information.')),box,btn(tr('Cancelar'),toolPanel))
}
function refreshDirectory(){
 if(fetching)return;
 fetching=true;loadError=false;workspace('sites');drawDirectory()
}
function openDirectory(){
 if(!canSwitch())return;
 const bar=el('div','directoryBar'),q=el('input');q.type='search';q.id='appQuery';q.placeholder=lang('Pesquisar aplicações…','Search apps…');q.value=searchText;
 q.oninput=()=>{searchText=q.value;drawDirectory()};
 bar.append(q,ico('refresh',tr('Atualizar agora'),refreshDirectory));
 const filters=el('div','tabs');filters.id='appFilters';
 const tally=el('small');tally.id='tally';
 const box=el('div','appResults');box.id='appResults';
 const end=el('div','row end');
 end.append(btn(lang('Diretório oficial','Official directory'),()=>workspace('directory')),btn(lang('Concluído','Done'),()=>{dialog.close();promptBox.focus()},'primary'));
 modal(lang('Aplicações','Apps'),el('small','stamp',lang('Ligações do ChatGPT via Codex. Os resultados aprovados seguem para ','ChatGPT connections via Codex. Approved results go to ')+labels[service]+'.'),bar,filters,tally,box,end);
 if(!loaded&&!fetching)refreshDirectory();else drawDirectory();
 q.focus()
}
function drawDirectory(){
 const box=$('#appResults');if(!box||!dialog.open)return;
 const filters=$('#appFilters');filters.replaceChildren();
 for(const [mode,label] of [['all',lang('Todas','All')],['connected',lang('Ligadas','Connected')],['active',lang('Em uso','In use')]]){
  filters.append(btn(label,()=>{filterMode=mode;drawDirectory()},filterMode===mode?'active':''))
 }
 const needle=searchText.trim().toLowerCase();
 const found=directory.filter(d=>(filterMode==='all'||(filterMode==='connected'?d.connected:scope.has(d.key)))&&(d.name+' '+d.publisher).toLowerCase().includes(needle));
 $('#tally').textContent=loadError?lang('Falha ao atualizar. Verifica a sessão do Codex.','Refresh failed. Check your Codex sign-in.'):fetching?lang('A consultar o catálogo. As ligações ativas aparecem primeiro…','Loading the directory. Connected apps appear first…'):found.length.toLocaleString(locale)+' '+(found.length===1?lang('aplicação','app'):lang('aplicações','apps'))+lang(' · Atualiza depois de ligar',' · Refresh after connecting');
 $('.directoryBar .icon').classList.toggle('spin',fetching);
 box.replaceChildren();box.scrollTop=0;
 let n=0;
 function page(){
  const until=Math.min(n+50,found.length);
  for(;n<until;n++){
   const d=found[n],row=el('div','appRow');
   const mark=el('b','appMark',Array.from(d.name)[0]?.toUpperCase()||'•');
   const info=el('div','appText',d.name);info.append(el('small','',d.publisher||d.category||(d.connected?lang('Ligada','Connected'):lang('Diretório do ChatGPT','ChatGPT directory'))));
   const on=scope.has(d.key);
   const name=on?lang('Remover','Remove'):d.connected?lang('Usar','Use'):d.enabled?lang('Ligar','Connect'):lang('Desativada','Disabled');
   const b=btn(name,()=>{
    if(!d.connected&&!on){workspace('link',d.key);return}
    if(!canSwitch())return;
    toggleScope(d.key,d.name);
    if(filterMode==='active'){drawDirectory();return}
    b.textContent=scope.has(d.key)?lang('Remover','Remove'):lang('Usar','Use');b.classList.toggle('picked',scope.has(d.key));
   },on?'picked':'');
   b.disabled=!d.enabled&&!on;
   row.append(mark,info,b);box.append(row)
  }
  if(n<found.length){let more=btn(lang('Mostrar mais','Show more'),()=>{more.remove();page()},'link');box.append(more)}
 }
 page();
 if(!found.length&&!fetching&&!loadError)box.append(el('p','state',lang('Não há aplicações nesta seleção.','No apps match this selection.')))
}
function eventFromWorkspace(m){
 if(m.picked){
  scope.set(m.picked,m.label);paintScope();resize();dialog.close();promptBox.focus();return true
 }
 if(m.windows){pickWindow(m.windows);return true}
 if(m.sites){
  fetching=!!m.partial;loadError=!!m.sitesError;loaded=!fetching&&!loadError;
  if(!loadError){
   const rank=d=>['gmail','github'].includes(d.name.toLowerCase())?-2:d.connected?-1:0;
   directory=m.sites.sort((a,b)=>rank(a)-rank(b)||a.name.localeCompare(b.name,locale));
   if(!m.partial)for(const key of scope.keys())if(key.startsWith('app:')&&!directory.some(x=>x.key===key&&x.connected))scope.delete(key);
   paintScope()
  }
  drawDirectory();return true
 }
 if(m.progress||m.stream){
  const p=$('#thread .pending');if(p){
   p.textContent=m.progress||m.stream;p.classList.toggle('streaming',!!m.stream);
   const s=$('#stream');if(s.scrollHeight-s.scrollTop-s.clientHeight<170)s.scrollTop=s.scrollHeight;
  }return true
 }
 return false
}
$('#work').onclick=toolPanel;$('#directory').onclick=openDirectory;

let chats=read('chats',[]),current=blank(),busy=false,err='',attachment=null,previous=null;
function save(){
 if(!current.temp&&current.messages.length){
  chats=[current,...chats.filter(x=>x.key!==current.key)];write('chats',chats)
 }
 historyList()
}
function canSwitch(){if(!busy)return true;toast(tr('Espera pela resposta ou interrompe o pedido.'));return false}
function change(c){
 if(!canSwitch())return;
 if(current.temp&&current.messages.length&&c!==current){
  confirmAction(tr('Sair da conversa temporária?'),tr('As mensagens desta conversa serão descartadas.'),tr('Sair'),()=>openChat(c));return
 }
 openChat(c)
}
function openChat(c){
 resetScope();current=c;err='';$('#query').value='';promptBox.value='';setFile(null);
 if(narrow.matches)collapse(true);
 $('#temp').classList.toggle('on',!!c.temp);$('#temp').title=c.temp?tr('Sair da conversa temporária'):tr('Conversa temporária');
 $('#subtitle').hidden=!c.temp;$('h1').textContent=c.temp?tr('Conversa temporária'):tr('Como posso ajudar?');
 historyList();render();resize();promptBox.focus()
}
$('#new').onclick=()=>change(blank());
$('#temp').onclick=()=>change(blank(!current.temp));
function historyList(){
 const q=$('#query').value.toLowerCase().trim(),h=$('#history');
 h.replaceChildren();
 for(const chat of chats){
  if(q&&!chat.title.toLowerCase().includes(q)&&!chat.messages.some(m=>m.text.toLowerCase().includes(q)))continue;
  const r=el('div',current.key===chat.key?'selected':'');
  const a=btn(chat.title,()=>change(chat));a.title=chat.title;
  let o=ico('more',tr('Opções de ')+chat.title,()=>options(o,chat));
  r.append(a,o);h.append(r)
 }
 if(!h.children.length)h.append(el('p','',q?tr('Sem resultados.'):tr('As tuas conversas vão aparecer aqui.')))
}
$('#query').oninput=historyList;
function options(anchor,c){
 if(!c.messages.length){menu(anchor,[[tr('Utilização restante'),details],[tr('Definições'),settings]]);return}
 let items=[[tr('Exportar conversa'),()=>post('export',{text:'# '+c.title+'\n\n'+c.messages.map(m=>'## '+(m.role==='user'?tr('Tu'):m.model)+'\n\n'+m.text+(m.file?(locale==='en-US'?'\n\nAttachment: ':'\n\nAnexo: ')+m.file.name:'')).join('\n\n')})]];
 if(!c.temp)items.unshift([tr('Mudar nome'),()=>{
  let t=el('input');t.value=c.title;t.maxLength=80;
  confirmAction(tr('Mudar nome'),tr('Nome da conversa'),tr('Guardar'),()=>{if(t.value.trim()){c.title=t.value.trim();write('chats',chats);historyList()}},t)
 }]);
 items.push([tr('Apagar conversa'),()=>{
  if(!canSwitch())return;
  confirmAction(tr('Apagar conversa?'),tr('Esta ação apaga a conversa deste computador.'),tr('Apagar'),()=>{
   chats=chats.filter(x=>x.key!==c.key);write('chats',chats);if(c.key===current.key)openChat(blank());else historyList()
  })
 }]);
 menu(anchor,items)
}
$('#options').onclick=()=>options($('#options'),current);
function settings(){
 modal(tr('Definições'),languages(),el('b','',profileName),btn(tr('Alterar nome'),chooseName,'','pen'),btn(tr('Ligações'),()=>connectPanel(service),'','settings'),btn(tr('Aplicações'),openDirectory,'','grid'),btn(tr('Ferramentas'),toolPanel,'','sliders'),el('p','',tr('As mensagens, o contexto e os anexos seguem para o serviço escolhido através da ferramenta oficial. As conversas temporárias ficam fora do histórico local do Caldas GPT. Cada serviço aplica as suas próprias regras de retenção.')),
 btn(tr('Utilização restante'),details,'','coins'),
 btn(lang('Procurar atualizações','Check for updates'),()=>checkUpdates(true),'','refresh'),
 btn(tr('Licenças'),()=>post('license'),'','file'),
 btn(tr('Apagar histórico local'),()=>{
  if(!canSwitch())return;
  confirmAction(tr('Apagar histórico?'),tr('Todas as conversas guardadas nesta aplicação serão apagadas.'),tr('Apagar tudo'),()=>{chats=[];write('chats',chats);if(current.temp)historyList();else openChat(blank())})
 },'danger','trash'))
}
$('#settings').onclick=settings;
function inline(parent,text){
 for(const bit of text.split(/(\*\*.+?\*\*|`[^`]+`)/g)){
  if(bit.startsWith('**')&&bit.endsWith('**')&&bit.length>4)parent.append(el('strong','',bit.slice(2,-2)));
  else if(bit.startsWith('`')&&bit.endsWith('`')&&bit.length>2)parent.append(el('code','',bit.slice(1,-1)));
  else parent.append(document.createTextNode(bit))
 }
}
function format(parent,text){
 text.split('```').forEach((chunk,i)=>{
  if(i%2){
   const code=chunk.replace(/^[\w.+#-]*\r?\n/,'').trimEnd();
   const top=el('div','row');top.append(el('small','',chunk.split('\n')[0].slice(0,22)),ico('copy',tr('Copiar código'),()=>post('copy',{text:code})));
   parent.append(top,el('pre','',code));return
  }
  let list=null;
  for(let line of chunk.trim().split('\n')){
   const li=line.match(/^\s*([-*+]|\d+\.)\s+(.+)/);
   if(li){let type=li[1].length>1?'ol':'ul';if(!list||list.localName!==type){list=el(type);parent.append(list)}
    let item=el('li');inline(item,li[2]);list.append(item);continue}
   list=null;if(!line.trim())continue;
   const node=el(/^#{1,6} /.test(line)?'h3':'p');inline(node,line.replace(/^#{1,6} /,''));parent.append(node)
  }
 })
}
function by(name){
 const wrap=el('div','by'),img=el('img');img.src='logo.png';img.alt='';wrap.append(img,name);return wrap
}
function render(){
 const messages=current.messages,thread=$('#thread');thread.replaceChildren();
 document.body.classList.toggle('chat',!!messages.length);
 messages.forEach((m,index)=>{
  let card=el('article',m.role);
  if(m.role==='user'){
   if(m.file)card.append(el('small','','📎 '+m.file.name));
   card.append(document.createTextNode(m.text))
  }else{
   card.append(by(m.model));format(card,m.text);
   let tools=el('div','tools');tools.append(ico('copy',tr('Copiar resposta'),()=>post('copy',{text:m.text})));
   if(index===messages.length-1&&!busy)tools.append(ico('refresh',tr('Gerar outra resposta'),()=>{previous=current.messages.pop();ask()}));
   card.append(tools)
  }
  thread.append(card)
 });
 if(busy){
  let a=el('article');a.append(by(modelName()),el('div','pending',tr('A pensar…')));thread.append(a)
 }else if(messages.at(-1)?.role==='user'){
  let a=el('article','error',err||tr('Pedido interrompido.'));a.append(btn(tr('Tentar novamente'),ask,'','refresh'));thread.append(a)
 }
 paintScope();$('#model').disabled=busy;$('#effort').disabled=busy;
 $('#send').innerHTML=icon(busy?'stop':'send');$('#send').title=busy?tr('Parar resposta'):tr('Enviar mensagem');$('#send').setAttribute('aria-label',$('#send').title);
 requestAnimationFrame(()=>$('#stream').scrollTop=$('#stream').scrollHeight)
}
function resize(){
 promptBox.style.height='auto';promptBox.style.height=promptBox.scrollHeight+'px';
 document.body.classList.toggle('writing',promptBox.scrollHeight>68||!!attachment||(scope.size>0&&innerHeight<590))
}
promptBox.oninput=resize;
function setFile(f){
 attachment=f;$('#attachment').hidden=!f;$('#attachment span').textContent=f?.name||'';$('#file').value='';resize()
}
$('#attachment button').onclick=()=>setFile(null);
$('#attach').onclick=()=>$('#file').click();
$('#file').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;
 if(f.size>80000||!f.name.match(/\.(txt|md|csv|json|py|html|js|css|xml|log|ts|cs|java|cpp|sql)$/i)){toast(tr('Escolhe um ficheiro de texto com até 80 KB.'));return}
 try{
 const text=await f.text();if(text.includes('\0'))throw Error();
 setFile({name:f.name,text});promptBox.focus()
 }catch{toast(tr('Não foi possível ler o texto do ficheiro.'))}
};
all('#ideas button').forEach((b,n)=>b.onclick=()=>{
 const prompts=[tr('Ajuda-me a escrever uma mensagem sobre '),tr('Escreve um programa que '),tr('Dá-me cinco ideias originais para '),tr('Explica-me passo a passo como funciona ')];
 promptBox.value=prompts[n];promptBox.focus();resize()
});
function send(approved=false){
 if(busy){post('stop');return}
 const text=promptBox.value.trim();if(!text&&!attachment){promptBox.focus();return}
 if(approved!==true&&current.messages.length&&current.service!==service&&(current.service||'codex')!==service){
  const target=service;
  confirmAction(tr('Mudar de serviço?'),tr('Ao continuar, o histórico recente desta conversa e os anexos serão enviados para ')+labels[service]+tr('. Podes iniciar uma nova conversa para evitar partilhar o histórico.'),tr('Continuar'),()=>{if(service===target)send(true)});return
 }
 current.service=service;
 if(!current.messages.length)current.title=(text||attachment.name).replace(/\s+/g,' ').slice(0,65);
 current.messages.push({role:'user',text:text||tr('Analisa este ficheiro.'),file:attachment});
 promptBox.value='';setFile(null);ask()
}
function ask(approved=false){
 if(busy)return;
 if(approved!==true&&(current.service||'codex')!==service){
  if(previous){current.messages.push(previous);previous=null}
  const target=service;
  confirmAction(tr('Mudar de serviço?'),tr('O histórico recente e os anexos serão enviados para ')+labels[service]+'.',tr('Continuar'),()=>{if(service===target){if(current.messages.at(-1)?.role==='assistant')previous=current.messages.pop();ask(true)}});return
 }
 current.service=service;
 busy=true;err='';if(!previous)save();render();promptBox.focus();
 const messages=[];let total=0;
 for(let i=current.messages.length-1;i>=0;i--){
  const m=current.messages[i];total+=m.text.length+(m.file?.text.length||0);
  if(total>220000&&messages.length)break;
  messages.unshift(m)
 }
 post('ask',{messages,model:id(),effort,service,tools:[...scope.keys()]})
}
$('#send').onclick=send;
promptBox.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();if(!busy)send()}};
document.onkeydown=e=>{
 if(e.key==='Escape'){dismiss();if(narrow.matches&&!dialog.open)collapse(true)}
 if(dialog.open)return;
 if(e.ctrlKey&&e.key.toLowerCase()==='n'){e.preventDefault();change(blank())}
 if(e.ctrlKey&&e.key.toLowerCase()==='k'){e.preventDefault();collapse(false);$('#query').focus()}
};
chrome.webview.addEventListener('message',e=>{
 const m=e.data;
 if(m.update)return updateEvent(m);
 if(eventFromWorkspace(m))return;
 if(m.toast)return toast(tr(m.toast));
 if(m.license){const t=el('div','',m.license);t.style.whiteSpace='pre-wrap';t.style.userSelect='text';modal(tr('Licenças'),t);return}
 if(m.complete){refreshing=false;updated=Date.now();$('#refresh').classList.remove('spin');drawAccount();return}
 if(m.tokens){tokens[m.tokens.service]=m.tokens;drawAccount();return}
 if(m.service){
  accounts[m.service]={...m,updated:Date.now()};
  if(!busy)applyModel();drawAccount();return
 }
 if(m.models){
  const models=m.models.map(x=>({...x,name:x.name.replace(/-(Astra|Sol|Terra|Luna)$/i,' $1')}));write('models',models);
  accounts.codex.models=models;
  if(service==='codex'&&!models.some(x=>x.id===id())&&selected!==alias&&!busy)selected=alias;
  if(!busy)applyModel();drawAccount();return
 }
 if(m.usage||m.unavailable){
  if(m.usage)Object.assign(accounts.codex,{usage:m.usage,state:'ready',updated:Date.now()});
  else accounts.codex.state=m.unavailable.includes('encontrado')?'missing':'unavailable';
  drawAccount();return
 }
 if(!busy)return;
 busy=false;
 if(m.answer){current.messages.push({role:'assistant',text:m.answer,model:modelName()});save()}
 else {
  err=tr(m.error)||tr('Pedido interrompido.');
  if(previous){current.messages.push(previous);toast(err)}
 }
 previous=null;
 render();setTimeout(refresh,1200);setTimeout(offerUpdate,500)
});
let waitingUpdate=null,seenVersion='',manualUpdate=false,downloading=false;
function checkUpdates(manual=false){
 if(manual){
  if(!canSwitch())return;
  manualUpdate=true;
  modal(lang('Atualizações','Updates'),el('p','',lang('A consultar o GitHub…','Checking GitHub…')))
 }
 post('updates',{op:manual?'check':'auto'})
}
function startUpdates(){
 checkUpdates();
 setInterval(()=>checkUpdates(),6*60*60*1000);
 dialog.addEventListener('close',()=>setTimeout(offerUpdate,80));
 dialog.addEventListener('cancel',e=>{if(downloading)e.preventDefault()});
}
function offerUpdate(manual=false){
 const item=waitingUpdate;
 if(!item||!profileName||busy||downloading)return;
 if(!manual&&(dialog.open||document.hidden||promptBox.value||attachment||current.temp||!pop.hidden))return;
 waitingUpdate=null;seenVersion=item.version;
 const buttons=el('div','row end updateButtons');
 const skip=btn(lang('Ignorar esta versão','Skip this version'),()=>{write('ignoredRelease',item.version);dialog.close()},'skipVersion');
 const later=btn(lang('Agora não','Not now'),()=>dialog.close());
 const install=btn(lang('Atualizar','Update'),()=>{
  if(!canSwitch())return;
  downloading=true;$('#close').disabled=true;
  modal(lang('A atualizar o Caldas GPT','Updating Caldas GPT'),el('p','',lang('A descarregar e verificar a versão ','Downloading and verifying version ')+item.version+'…'),el('progress','updateProgress'));
  post('updates',{op:'install',version:item.version})
 },'primary');
 buttons.append(skip,later,install);
 const card=el('div','releaseCard');
 const logo=el('img');logo.src='logo.png';logo.alt='';
 const title=el('div','', 'Caldas GPT '+item.version);
 title.append(el('small','',lang('Versão instalada ','Installed version ')+item.current));
 card.append(logo,title);
 const note=lang('Queres atualizar agora? A aplicação vai reiniciar. O perfil e as conversas guardadas ficam neste PC.','Update now? The app will restart. Your profile and saved chats will stay on this PC.');
 const warning=current.temp||promptBox.value||attachment?lang(' A conversa temporária e os rascunhos serão perdidos.',' Temporary chat and drafts will be lost.'):'';
 modal(lang('Nova atualização disponível','New update available'),card,el('p','',note+warning),btn(lang('Ver novidades no GitHub','View release notes on GitHub'),()=>post('updates',{op:'page'}),'link'),buttons);
 later.focus()
}
function updateEvent(m){
 if(m.update==='checking')return;
 const manual=m.manual||manualUpdate;
 manualUpdate=false;
 if(m.update==='failed'){
  downloading=false;$('#close').disabled=false;
  modal(lang('Atualização interrompida','Update stopped'),el('p','',lang('Não foi possível instalar a atualização. Tenta novamente ou descarrega o ZIP do GitHub e extrai-o para uma pasta com permissão de escrita.','Could not install this update. Retry or download the ZIP from GitHub and extract it to a writable folder.')),btn(lang('Abrir o GitHub','Open GitHub'),()=>post('updates',{op:'page'}),'link'));return
 }
 if(m.update==='available'){
  if(!manual&&(m.version===seenVersion||read('ignoredRelease','')===m.version))return;
  waitingUpdate=m;offerUpdate(manual);return
 }
 waitingUpdate=null;
 if(!manual)return;
 const offline=m.update==='offline';
 modal(lang('Atualizações','Updates'),el('p','',offline?lang('Não foi possível verificar as atualizações. Confirma a ligação e tenta novamente.','Could not check for updates. Check your connection and try again.'):lang('Tens a versão mais recente do Caldas GPT.','Caldas GPT is up to date.')+' · '+m.current),
  btn(lang('Ver versões no GitHub','View releases on GitHub'),()=>post('updates',{op:'page'}),'link'))
}
historyList();if(profileName){refresh();promptBox.focus()}else chooseName();
startUpdates();
document.addEventListener('visibilitychange',()=>{if(!document.hidden)offerUpdate()});
promptBox.addEventListener('blur',()=>setTimeout(offerUpdate,500));
