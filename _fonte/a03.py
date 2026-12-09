D = dict(
marco="Personas e estratégias de inbound com IA",
lede='Ontem a agência falou com o cliente. Hoje ela aprende a <strong>atrair quem procura, em vez de interromper quem não pediu</strong>. Cada grupo cria 3 personas com IA e monta, para cada uma, o caminho do lead: uma ação para Atrair, uma para Converter e uma para Relacionar.',
chips=["4 horas · 2 atividades","Mesmos grupos de ontem","IA de texto","Entrega: prompts + resultado da IA"],
formato="Mesmos grupos de 3 ou 4: cada grupo continua sendo uma agência",
roles=[("Atendimento","Conversa com a IA: cola, ajusta e roda os prompts."),("Redação","Guarda cada versão do prompt no diário e corta o que sobra nas respostas."),("Estratégia","Confere se cada ação está na etapa certa do inbound."),("Advogado do cliente","Pergunta sempre: o cliente consegue fazer isso com o dinheiro e o tempo que tem?")],
formato_notas=["Quem preferir pode escolher outro produto ou serviço, desde que seja um negócio real ou possível do bairro.",'Passos com o selo <span class="xtra">Desafio extra</span> são opcionais: façam se sobrar tempo.'],
acts=[
 dict(min=40, titulo="Três Pessoas, Um Negócio",
  situacao='O cliente gostou da persona de ontem, mas fez uma pergunta: <em>"Só essa pessoa compra de mim?"</em> Nenhum negócio vive de um tipo só de cliente. A agência precisa descobrir <strong>3 personas bem diferentes</strong> para o mesmo produto ou serviço, usando IA, e mostrar os prompts que usou.',
  gdd='<strong>Os prompts usados</strong> (todas as versões, do primeiro ao final) e as 3 personas que a IA gerou, já revisadas pelo grupo.',
  exemplo='''<p><strong>Cliente:</strong> Padaria Pão da Vila.</p>
              <p><strong>Prompt v1:</strong> "crie 3 personas para uma padaria". Vieram 3 "Marias" quase iguais, todas "amam pão artesanal".</p>
              <p><strong>Prompt v2:</strong> com papel, contexto do bairro, tarefa, formato em tabela e a restrição "as 3 precisam ter motivos diferentes para comprar". Saíram:</p>
              <p>1. <strong>Seu Roberto, 52</strong>, motorista de aplicativo: passa às 17h30 e quer pão quentinho para o café da noite.<br>2. <strong>Carla, 34</strong>, mãe de dois: precisa de lanche prático para a escola das crianças.<br>3. <strong>Júlia, 19</strong>, estudante que trabalha em casa: quer um lugar com café bom e tomada.</p>
              <p class="muted"><strong>Por que funciona:</strong> cada persona compra por um motivo diferente. Isso vai gerar 3 estratégias diferentes na Atividade 2.</p>''',
  pronto=["As 3 personas compram por motivos diferentes.","Cada persona tem nome, idade, rotina, desejo, objeção e onde procura informação.","O diário tem pelo menos 2 versões do prompt e o grupo sabe dizer o que mudou de uma para outra."],
  erros=['<strong>3 personas iguais com nomes diferentes:</strong> se as três querem a mesma coisa, é uma persona só.','<strong>Entregar só o prompt final:</strong> a atividade pede os prompts que usaram. A primeira versão, mesmo ruim, conta.','<strong>Aceitar dado inventado:</strong> "Carla gasta R$ 400 por mês em pão" é chute da IA. Tirem ou marquem como hipótese.']),
 dict(min=60, titulo="O Caminho do Lead",
  situacao='Agora o cliente quer saber: <em>"Como essas 3 pessoas vão me achar e virar cliente?"</em> A agência vai pedir à IA <strong>estratégias de captação de leads</strong> para cada persona, seguindo as etapas do inbound. Se a resposta não fizer sentido, o grupo melhora o prompt até ficar bom.',
  gdd='<strong>O prompt final e o resultado da IA:</strong> para cada uma das 3 personas, 1 ação para Atrair, 1 para Converter e 1 para Relacionar.',
  exemplo='''<p><strong>Seu Roberto (motorista):</strong> <em>Atrair:</em> reels de 15 segundos "a fornada das 17h saindo do forno", com a localização marcada. <em>Converter:</em> QR code no balcão: "cadastre seu WhatsApp e ganhe 1 pão de queijo na próxima". <em>Relacionar:</em> mensagem às 17h10 nos dias de fornada especial.</p>
              <p><strong>Carla (mãe):</strong> <em>Atrair:</em> carrossel "5 lanches da escola com o que tem na padaria". <em>Converter:</em> lista de lanches da semana em PDF, enviada por quem deixa o e-mail. <em>Relacionar:</em> e-mail toda segunda com o cardápio de lanches da semana.</p>
              <p><strong>Júlia (estudante):</strong> <em>Atrair:</em> post "o cantinho com tomada e café a R$ 5" com palavras que ela pesquisa, como "café para estudar perto de mim". <em>Converter:</em> cartão fidelidade digital com cadastro. <em>Relacionar:</em> aviso no WhatsApp quando chega bolo novo.</p>
              <p class="muted"><strong>Por que funciona:</strong> cada ação está na etapa certa, nenhuma interrompe ninguém e todas cabem no bolso de uma padaria de bairro. Na primeira versão, a IA sugeriu "anúncio na TV" e "webinar", e o grupo cortou com o prompt v2.</p>''',
  pronto=["São 9 ações: 3 personas × Atrair, Converter e Relacionar.","Cada ação diz o canal, o conteúdo e o que o lead ganha.","Nenhuma ação interrompe a pessoa (isso seria outbound).","O grupo avaliou a resposta da IA com a lista da bancada e melhorou o prompt pelo menos uma vez."],
  erros=['<strong>Ação vaga:</strong> "usar redes sociais" não é ação. "Reels de 15 s da fornada, toda tarde às 17h" é.','<strong>Etapa trocada:</strong> pedir e-mail é Converter, não Atrair. E-mail com novidade para quem já é lead é Relacionar.','<strong>Estratégia de empresa grande:</strong> webinar, anúncio na TV ou aplicativo próprio não cabem no orçamento de uma padaria.','<strong>Mesma ação para as 3 personas:</strong> se a ação serve para todo mundo, não foi pensada para ninguém.']),
],
STAGES=[
 dict(act="Abertura", t="Interromper ou atrair?", min=15, steps=[
  'Pensem na última propaganda que <strong>irritou</strong> vocês: onde ela apareceu e o que vocês estavam fazendo na hora?',
  'Agora pensem no último conteúdo de uma marca que vocês <strong>salvaram ou mandaram para alguém</strong>. Por que ele valeu a pena?',
  'Contem para a turma. A diferença entre os dois casos tem nome: <span data-t="outb">outbound</span> (interrompe) e <span data-t="inb">inbound</span> (atrai).']),
 dict(act="Abertura", t="As etapas do inbound", min=30, steps=[
  'Acompanhem os slides e anotem, para cada etapa, um exemplo para o cliente do grupo: <span data-t="atr">Atrair</span>, <span data-t="conv">Converter</span>, <span data-t="rel">Relacionar</span> e <span data-t="enc">Encantar</span>.',
  'No jogo da aba <a href="#lab">Funil</a>, leiam a ação da padaria e votem levantando a mão: em que etapa ela está? Ou ela interrompe?',
  'Antes de ver a resposta, alguém do grupo explica o porquê do voto.']),
 dict(act="Atividade 1 · Três Pessoas, Um Negócio", t="Escolher o negócio", min=5, before=["brief1","guia"], steps=[
  'Abram a aba <a href="#lab">Personas</a> e escolham o cliente que o grupo usou na aula passada.',
  'Se preferirem outro produto ou serviço, escolham "Outro produto ou serviço" e preencham o nome, o que ele vende e o problema que ele tem.']),
 dict(act="Atividade 1 · Três Pessoas, Um Negócio", t="Prompt v1 e v2", min=20, steps=[
  'Escrevam o <strong>prompt v1</strong> do jeito de vocês, sem olhar o guia, pedindo 3 <span data-t="persona">personas</span> para o negócio. Rodem na IA.',
  'Colem o v1 no <strong>diário de prompts</strong> da aba Personas. Ele faz parte da entrega, mesmo que tenha ficado fraco.',
  'Releiam o v1 com o guia do bom prompt e marquem na bancada os pilares que ele tinha: papel, contexto, tarefa, formato e restrições.',
  'Escrevam o <strong>prompt v2</strong> acrescentando os pilares que faltaram. A bancada mostra um modelo com o que faltou destacado: usem como inspiração e ajustem ao negócio de vocês.',
  'Rodem o v2, colem no diário e comparem as duas respostas: o que melhorou?',
  '!Colem o v1 no <a href="https://promptcowboy.ai" target="_blank" rel="noopener">Prompt Cowboy</a> e comparem o prompt que ele cria com o v2 de vocês.']),
 dict(act="Atividade 1 · Três Pessoas, Um Negócio", t="Revisar as 3 personas", min=15, steps=[
  'Leiam as 3 personas e perguntem: elas compram por <strong>motivos diferentes</strong>? Se duas forem parecidas, peçam à IA para trocar uma delas e expliquem o que querem diferente.',
  'Procurem o que a IA inventou sem base, como valores exatos ("gasta R$ 400 por mês"). Apaguem ou escrevam "hipótese" ao lado.',
  'Preencham os 3 cartões da aba Personas com o nome, a idade e o motivo de compra de cada uma. Eles serão usados na Atividade 2.']),
 dict(act="Conteúdo", t="AIDA nas palavras-chave", min=25, steps=[
  'Acompanhem os slides sobre <span data-t="aida">AIDA</span>: Atenção, Interesse, Desejo e Ação. Para cada etapa, pensem no que alguém digitaria no Google.',
  'No jogo da aba <a href="#lab">AIDA</a>, coloquem os 4 títulos na ordem certa e cliquem em "Conferir".',
  'Guardem esta ideia para a próxima atividade: Atenção e Interesse ajudam a <strong>Atrair</strong>; Desejo e Ação ajudam a <strong>Converter</strong>.']),
 dict(act="Atividade 2 · O Caminho do Lead", t="Pedir as estratégias", min=15, before=["brief2"], steps=[
  'Abram a aba <a href="#lab">Estratégias</a>. O prompt já vem com o negócio e as 3 personas que vocês preencheram.',
  'Leiam o prompt e confiram os pilares: tem papel, contexto, tarefa, formato e restrições? Se quiserem, acrescentem algo que só vocês sabem sobre o cliente.',
  'Rodem o prompt na IA e colem no <strong>diário de prompts da Atividade 2</strong>.']),
 dict(act="Atividade 2 · O Caminho do Lead", t="Avaliar e melhorar", min=30, steps=[
  'Escolham a primeira persona na bancada e leiam as 3 ações que a IA deu para ela.',
  'Marquem só o que as ações cumprem: etapa certa, não interrompe, cabe no bolso do cliente, fala com a persona, é concreta. Passem o mouse no botão para ver a explicação de cada um.',
  'O que ficar desmarcado vira um ajuste no fim do prompt. Façam o mesmo com as outras 2 personas.',
  'Copiem o prompt com os ajustes, rodem de novo e colem a nova versão no diário. Repitam até as 9 ações passarem.',
  'Colem as 9 ações finais na grade "Resultado final da IA".',
  '!Peçam à IA uma ação de <strong>Encantar</strong> para a persona que vocês acham que mais vai comprar.']),
 dict(act="Atividade 2 · O Caminho do Lead", t="Título com palavra-chave", min=15, steps=[
  'Para a ação de Atrair de cada persona, peçam à IA um título de post usando uma <span data-t="pc">palavra-chave</span> que essa persona digitaria no Google.',
  'Digam se cada título é de Atenção ou de Interesse, como no jogo AIDA.']),
 dict(act="Fechamento", t="Banca do lead", min=30, steps=[
  'Troquem de computador com o grupo ao lado e avaliem a grade dele com a mesma lista: etapa certa, não interrompe, cabe no bolso, fala com a persona, é concreta.',
  'Devolvam com um comentário: a melhor ação e uma que precisa melhorar.',
  'Contem para a turma a melhor ação do grupo e a sugestão mais sem sentido que a IA deu (e por que vocês cortaram).']),
 dict(act="Fechamento", t="Entrega", min=25, steps=[
  'Abram a aba <a href="#lab">Entrega</a> e vejam se aparece algum aviso de "falta". Completem o que faltar.',
  'Copiem a entrega 1 e colem na Atividade 1 do Google Sala de Aula. Façam o mesmo com a entrega 2 na Atividade 2.',
  'Cada integrante do grupo entrega o mesmo texto na sua conta.']),
],
G={
 "inb":["Inbound marketing","Marketing de atração: a marca cria conteúdo útil e o cliente vem até ela, em vez de ser interrompido por propaganda."],
 "outb":["Outbound","Marketing que interrompe: anúncio no meio do vídeo, ligação de telemarketing, panfleto na mão."],
 "atr":["Atrair","Primeira etapa do inbound: fazer o público certo encontrar a marca, com blog, SEO, redes sociais, vídeos e podcasts."],
 "conv":["Converter","Transformar o visitante em lead: ele deixa nome e e-mail ou WhatsApp em troca de algo útil (e-book, cupom, lista)."],
 "rel":["Relacionar","Nutrir o lead até ele estar pronto para comprar, com e-mails e mensagens segmentadas, automação e CRM."],
 "enc":["Encantar","Depois da venda: suporte, conteúdo exclusivo, fidelidade e indicação, para o cliente voltar e falar bem da marca."],
 "lead":["Lead","Visitante que deixou um contato e mostrou interesse. Ainda não comprou, mas já dá para conversar com ele."],
 "cta":["CTA","Chamada para ação (call to action): o botão ou frase que diz o que fazer agora. Ex.: \"Baixe a lista grátis\"."],
 "lp":["Landing page","Página com um objetivo só, geralmente um formulário para virar lead."],
 "nut":["Nutrição de leads","Sequência de conteúdos enviados ao lead para ele confiar na marca e ficar pronto para comprar."],
 "crm":["CRM","Sistema (ou planilha) que guarda os contatos e o histórico de cada cliente."],
 "seo":["SEO","Otimização para buscadores: escrever o conteúdo para aparecer quando alguém pesquisa no Google."],
 "pc":["Palavra-chave","O termo que a pessoa digita na busca, como \"café para estudar perto de mim\"."],
 "aida":["AIDA","Atenção, Interesse, Desejo e Ação: as etapas da decisão de compra. Serve para legendas e para palavras-chave."],
 "persona":["Persona","Personagem que representa um tipo de cliente, com nome, rotina, desejos e objeções."],
 "prompt":["Prompt","O pedido que a gente escreve para a IA. Bom prompt tem papel, contexto, tarefa, formato e restrições."],
 "kpi":["KPI","Indicador-chave de desempenho: o número que mostra se a ação atingiu a meta."],
},
conversa=["Qual marca já atraiu vocês sem precisar interromper? O que ela fez?","Qual foi a sugestão mais sem sentido que a IA deu hoje? Como vocês perceberam?","O que mudou na resposta da IA quando o prompt ganhou contexto e restrições?","Das 3 personas, qual seria a mais fácil de virar cliente? E a mais difícil?"],
lab_titulo="Bancada do inbound",
lab_intro="Jogo do funil, montador de prompts para as personas, jogo AIDA, avaliador das estratégias e o texto de entrega pronto para o Google Sala de Aula. O que a turma faz aqui fica salvo neste navegador.",
lab_html="@lab03.html",
lab_js="@lab03.js",
rub=[
 ["Personas",["Duas ou mais personas são parecidas.","3 personas com motivos de compra diferentes.","Cada persona tem objeção e onde procura informação, e o grupo corrigiu o que a IA inventou."]],
 ["Prompts",["Só um prompt, sem contexto.","Diário com v1 e v2, e o grupo sabe dizer o que mudou.","Prompt final com papel, contexto, tarefa, formato e restrições."]],
 ["Inbound",["Ações vagas ou na etapa errada.","9 ações concretas, cada uma na etapa certa.","Ações que cabem no orçamento do cliente e se ligam entre si (Atrair leva a Converter, que leva a Relacionar)."]],
 ["Senso crítico",["Colou a resposta da IA sem avaliar.","Avaliou com a lista e melhorou o prompt pelo menos uma vez.","Explicou na banca uma sugestão da IA que foi cortada e por quê."]],
],
)

