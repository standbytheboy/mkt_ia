/* Motor compartilhado das aulas de Design de Jogos Digitais.
   Cada página chama DJD.init({n:'01', G:{...}, STAGES:[...]}) e, se tiver, monta o laboratório
   usando DJD.store, DJD.copy, DJD.checks e DJD.esc. */
(function(){
  /* ---------- tema claro/escuro ---------- */
  var root=document.documentElement,btn=document.getElementById('themeBtn'),mq=window.matchMedia('(prefers-color-scheme: dark)');
  function cur(){var t=root.getAttribute('data-theme');return t==='light'||t==='dark'?t:(mq.matches?'dark':'light')}
  function paint(){var d=cur()==='dark';root.classList.toggle('is-dark',d);if(btn){btn.setAttribute('aria-pressed',d);btn.setAttribute('aria-label',d?'Mudar para o modo claro':'Mudar para o modo escuro')}}
  if(btn)btn.addEventListener('click',function(){var n=cur()==='dark'?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('site_theme',n)}catch(e){}paint();window.dispatchEvent(new Event('site-theme'))});
  if(mq.addEventListener)mq.addEventListener('change',paint);paint();
})();

window.DJD=(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const T=(key,txt)=>`<span data-t="${key}">${txt}</span>`;
let PFX='a00_';
const store={
  get(k,d){try{const v=localStorage.getItem(PFX+k);return v?JSON.parse(v):d}catch(e){return d}},
  set(k,v){try{localStorage.setItem(PFX+k,JSON.stringify(v))}catch(e){}}
};
function copy(text,toastEl,ok){
  const fail=()=>{toastEl.textContent='Não foi possível copiar. Selecione o texto e copie manualmente.'};
  const done=()=>{toastEl.textContent=ok||'Copiado.';setTimeout(()=>toastEl.textContent='',2500)};
  try{navigator.clipboard.writeText(text).then(done,fail)}catch(e){fail()}
}
const checks=a=>a.map(([k,t,m])=>`<div class="check ${k}"><b class="tag">${{ok:'ok',warn:'atenção',bad:'corrigir',info:'dica'}[k]}</b><span><strong>${t}.</strong> ${m}</span></div>`).join('');
const words=s=>(String(s).trim().match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu)||[]).length;

/* ---------- termos ---------- */
let G={};
function wireTerms(rootEl){
  (rootEl||document).querySelectorAll('span[data-t]').forEach(sp=>{
    const b=document.createElement('button');b.type='button';b.className='term';b.dataset.t=sp.dataset.t;b.innerHTML=sp.innerHTML;
    b.setAttribute('aria-describedby','pop');sp.replaceWith(b);
  });
}
function wirePop(){
  const pop=$('pop');let popFor=null;
  document.addEventListener('click',e=>{
    const b=e.target.closest('.term');
    if(b){e.preventDefault();if(popFor===b){pop.hidden=true;popFor=null;return}
      const g=G[b.dataset.t];if(!g)return;pop.innerHTML=`<strong>${g[0]}</strong>${g[1]}`;pop.hidden=false;popFor=b;
      const r=b.getBoundingClientRect(),br=document.body.getBoundingClientRect(),w=pop.offsetWidth;
      let left=r.left-br.left;left=Math.min(left,document.documentElement.clientWidth-br.left-w-12);left=Math.max(left,12-br.left);
      pop.style.left=left+'px';pop.style.top=(r.bottom-br.top+8)+'px';return}
    if(!e.target.closest('#pop')){pop.hidden=true;popFor=null}
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){pop.hidden=true;popFor=null}});
}

