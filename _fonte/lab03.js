DJD.tabs([['F','tabF','panelF'],['P','tabP','panelP'],['A','tabA','panelA'],['E','tabE','panelE'],['N','tabN','panelN']]);
const {lab,saveLab}=DJD;
const L=lab();
const ST=['Atrair','Converter','Relacionar','Encantar'];

/* funil */
const FN=[
 ['Reels de 15 segundos mostrando a fornada das 17h saindo do forno, com a localização marcada.',0,'Conteúdo que faz o público do bairro descobrir a padaria. Ninguém deixou contato ainda: é Atrair.'],
 ['QR code no balcão: "cadastre seu WhatsApp e ganhe um pão de queijo na próxima visita".',1,'A pessoa troca o contato por uma vantagem. O visitante vira lead: é Converter.'],
 ['Panfleto entregue no semáforo para todos os carros que param.',4,'Atinge quem não pediu nada, no meio de outra atividade. Isso é interromper: outbound.'],
 ['Mensagem no WhatsApp às 17h10 para quem se cadastrou: "a fornada especial de hoje é de pão de milho".',2,'Fala com quem já é lead, com conteúdo pensado para ele, e o prepara para comprar: é Relacionar.'],
 ['Cartão fidelidade: a cada 10 cafés, o 11º é por conta da casa.',3,'Para quem já é cliente voltar e continuar comprando: é Encantar (fidelizar).'],
 ['Post no blog "Como guardar o pão para ele durar 3 dias", escrito para aparecer no Google.',0,'Conteúdo útil otimizado para busca (SEO) que traz visitantes novos: é Atrair.'],
 ['Página com formulário: "receba grátis a lista de lanches da semana para a escola".',1,'Landing page com formulário em troca de um material gratuito: é Converter.'],
 ['Anúncio de 30 segundos que aparece antes do vídeo e não dá para pular.',4,'Interrompe o que a pessoa queria assistir. É outbound, o oposto do inbound.'],
 ['E-mail toda segunda para os leads com o cardápio de lanches da semana.',2,'Nutrição de leads: conteúdo frequente e segmentado para quem já deixou o e-mail. É Relacionar.'],
 ['Pesquisa de satisfação depois da encomenda de aniversário, com desconto para quem indicar um amigo.',3,'Pós-venda e programa de indicação: o cliente fica satisfeito e traz outros. É Encantar.']
];
const FO=[...ST,'Interrompe (outbound)'];
let fi=0,fs=false;const fv=L.fv||{};
function funil(){const f=FN[fi];$('fN').textContent=`Ação ${fi+1} de ${FN.length}`;$('fT').textContent=f[0];
 const ok=Object.keys(fv).filter(k=>fv[k]===FN[k][1]).length;$('fScore').textContent=`Acertos: ${ok}/${Object.keys(fv).length}`;
 $('fO').innerHTML=FO.map((o,k)=>`<button type="button" class="tog" data-k="${k}" aria-pressed="${fv[fi]===k}">${o}</button>`).join('');
 $('fO').querySelectorAll('.tog').forEach(b=>b.onclick=()=>{fv[fi]=+b.dataset.k;L.fv=fv;saveLab();funil()});
 if(fs){const hit=fv[fi]===f[1];$('fWhy').innerHTML=`<div class="checks"><div class="check ${fv[fi]===undefined?'info':hit?'ok':'bad'}"><b class="tag">${FO[f[1]].split(' ')[0]}</b><span>${esc(f[2])}</span></div></div>`}
 else $('fWhy').textContent='';
 $('fShow').textContent=fs?'Esconder resposta':'Mostrar resposta'}
$('fShow').onclick=()=>{fs=!fs;funil()};$('fNext').onclick=()=>{fi=(fi+1)%FN.length;fs=false;funil()};$('fPrev').onclick=()=>{fi=(fi+FN.length-1)%FN.length;fs=false;funil()};funil();

