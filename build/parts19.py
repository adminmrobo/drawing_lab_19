# -*- coding: utf-8 -*-
"""페이지 조각. 18편의 틀을 19편에 맞게 옮긴 것."""
import json, os, html, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from meta19 import CH, COLOR, ABBR, K as _K, EDGES as KG_EDGES, REFS, FLOW, FILES
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VER = "v1.0"
DATE = "2026-12-30"
SITE = "https://adminmrobo.github.io/drawing_lab_19/"
PREV_SITE = "https://adminmrobo.github.io/drawing_lab_18/"
REPO = "https://github.com/adminmrobo/drawing_lab_19"
AUTHOR_URL = "https://adminmrobo.github.io/who_am_i/who_am_i.html"
CHARREPO = "https://github.com/adminmrobo/fruitfly-lab-expressions"
SERIES = "구조 먼저 그리기 연구실 19 · 격투·전투 편"
E = html.escape
KG = [(i, t, ko, en, FILES[n], "#s%d" % st if isinstance(st, int) else "#" + st, d) for i, t, ko, en, n, st, d in _K]
JOBS = {}
for _f in ("jobs_01.jsonl", "jobs_02.jsonl", "jobs_03.jsonl", "jobs_04.jsonl", "jobs_05.jsonl", "jobs_06.jsonl", "jobs_07.jsonl", "jobs_08.jsonl", "jobs_09.jsonl", "jobs_10.jsonl", "jobs_11.jsonl", "jobs_12.jsonl"):
    for _l in open(os.path.join(ROOT, "docs", "gpt_jobs", _f), encoding="utf-8"):
        if _l.strip():
            _j = json.loads(_l); JOBS.setdefault(_j["key"], _j)
JOBS["cam_flying_low"] = JOBS["cam_flying_low_r"]  # 새 체형으로 다시 만든 그림을 쓴다
JOBS["pr_moment"]["alt"] = "커다란 모래시계 앞에서 주먹을 당긴 모아와 팔짱을 낀 X2, 깃발을 든 초파리"

def face(k, e="e13", pre="", cls=""):
    n = CH[k][0]
    return f'<img src="{pre}assets/chars/{k}_{e}.webp" alt="{E(n)}" width="96" height="96" loading="lazy"{(" class=%s" % cls) if cls else ""}>'

def has_img(key):
    return os.path.exists(os.path.join(ROOT, "assets", "img", key + ".webp"))

def img_wh(key):
    from PIL import Image
    return Image.open(os.path.join(ROOT, "assets", "img", key + ".webp")).size
def img_h(key):
    return img_wh(key)[1]

def art(key, alt, ar="16/9", cap=None, pre="", cls=""):
    ch = f"<figcaption>{E(cap)}</figcaption>" if cap else ""
    if has_img(key):
        w, h = img_wh(key)
        return f'<figure class="art {cls}" data-img="{key}"><img src="{pre}assets/img/{key}.webp" alt="{E(alt)}" width="{w}" height="{h}" loading="lazy" decoding="async">{ch}</figure>'
    return f'<figure class="art {cls}" data-img="{key}"><div class="ph-art" style="--ar:{ar}" role="img" aria-label="{E(alt)}"><b>그림 준비 중</b><span>{E(alt)}</span></div>{ch}</figure>'

def head(title, desc, og, path, pre=""):
    return f"""<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<meta property="og:type" content="article"><meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}">
<meta property="og:image" content="{SITE}assets/og/{og}"><meta property="og:url" content="{SITE}{path}"><meta name="twitter:card" content="summary_large_image">
<meta name="author" content="안상선"><meta name="ahnboat:skill" content="ai-lab-explainer-plain 1.6">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{pre}assets/lab.css">
</head>
<body data-root="{pre}">
<div id="prog"></div>
"""

def nav(links, pre=""):
    a = "".join(f'<a href="{h}">{E(t)}</a>' for h, t in links)
    return f'<nav class="top"><div class="row"><a class="logo" href="{pre}index.html">구조 먼저 그리기 <i>· 격투·전투 편</i></a><div class="links">{a}</div></div></nav>\n'

