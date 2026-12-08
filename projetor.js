/* Modo projetor: cronômetro e etapas em tela cheia para o professor.
   Lê o cronômetro e as etapas que a própria página já mostra; não guarda nada novo. */
(function(){
  var clock=document.getElementById('clock');if(!clock||!document.getElementById('stages'))return;
  var $=function(id){return document.getElementById(id)};
  var css=`
.pjbtn{font:inherit;font-size:.78rem;font-weight:700;letter-spacing:.02em;border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:999px;padding:5px 12px;cursor:pointer;display:inline-flex;gap:6px;align-items:center}
.pjbtn:hover{border-color:var(--accent);color:var(--accent)}
.pjbtn svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2}
#clock{cursor:pointer}
#pj{position:fixed;inset:0;z-index:100;background:var(--bg);color:var(--ink);display:grid;grid-template-rows:auto auto minmax(0,1fr) auto;font-family:var(--f-body);overflow:hidden}
#pj[hidden]{display:none}
#pj .pjtop{display:flex;justify-content:space-between;align-items:center;gap:24px;padding:16px 32px 10px}
#pj .pjhead{min-width:0}
#pj .pjhead small{display:block;font-family:var(--f-mono);font-size:.78rem;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-bottom:4px}
#pj .pjstage{font-family:var(--f-display);font-weight:700;font-size:clamp(1.4rem,2.6vw,2.4rem);line-height:1.12;text-wrap:balance}
#pj .pjstage span{color:var(--accent)}
#pj .pjsub{color:var(--muted);font-size:clamp(.95rem,1.25vw,1.15rem);margin-top:4px}
#pj .pjclk{flex:none;text-align:right}
#pj .pjclock{font-family:var(--f-display);font-weight:700;font-size:min(6vw,11vh);line-height:1;letter-spacing:-.01em;white-space:nowrap}
#pj .pjclock i{display:inline-block;width:.64em;text-align:center;font-style:normal}
#pj .pjclock i.c{width:.3em}
#pj .pjclock.over{color:var(--bad)}
#pj .pjclock.paused{opacity:.5}
#pj .pjbar{height:8px;margin:0 32px;border-radius:999px;background:var(--sunk);overflow:hidden}
#pj .pjbar i{display:block;height:100%;background:var(--accent);border-radius:inherit;transition:width .9s linear}
#pj .pjbar.warn i{background:var(--warn)}#pj .pjbar.over i{background:var(--bad)}
#pj .pjmain{display:grid;grid-template-columns:minmax(0,1fr) clamp(220px,22vw,320px);gap:24px;padding:18px 32px;min-height:0}
#pj .pjsteps{list-style:none;margin:0;padding:0;counter-reset:pj;display:flex;flex-direction:column;justify-content:flex-start;overflow:auto;min-height:0;font-size:1.6rem;line-height:1.35;background:var(--surface);border:1px solid var(--line);border-radius:14px}
#pj .pjsteps li{counter-increment:pj;display:grid;grid-template-columns:1.7em minmax(0,1fr);gap:.6em;padding:.55em .8em;border-top:1px solid var(--line)}
#pj .pjsteps li:first-child{border-top:0}
#pj .pjsteps li::before{content:counter(pj);display:grid;place-items:center;width:1.5em;height:1.5em;margin-top:-.05em;border-radius:50%;background:var(--accent-soft,var(--sunk));color:var(--accent);font-family:var(--f-mono);font-weight:600;font-size:.8em}
#pj .pjsteps li.x{background:var(--sunk);color:var(--muted)}
#pj .pjsteps .xt{font-family:var(--f-mono);font-size:.6em;border:1px dashed var(--accent);color:var(--accent);border-radius:6px;padding:1px 6px;margin-right:8px;text-transform:uppercase;letter-spacing:.08em;vertical-align:.15em}
#pj .pjsteps code,#pj .pjsteps .k{font-family:var(--f-mono);font-size:.85em;background:var(--sunk);border:1px solid var(--line);border-radius:5px;padding:0 5px}
#pj .pjsteps:empty,#pj .pjidle[hidden]{display:none}
#pj .pjidle{display:grid;place-items:center;text-align:center;color:var(--muted);font-size:clamp(1.1rem,2vw,1.6rem);border:1px dashed var(--line);border-radius:14px;padding:24px}
#pj .pjlist{display:flex;flex-direction:column;min-height:0}
#pj .pjlist h3{margin:0 0 8px;font-family:var(--f-mono);font-size:.74rem;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
#pj #pjList{display:grid;gap:6px;align-content:start;overflow:auto;min-height:0;padding-right:4px}
#pj .pjit{display:grid;grid-template-columns:28px minmax(0,1fr) auto;gap:10px;align-items:center;text-align:left;font:inherit;font-size:.92rem;line-height:1.25;color:inherit;background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:8px 10px;cursor:pointer}
#pj .pjit:hover{border-color:var(--accent)}
#pj .pjit b{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--sunk);font-family:var(--f-mono);font-size:.82rem}
#pj .pjit em{font-style:normal;font-family:var(--f-mono);color:var(--muted);font-size:.78rem}
#pj .pjit.on{border-color:var(--accent);box-shadow:inset 3px 0 0 var(--accent)}#pj .pjit.on b{background:var(--accent);color:var(--accent-ink)}
#pj .pjit.done{opacity:.55}
#pj .pjfoot{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;padding:10px 32px 14px;border-top:1px solid var(--line)}
#pj .pjfoot button,#pj .pjtop button{font:inherit;font-weight:600;font-size:.95rem;color:var(--ink);background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:8px 16px;cursor:pointer}
#pj .pjfoot button:hover,#pj .pjtop button:hover{border-color:var(--accent)}
#pj .pjfoot button:disabled{opacity:.4;cursor:default}
#pj .pjfoot .main{background:var(--accent);color:var(--accent-ink);border-color:var(--accent);min-width:140px}
#pj .pjfoot small{color:var(--muted);font-size:.8rem;margin-left:12px}
#pj button:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
#pj .pjtotal{font-family:var(--f-mono);color:var(--muted)}
@media (max-width:900px){#pj{overflow:auto}#pj .pjtop{flex-wrap:wrap}#pj .pjclk{text-align:left}#pj .pjclock{font-size:16vw}#pj .pjmain{grid-template-columns:minmax(0,1fr)}#pj #pjList{max-height:40vh}}
`;
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  /* botão na barra do cronômetro */
  var timer=clock.closest('.timer');
  var open=document.createElement('button');open.type='button';open.className='pjbtn';open.id='pjOpen';
  open.title='Modo projetor: cronômetro e etapas em tela cheia (tecla P)';
  open.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>Projetor';
  timer.appendChild(open);
  clock.title='Abrir o modo projetor';

  var pj=document.createElement('div');pj.id='pj';pj.hidden=true;pj.setAttribute('role','dialog');pj.setAttribute('aria-modal','true');pj.setAttribute('aria-label','Modo projetor');
  var crumb=(document.querySelector('header.top .eyebrow')||{}).textContent||'';
  var m=crumb.match(/Aula \d+/);
  pj.innerHTML='<div class="pjtop"><div class="pjhead"><small>'+(m?m[0]:'Aula')+' · '+((document.querySelector('header.top h1')||{}).textContent||document.title)+'</small><div class="pjstage" id="pjStage"></div><div class="pjsub" id="pjSub"></div></div><div class="pjclk"><div class="pjclock" id="pjClock">--:--</div></div></div>'+
   '<div class="pjbar" id="pjBar"><i id="pjFill" style="width:0"></i></div>'+
   '<div class="pjmain"><ol class="pjsteps" id="pjSteps"></ol><div class="pjidle" id="pjIdle" hidden></div>'+
   '<div class="pjlist"><h3>Etapas <span class="pjtotal" id="pjTotal"></span></h3><div id="pjList"></div></div></div>'+
   '<div class="pjfoot"><button type="button" id="pjPrev">◀ Anterior</button><button type="button" class="main" id="pjPause">Pausar</button><button type="button" id="pjNext">Próxima ▶</button><button type="button" id="pjReset">Zerar</button><button type="button" id="pjFs">Tela cheia</button><button type="button" id="pjClose">Sair</button><small>Espaço pausa · setas trocam de etapa · F tela cheia · Esc sai</small></div>';
  document.body.appendChild(pj);

  function stages(){
    return Array.prototype.map.call(document.querySelectorAll('#stages .stage'),function(a,i){
      var btn=a.querySelector('[data-start]'),min=btn?+(btn.textContent.match(/(\d+)\s*min/)||[0,0])[1]:0;
      var steps=Array.prototype.map.call(a.querySelectorAll('ol > li'),function(li){var lb=li.querySelector('label');var c=lb.cloneNode(true);var x=c.querySelector('.xtra');if(x)x.remove();
        c.querySelectorAll('.k').forEach(function(k){k.textContent=k.textContent.replace(/\s+/g,' ')});
        c.querySelectorAll('a,button').forEach(function(e){var s=document.createElement('span');s.innerHTML=e.innerHTML.replace(' ↗','');e.replaceWith(s)});
        return {html:c.innerHTML,x:li.classList.contains('extra')}});
      return {t:(a.querySelector('h3')||{}).textContent||('Etapa '+(i+1)),min:min,steps:steps,done:a.classList.contains('done')};
    });
  }
  function active(){var mm=($('clockLbl').textContent||'').match(/Etapa (\d+)/);return mm?+mm[1]-1:-1}
  function start(i){var b=document.querySelector('[data-start="'+i+'"]');if(b)b.click();draw()}
  var beeped=-1;
  function beep(){try{var A=window.AudioContext||window.webkitAudioContext;if(!A)return;var c=new A(),o=c.createOscillator(),g=c.createGain();o.frequency.value=880;o.connect(g);g.connect(c.destination);g.gain.setValueAtTime(.0001,c.currentTime);g.gain.exponentialRampToValueAtTime(.3,c.currentTime+.02);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+.9);o.start();o.stop(c.currentTime+1)}catch(e){}}
  function draw(){
    if(pj.hidden)return;
    var S=stages(),a=active(),over=clock.classList.contains('over'),paused=($('tPause').textContent||'')==='Retomar'&&!$('tPause').hidden;
    var total=S.reduce(function(s,x){return s+x.min},0);
    $('pjTotal').textContent='· '+total+' min';S.forEach(function(x,i){x.key=i+'|'+x.steps.length});
    var ck=$('pjClock'),tx=a<0&&S.length?String(S[0].min).padStart(2,'0')+':00':clock.textContent;ck.innerHTML=tx.split('').map(function(c){return '<i'+(c===':'?' class="c"':'')+'>'+c+'</i>'}).join('');ck.className='pjclock'+(over?' over':'')+(paused||a<0?' paused':'');
    if(a<0){
      $('pjStage').textContent='Prática pronta para começar';
      $('pjSub').textContent=S.length+' etapas · '+total+' min no total';
      $('pjSteps').innerHTML='';$('pjIdle').hidden=false;$('pjIdle').textContent='Toque em Começar (ou numa etapa à direita) para iniciar o cronômetro.';$('pjFill').style.width='0';$('pjBar').className='pjbar';
    }else{
      var s=S[a],p=clock.textContent.split(':'),left=(+p[0])*60+(+p[1]),f=s.min?Math.max(0,Math.min(1,1-left/(s.min*60))):0;
      if(over&&beeped!==a){beeped=a;beep()}if(!over&&beeped===a)beeped=-1;
      $('pjIdle').hidden=true;
      $('pjStage').innerHTML='<span>Etapa '+(a+1)+'/'+S.length+'</span> '+s.t.replace(/</g,'&lt;');
      $('pjSub').textContent=over?'Tempo esgotado: fechem o passo em que estão e sigam para a próxima etapa.':paused?'Cronômetro pausado.':s.min+' min nesta etapa'+(a+1<S.length?' · depois: '+S[a+1].t:' · última etapa');
      $('pjSteps').innerHTML=s.steps.map(function(x){return '<li class="'+(x.x?'x':'')+'"><div>'+(x.x?'<span class="xt">Desafio extra</span>':'')+x.html+'</div></li>'}).join('');
      $('pjFill').style.width=(over?100:f*100)+'%';$('pjBar').className='pjbar'+(over?' over':left<=120?' warn':'');
      if(s.key!==lastKey){lastKey=s.key;fit()}
    }
    $('pjList').innerHTML=S.map(function(s,i){return '<button type="button" class="pjit'+(i===a?' on':s.done?' done':'')+'" data-pj="'+i+'"><b>'+(s.done&&i!==a?'✓':i+1)+'</b><span>'+s.t+'</span><em>'+s.min+' min</em></button>'}).join('');
    $('pjPause').textContent=a<0?'Começar':paused?'Retomar':'Pausar';
    $('pjPrev').disabled=a<=0;$('pjNext').disabled=a>=S.length-1;$('pjReset').disabled=a<0;
  }
  /* passos ocupam a área toda: maior fonte que cabe sem rolar */
  var lastKey='';
  function fit(){var el=$('pjSteps');if(pj.hidden||!el.children.length)return;var lo=14,hi=56;
    while(hi-lo>1){var mid=(lo+hi)>>1;el.style.fontSize=mid+'px';if(el.scrollHeight<=el.clientHeight+1)lo=mid;else hi=mid}
    el.style.fontSize=lo+'px'}
  window.addEventListener('resize',function(){if(!pj.hidden)fit()});
  document.addEventListener('fullscreenchange',function(){setTimeout(fit,120)});
  var lastText='';
  var obs=new MutationObserver(function(){if(clock.textContent!==lastText){lastText=clock.textContent;draw()}});
  obs.observe(clock,{childList:true,characterData:true,subtree:true});
  $('pjList').addEventListener('click',function(e){var b=e.target.closest('[data-pj]');if(b)start(+b.dataset.pj)});
  $('pjPause').onclick=function(){if(active()<0)start(0);else{$('tPause').click();draw()}};
  $('pjPrev').onclick=function(){var a=active();if(a>0)start(a-1)};
  $('pjNext').onclick=function(){var a=active(),n=stages().length;if(a<n-1)start(a+1)};
  $('pjReset').onclick=function(){$('tReset').click();draw()};
  function fs(){var d=document;if(d.fullscreenElement){d.exitFullscreen&&d.exitFullscreen()}else if(pj.requestFullscreen){pj.requestFullscreen().catch(function(){})}}
  $('pjFs').onclick=fs;
  var prevFocus=null;
  function show(){prevFocus=document.activeElement;pj.hidden=false;document.documentElement.style.overflow='hidden';lastKey='';draw();if(pj.requestFullscreen&&!document.fullscreenElement)pj.requestFullscreen().catch(function(){});$('pjPause').focus()}
  function hide(){pj.hidden=true;document.documentElement.style.overflow='';if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(function(){});if(prevFocus)prevFocus.focus()}
  $('pjClose').onclick=hide;open.onclick=show;clock.addEventListener('click',show);
  document.addEventListener('fullscreenchange',function(){$('pjFs').textContent=document.fullscreenElement?'Sair da tela cheia':'Tela cheia'});
  document.addEventListener('keydown',function(e){
    var t=e.target,typing=t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable||t.tagName==='CANVAS');
    if(pj.hidden){if(!typing&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&(e.key==='p'||e.key==='P')){e.preventDefault();show()}return}
    if(e.key==='Escape'){if(!document.fullscreenElement)hide();return}
    if(e.key===' '&&!(t&&t.tagName==='BUTTON')){e.preventDefault();$('pjPause').click()}
    else if(e.key==='ArrowRight'){e.preventDefault();$('pjNext').click()}
    else if(e.key==='ArrowLeft'){e.preventDefault();$('pjPrev').click()}
    else if(e.key==='f'||e.key==='F'){e.preventDefault();fs()}
  });
  document.addEventListener('fullscreenchange',function(){if(!document.fullscreenElement&&!pj.hidden){/* Esc saiu da tela cheia; o painel continua aberto */}});
})();