/* personas */
const CL=[
 {n:'Padaria Pão da Vila',s:'padaria de bairro',p:'As vendas caem à tarde e o pão das 17h sobra todo dia.'},
 {n:'Academia Ritmo Forte',s:'academia pequena',p:'Muita gente se matricula em janeiro e some em março.'},
 {n:'Pet Shop Focinho Feliz',s:'banho, tosa e ração',p:'O concorrente da avenida cobra menos no banho.'},
 {n:'Brechó Segunda Chance',s:'roupas usadas',p:'Os jovens acham que brechó é "roupa velha".'},
 {n:'Oficina do Seu Zé',s:'mecânica de carros',p:'Os clientes têm medo de serem enganados no orçamento.'},
 {n:'Sabor de Casa Marmitas',s:'marmitas por encomenda',p:'Só os mesmos 20 clientes pedem e o WhatsApp não cresce.'},
 {n:'Tênis & Quadra',s:'loja de tênis esportivos',p:'As pessoas experimentam na loja e compram mais barato na internet.'},
 {n:'Studio Unhas da Lu',s:'manicure e nail design',p:'A agenda fica vazia de segunda a quarta.'}
];
const PARTS=[
 ['papel','Papel',c=>'Você é um estrategista de marketing digital especializado em pequenos negócios de bairro.'],
 ['contexto','Contexto',c=>`Meu cliente: ${c.n} (${c.s}). O problema dele: ${c.p}`],
 ['tarefa','Tarefa',c=>'Crie 3 personas diferentes de clientes para esse negócio. Cada uma precisa ter um motivo diferente para comprar.'],
 ['formato','Formato',c=>'Responda em uma tabela com as colunas: nome, idade, profissão, rotina de um dia comum, o que mais deseja, o que impede a compra (objeção) e onde procura informação (redes sociais, Google, WhatsApp, indicação).'],
 ['restr','Restrições',c=>'Não invente números exatos (renda, gastos, pesquisas). Se for uma suposição, escreva "hipótese". Use linguagem simples.']
];
$('pC').innerHTML=CL.map((c,k)=>`<option value="${k}">${esc(c.n)}</option>`).join('')+'<option value="x">Outro produto ou serviço</option>';
const P=L.p||(L.p={c:'0',o:{n:'',s:'',p:''},v1:{},d1:['','',''],d2:['','',''],ps:[{},{},{}],g:{}});
$('pC').value=P.c;['n','s','p'].forEach(k=>{$('o'+k.toUpperCase()).value=P.o[k]||''});
function biz(){if(P.c!=='x')return CL[+P.c];return{n:P.o.n||'[nome do negócio]',s:P.o.s||'[o que vende]',p:P.o.p||'[problema do cliente]'}}
function personas(){const c=biz();$('pOutro').hidden=P.c!=='x';
 const have=PARTS.filter(x=>P.v1[x[0]]).length;$('pScore').textContent=`O v1 tinha ${have} de ${PARTS.length}`;
 $('pParts').innerHTML=PARTS.map(x=>`<button type="button" class="tog" data-k="${x[0]}" aria-pressed="${!!P.v1[x[0]]}">${x[1]}</button>`).join('');
 $('pParts').querySelectorAll('.tog').forEach(b=>b.onclick=()=>{P.v1[b.dataset.k]=!P.v1[b.dataset.k];saveLab();personas()});
 $('pOut').innerHTML=PARTS.map(x=>{const t=esc(x[2](c));return P.v1[x[0]]?t:`<mark title="Faltou no v1">${t}</mark>`}).join('\n\n');
 if(typeof estr==='function'&&$('eOut'))estr();if(typeof aidaSync==='function')aidaSync();render();}
$('pC').onchange=()=>{P.c=$('pC').value;saveLab();personas()};
['n','s','p'].forEach(k=>$('o'+k.toUpperCase()).oninput=e=>{P.o[k]=e.target.value;saveLab();personas()});
$('cpP').onclick=()=>copy($('pOut').textContent,$('toastP'),'Copiado. Cole na IA e depois no diário.');
function diario(id,arr,lbl){$(id).innerHTML=arr.map((v,i)=>`<div class="field"><label for="${id}_${i}">${lbl} v${i+1}</label><textarea id="${id}_${i}" placeholder="${i===0?'Cole aqui o primeiro prompt, do jeito que o grupo escreveu.':'Cole a versão melhorada.'}">${esc(v)}</textarea></div>`).join('');
 arr.forEach((_,i)=>$(`${id}_${i}`).oninput=e=>{arr[i]=e.target.value;saveLab();render()})}