def cover(key, cap, pre=""):
    return f'<div class="cover"><div class="frame" data-img="{key}"><img class="art" src="{pre}assets/img/{key}.webp" alt="{E(cap)}" width="1600" height="900" fetchpriority="high" decoding="async"></div></div>\n'

def three(a, b, c, abbr):
    dl = "".join(f"<dt>{E(x)}</dt><dd>{E(y)}</dd>" for x, y in abbr)
    return f"""<div class="three"><h2>처음 오신 분께 — 세 줄 요약</h2><ul>
<li><b>무엇을</b>: {E(a)}</li><li><b>왜 알아야 하나</b>: {E(b)}</li><li><b>어디에 쓰나</b>: {E(c)}</li></ul>
<p>그림 실력·코드·수식을 몰라도 됩니다. 실험을 눌러 보며 따라오세요.</p>
<details class="abbr"><summary>낱말·약어 풀이 (펼치기)</summary><dl>{dl}</dl></details></div>\n"""

def talk(lines, pre=""):
    out = []
    for k, e, t in lines:
        side = " r" if k in ("moa", "sia", "haru", "teacher") else ""
        out.append(f'<div class="line{side}">{face(k, e, pre)}<div class="bub"><b style="color:var(--c-{COLOR[k]})">{E(CH[k][0])}</b>{E(t)}</div></div>')
    return '<div class="talk">' + "".join(out) + "</div>"

def quiz(q, opts, ans, ok, no):
    b = "".join(f'<button type="button">{E(o)}</button>' for o in opts)
    return f'<div class="quiz" data-ans="{ans}"><div class="qq">확인 퀴즈 — {E(q)}</div><div class="opts">{b}</div><div class="fb" aria-live="polite"></div><span class="qok" hidden>{E(ok)}</span><span class="qno" hidden>{E(no)}</span></div>'

def panel(no, i, p):
    return (f'<div class="panel"><div class="ph"><b>실험 {no}-{i}</b><small>{E(p["note"])}</small></div>'
            f'<div id="pp-{p["key"]}" data-panel="{p["key"]}"></div><div class="ctrl">{p["ctrl"]}</div><div class="readout" aria-live="polite"></div></div>')

def mathbox(m):
    tries = "".join(f"<div>{E(t)}</div>" for t in m["tries"])
    pcs = "".join(f"<tr><td class='m'>{E(a)}</td><td>{E(b)}</td></tr>" for a, b in m["pieces"])
    return f"""<div class="box mathbox"><h4>수식이 어려운 조수가 대신 묻습니다</h4>
<div class="q">{face('haru','e04')}<div><b>조수</b> {E(m['ask'])}</div></div>
<div class="easy"><b>말로 하면</b> — {E(m['words'])}</div>
<div class="try"><b>숫자로 한 번 해 보기</b>{tries}</div>
<p><b>학교 수학으로 보면</b> — {E(m['school'])}</p>
<div class="fx">{E(m['formula'])}</div>
<table><thead><tr><th>식 조각</th><th>뜻</th></tr></thead><tbody>{pcs}</tbody></table>
<div class="q">{face('haru','e16')}<div><b>조수</b> {E(m['comment'])}</div></div></div>"""

