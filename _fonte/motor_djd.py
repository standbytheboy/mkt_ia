#!/usr/bin/env python3
"""Gera aulaNN.html a partir de _fonte/aNN.py e atualiza os cartões da index.html.
Uso: python3 _fonte/gerar.py            (todas as aulas com arquivo aNN.py)
     python3 _fonte/gerar.py 02 03      (só essas)
A Aula 01 foi escrita à mão (aula01.html) e serve de modelo visual."""
import importlib.util, json, re, sys, html
from pathlib import Path
R = Path(__file__).resolve().parent.parent
F = Path(__file__).resolve().parent

AULAS = [  # n, título, atividade 1, atividade 2, frase da bancada
 ("01","Introdução, Mercado e Gêneros","O Jogo dos Sonhos Precisa Vender","O Discurso de 1 Minuto","Bancada de escrita: diagnóstico da Motivação, montador do Elevator Pitch e ensaio de 1 minuto."),
 ("02","Brainstorming, Visão Bruta e Público-Alvo","Doom ou Amnesia?","A Promessa do Jogo e Quem Vai Jogar","Teste dos pilares: cada ideia nova passa ou não pelos pilares do jogo."),
 ("03","Plataformas, Requisitos Iniciais e Documentação","Segurando o Escopo","Onde Roda e Como se Sente","Frase comparativa e adjetivos de sensação para fechar o Marco 2."),
 ("04","Núcleo do Jogo, Jogabilidade e Objetivos","Apertei o Botão e Nada Aconteceu","Game Over Justo e Vontade de Voltar","Dado virtual e tabela de feedback para cada ação do jogador."),
 ("05","Mecânicas Core, Ações e Progressão","Os Verbos do Nosso Jogo","Ensinar sem Escrever","Tabela de verbos e roteiro do tutorial em 4 telas."),
 ("06","Sistemas Secundários, Interfaces e Jornada","Os Primeiros 15 Minutos","A Tela que Ninguém Entendia","Linha do tempo dos primeiros 15 minutos e esboço de interface."),
 ("07","Estrutura Narrativa e Mundo Fictício","O Jogo Sem História","Um Lugar que Respira","Curva de ritmo da história, momento a momento."),
 ("08","Criação de Personagens e Motivações","O Herói Sem Graça","O Vilão que Acha que Está Certo","Ficha de desejo e necessidade do herói e do vilão."),
 ("09","Imersão, Emoção e Integração","O Ativista que Derruba Árvores","Abrir ou Não Abrir a Porta","Votação de dilema com as duas consequências lado a lado."),
 ("10","Estética Visual, Moodboard e Personagens","Cada Artista Imagina um Jogo","O Herói em Movimento","Paleta do jogo em hexadecimal, pronta para o GDD."),
 ("11","Design de Cenários e Objetos","O Labirinto Genérico","Essa Porta Abre?","Jogo das cores: o que é interativo e o que é cenário."),
 ("12","Paisagem Sonora, Trilha e Efeitos","A Luta que Não Emociona","O Combate que Flutua","Metrônomo de BPM para sentir o ritmo de cada momento."),
 ("13","Tecnologia, Equipe e Etapas de Produção","O Escopo Estourou","Quatro Pessoas, Oito Cargos","Calculadora de cronograma com folga de 15 a 20%."),
 ("14","Lojas, Distribuição e Monetização","O Segundo Mês","Lucrativo e Justo","Roadmap pós-lançamento e detector de pay-to-win."),
 ("15","Polimento, Qualidade e Apresentação do GDD (Pitch)","Caça às Contradições","A Banca","Checklist de contradições e cronômetro do pitch de 5 minutos."),
]
MODS = [("1","Concepção, Mercado e Visão Geral"),("2","Gameplay, Mecânicas e Experiência do Usuário"),("3","Narrativa, Enredo e Mundo Fictício"),("4","Arte, Som e Estética"),("5","Escopo, Planejamento, Produção e Validação")]
TITLE = {a[0]: a[1] for a in AULAS}