D["guia"] = '''<p class="eyebrow sec-eb">Antes de escrever o prompt</p>
<h2>Guia do bom prompt: os 5 pilares</h2>
<div class="pguide">
  <p>A IA não conhece o cliente de vocês, não sabe o que vocês querem e não adivinha o jeito que a resposta deve vir. Tudo o que ela sabe é o que está escrito no <span data-t="prompt">prompt</span>. Por isso, um bom prompt responde a 5 perguntas. Cada resposta é um <strong>pilar</strong>.</p>

  <div class="pillar">
    <h3><span>Pilar 1</span>Papel</h3>
    <p class="q">Pergunta que responde: quem a IA deve ser nesta conversa?</p>
    <p>É dar à IA uma profissão ou especialidade. Pensem assim: se vocês pedirem uma receita de bolo a um engenheiro e a uma confeiteira, as respostas vão ser diferentes. Quando a IA "veste" um papel, ela usa o vocabulário, o cuidado e o tipo de ideia de quem trabalha com aquilo.</p>
    <ul>
      <li>Comecem com "Você é…" ou "Aja como…".</li>
      <li>Sejam específicos: "estrategista de marketing" é bom; "estrategista de marketing para pequenos negócios de bairro" é melhor, porque já evita ideias caras de empresa grande.</li>
      <li>Um papel por prompt. "Você é designer, advogado e nutricionista" confunde.</li>
    </ul>
    <div class="cmp"><div class="bad"><b>Fraco</b>(nenhum papel) "crie personas"</div><div class="ok"><b>Forte</b>"Você é um estrategista de marketing digital especializado em pequenos negócios de bairro."</div></div>
  </div>

  <div class="pillar">
    <h3><span>Pilar 2</span>Contexto</h3>
    <p class="q">Pergunta que responde: qual é a situação?</p>
    <p>É tudo o que a IA precisa saber para não responder no escuro: quem é o cliente, o que ele vende, onde fica, qual é o problema, quem já compra dele. Sem contexto, a IA preenche as lacunas com o que é mais comum na internet, e a resposta fica genérica: serve para qualquer negócio e não serve para o de vocês.</p>
    <ul>
      <li>Nome e tipo do negócio: "Padaria Pão da Vila, padaria de bairro".</li>
      <li>O problema real: "o pão das 17h sobra todo dia".</li>
      <li>Detalhes que só vocês sabem: bairro, faixa de preço, horário, quem já é cliente.</li>
      <li>Regra prática: se uma pessoa que nunca viu o cliente lesse o prompt, ela entenderia a situação?</li>
    </ul>
    <div class="cmp"><div class="bad"><b>Fraco</b>"para uma padaria"</div><div class="ok"><b>Forte</b>"Meu cliente é a Padaria Pão da Vila, uma padaria de bairro em uma rua residencial. As vendas caem à tarde e o pão das 17h sobra todo dia."</div></div>
  </div>

  <div class="pillar">
    <h3><span>Pilar 3</span>Tarefa</h3>
    <p class="q">Pergunta que responde: o que exatamente a IA deve fazer?</p>
    <p>É o pedido em si, com um verbo de ação e a quantidade. Pedido vago gera resposta vaga. A tarefa diz <strong>o que</strong> fazer, <strong>quantos</strong> e <strong>com qual objetivo</strong>.</p>
    <ul>
      <li>Usem um verbo claro: crie, liste, compare, reescreva, resuma.</li>
      <li>Digam a quantidade: "3 personas", não "algumas personas".</li>
      <li>Digam o critério que importa: "cada uma com um motivo diferente para comprar".</li>
      <li>Uma tarefa principal por prompt. Se precisar de duas coisas, façam dois prompts em sequência.</li>
    </ul>
    <div class="cmp"><div class="bad"><b>Fraco</b>"fale sobre os clientes"</div><div class="ok"><b>Forte</b>"Crie 3 personas diferentes de clientes para esse negócio. Cada uma precisa ter um motivo diferente para comprar."</div></div>
  </div>

  <div class="pillar">
    <h3><span>Pilar 4</span>Formato</h3>
    <p class="q">Pergunta que responde: como a resposta deve vir?</p>
    <p>É o "molde" da resposta: tabela, lista, tópicos, texto curto, quantas linhas. Quando vocês definem o formato, a resposta já chega organizada e fica fácil comparar e copiar para a entrega.</p>
    <ul>
      <li>Digam o tipo: tabela, lista numerada, tópicos.</li>
      <li>Digam quais informações querem: no caso da persona, nome, idade, profissão, rotina, desejo, objeção e onde procura informação.</li>
      <li>Digam o tamanho quando importar: "no máximo 2 linhas por item".</li>
    </ul>
    <div class="cmp"><div class="bad"><b>Fraco</b>(sem formato) a IA devolve 3 parágrafos longos e misturados</div><div class="ok"><b>Forte</b>"Responda em uma tabela com as colunas: nome, idade, profissão, rotina, o que mais deseja, o que impede a compra e onde procura informação."</div></div>
  </div>

  <div class="pillar">
    <h3><span>Pilar 5</span>Restrições</h3>
    <p class="q">Pergunta que responde: o que a IA NÃO pode fazer?</p>
    <p>São os limites. A IA tenta sempre agradar e, para isso, às vezes inventa números, exagera ou sugere coisas fora da realidade do cliente. As restrições cortam isso antes de acontecer.</p>
    <ul>
      <li>Proibam invenção: "não invente números exatos; se for suposição, escreva hipótese".</li>
      <li>Limitem o orçamento e os recursos: "o cliente só tem celular, Instagram e WhatsApp".</li>
      <li>Definam a linguagem: "use linguagem simples, sem termos em inglês".</li>
      <li>Digam o que evitar: "nada de anúncio que interrompe", "não use estereótipos".</li>
    </ul>
    <div class="cmp"><div class="bad"><b>Fraco</b>(sem restrição) "Carla gasta R$ 400 por mês em pães"</div><div class="ok"><b>Forte</b>"Não invente números exatos (renda, gastos, pesquisas). Se for uma suposição, escreva hipótese. Use linguagem simples."</div></div>
  </div>

  <div class="pillar">
    <h3><span>Juntando tudo</span>Um prompt com os 5 pilares</h3>
    <div class="outtxt">[Papel] Você é um estrategista de marketing digital especializado em pequenos negócios de bairro.

[Contexto] Meu cliente é a Padaria Pão da Vila, uma padaria de bairro. As vendas caem à tarde e o pão das 17h sobra todo dia.

[Tarefa] Crie 3 personas diferentes de clientes para esse negócio. Cada uma precisa ter um motivo diferente para comprar.

[Formato] Responda em uma tabela com: nome, idade, profissão, rotina, o que mais deseja, o que impede a compra e onde procura informação.

[Restrições] Não invente números exatos. Se for suposição, escreva "hipótese". Use linguagem simples.</div>
    <p class="muted" style="font-size:.85rem">As etiquetas entre colchetes são só para vocês verem os pilares. No prompt de verdade, podem tirar.</p>
  </div>

  <div class="pillar">
    <h3><span>Dicas extras</span>Para conversar melhor com a IA</h3>
    <ul>
      <li><strong>O primeiro prompt raramente é o último.</strong> Leiam a resposta, vejam o que faltou e peçam de novo, dizendo o que mudar: "a persona 2 está parecida com a 1, troque por alguém que compra para a família".</li>
      <li><strong>Peçam que a IA pergunte antes.</strong> Terminem com "se faltar alguma informação, me pergunte antes de responder".</li>
      <li><strong>Deem um exemplo</strong> quando quiserem um estilo: "a ação deve ser concreta, como: reels de 15 segundos da fornada às 17h".</li>
      <li><strong>Desconfiem de números e certezas.</strong> A IA escreve com confiança mesmo quando está chutando. Confiram antes de entregar.</li>
      <li><strong>Nunca coloquem dados pessoais reais</strong> (nome completo, telefone, CPF de clientes) no prompt.</li>
    </ul>
  </div>
</div>'''