def kg_block(page, pages):
    nodes = [dict(id="lab:" + i, type=t, label=dict(ko=ko, en=en), page=p, anchor=a, definition=dict(ko=d), source="lab:work/structure_first_drawing_19")
             for i, t, ko, en, p, a, d in KG if p in pages]
    ids = {n["id"] for n in nodes}
    edges = [dict(s="lab:" + s, p=p, o="lab:" + o) for s, p, o in KG_EDGES if "lab:" + s in ids and "lab:" + o in ids]
    raw = dict(version="1.3", page=page, series=SERIES, nodes=nodes, edges=edges)
    ld = {"@context": {"@vocab": "urn:lab:", "skos": "http://www.w3.org/2004/02/skos/core#", "schema": "https://schema.org/"},
          "@graph": [{"@id": "urn:" + n["id"], "@type": n["type"], "skos:prefLabel": [{"@value": n["label"]["ko"], "@language": "ko"}, {"@value": n["label"]["en"], "@language": "en"}],
                      "skos:definition": n["definition"]["ko"], "schema:url": SITE + n["page"] + n["anchor"]} for n in nodes]}
    meta = dict(title=page, series=SERIES, creator=[dict(name="안상선", role="author", affiliation="(주)M-Robo")], date=DATE, version=VER, license="캐릭터·그림 무단 사용 금지")
    J = lambda o: json.dumps(o, ensure_ascii=False).replace("</", "<\\/")
    return f"""<section id="kg"><div class="wrap"><h2>지식 색인 — 이 페이지의 낱말 찾기</h2>
<p class="muted">이 페이지에 나온 개념·방법·비유·쓰임을 모았습니다. 검색하고, "설명 보러 가기"로 본문에 돌아갑니다.</p><div id="kg-mount"></div></div></section>
<section id="export"><div class="wrap"><h2>온톨로지·서지 꾸러미 내려받기</h2>
<p class="muted">지식 색인을 출처와 함께 파일로 내려받습니다. 서지 관리는 BibTeX·RIS, 온톨로지 편집은 Turtle, 그래프 도구는 CSV, 여러 페이지 합치기는 kg.json입니다.</p><div id="export-mount"></div></div></section>
<script type="application/json" id="kg-raw">{J(raw)}</script>
<script type="application/ld+json" id="kg-ld">{J(ld)}</script>
<script type="application/json" id="refs-csl">{J(REFS)}</script>
<script type="application/json" id="page-meta">{J(meta)}</script>
"""

GUIDE = """<details class="code howto"><summary>영어 프롬프트가 낯설다면 — 줄마다 무엇을 적었나</summary><div class="tbl"><table><thead><tr><th>줄의 첫머리</th><th>우리말로 하면</th><th>내 그림에 쓸 때</th></tr></thead><tbody>
<tr><td>Illustration, …</td><td>그림의 모양. wide는 가로, vertical은 세로</td><td>원하는 비율로 바꿉니다</td></tr>
<tr><td>Art style: …</td><td>화풍. 선, 색 칠하는 방법, 몸의 비율</td><td>좋아하는 화풍의 특징을 적습니다</td></tr>
<tr><td>Match the attached …</td><td>붙인 참고 그림과 얼굴·머리·옷을 똑같이</td><td>그대로 둡니다</td></tr>
<tr><td>Character: …</td><td>누구인가. 머리 모양, 눈 색, 옷</td><td>내 캐릭터의 고정값으로 바꿉니다</td></tr>
<tr><td><b>Scene: …</b></td><td><b>이 장에서 배운 자세나 구도가 들어 있는 줄</b></td><td><b>A와 B를 견줄 때 여기를 먼저 봅니다</b></td></tr>
<tr><td>… background</td><td>배경</td><td>장면에 맞게 바꿉니다</td></tr>
<tr><td>All … are adults …</td><td>어른의 얼굴과 몸 비율, 그림의 수위</td><td>나이만 내 캐릭터에 맞춥니다</td></tr>
<tr><td>Not resembling …</td><td>실제 인물이나 유명 캐릭터와 닮지 않게, 글자 없이</td><td>그대로 둡니다</td></tr></tbody></table></div><p class="hint">B는 'Change only:' 뒤에 적힌 한 가지만 바꾸라는 뜻입니다. 상자마다 '한글 프롬프트 보기'를 두었습니다. 이 페이지의 그림은 영어 문장으로 만들었습니다. 한글로도 45장을 모두 만들어 견주어 보았고, 배우는 원리가 대부분 똑같이 나왔습니다(<a href="KOEN">결과 보기</a>).</p></details>"""