/* ---------- etapas ---------- */
let STAGES=[],ck={},tm=null,tick=null;
const isX=st=>st.charAt(0)==='!';
const ess=s=>s.steps.filter(st=>!isX(st)).length;
function buildStages(){
  let lastAct=null;
  const hold=$('briefHold');if(hold)document.querySelectorAll('#stages .inbrief').forEach(e=>hold.append(e));
  $('stages').innerHTML=STAGES.map((s,i)=>{
    const actTag=s.act&&s.act!==lastAct?`<p class="eyebrow stage-act">${s.act}</p>`:'';lastAct=s.act||lastAct;
    return `
   <article class="stage" id="stage${i}">
    <span class="node" id="node${i}">${i+1}</span>
    <div class="stage-h">${actTag}
     <div class="row1"><h3>${s.t}</h3><span class="pill" id="pill${i}"></span><button class="btn sm" data-start="${i}">Iniciar cronômetro · ${s.min} min</button></div>
     <div class="row2"><div class="track"><div class="fill" id="sf${i}"></div></div><span class="meta" id="cnt${i}"></span></div>
    </div>
    <ol>${s.steps.map((st,j)=>`<li id="li${i}-${j}"${isX(st)?' class="extra"':''}><input type="checkbox" id="c${i}-${j}"><label for="c${i}-${j}">${isX(st)?'<span class="xtra">Desafio extra</span> '+st.slice(1):st}</label></li>`).join('')}</ol>
   </article>`}).join('');
  STAGES.forEach((s,i)=>(s.before||[]).forEach(id=>{const e=document.getElementById(id);if(e)$('stage'+i).before(e)}));
  document.querySelectorAll('.stage input').forEach(cb=>{
    cb.checked=!!ck[cb.id];
    cb.onchange=()=>{ck[cb.id]=cb.checked;store.set('checks2',ck);updateProg()};
  });
  document.querySelectorAll('[data-start]').forEach(b=>b.onclick=()=>startTimer(+b.dataset.start));
}
function updateProg(){
  let n=0;const total=STAGES.reduce((a,s)=>a+ess(s),0);
  STAGES.forEach((s,i)=>{let c=0,x=0;const e=ess(s),xt=s.steps.length-e;
    s.steps.forEach((st,j)=>{const on=!!ck['c'+i+'-'+j];$('li'+i+'-'+j).classList.toggle('done',on);if(on){if(isX(st))x++;else c++}});n+=c;
    const done=c===e,active=tm&&tm.stage===i;
    $('cnt'+i).textContent=c+'/'+e+' passos'+(xt?' · extra '+x+'/'+xt:'');$('sf'+i).style.width=(c/e*100)+'%';
    $('stage'+i).classList.toggle('done',done);$('stage'+i).classList.toggle('active',!!active&&!done);
    $('node'+i).textContent=done?'✓':String(i+1);
    const p=$('pill'+i);p.className='pill'+(done?' ok':(active||c>0)?' on':'');p.textContent=done?'Concluída':(active||c>0)?'Em andamento':'A fazer';
  });
  $('progFill').style.width=(n/total*100)+'%';$('progTxt').textContent=n+'/'+total+' passos';
}
function startTimer(i){tm={stage:i,end:Date.now()+STAGES[i].min*60000,paused:null};store.set('timer',tm);runTimer()}
function runTimer(){
  clearInterval(tick);updateProg();
  $('tPause').hidden=$('tReset').hidden=!tm;
  if(!tm||!STAGES[tm.stage]){tm=null;$('clock').textContent='--:--';$('clock').classList.remove('over');$('clockLbl').textContent='Nenhuma etapa em andamento';return}
  const draw=()=>{
    const left=tm.paused!=null?tm.paused:tm.end-Date.now();
    const over=left<=0,s=Math.max(0,Math.round(left/1000));
    $('clock').textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
    $('clock').classList.toggle('over',over);
    $('clockLbl').textContent=over?'Tempo da etapa '+(tm.stage+1)+' esgotado. Siga para a próxima.':'Etapa '+(tm.stage+1)+' · '+STAGES[tm.stage].t+(tm.paused!=null?' (pausado)':'');
    $('tPause').textContent=tm.paused!=null?'Retomar':'Pausar';
  };
  draw();tick=setInterval(draw,1000);
}

