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
  'Pergunta para a turma: qual foi a última propaganda que <strong>irritou</strong> vocês? E qual foi o último conteúdo de marca que vocês <strong>salvaram ou compartilharam</strong>?',
  'Anotem no quadro em duas colunas: "interrompeu" e "eu fui atrás". Use o slide 3 para dar o nome: <span data-t="inb">inbound marketing</span>.',
  "Avisem os grupos: hoje cada agência continua com o cliente de ontem (ou escolhe outro produto ou serviço)."]),
 dict(act="Abertura", t="As etapas do inbound", min=30, steps=[
  'Slides 4 a 7: <span data-t="atr">Atrair</span>, <span data-t="conv">Converter</span>, <span data-t="rel">Relacionar</span> e <span data-t="enc">Encantar</span>. Em cada etapa, peça um exemplo para a padaria de ontem.',
  'Jogo do funil na aba <a href="#lab">Funil</a>: o professor lê a ação, os grupos levantam a mão na etapa certa (ou em "Interrompe").',
  "Se mais da metade errar uma ação, parem e expliquem a diferença antes de seguir."]),
 dict(act="Atividade 1 · Três Pessoas, Um Negócio", t="Escolher o negócio", min=5, steps=[
  'Na aba <a href="#lab">Personas</a>, escolham o cliente de ontem ou "Outro produto ou serviço" e preencham o que ele vende e o problema.']),
 dict(act="Atividade 1 · Três Pessoas, Um Negócio", t="Prompt v1 e v2", min=20, steps=[
  'Escrevam o <strong>prompt v1</strong> do jeito de vocês, sem ajuda, rodem na IA e colem o prompt no diário.',
  'Marquem na bancada quais partes de um bom <span data-t="prompt">prompt</span> o v1 tinha: papel, contexto, tarefa, formato e restrições.',
  'Montem o <strong>prompt v2</strong> com as partes que faltaram, rodem e colem no diário. Comparem as duas respostas.',
  '!Passem o v1 no <a href="https://promptcowboy.ai" target="_blank" rel="noopener">Prompt Cowboy</a> e comparem com o v2 de vocês.']),
 dict(act="Atividade 1 · Três Pessoas, Um Negócio", t="Revisar as 3 personas", min=15, steps=[
  "Confiram: as 3 personas compram por motivos diferentes? Se duas forem parecidas, peçam à IA para trocar uma.",
  "Riscam o que a IA inventou sem base (gastos exatos, dados de pesquisa que ninguém fez).",
  'Escrevam o nome e o motivo de compra de cada persona nos 3 cartões da aba <a href="#lab">Personas</a>. Eles vão para a Atividade 2.']),
 dict(act="Conteúdo", t="AIDA nas palavras-chave", min=25, steps=[
  'Slides 9 a 13: <span data-t="aida">AIDA</span> aplicado às <span data-t="pc">palavras-chave</span> e ao <span data-t="seo">SEO</span>. Leia os exemplos do slide e peça um exemplo para a padaria.',
  'Jogo na aba <a href="#lab">AIDA</a>: os grupos colocam 4 títulos na ordem Atenção, Interesse, Desejo e Ação.',
  "Ligação com a próxima atividade: Atenção e Interesse ajudam a Atrair; Desejo e Ação ajudam a Converter."]),
 dict(act="Atividade 2 · O Caminho do Lead", t="Prompt de estratégias", min=15, steps=[
  'Na aba <a href="#lab">Estratégias</a>, copiem o prompt montado com as 3 personas e rodem na IA.',
  "Colem o prompt no diário (é parte da entrega)."]),
 dict(act="Atividade 2 · O Caminho do Lead", t="Avaliar e melhorar", min=30, steps=[
  "Para cada persona, passem as 3 ações pela lista de avaliação da bancada: etapa certa, não interrompe, cabe no bolso, fala com a persona, é concreta.",
  "Se alguma ação falhar, usem a sugestão da bancada para melhorar o prompt e rodem de novo. Colem a nova versão no diário.",
  "Repitam até as 9 ações passarem. Colem o resultado final nos campos da grade 3 × 3.",
  '!Peçam à IA uma ação de <strong>Encantar</strong> para a persona que mais compra.']),
 dict(act="Atividade 2 · O Caminho do Lead", t="Título AIDA", min=15, steps=[
  "Para a ação de Atrair de cada persona, peçam à IA um título com palavra-chave que essa persona pesquisaria.",
  "Confiram se o título é de Atenção ou de Interesse, como no jogo."]),
 dict(act="Fechamento", t="Banca do lead", min=30, steps=[
  "Cada grupo troca de computador com o grupo ao lado e avalia a grade do outro com a mesma lista da bancada.",
  "Dois minutos por grupo para a turma: a melhor ação das 9 e a pior que a IA sugeriu (e por que foi cortada)."]),
 dict(act="Fechamento", t="Entrega e conversa", min=25, steps=[
  'Na aba <a href="#lab">Entrega</a>, copiem o texto com os prompts e o resultado e entreguem no Google Sala de Aula. Cada integrante entrega o mesmo texto.',
  'Conversa final com as perguntas do fim da página. Gancho: na próxima aula, como saber se a ação deu certo (<span data-t="kpi">KPIs</span>).']),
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
