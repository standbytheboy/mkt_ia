D = dict(
marco="Persona com IA",
lede='Hoje a turma vira uma agência. Cada grupo recebe um cliente do bairro e, ao final da aula, consegue <strong>descobrir com IA para quem o cliente precisa falar</strong>: uma persona revisada pelo grupo, escolhida depois de um duelo de prompts.',
chips=["Grupos de 3 ou 4","IA de texto","Duelo de prompts","Entrega: persona"],
formato="Grupos de 3 ou 4: cada grupo é uma agência",
roles=[("Atendimento","Conversa com a IA: cola, ajusta e roda os prompts."),("Redação","Guarda as 3 respostas do duelo e escreve a persona final."),("Estratégia","Confere se a persona combina com o problema do cliente.")],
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
],
STAGES=[
 dict(act="Abertura", t="Quiz de retomada", min=15, steps=[
  'Respondam às 5 perguntas do quiz na aba <a href="#lab">Quiz</a> levantando a mão: A, B ou C.',
  'Antes de ver a resposta, digam em voz alta por que escolheram aquela opção.',
  'Na pergunta da Netflix, pensem num exemplo de <span data-t="rec">recomendação</span> que vocês recebem no celular todo dia.']),
 dict(act="Atividade 1 · Para Quem Estamos Falando?", t="Conhecer o cliente", min=5, before=["brief1"], steps=[
  'Abram a aba <a href="#lab">Clientes</a> e encontrem o cliente sorteado para o grupo de vocês.',
  'Leiam juntos o problema, o público, o tom de voz e a meta. Se alguém não entender uma palavra, perguntem agora.']),
 dict(act="Atividade 1 · Para Quem Estamos Falando?", t="Duelo de prompts", min=20, steps=[
  '<strong>Rodada 1:</strong> escrevam numa linha só, sem ajuda: "crie uma persona para [nome do cliente]". Rodem na IA e guardem a resposta.',
  '<strong>Rodada 2:</strong> colem essa mesma linha no <a href="https://promptcowboy.ai" target="_blank" rel="noopener">Prompt Cowboy</a>. Ele devolve um prompt mais completo: rodem esse prompt na IA e guardem a resposta.',
  '<strong>Rodada 3:</strong> copiem o prompt pronto da aba <a href="#lab">Prompts</a>, rodem na IA e guardem a resposta.',
  'Comparem as 3 respostas: qual delas conhece melhor o cliente de vocês? O que o prompt dessa resposta tinha que o da Rodada 1 não tinha?']),
 dict(act="Atividade 1 · Para Quem Estamos Falando?", t="Persona final", min=10, steps=[
  'Escolham a melhor <span data-t="persona">persona</span> das 3 rodadas.',
  'Leiam com atenção e risquem o que a IA inventou e não combina com o cliente (por exemplo, um hábito estranho para o bairro). Corrijam com as palavras de vocês.',
  'Escrevam numa frase o que essa persona mais quer. Exemplo: "o Seu Roberto quer chegar em casa com pão quentinho".']),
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
conversa=["Que recomendação de app ou rede social já acertou em cheio o que vocês queriam? E qual errou feio?","No duelo de prompts, o que fez a resposta melhorar?","Em que momento a IA mais ajudou, e em qual mais atrapalhou?"],
lab_titulo="Bancada da agência",
lab_intro="Quiz da retomada, sorteio dos clientes e o prompt pronto da Rodada 3. O que a turma faz aqui fica salvo neste navegador.",
lab_html="@lab.html",
lab_js="@lab.js",
rub=[
 ["Persona",["Genérica: serviria para qualquer negócio.","Tem nome, idade, rotina, desejos e objeções.","Explica o problema do cliente e já sugere o que dizer para ela."]],
 ["Duelo de prompts",["Fez só uma rodada.","Fez as 3 rodadas e disse qual foi a melhor.","Explicou o que o melhor prompt tinha que o da Rodada 1 não tinha."]],
 ["Senso crítico",["Aceitou tudo o que a IA disse.","Corrigiu pelo menos uma coisa que a IA inventou.","Mostrou o que corrigiu e por quê."]],
 ["Participação",["Uma pessoa fez tudo.","Cada papel fez sua parte.","O grupo respondeu às perguntas da turma com segurança."]],
],
)