diario('diario1',P.d1,'Prompt');diario('diario2',P.d2,'Prompt');
$('pCards').innerHTML=P.ps.map((x,i)=>`<div class="rowcard"><div class="rh"><span>Persona ${i+1}</span></div><div class="field"><label for="pn${i}">Nome e idade</label><input type="text" id="pn${i}" placeholder="${['Ex.: Seu Roberto, 52','Ex.: Carla, 34','Ex.: Júlia, 19'][i]}"></div><div class="field"><label for="pm${i}">Quem é e por que compra</label><input type="text" id="pm${i}" placeholder="${['Ex.: motorista, quer pão quente na volta para casa','Ex.: mãe, precisa de lanche prático para a escola','Ex.: estudante, quer café bom e tomada para estudar'][i]}"></div></div>`).join('');
P.ps.forEach((x,i)=>{$('pn'+i).value=x.n||'';$('pm'+i).value=x.m||'';$('pn'+i).oninput=e=>{x.n=e.target.value;saveLab();estr();render()};$('pm'+i).oninput=e=>{x.m=e.target.value;saveLab();estr();render()}});

/* AIDA */
const AI=[
 ['Padaria Pão da Vila',['Café da tarde: ideias rápidas para a semana','Como escolher um pão francês fresquinho','Pão saído do forno às 17h: mais sabor e nada de pão dormido','Encomende a fornada das 17h pelo WhatsApp']],
 ['Academia Ritmo Forte',['Como criar o hábito de se exercitar','Treino para iniciantes: o que fazer nas primeiras 4 semanas','Benefícios de treinar com professor do seu lado','Agende sua aula experimental grátis']],
 ['Pet Shop Focinho Feliz',['Por que meu cachorro se coça tanto?','De quanto em quanto tempo dar banho no cachorro','Banho com produto hipoalergênico: pele saudável e sem coceira','Agende o banho com leva e traz hoje']],
 ['Brechó Segunda Chance',['Dá para ter estilo gastando pouco?','Como montar looks com peças de brechó','Peças únicas por menos de R$ 50 e sem desperdício','Reserve as peças da nova arara pelo Instagram']],
 ['Oficina do Seu Zé',['Barulho estranho no carro: quando se preocupar?','Como saber se o freio precisa de troca','Orçamento por escrito e peça velha devolvida: conserto sem surpresa','Agende a revisão grátis dos freios pelo WhatsApp']],
 ['Sabor de Casa Marmitas',['O que comer no almoço sem gastar muito?','Como montar um prato equilibrado para o dia a dia','Comida caseira entregue quentinha no seu trabalho','Peça a marmita de amanhã pelo WhatsApp até as 10h']],
 ['Tênis & Quadra',['Correr dói o joelho? Pode ser o tênis','Como escolher o tênis certo para o seu tipo de pisada','Teste na loja e saia com o tênis ajustado ao seu pé','Reserve seu horário de teste de pisada']],
 ['Studio Unhas da Lu',['Unhas fracas: o que pode estar causando?','Cuidados para a esmaltação durar mais','Unhas impecáveis por 15 dias com o alongamento em gel','Agende segunda ou terça com 20% de desconto']]
];
const AS=['Atenção','Interesse','Desejo','Ação'];
let ai=0,ord=[],av={};
function shuf(n){const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function aida(){ord=shuf(4);av={};$('aN').textContent=AI[ai][0];$('aMsg').innerHTML='';
 $('aList').innerHTML=ord.map((k,i)=>`<div class="field"><label for="as${i}">"${esc(AI[ai][1][k])}"</label><select id="as${i}"><option value="">Escolha a etapa</option>${AS.map((s,j)=>`<option value="${j}">${s}</option>`).join('')}</select></div>`).join('');
 ord.forEach((_,i)=>$('as'+i).onchange=e=>{av[i]=e.target.value})}
$('aChk').onclick=()=>{const r=ord.map((k,i)=>({t:AI[ai][1][k],ok:av[i]!==undefined&&av[i]!==''&&+av[i]===k,k}));const n=r.filter(x=>x.ok).length;
 $('aMsg').innerHTML=`<div class="check ${n===4?'ok':'warn'}"><b class="tag">${n}/4</b><span>${n===4?'Ordem certa. Atenção e Interesse atraem; Desejo e Ação convertem.':'Ainda não. Os errados mostram a etapa certa.'}</span></div>`+r.filter(x=>!x.ok).map(x=>`<div class="check bad"><b class="tag">${AS[x.k]}</b><span>${esc(x.t)}</span></div>`).join('')};
$('aNext').onclick=()=>{ai=(ai+1)%AI.length;aida()};
function aidaSync(){if(P.c!=='x'&&+P.c!==ai){ai=+P.c;aida()}}ai=P.c==='x'?0:+P.c;aida();

/* estratégias */
const EC=[
 ['etapa','Etapa certa','Cada ação foi colocada na etapa certa. Ex.: pedir contato é Converter.','Confira se cada ação está na etapa certa: Atrair traz público novo, Converter troca algo útil pelo contato, Relacionar nutre quem já deixou o contato.'],
 ['inb','Não interrompe','Nenhuma ação interrompe a pessoa (nada de panfleto, ligação ou anúncio que não dá para pular).','Use só ações de inbound: conteúdo que a pessoa procura ou aceita receber. Nada de anúncio que interrompe, ligação ou panfleto.'],
 ['bolso','Cabe no bolso','Um negócio de bairro consegue fazer com pouco dinheiro e o celular.','O cliente é um negócio pequeno, sem verba para anúncio na TV, aplicativo próprio ou webinar. Sugira ações que dá para fazer com celular, Instagram, WhatsApp e Canva.'],
 ['persona','Fala com a persona','As ações combinam com a rotina e o desejo desta persona, não com qualquer cliente.','As 3 ações de cada persona precisam ser diferentes das outras personas e usar a rotina, o desejo e o canal onde ela procura informação.'],
 ['conc','É concreta','Cada ação diz o canal, o conteúdo e o que o lead ganha.','Para cada ação, diga o canal, o conteúdo exato (ex.: título do post) e o que a pessoa ganha.']
];
function pname(i){const x=P.ps[i];return (x.n||'').trim()||`Persona ${i+1}`}
function estr(){const c=biz();
 $('eP').innerHTML=[0,1,2].map(i=>`<option value="${i}">${esc(pname(i))}</option>`).join('');$('eP').value=P.ep||'0';
 const ev=(P.ev=P.ev||[{},{},{}])[+$('eP').value];
 $('eChecks').innerHTML=EC.map(x=>`<button type="button" class="tog" data-k="${x[0]}" aria-pressed="${!!ev[x[0]]}" title="${esc(x[2])}">${x[1]}</button>`).join('');
 $('eChecks').querySelectorAll('.tog').forEach(b=>b.onclick=()=>{ev[b.dataset.k]=!ev[b.dataset.k];saveLab();estr();render()});
 const fails=EC.filter(x=>!ev[x[0]]);
 $('eMsg').innerHTML=fails.length?fails.map(x=>`<div class="check warn"><b class="tag">${x[1]}</b><span>${esc(x[2])}</span></div>`).join(''):'<div class="check ok"><b class="tag">ok</b><span>As ações desta persona passaram. Colem na grade e avaliem a próxima persona.</span></div>';
 const allFails=EC.filter(x=>P.ev.some((e,i)=>Object.keys(e).length&&!e[x[0]]));
 const ps=[0,1,2].map(i=>`${i+1}. ${pname(i)}${P.ps[i].m?': '+P.ps[i].m:''}`).join('\n');
 let t=`Você é um estrategista de inbound marketing para pequenos negócios.\n\nCliente: ${c.n}, ${c.s}. Problema: ${c.p}\n\nPersonas:\n${ps}\n\nPara cada persona, crie estratégias de captação de leads seguindo as etapas do inbound marketing:\n- 1 ação para ATRAIR (fazer a persona encontrar a marca: redes sociais, blog, SEO, vídeos);\n- 1 ação para CONVERTER (a persona deixa nome e WhatsApp ou e-mail em troca de algo útil: cupom, lista, material grátis, formulário);\n- 1 ação para RELACIONAR (nutrir quem já deixou o contato: mensagens e e-mails segmentados).\n\nResponda em uma tabela: persona | Atrair | Converter | Relacionar.`;
 if(allFails.length)t+=`\n\nAjustes da versão anterior:\n`+allFails.map(x=>'- '+x[3]).join('\n');
 $('eOut').textContent=t;
 $('grid').innerHTML=`<thead><tr><th>Persona</th>${ST.slice(0,3).map(s=>`<th>${s}</th>`).join('')}</tr></thead><tbody>`+[0,1,2].map(i=>`<tr><th>${esc(pname(i))}</th>${[0,1,2].map(j=>`<td><textarea id="g${i}${j}" aria-label="${esc(pname(i))}: ${ST[j]}" style="min-width:180px">${esc(P.g[i+''+j]||'')}</textarea></td>`).join('')}</tr>`).join('')+'</tbody>';
 [0,1,2].forEach(i=>[0,1,2].forEach(j=>$(`g${i}${j}`).oninput=e=>{P.g[i+''+j]=e.target.value;saveLab();render()}));
}
$('eP').onchange=()=>{P.ep=$('eP').value;saveLab();estr()};
$('cpE').onclick=()=>copy($('eOut').textContent,$('toastE'),'Copiado. Cole na IA e depois no diário.');

/* entrega */
function render(){const c=biz();
 const pr=(arr)=>arr.map((v,i)=>v.trim()?`Prompt v${i+1}:\n${v.trim()}`:'').filter(Boolean).join('\n\n')||'(colem os prompts no diário)';
 const pp=[0,1,2].map(i=>`${i+1}. ${pname(i)}${P.ps[i].m?' – '+P.ps[i].m:''}`).join('\n');
 $('n1').textContent=`Negócio: ${c.n} (${c.s})\n\nPROMPTS USADOS\n${pr(P.d1)}\n\nPERSONAS GERADAS (revisadas pelo grupo)\n${pp}`;
 $('n2').textContent=`Negócio: ${c.n}\n\nPROMPTS USADOS\n${pr(P.d2)}\n\nRESULTADO DA IA\n`+[0,1,2].map(i=>`${pname(i)}\n- Atrair: ${(P.g[i+'0']||'').trim()||'…'}\n- Converter: ${(P.g[i+'1']||'').trim()||'…'}\n- Relacionar: ${(P.g[i+'2']||'').trim()||'…'}`).join('\n\n');
 const miss=[];if(P.d1.filter(v=>v.trim()).length<2)miss.push('Atividade 1: o diário precisa de pelo menos 2 versões do prompt.');
 if(P.ps.some(x=>!(x.n||'').trim()))miss.push('Atividade 1: deem nome às 3 personas.');
 if(!P.d2.some(v=>v.trim()))miss.push('Atividade 2: colem o prompt de estratégias no diário.');
 const empty=9-Object.values(P.g).filter(v=>v.trim()).length;if(empty>0)miss.push(`Atividade 2: faltam ${empty} das 9 ações na grade.`);
 $('nMsg').innerHTML=miss.length?miss.map(m=>`<div class="check warn"><b class="tag">falta</b><span>${esc(m)}</span></div>`).join(''):'<div class="check ok"><b class="tag">pronto</b><span>As duas entregas estão completas.</span></div>'}
$('cpN1').onclick=()=>copy($('n1').textContent,$('toastN1'),'Texto copiado.');
$('cpN2').onclick=()=>copy($('n2').textContent,$('toastN2'),'Texto copiado.');
estr();personas();

/* exportar PDF e Word */
const libs={};
function need(src){return libs[src]||(libs[src]=new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{delete libs[src];no(new Error('lib'))};document.head.appendChild(s)}))}
const ENT={1:'Atividade 1 · Três Pessoas, Um Negócio',2:'Atividade 2 · O Caminho do Lead'};
function fname(k,ext){const b=biz().n.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^A-Za-z0-9]+/g,'_').replace(/^_|_$/g,'');return `Atividade${k}_${k==1?'Personas':'Estrategias'}_${b||'negocio'}.${ext}`}
function lines(k){return $('n'+k).textContent.split('\n')}
const isHead=l=>/^[A-ZÁÉÍÓÚÂÊÔÃÕÇ ()]{6,}$/.test(l.trim());
async function save(blob,name){const cl=window.claude;if(cl&&cl.use){const dl=await cl.use('downloads');if(dl){try{await dl.save({filename:name,data:blob});return true}catch(e){if(e&&e.code==='declined')return false;throw e}}}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);return true}
async function pdf(k){const t=$('toastN'+k);try{t.textContent='Gerando PDF…';t.classList.add('on');
 await need((window.VENDOR||{}).jspdf||'assets/vendor/jspdf.umd.min.js');
 const doc=new window.jspdf.jsPDF({unit:'mm',format:'a4'});const W=180,X=15;let y=20;
 const put=(txt,size,bold,gap)=>{doc.setFont('helvetica',bold?'bold':'normal');doc.setFontSize(size);for(const ln of doc.splitTextToSize(txt||' ',W)){if(y>280){doc.addPage();y=20}doc.text(ln,X,y);y+=size*.45}y+=gap||0};
 put('Marketing Digital com IA · SENAI',9,false,1);put(ENT[k],15,true,3);
 for(const l of lines(k)){if(!l.trim()){y+=2;continue}isHead(l)?put(l.trim(),11,true,1):put(l.replace(/–/g,'-').replace(/…/g,'...'),10.5,false,.5)}
 t.textContent=(await save(doc.output('blob'),fname(k,'pdf')))?'PDF baixado. Anexe no Google Sala de Aula.':'Download cancelado.'}catch(e){t.textContent='Não deu para gerar o PDF. Usem Copiar texto.'}t.classList.add('on');setTimeout(()=>{t.textContent=''},6000)}
