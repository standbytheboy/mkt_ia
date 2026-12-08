DJD.tabs([['Q','tabQ','panelQ'],['C','tabC','panelC'],['P','tabP','panelP'],['R','tabR','panelR'],['S','tabS','panelS']]);
const {lab,saveLab}=DJD;
const L=lab();

/* quiz */
const QZ=[
 ['O que diferencia o marketing digital do tradicional?',['Só o preço','Dá para medir quase tudo e falar com públicos específicos','Não precisa de estratégia'],1,'No digital, cada clique, visualização e compra pode ser medido, e a mensagem pode mudar conforme quem vê.'],
 ['Qual destes NÃO é um canal de marketing digital?',['E-mail','Outdoor na avenida','Redes sociais'],1,'O outdoor é mídia tradicional. Os canais digitais incluem site, redes sociais, e-mail, busca e anúncios on-line.'],
 ['Quando a Netflix sugere uma série "para você", ela está usando…',['Recomendação personalizada','Sorte','Publicidade em TV'],0,'Algoritmos olham o que você e pessoas parecidas assistiram e preveem o que você vai gostar. É IA aplicada à experiência do cliente.'],
 ['Persona é…',['O logotipo da marca','Um personagem que representa o cliente ideal, com nome, rotina e desejos','A senha da conta da empresa'],1,'A persona ajuda a escrever para alguém concreto. "Mulheres de 18 a 60" não é persona; "Carla, 34 anos, corre de manhã antes do trabalho" é.'],
 ['Um chatbot que responde clientes no WhatsApp às 3h da manhã é um exemplo de…',['Automação com IA','Pirataria','Marketing de rua'],0,'Automação faz tarefas repetitivas sem uma pessoa do outro lado. A IA deixa a conversa mais natural, mas alguém precisa revisar o que ela responde.']
];
let qi=0,qs=false;
function quiz(){const q=QZ[qi];$('qN').textContent=`Pergunta ${qi+1} de ${QZ.length}`;$('qT').textContent=q[0];
 $('qO').innerHTML=q[1].map((o,k)=>`<div class="check ${qs&&k===q[2]?'ok':'info'}"><b class="tag">${'ABC'[k]}</b><span>${esc(o)}</span></div>`).join('');
 $('qWhy').textContent=qs?q[3]:'';$('qShow').textContent=qs?'Esconder resposta':'Mostrar resposta'}
$('qShow').onclick=()=>{qs=!qs;quiz()};$('qNext').onclick=()=>{qi=(qi+1)%QZ.length;qs=false;quiz()};$('qPrev').onclick=()=>{qi=(qi+QZ.length-1)%QZ.length;qs=false;quiz()};quiz();

/* clientes */
const CL=[
 {n:'Padaria Pão da Vila',s:'Padaria de bairro',p:'As vendas caem à tarde. O pão das 17h sobra todo dia.',pub:'Moradores do bairro, famílias e quem volta do trabalho',tom:'Acolhedor e de vizinho',o:'Encher a fornada das 17h'},
 {n:'Academia Ritmo Forte',s:'Academia pequena',p:'Muita gente se matricula em janeiro e some em março.',pub:'Adultos de 25 a 45 que querem começar a se exercitar',tom:'Motivador, sem humilhar ninguém',o:'Fazer o aluno voltar e indicar amigos'},
 {n:'Pet Shop Focinho Feliz',s:'Banho, tosa e ração',p:'O concorrente da avenida cobra menos no banho.',pub:'Tutores de cães e gatos do bairro',tom:'Carinhoso e divertido',o:'Mostrar por que o banho vale o preço'},
 {n:'Brechó Segunda Chance',s:'Roupas usadas',p:'Os jovens acham que brechó é "roupa velha".',pub:'Jovens de 16 a 25 que ligam para estilo e para o planeta',tom:'Descolado e consciente',o:'Trazer o público jovem para a loja'},
 {n:'Oficina do Seu Zé',s:'Mecânica de carros',p:'Clientes têm medo de serem enganados no orçamento.',pub:'Motoristas da região, muitos com carro antigo',tom:'Direto e honesto',o:'Ganhar confiança e agendamentos'},
 {n:'Sabor de Casa Marmitas',s:'Marmitas por encomenda',p:'Só os mesmos 20 clientes pedem; o WhatsApp não cresce.',pub:'Quem trabalha nas empresas e comércios perto',tom:'Prático e caseiro',o:'Novos pedidos pelo WhatsApp'},
 {n:'Tênis & Quadra',s:'Loja de tênis esportivos',p:'As pessoas experimentam na loja e compram mais barato na internet.',pub:'Corredores amadores e jogadores de futebol de fim de semana',tom:'Técnico e próximo',o:'Fechar a venda na loja'},
 {n:'Studio Unhas da Lu',s:'Manicure e nail design',p:'A agenda fica vazia de segunda a quarta.',pub:'Mulheres de 18 a 50 do bairro',tom:'Próximo e caprichoso',o:'Lotar o começo da semana'}
];
let pick=Array.isArray(L.pick)?L.pick:[];
$('nG').innerHTML=[3,4,5,6,7,8].map(n=>`<option ${n===(L.nG||6)?'selected':''}>${n}</option>`).join('');
function cards(){
 $('cards').innerHTML=pick.length?pick.map((k,g)=>{const c=CL[k];return `<div class="rowcard"><div class="rh"><span>Grupo ${g+1}</span></div><strong style="font-family:var(--f-display);font-size:1.15rem">${esc(c.n)}</strong><span><b>O quê:</b> ${esc(c.s)}</span><span><b>Problema:</b> ${esc(c.p)}</span><span><b>Público:</b> ${esc(c.pub)}</span><span><b>Tom:</b> ${esc(c.tom)}</span><span><b>Meta:</b> ${esc(c.o)}</span></div>`}).join('')
  :'<p class="muted">Escolham quantos grupos e cliquem em "Sortear clientes".</p>';
}
$('nG').onchange=()=>{L.nG=+$('nG').value;saveLab();if(!pick.length)simIn()};
$('bSort').onclick=()=>{const a=CL.map((_,k)=>k);for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}pick=a.slice(0,+$('nG').value);L.pick=pick;L.nG=+$('nG').value;saveLab();cards();opts();simIn()};