/* ---------- rubrica (mesmos 4 critérios em todas as aulas) ---------- */
const RUB=window.RUB_AULA||[
 ['Clareza','Só o grupo entende a campanha.','Alguém de fora entende para quem é e o que o cliente ganha.','Curta e direta, sem nada sobrando.'],
 ['Uso da IA','Colou o que a IA deu.','Usou os prompts e ajustou o resultado ao cliente.','Fez o Desafio extra e melhorou o texto com a crítica.'],
 ['Ética','Tem informação falsa ou que ofende.','Todos os posts passaram nas 3 perguntas da revisão.','Explicou na feira o que corrigiu e por quê.'],
 ['Participação','Uma pessoa fez tudo.','Cada papel entregou sua parte.','O grupo respondeu às perguntas da turma com segurança.']
];
let rub={};
function renderRub(){
  document.querySelector('#rubric tbody').innerHTML=RUB.map((r,i)=>`<tr><th scope="row">${r[0]}</th>${[1,2,3].map(l=>`<td class="lv" tabindex="0" role="button" data-r="${i}" data-l="${l}" aria-pressed="${rub[i]===l}">${r[l]}</td>`).join('')}</tr>`).join('');
  document.querySelectorAll('td.lv').forEach(td=>{const f=()=>{const i=+td.dataset.r,l=+td.dataset.l;rub[i]=rub[i]===l?undefined:l;store.set('rub',rub);renderRub()};td.onclick=f;td.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}}});
  const vals=RUB.map((_,i)=>rub[i]).filter(Boolean);
  if(vals.length<RUB.length){$('verdict').innerHTML=`<span class="muted">${vals.length} de ${RUB.length} critérios avaliados.</span>`;return}
  const low=RUB.filter((_,i)=>rub[i]===1).map(r=>r[0]);
  const lvl=low.length?'Em construção':vals.every(v=>v===3)?'Além':'Pronto';
  $('verdict').innerHTML=`<span class="muted">Nível do estúdio:</span> <strong>${lvl}</strong>${low.length?`<span class="muted">· Revise antes de fechar o Marco: ${low.join(', ')}.</span>`:''}`;
}

function init(cfg){
  PFX='a'+cfg.n+'_';G=cfg.G||{};STAGES=cfg.STAGES||[];
  ck=store.get('checks2',{});tm=store.get('timer',null);rub=store.get('rub',{});
  if($('gloss'))$('gloss').innerHTML=Object.values(G).map(([t,d])=>`<div><dt>${t}</dt><dd>${d}</dd></div>`).join('');
  buildStages();
  $('tPause').onclick=()=>{if(!tm)return;if(tm.paused!=null){tm.end=Date.now()+tm.paused;tm.paused=null}else{tm.paused=Math.max(0,tm.end-Date.now())}store.set('timer',tm);runTimer()};
  $('tReset').onclick=()=>{tm=null;store.set('timer',null);runTimer()};
  runTimer();renderRub();wirePop();wireTerms();
}
/* ---------- ajudas para o laboratório ---------- */
let LAB=null;
const lab=()=>LAB||(LAB=store.get('lab',{}));
const saveLab=()=>store.set('lab',lab());
/* liga um campo de texto ao que fica salvo; fn roda a cada mudança */
function field(id,fn){const el=$(id),L=lab();el.value=L[id]||'';el.addEventListener('input',()=>{L[id]=el.value;saveLab();fn&&fn()});}
const val=id=>(lab()[id]||'').trim();
function setVals(obj,ids){const L=lab();ids.forEach(k=>{L[k]=obj[k]||'';const el=$(k);if(el&&'value' in el)el.value=L[k]});saveLab()}
/* troca o texto do estúdio por um exemplo, pedindo confirmação se já houver algo escrito */
function fillExample(obj,ids,fn){if(ids.some(k=>val(k))&&!confirm('Trocar o que o estúdio escreveu pelo exemplo?'))return;setVals(obj,ids);fn&&fn()}
function clearAll(ids,fn,msg){if(!confirm(msg||'Apagar o que foi escrito nesta bancada?'))return;setVals({},ids);fn&&fn()}
/* abas: tabs([['A','tabA','panelA'],...]) */
function tabs(list){
  let cur=store.get('tab',list[0][0]);if(!list.some(t=>t[0]===cur))cur=list[0][0];
  const set=k=>{cur=k;store.set('tab',k);list.forEach(([key,tb,pn])=>{$(tb).setAttribute('aria-selected',key===k);$(pn).hidden=key!==k})};
  list.forEach(([key,tb])=>$(tb).onclick=()=>set(key));set(cur);
}
/* depois de montar o laboratório, chame DJD.terms() para ativar os termos que ele criou */
return {init,store,copy,checks,esc,words,T,$,terms:wireTerms,lab,saveLab,field,val,setVals,fillExample,clearAll,tabs};
})();
