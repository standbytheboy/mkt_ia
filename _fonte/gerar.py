#!/usr/bin/env python3
"""Gera aulaNN.html a partir de _fonte/aNN.py.
Uso: python3 _fonte/gerar.py 02
Usa o motor de páginas do site de Design de Jogos (motor_djd.py) e troca os textos daquele curso pelos deste."""
import sys, re, json
from pathlib import Path
F=Path(__file__).resolve().parent; R=F.parent
sys.path.insert(0,str(F)); import motor_djd as m
m.F=F; m.R=R
TITULOS={'02':'Agência Relâmpago','03':'Caminho do Lead'}
m.TITLE.update(TITULOS)
BIB={
 '02':'As legendas saem da IA de texto do laboratório e os posts são montados no Canva (conta educacional). A <a href="#lab">bancada</a> tem o quiz, o sorteio dos clientes, os prompts prontos, a revisão humana e o simulador de resultados.',
 '03':'A aula segue os slides de Inbound marketing e AIDA. A <a href="#lab">bancada</a> tem o jogo do funil, o montador de prompts das personas, o jogo AIDA, o avaliador das estratégias e o texto pronto para entregar no Google Sala de Aula.'}
EXEMPLO={'02':'Padaria Pão da Vila','03':'Padaria Pão da Vila'}
TROCAS=[
 (r'<link rel="icon"[^>]*>\n',''),(r'<link rel="apple-touch-icon"[^>]*>\n',''),
 (r'<a class="brand" href="./"><img[^>]*><span>Design de Jogos Digitais</span></a><nav class="lk" aria-label="Site">.*?</nav><span class="crumb">[^<]*</span>',
  lambda n:f'<a class="brand" href="./"><span>Marketing Digital com IA</span></a><nav class="lk" aria-label="Site"><a href="./">Aulas</a></nav><span class="crumb">Aula {n}</span>'),
 (r'Design de Jogos Digitais · Módulo \d · Aula (\d\d) · ',lambda n:f'Marketing Digital com IA · Aula {n} · '),
 (r'<p class="biblink">.*?</p>',lambda n:f'<p class="biblink">{BIB[n]}</p>'),
 (r'<h3>No GDD</h3>','<h3>Entrega</h3>'),
 (r'No exemplo: Colheita Maldita',lambda n:f'No exemplo: {EXEMPLO[n]}'),
 (r'O jogo de vocês é outro\.','O cliente de vocês é outro.'),
 (r'O professor usa a mesma tabela na correção do Marco\.','O professor usa a mesma tabela na correção da campanha.'),
 (r'Rubrica do estúdio','Rubrica do grupo'),(r'O estúdio clica no nível','O grupo clica no nível'),
 (r'<nav class="pn".*?</nav>',lambda n:'<nav class="pn" aria-label="Outras aulas"><a class="prev" href="./"><small>← Voltar</small><strong>Todas as aulas</strong></a></nav>'),
 (r'<p>Design de Jogos Digitais · SENAI\. O GDD fica no Notion;','<p>Marketing Digital com IA · SENAI. A campanha fica no Canva;'),
 (r'<nav aria-label="Rodapé">.*?</nav>','<nav aria-label="Rodapé"><a href="./">Aulas</a></nav>'),
]
for n in sys.argv[1:] or sorted(p.stem[1:] for p in F.glob('a[0-9][0-9].py')):
    h=m.page(m.load(n))
    for a,b in TROCAS:
        if not re.search(a,h,re.S): print('aviso: sem trecho',a[:40])
        h=re.sub(a,(lambda mm,b=b:b(n)) if callable(b) else (lambda mm,b=b:b),h,flags=re.S)
    rub=m.load(n).get('rub')
    if rub: h=h.replace('<script src="assets/aula.js"></script>','<script>window.RUB_AULA='+json.dumps([[a]+b for a,b in rub],ensure_ascii=False)+';</script>\n<script src="assets/aula.js"></script>',1)
    h=h.replace('Página gerada por _fonte/gerar.py a partir de','Página gerada por _fonte/gerar.py a partir de')
    (R/f'aula{n}.html').write_text(h); print('aula',n,m.steps_count(m.load(n)),'passos')
