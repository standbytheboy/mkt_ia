DJD.tabs([['Q','tabQ','panelQ'],['C','tabC','panelC'],['P','tabP','panelP']]);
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
$('nG').onchange=()=>{L.nG=+$('nG').value;saveLab()};
$('bSort').onclick=()=>{const a=CL.map((_,k)=>k);for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}pick=a.slice(0,+$('nG').value);L.pick=pick;L.nG=+$('nG').value;saveLab();cards();opts()};

/* prompts */
const TK={
 persona:['Persona',c=>`Você é um estrategista de marketing digital.\n\nCliente: ${c.n} (${c.s}).\nProblema: ${c.p}\nPúblico: ${c.pub}.\n\nCrie 1 persona para este cliente com: nome, idade, profissão, rotina de um dia comum, 3 desejos, 3 medos ou objeções de compra, redes sociais que usa e em que horário.\nResponda em tópicos curtos, em português do Brasil.`],
};
function opts(){const cur=$('pC').value;const list=pick.length?pick:CL.map((_,k)=>k);$('pC').innerHTML=list.map((k,g)=>`<option value="${k}">${pick.length?'Grupo '+(g+1)+' · ':''}${esc(CL[k].n)}</option>`).join('');if(list.map(String).includes(cur))$('pC').value=cur;prompt()}
function prompt(){$('pOut').textContent=TK.persona[1](CL[+$('pC').value])}
$('pC').onchange=prompt;
$('cpP').onclick=()=>copy($('pOut').textContent,$('toastP'),'Copiado. Cole na ferramenta de IA.');

cards();opts();