const xe=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const run=(txt,o={})=>`<w:r><w:rPr>${o.b?'<w:b/>':''}<w:sz w:val="${o.sz||22}"/></w:rPr><w:t xml:space="preserve">${xe(txt)}</w:t></w:r>`;
const par=(txt,o={})=>`<w:p><w:pPr><w:spacing w:after="${o.after??80}"/></w:pPr>${txt?run(txt,o):''}</w:p>`;
async function docx(k){const t=$('toastN'+k);try{t.textContent='Gerando arquivo…';t.classList.add('on');
 await need((window.VENDOR||{}).jszip||'assets/vendor/jszip.min.js');
 let body=par('Marketing Digital com IA · SENAI',{sz:18})+par(ENT[k],{b:1,sz:32,after:200});
 for(const l of lines(k))body+=!l.trim()?par(''):isHead(l)?par(l.trim(),{b:1,sz:24,after:100}):par(l);
 const z=new JSZip();
 z.file('[Content_Types].xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>');
 z.file('_rels/.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
 z.file('word/document.xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>`);
 t.textContent=(await save(await z.generateAsync({type:'blob',mimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'}),fname(k,'docx')))?'Arquivo baixado. Anexe no Google Sala de Aula.':'Download cancelado.'}catch(e){t.textContent='Não deu para gerar o arquivo. Usem Copiar texto.'}t.classList.add('on');setTimeout(()=>{t.textContent=''},6000)}
[1,2].forEach(k=>{$('pdfN'+k).onclick=()=>pdf(k);$('docN'+k).onclick=()=>docx(k)});

/* guia do bom prompt: fica fechado no fim da página e abre pelo link do passo a passo */
let guiaOrigem=null;
document.addEventListener('click',e=>{const a=e.target.closest('a.toguia');if(a){e.preventDefault();guiaOrigem=a;const g=$('guia');g.open=true;g.scrollIntoView({behavior:'smooth',block:'start'});return}
 if(e.target.closest('#guiaVolta')){e.preventDefault();$('guia').open=false;(guiaOrigem||document.querySelector('a.toguia')).closest('li').scrollIntoView({behavior:'smooth',block:'center'})}});