/* prompts */
const TK={
 persona:['Persona',c=>`Você é um estrategista de marketing digital.\n\nCliente: ${c.n} (${c.s}).\nProblema: ${c.p}\nPúblico: ${c.pub}.\n\nCrie 1 persona para este cliente com: nome, idade, profissão, rotina de um dia comum, 3 desejos, 3 medos ou objeções de compra, redes sociais que usa e em que horário.\nResponda em tópicos curtos, em português do Brasil.`],
 legenda:['3 legendas (AIDA e Problema e Solução)',c=>`Você é redator de redes sociais.\n\nCliente: ${c.n} (${c.s}).\nPúblico: ${c.pub}.\nTom de voz: ${c.tom}.\nMeta: ${c.o}.\n\nEscreva 3 legendas de Instagram:\n1. Usando AIDA (Atenção, Interesse, Desejo, Ação).\n2. Usando Problema e Solução, a partir deste problema: ${c.p}\n3. Uma legenda curta (até 2 linhas) com uma chamada para ação clara.\n\nCada legenda com no máximo 3 emojis e no máximo 3 hashtags. Não invente preços, prêmios nem depoimentos.`],
 imagem:['Imagem (Mídia Mágica do Canva)',c=>`Foto realista de ${c.s.toLowerCase()} de bairro, um momento do dia a dia que mostre: ${c.o.toLowerCase()}. Luz natural, cores quentes, clima ${c.tom.toLowerCase()}. Sem texto escrito, sem logotipos e sem rostos de pessoas famosas.\n\nNo Canva: Criar um design > Post para Instagram > Apps > Mídia Mágica > cole o texto acima > estilo Foto > Gerar.`],
 calendario:['Calendário da semana',c=>`Você é social media.\n\nMonte o calendário de uma semana (segunda a domingo) para o Instagram do ${c.n} (${c.s}).\nPúblico: ${c.pub}.\nMeta: ${c.o}.\n\nPara cada dia: formato (post, carrossel, reels ou stories), tema, melhor horário e o objetivo do post (alcance, engajamento ou venda).\nResponda em tabela. No fim, explique em 2 frases por que escolheu esses horários.`],
 revisao:['Revisar um texto',c=>`Revise a legenda abaixo, escrita para o ${c.n}.\nAponte: (1) informação que pode ser falsa ou exagerada, (2) palavras que não combinam com o tom "${c.tom.toLowerCase()}", (3) algo que pode ofender ou excluir alguém.\nDepois, reescreva a legenda corrigida.\n\nLegenda:\n[cole aqui]`]
};
$('pT').innerHTML=Object.entries(TK).map(([k,v])=>`<option value="${k}">${esc(v[0])}</option>`).join('');
function opts(){const cur=$('pC').value;const list=pick.length?pick:CL.map((_,k)=>k);$('pC').innerHTML=list.map((k,g)=>`<option value="${k}">${pick.length?'Grupo '+(g+1)+' · ':''}${esc(CL[k].n)}</option>`).join('');if(list.map(String).includes(cur))$('pC').value=cur;prompt()}
function prompt(){$('pOut').textContent=TK[$('pT').value][1](CL[+$('pC').value])}
$('pC').onchange=prompt;$('pT').onchange=prompt;
$('cpP').onclick=()=>copy($('pOut').textContent,$('toastP'),'Copiado. Cole na ferramenta de IA.');