SUN = '<svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg><svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>'
ROLES = [("Direção","Lê os passos em voz alta e garante que todos falem."),("Redação","Digita no GDD o que o grupo decidiu, não o que ela acha."),("Tempo","Controla o cronômetro e avisa quando faltarem 5 minutos."),("Porta-voz","Apresenta para a turma. Em estúdios de 3, a Direção acumula o Tempo.")]

def li(items): return "".join(f"<li>{x}</li>" for x in items)

def act_html(i, a):
    ex = ""
    if a.get("exemplo"):
        ex = f'''
          <details class="exdet">
            <summary>No exemplo: Colheita Maldita</summary>
            <div>
              <p class="note">É um modelo de como a resposta pode ficar, não um gabarito. O jogo de vocês é outro.</p>
              {a["exemplo"]}
            </div>
          </details>'''
    extra = a.get("extra", "")
    return f'''
      <div class="grid2">
        <div class="brief">
          <div class="act-h"><p class="eyebrow">Atividade {i} · Bloco {i} · {a["min"]} min</p></div>
          <h3>{a["titulo"]}</h3>
          <blockquote>{a["situacao"]}</blockquote>{extra}{ex}
        </div>
        <div class="side">
          <div class="box yours">
            <h3>No GDD</h3>
            <p>{a["gdd"]}</p>
          </div>
          <div class="box">
            <h3>Pronto quando</h3>
            <ul class="tight">{li(a["pronto"])}</ul>
          </div>
          <div class="box">
            <h3>Erros comuns</h3>
            <ul class="tight">{li(a["erros"])}</ul>
          </div>
        </div>
      </div>'''

def steps_count(D):
    return sum(1 for s in D["STAGES"] for st in s["steps"] if not st.startswith("!"))

