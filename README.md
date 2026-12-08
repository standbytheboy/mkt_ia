# Marketing Digital com IA · aulas interativas

Site estático das aulas do curso de Aperfeiçoamento Profissional Marketing Digital com Inteligência Artificial (SENAI, 30h). Mesmo layout dos sites de Desenho 2D para Jogos e Design de Jogos Digitais, com paleta azul para diferenciar os cursos. O roteiro do professor fica no Notion (Matérias › Marketing Digital com IA).

## Estrutura

| Arquivo | Para que serve |
|---|---|
| `index.html` | Página inicial com as aulas que já têm página |
| `aulaNN.html` | Uma página por aula: atividades, passo a passo com cronômetro, bancada, rubrica, conversa e glossário |
| `assets/aula.css`, `assets/aula.js` | Estilo e motor comum das aulas (vieram do site de Design de Jogos; a paleta azul fica no fim do CSS e a rubrica no `RUB` do JS) |
| `assets/index.css` | Estilo da página inicial |
| `projetor.js` | Modo projetor do cronômetro (botão Projetor, clique no relógio ou tecla P) |
| `_fonte/` | Fontes das aulas e o gerador (não vai para o ar) |

## Gerar uma aula

```bash
python3 _fonte/gerar.py 02
```

Cria `aula02.html` a partir de `_fonte/a02.py` (conteúdo), `_fonte/lab.html` e `_fonte/lab.js` (bancada). O gerador usa o motor de páginas do site de Design de Jogos (`_fonte/motor_djd.py`) e troca os textos daquele curso pelos deste. Para uma aula nova, crie `_fonte/aNN.py`, acrescente o título em `TITULOS` no `gerar.py` e o cartão na `index.html`.

## Aulas

| Aula | Página | O que acontece |
|---|---|---|
| 02 | [Agência Relâmpago](aula02.html) | Cada grupo vira uma agência, recebe um cliente do bairro e entrega persona, 3 posts no Canva e o calendário da semana, com duelo de prompts (incluindo o Prompt Cowboy) e revisão humana |

## Publicar

Worker de assets estáticos na Cloudflare (`wrangler.jsonc`), como os outros cursos. Não há build: qualquer servidor estático serve a pasta. O que está em `.assetsignore` não vai para o ar.