/* revisão */
const CK=['É verdade? Nada de preço, prêmio, depoimento ou "o melhor do Brasil" que o cliente não confirmou.','Combina com a marca? O tom é o do cliente, não o "jeito de robô" da IA.','Respeita o público? Ninguém ridicularizado, enganado ou excluído; nada de rosto real sem permissão.'];
$('ckList').innerHTML=CK.map((t,k)=>`<label class="rowcard" style="grid-template-columns:auto minmax(0,1fr);align-items:start;cursor:pointer"><input type="checkbox" id="ck${k}" style="width:20px;height:20px;margin-top:2px;accent-color:var(--accent)"><span>${esc(t)}</span></label>`).join('');
const ckMsg=()=>{const n=CK.filter((_,k)=>$('ck'+k).checked).length;$('ckMsg').innerHTML=checks([n===3?['ok','Liberado','pode ir para a feira']:['warn',`${n} de 3`,'só publica com as 3 marcadas']])};
CK.forEach((_,k)=>$('ck'+k).onchange=ckMsg);$('ckClr').onclick=()=>{CK.forEach((_,k)=>$('ck'+k).checked=false);ckMsg()};ckMsg();
const CS=[
 ['A pizza de 30 cm','Uma pizzaria gerou a foto do anúncio com IA. A pizza da imagem era enorme e cheia de recheio; a que chegou era metade disso. Avaliações de 1 estrela no mesmo dia.','Imagem gerada precisa mostrar o produto real, ou avisar que é ilustração.'],
 ['O depoimento que ninguém deu','Uma loja pediu "5 depoimentos de clientes satisfeitos" para a IA e publicou. Um cliente de verdade perguntou quem era a "Dona Marta, 62 anos".','Depoimento inventado é propaganda enganosa. Só depoimentos reais, com autorização.'],
 ['O sotaque da piada','A IA escreveu uma legenda "engraçada" imitando o jeito de falar de uma região do país. Metade dos seguidores achou ofensivo.','Humor gerado sem revisão pode virar preconceito. Na dúvida, corta.']
];
$('cases').innerHTML=CS.map(c=>`<div class="rowcard"><strong>${esc(c[0])}</strong><span>${esc(c[1])}</span><span><b>Lição:</b> ${esc(c[2])}</span></div>`).join('');

/* resultados */
const FM={reels:['Reels (vídeo curto)',[2.4,.055,.008,.004]],carrossel:['Carrossel',[1.2,.07,.03,.006]],foto:['Foto única',[1,.045,.006,.005]],stories:['Stories com link',[.7,.02,.002,.018]]};
function simIn(){const n=pick.length||+$('nG').value,old=L.fm||{};
 $('simIn').innerHTML=Array.from({length:n},(_,g)=>`<div class="field"><label for="fm${g}">${pick.length?esc(CL[pick[g]].n):'Grupo '+(g+1)}</label><select id="fm${g}">${Object.entries(FM).map(([k,v])=>`<option value="${k}" ${old[g]===k?'selected':''}>${v[0]}</option>`).join('')}</select></div>`).join('');
 $('simT').innerHTML='<tbody><tr><td class="muted">Escolham o formato de cada grupo e cliquem em "Simular a semana".</td></tr></tbody>'}
$('bSim').onclick=()=>{
 const n=pick.length||+$('nG').value,fm={},r=()=>.75+Math.random()*.5;
 const rows=Array.from({length:n},(_,g)=>{const k=$('fm'+g).value;fm[g]=k;const [a,e,s,c]=FM[k][1];const al=Math.round(1800*a*r()),eng=Math.round(al*e*r()),sv=Math.round(al*s*r()),ck=Math.round(al*c*r());return {nm:pick.length?CL[pick[g]].n:'Grupo '+(g+1),f:FM[k][0],al,sv,ck,tx:(eng+sv)/al}});
 L.fm=fm;saveLab();
 const mx=k=>Math.max(...rows.map(x=>x[k]));const M={al:mx('al'),tx:mx('tx'),sv:mx('sv'),ck:mx('ck')};
 const c=(k,v,t)=>`<td style="text-align:right;white-space:nowrap;${v===M[k]?'color:var(--accent);font-weight:700':''}">${t}</td>`;
 $('simT').innerHTML='<thead><tr><th>Cliente</th><th>Formato</th><th style="text-align:right">Alcance</th><th style="text-align:right">Engajamento</th><th style="text-align:right">Salvam.</th><th style="text-align:right">Cliques</th></tr></thead><tbody>'+rows.map(x=>`<tr><td>${esc(x.nm)}</td><td>${esc(x.f)}</td>${c('al',x.al,x.al.toLocaleString('pt-BR'))}${c('tx',x.tx,(x.tx*100).toFixed(1).replace('.',',')+'%')}${c('sv',x.sv,x.sv)}${c('ck',x.ck,x.ck)}</tr>`).join('')+'</tbody>';
};
cards();opts();simIn();