def page(D):
    n = D["n"]; ni = int(n); mod = (ni - 1) // 3 + 1
    prev = f'<a class="prev" href="aula{ni-1:02d}.html"><small>← Aula anterior · Aula {ni-1:02d}</small><strong>{TITLE[f"{ni-1:02d}"]}</strong></a>' if ni > 1 else '<a class="prev" href="./"><small>← Voltar</small><strong>Todas as aulas</strong></a>'
    if ni < 15:
        nn = f"{ni+1:02d}"
        exists = (R / f"aula{nn}.html").exists() or (F / f"a{nn}.py").exists()
        nxt = (f'<a class="next" href="aula{nn}.html"><small>Próxima aula → · Aula {nn}</small><strong>{TITLE[nn]}</strong></a>' if exists
               else f'<span class="next off"><small>Próxima aula → · Aula {nn}</small><strong>{TITLE[nn]}</strong></span>')
    else:
        nxt = '<a class="next" href="./"><small>Fim do curso →</small><strong>Todas as aulas</strong></a>'
    chips = "".join(f'<span class="chip">{c}</span>' for c in D["chips"])
    roles = "".join(f'<div class="role"><strong>{r}</strong><p>{t}</p></div>' for r, t in D.get("roles", ROLES))
    fmt_notes = li(D.get("formato_notas", ["Os papéis trocam a cada aula: todo mundo passa por todos.", 'Passos com o selo <span class="xtra">Desafio extra</span> são opcionais: façam se sobrar tempo.']))
    acts = "".join(act_html(i + 1, a) for i, a in enumerate(D["acts"]))
    talk = li(D["conversa"])
    cfg = json.dumps({"n": n, "G": D["G"], "STAGES": D["STAGES"]}, ensure_ascii=False, indent=0)
    return f'''<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" type="image/png" href="img/logo.png">
<link rel="apple-touch-icon" href="img/logo-180.png">
<title>{TITLE[n]}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=Manrope:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap">
<script>try{{var t=localStorage.getItem("site_theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}}catch(e){{}}</script>
<link rel="stylesheet" href="assets/aula.css">
</head>
<body>
<!-- Página gerada por _fonte/gerar.py a partir de _fonte/a{n}.py: edite a fonte, não este arquivo. -->
<header class="snav"><div class="in"><a class="brand" href="./"><img src="img/logo.png" alt="" width="32" height="32"><span>Design de Jogos Digitais</span></a><nav class="lk" aria-label="Site"><a href="./#modulo-{mod}">Aulas</a><a href="biblioteca.html">Biblioteca</a></nav><span class="crumb">Módulo {mod} · Aula {n}</span><button type="button" class="themebtn" id="themeBtn" aria-label="Alternar entre modo claro e escuro" title="Modo claro ou escuro">{SUN}</button></div></header>
<div class="bar" role="region" aria-label="Cronômetro e progresso">
  <div class="bar-in">
    <div class="timer">
      <span class="clock" id="clock">--:--</span>
      <span class="lbl" id="clockLbl">Nenhuma etapa em andamento</span>
      <button class="btn sm" id="tPause" hidden>Pausar</button>
      <button class="btn sm" id="tReset" hidden>Zerar</button>
    </div>
    <div class="prog"><div class="track"><div class="fill" id="progFill"></div></div><span id="progTxt">0/0</span></div>
  </div>
</div>

<div class="wrap">
  <header class="top">
    <p class="eyebrow">Design de Jogos Digitais · Módulo {mod} · Aula {n} · {D["marco"]}</p>
    <h1>{TITLE[n]}</h1>
    <p class="lede">{D["lede"]}</p>
    <p class="muted" style="font-size:.88rem">Palavras sublinhadas com pontilhado têm explicação: toque nelas. A lista completa fica no fim da página.</p>
    <div class="chips">{chips}</div>
    <p class="biblink">O GDD é escrito no Notion. Esta página guia a aula e o <a href="#lab">laboratório</a> ajuda a pensar e escrever: depois é só copiar e colar. Ferramentas e referências: <a class="ext" href="biblioteca.html?aula={ni}">Biblioteca, com os links desta aula</a></p>
    <aside class="format" aria-labelledby="h-fmt">
      <div><p class="eyebrow">Formato</p><h3 id="h-fmt">{D.get("formato", "Estúdios de 3 ou 4 pessoas, os mesmos da Aula 01")}</h3></div>
      <div class="roles">{roles}</div>
      <ul class="tight">{fmt_notes}</ul>
    </aside>
  </header>

  <section aria-labelledby="h-brief">
    <p class="eyebrow sec-eb">01 · O pedido</p><h2 id="h-brief">As duas atividades de hoje</h2>
    <div class="acts">{acts}
    </div>
  </section>

  <section aria-labelledby="h-steps">
    <div>
      <p class="eyebrow sec-eb">02 · Execução</p><h2 id="h-steps">Passo a passo</h2>
      <p class="muted">A Direção lê cada etapa em voz alta e o Tempo inicia o cronômetro. Marquem os passos ao concluir: o progresso fica salvo neste navegador.</p>
    </div>
    <div class="stages" id="stages"></div>
  </section>

  <section aria-labelledby="h-lab" id="lab">
    <div>
      <p class="eyebrow sec-eb">03 · Laboratório</p><h2 id="h-lab">{D["lab_titulo"]}</h2>
      <p class="muted">{D["lab_intro"]}</p>
    </div>
{D["lab_html"]}
  </section>

  <section aria-labelledby="h-rub">
    <div>
      <p class="eyebrow sec-eb">04 · Autoavaliação</p><h2 id="h-rub">Rubrica do estúdio</h2>
      <p class="muted">O estúdio clica no nível que descreve a entrega em cada critério. O professor usa a mesma tabela na correção do Marco.</p>
    </div>
    <div class="tablewrap"><table id="rubric"><thead><tr><th>Critério</th><th>Em construção</th><th>Pronto</th><th>Além</th></tr></thead><tbody></tbody></table></div>
    <div class="verdict" id="verdict"></div>
  </section>

  <section aria-labelledby="h-talk">
    <div><p class="eyebrow sec-eb">05 · Fechamento</p><h2 id="h-talk">Conversa com a turma</h2></div>
    <div class="talk"><ol>{talk}</ol></div>
  </section>

  <section aria-labelledby="h-gloss" class="glosssec">
    <details class="glossbox" id="glossbox">
      <summary><span><h2 id="h-gloss">Termos desta aula</h2><span class="muted">Explicação rápida das palavras técnicas usadas nesta página. Clique para abrir.</span></span></summary>
      <dl class="gloss" id="gloss"></dl>
    </details>
  </section>
</div>
<footer class="sfoot"><div class="in"><nav class="pn" aria-label="Outras aulas">{prev}{nxt}</nav><div class="bottom"><p>Design de Jogos Digitais · SENAI. O GDD fica no Notion; o progresso desta página fica salvo só no navegador de quem está usando.</p><nav aria-label="Rodapé"><a href="./#modulo-{mod}">Aulas</a><a href="biblioteca.html">Biblioteca</a></nav></div></div></footer>
<div id="pop" role="tooltip" hidden></div>
<script src="assets/aula.js"></script>
<script>
(function(){{
const {{T,$,store,copy,checks,words,esc}}=DJD;
DJD.init({cfg});
{D["lab_js"]}
DJD.terms();
}})();
</script>
<script src="projetor.js" defer></script>
</body>
</html>
'''

