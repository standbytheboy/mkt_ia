D = dict(
marco="Mini campanha com IA",
lede='Hoje a turma vira uma agência. Cada grupo recebe um cliente do bairro e, ao final da aula, consegue <strong>entregar uma mini campanha feita com IA e revisada por gente</strong>: persona, 3 posts no Canva e o calendário da semana.',
chips=["4 horas · 2 atividades","Grupos de 3 ou 4","IA de texto + Canva","Entrega: link do Canva"],
formato="Grupos de 3 ou 4: cada grupo é uma agência",
roles=[("Atendimento","Conversa com a IA: cola, ajusta e roda os prompts."),("Redação","Escreve, corta e revisa as legendas."),("Arte","Monta os posts no Canva e gera as imagens."),("Estratégia","Cuida do calendário e apresenta na feira. Em grupos de 3, acumula a Arte.")],
formato_notas=["Os papéis podem trocar entre as atividades.",'Passos com o selo <span class="xtra">Desafio extra</span> são opcionais: façam se sobrar tempo.'],
acts=[
 dict(min=35, titulo="Para Quem Estamos Falando?",
  situacao='Um comerciante do bairro procurou a agência: o movimento caiu e ele não sabe falar com quem compra. Antes de criar qualquer post, a agência precisa saber <strong>exatamente para quem está escrevendo</strong>.',
  gdd='<strong>Persona</strong> com nome, idade, rotina, desejos e objeções, escolhida depois do duelo de prompts.',
  exemplo='''<p><strong>Cliente:</strong> Padaria Pão da Vila. O pão das 17h sobra todo dia.</p>
              <p><strong>Rodada 1 (prompt do grupo):</strong> "crie uma persona para uma padaria". A IA devolveu uma "Maria, 35 anos, ama pão artesanal" genérica, que serviria para qualquer padaria do país.</p>
              <p><strong>Rodada 3 (montador):</strong> com o problema, o público e o tom do cliente, saiu o <strong>Seu Roberto, 52 anos</strong>, motorista de aplicativo, que passa na frente da padaria às 17h30 voltando para casa e compra pão para a família. Objeção: "à tarde o pão já está duro".</p>
              <p class="muted"><strong>Por que funciona:</strong> a persona boa explica o problema do cliente (o pão das 17h) e já sugere a campanha: "fornada fresquinha às 17h".</p>''',
  pronto=["O grupo comparou as 3 rodadas do duelo e disse qual foi a melhor e por quê.","A persona tem nome, idade, rotina, desejos e objeções.","O grupo corrigiu pelo menos uma coisa que a IA inventou."],
  erros=['<strong>Persona genérica:</strong> "mulheres de 18 a 60" não é persona. Ela precisa de nome e rotina.','<strong>Aceitar tudo que a IA diz:</strong> ela inventa hábitos que não combinam com o bairro. Confiram.']),
 dict(min=65, titulo="A Primeira Semana do Cliente",
  situacao='O cliente quer começar na segunda-feira. A agência precisa entregar <strong>3 posts e o calendário da semana</strong>. A IA ajuda no rascunho, mas quem assina é o grupo.',
  gdd='<strong>Link do design no Canva</strong> com os 3 posts, a persona e o calendário da semana.',
  exemplo='''<p><strong>Post 1 (AIDA):</strong> "Sabe aquele cheirinho de pão saindo do forno? Às 17h ele está te esperando. Fornada nova todo fim de tarde, para chegar em casa com pão quentinho. Passa aqui na volta do trabalho! 🥖"</p>
              <p><strong>Arte:</strong> modelo de post do Instagram no Canva, foto da Mídia Mágica de pães numa bancada de madeira ao fim da tarde, chamada "Fornada das 17h".</p>
              <p><strong>Calendário:</strong> segunda (reels mostrando a fornada, alcance), quarta (carrossel "3 jeitos de usar o pão de ontem", engajamento), sexta (stories com o link do WhatsApp, venda).</p>
              <p class="muted"><strong>Por que funciona:</strong> cada post tem um objetivo diferente e todos falam com o Seu Roberto.</p>''',
  pronto=["3 legendas revisadas, cada uma com chamada para ação.","3 artes no Canva.","Calendário com formato, horário e objetivo de cada dia.","Cada post passou pelas 3 perguntas da revisão humana."],
  erros=['<strong>Copiar e colar sem ler:</strong> a IA inventa preço, prêmio e depoimento com confiança.','<strong>Imagem que promete demais:</strong> o produto da foto precisa ser o produto real.','<strong>Todos os posts iguais:</strong> misturem alcance, engajamento e venda.']),
],
STAGES=[
 dict(act="Abertura", t="Retomada relâmpago", min=15, steps=[
  'Quiz de 5 perguntas na aba <a href="#lab">Quiz</a> do laboratório. A turma responde com a mão levantada: A, B ou C.',
  'Na pergunta 3, aproveitem para explicar <span data-t="seg">segmentação</span>, <span data-t="pers">personalização</span> e <span data-t="rec">recomendação</span> com exemplos que a turma conhece (Netflix, Spotify, anúncios no Instagram).',
  "Se mais da metade errar uma pergunta, gastem 3 minutos nela antes de seguir."]),
 dict(act="Atividade 1 · Para Quem Estamos Falando?", t="Sorteio e briefing", min=5, steps=[
  'Sorteiem os clientes na aba <a href="#lab">Clientes</a> e leiam o problema, o público, o tom e a meta.']),
 dict(act="Atividade 1 · Para Quem Estamos Falando?", t="Duelo de prompts", min=20, steps=[
  '<strong>Rodada 1:</strong> escrevam em uma linha, sem ajuda, "crie uma persona para [cliente]" e guardem a resposta.',
  '<strong>Rodada 2:</strong> coloquem a mesma linha no <a href="https://promptcowboy.ai" target="_blank" rel="noopener">Prompt Cowboy</a> e rodem o resultado na IA.',
  '<strong>Rodada 3:</strong> copiem o prompt "Persona" da aba <a href="#lab">Prompts</a> e rodem na IA.',
  "Comparem: qual resposta conhece mais o cliente? O que o prompt bom tinha que o curto não tinha?"]),
 dict(act="Atividade 1 · Para Quem Estamos Falando?", t="Persona final", min=10, steps=[
  "Fiquem com a melhor persona e marquem tudo que a IA inventou e não combina com o cliente. Corrijam.",
  "Deem um nome à persona e escrevam em uma frase o que ela mais quer."]),
 dict(act="Atividade 2 · A Primeira Semana do Cliente", t="Legendas", min=25, steps=[
  'Rodem o prompt "3 legendas" (<span data-t="aida">AIDA</span>, Problema e Solução, curta).',
  "A Redação corta e ajusta cada legenda ao tom do cliente.",
  '!Usem o prompt "Revisar um texto" para a IA criticar a própria legenda.']),
 dict(act="Atividade 2 · A Primeira Semana do Cliente", t="Artes no Canva", min=25, steps=[
  "No Canva: Criar um design > Post para Instagram.",
  'Gerem a imagem na <strong>Mídia Mágica</strong> com o prompt "Imagem" e apliquem num modelo.',
  "Escrevam a chamada curta na arte. Repitam para os 3 posts."]),
 dict(act="Atividade 2 · A Primeira Semana do Cliente", t="Calendário da semana", min=15, steps=[
  'Rodem o prompt "Calendário da semana" e escolham onde entram os 3 posts.',
  "Compartilhem o design do Canva com o professor (Compartilhar > link de visualização)."]),
 dict(act="Fechamento", t="IA não é desculpa", min=25, steps=[
  'Discutam os 3 casos da aba <a href="#lab">Revisão</a>.',
  "Cada grupo passa os próprios posts pelas 3 perguntas da revisão humana e corrige o que for preciso."]),
 dict(act="Fechamento", t="Feira das agências", min=45, steps=[
  "3 minutos por grupo: cliente, persona, os 3 posts e o calendário.",
  "A turma vota: contrataria esta agência?"]),
 dict(act="Fechamento", t="Quem ganhou o feed?", min=20, steps=[
  'Cada grupo diz o formato do melhor post e o professor simula a semana na aba <a href="#lab">Resultados</a>.',
  'Discussão: qual funcionou melhor, e melhor para quê? Gancho para a próxima aula: <span data-t="kpi">KPIs</span>.']),
],
G={
 "seg":["Segmentação","Escolher quem vai ver o anúncio: idade, lugar, interesses."],
 "pers":["Personalização","Mudar a mensagem conforme quem está vendo."],
 "rec":["Recomendação","Sugestão de produto ou conteúdo feita por algoritmo, com base no que você e pessoas parecidas fizeram."],
 "persona":["Persona","Personagem que representa o cliente ideal, com nome, rotina e desejos."],
 "prompt":["Prompt","O pedido que a gente escreve para a IA. Bom prompt tem papel, contexto, tarefa e formato."],
 "copy":["Copywriting","Escrita que leva a pessoa a uma ação."],
 "aida":["AIDA","Atenção, Interesse, Desejo e Ação: a ordem de uma legenda que vende."],
 "kpi":["KPI","Indicador-chave de desempenho: o número que mostra se a campanha atingiu a meta."],
 "alc":["Alcance, engajamento, salvamentos, cliques","Quantos viram, quantos reagiram, quantos guardaram e quantos foram para a loja."],
},
conversa=["Que recomendação de app ou rede social já acertou em cheio o que vocês queriam? E qual errou feio?","No duelo de prompts, o que fez a resposta melhorar?","Em que momento a IA mais ajudou, e em qual mais atrapalhou?","Se o post com mais curtidas não trouxe nenhum cliente, ele funcionou?"],
lab_titulo="Bancada da agência",
lab_intro="Quiz da retomada, sorteio dos clientes, montador de prompts, revisão humana e o simulador de resultados do fechamento. O que a turma faz aqui fica salvo neste navegador.",
lab_html="@lab.html",
lab_js="@lab.js",
)