def load(n):
    p = F / f"a{n}.py"
    spec = importlib.util.spec_from_file_location(f"a{n}", p); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    D = m.D; D["n"] = n
    for k in ("lab_html", "lab_js"):
        if isinstance(D.get(k), str) and D[k].startswith("@"):
            D[k] = (F / D[k][1:]).read_text()
    return D

def steps_from_html(n):
    s = (R / f"aula{n}.html").read_text()
    m = re.search(r"STAGES:\[(.*?)\n\]\}\);", s, re.S)
    if not m: return None
    # conta strings de passo que não começam com '!'
    body = m.group(1)
    steps = re.findall(r"^\s*'(!?)", body, re.M)
    return sum(1 for x in steps if x != "!")

ARROW = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
def index(counts):
    p = R / "index.html"; s = p.read_text()
    for mi, (mn, _) in enumerate(MODS):
        cards = []
        for num, title, a1, a2, lab in AULAS[mi*3: mi*3+3]:
            tags = '<span class="tags"><span class="tag">Em estúdio</span><span class="tag">2 atividades</span>'
            if num in counts:
                cards.append(f'<a class="lesson" href="aula{num}.html" data-n="{num}" data-steps="{counts[num]}"><span class="num">{num}</span><span class="lbody"><h3>{title}</h3><p>{a1} · {a2}. {lab}</p>{tags}<span class="tag prog" hidden></span></span><span class="go">Abrir a aula {ARROW}</span></span></a>')
            else:
                cards.append(f'<div class="lesson soon" aria-label="Aula {num}, página em preparação"><span class="num">{num}</span><span class="lbody"><h3>{title}</h3><p>{a1} · {a2}. {lab}</p>{tags}</span><span class="go muted">Página em preparação</span></span></div>')
        s = re.sub(rf'(<section class="sec" id="modulo-{mn}".*?<div class="lessons">).*?(</div>\n  </section>)', lambda m: m.group(1) + "".join(cards) + m.group(2), s, count=1, flags=re.S)
    p.write_text(s)

if __name__ == "__main__":
    want = sys.argv[1:] or sorted(p.stem[1:] for p in F.glob("a[0-9][0-9].py"))
    for n in want:
        D = load(n); (R / f"aula{n}.html").write_text(page(D)); print("aula", n, steps_count(D), "passos")
    counts = {}
    for num, *_ in AULAS:
        if (F / f"a{num}.py").exists(): counts[num] = steps_count(load(num))
        elif (R / f"aula{num}.html").exists(): counts[num] = steps_from_html(num)
    index(counts); print("index", counts)
