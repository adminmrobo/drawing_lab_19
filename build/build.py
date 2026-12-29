# -*- coding: utf-8 -*-
"""구조 먼저 그리기 연구실 19 · 격투·전투 편 — 페이지 빌드"""
from parts19 import *
from parts19 import _K
from content19 import PARTS, T
REFDL = [("haru_shorts_sheet.png", "하루"), ("sia_shorts_sheet.png", "시아"), ("x2_male.png", "X2")]
REFKO = {"out:ref_x2_male": "X2 기준 그림", "refs/haru_shorts_sheet.png": "하루 반바지 시트", "refs/sia_shorts_sheet.png": "시아 반바지 시트"}
GUIDE19 = """<details class="code howto"><summary>영어 프롬프트가 낯설다면 — 줄마다 무엇을 적었나</summary><div class="tbl"><table><thead><tr><th>줄의 첫머리</th><th>우리말로 하면</th></tr></thead><tbody>
<tr><td>Art style: …</td><td>연필선 화풍. 힘이 실린 곳은 진하게, 끝은 옅게</td></tr>
<tr><td>Match the attached …</td><td>붙인 참고 그림과 얼굴·머리·옷을 똑같이</td></tr>
<tr><td>Character 1, 2: …</td><td>두 사람의 머리 모양, 눈, 옷, 체격</td></tr>
<tr><td><b>Scene: …</b></td><td><b>이 장에서 배운 자세와 거리가 들어 있는 줄</b></td></tr>
<tr><td>Muscles …</td><td>어느 근육의 선을 진하게 그릴지</td></tr>
<tr><td>Exactly two people …</td><td>사람 수와 팔다리 수. 두 사람이 붙는 그림에서 꼭 적습니다</td></tr>
<tr><td><b>Change only: …</b></td><td><b>B에서 바꾸는 한 가지</b></td></tr></tbody></table></div></details>"""
def muscle(t):
    return f'<div class="muscle"><b>일하는 근육</b><p>{t}</p></div>'
def step(P, i, s):
    why = "".join(f"<li><b>{h}</b> {E(t)}</li>" for h, t in zip(("무엇이 문제인가", "그냥 하면 막히는 곳", "이렇게 푼다"), s["why"]))
    see = "".join(f"<li><b>{E(a)}</b> — {E(b)}</li>" for a, b in s["see"])
    J = JOBS[s["key"] + "_a"]; q, a = s["ai"]
    return f"""<section class="room" id="{s['id']}"><div class="wrap"><div class="roomno">{P['no']}장 · {i}단계</div><h2>{E(s['title'])}</h2><p class="muted">{E(s['sub'])}</p>
<p><span class="chip">방법: {E(s['how'])}</span><span class="chip">일상: {E(s['day'])}</span></p>
{art(s['key'] + '_a', J['alt'], "16/9", J['alt'])}
<div class="{'pair' if s.get('math') else ''}"><div class="box"><h4>왜 이렇게 하나</h4><ul class="whyl">{why}</ul><div class="easy"><b>쉽게 말하면</b> — {E(s['easy'])}</div></div>{mathbox(s['math']) if s.get('math') else ''}</div>
<div class="pair"><div class="box"><h4>일상으로 치면</h4><p>{E(s['daily'])}</p></div><div class="box"><h4>그림 현장에서는</h4><p>{E(s['field'])}</p></div></div>
{talk(s['talk'])}{panel(P['no'], i, s['panel'])}
<ol class="solve">{''.join(f'<li>{E(x)}</li>' for x in s['solve'])}</ol>
{muscle(s['muscle'])}
<div class="box"><h4>위 그림에서 찾아보기</h4><ul>{see}</ul></div>
<div class="box"><h4>AI 결과, 그대로 써도 될까?</h4><p>{E(q)}</p><details><summary>답 보기</summary><p>{E(a)}</p></details></div>
<div class="limit"><b>주의할 점</b> — {E(s['limit'])}</div>
{quiz(*s['quiz'])}</div></section>
"""
def make(P):
    dl = " · ".join(f'<a href="assets/refs/{f}" download>{n} 참고 그림</a>' for f, n in REFDL if n == "X2" or n == {1: "하루", 2: "시아"}[P["no"]])
    o = f"""<section class="room" id="make"><div class="wrap"><div class="roomno">{P['no']}장 · 직접 만들기</div><h2>프롬프트로 직접 만들어 보기</h2>
<div class="box"><p><b>A</b>는 위 단계의 그림을 실제로 만든 프롬프트이고, <b>B</b>는 원리 하나만 바꾼 비교용입니다.</p><ol><li>새 대화에 참고 그림을 올리고 A를 넣습니다.</li><li>나온 A 그림을 맨 앞에 붙이고 B를 넣습니다.</li><li>두 그림을 나란히 놓고 확인할 것을 봅니다. 결과는 매번 다릅니다.</li></ol><p class="hint">내려받기: {dl}</p></div>{GUIDE19}"""
    for i, s in enumerate(P["steps"], 1):
        A, B, b = JOBS[s["key"] + "_a"], JOBS[s["key"] + "_b"], s["B"]
        at = " · ".join(REFKO[r] for r in A["refs"])
        def bx(t, att, j): return f'<div class="promptbox"><b>{E(t)}</b><p class="hint">첨부: {E(att)}</p><details><summary>프롬프트 펼치기</summary><pre>{E(j["prompt"])}</pre></details><button type="button" class="btn copy">복사하기</button></div>'
        o += f"""<div class="failcard" id="make{i}"><h3>실습 {i} · {E(s['title'])}</h3><p>연결된 원리: <a href="#{s['id']}">{i}단계로 가기</a></p>
<div class="pair"><div>{art(s['key'] + '_a', A['alt'], '16/9', 'A 결과')}{bx('A — 이 페이지 그림을 만든 프롬프트', at, A)}</div><div>{art(s['key'] + '_b', b['alt'], '16/9', 'B 결과')}{bx('B — ' + b['ko'], 'A 결과 그림 · ' + at, B)}</div></div>
<h4>결과에서 확인할 것</h4><ol>{''.join(f'<li><a href="#{s["id"]}">{E(c)}</a></li>' for c in b['chk'])}</ol><p class="res"><b>실제 결과</b> — {E(b['res'])}</p></div>"""
    return o + "</div></section>"
def judge(J):
    rows = "".join(f"<tr><td>{E(it)}</td><td>{J['a'][1][k]}</td><td>{J['b'][1][k]}</td></tr>" for k, it in enumerate(J["items"]))
    return f"""<section class="room" id="judge"><div class="wrap"><div class="roomno">쉬는 시간 · 채점</div><h2>{E(J['title'])}</h2>{talk(J['setup'])}
<div class="tbl"><table><thead><tr><th>항목</th><th>{E(J['a'][0])}</th><th>{E(J['b'][0])}</th></tr></thead><tbody>{rows}<tr><th>합계</th><th>{sum(J['a'][1])}</th><th>{sum(J['b'][1])}</th></tr></tbody></table></div>
{talk(J['comments'])}{talk(J['result'])}<p class="hint">점수는 이야기 속 예시입니다.</p></div></section>"""
MF = """<section id="mf"><div class="wrap"><h2>남녀의 근육, 무엇이 같고 무엇이 다를까</h2>
<div class="box"><p>근육의 <b>이름과 하는 일은 남녀가 같습니다</b>. 그래서 이 편에서는 하루의 허벅지 앞도 X2의 허벅지 앞도 같은 자리에 같은 순서로 그립니다.</p>
<p>양과 분포는 평균에서 차이가 납니다. 468명을 잰 연구에서 근육량은 남성 평균 33.0kg, 여성 평균 21.0kg이었습니다. 여성이 적은 정도는 윗몸에서 약 40%, 아랫몸에서 약 33%였습니다.</p>
<div class="tbl"><table><thead><tr><th>그릴 때</th><th>하루·시아·모아</th><th>X2</th></tr></thead><tbody><tr><td>근육의 자리</td><td colspan="2">같다</td></tr><tr><td>차이를 줄 곳</td><td>어깨와 팔은 완만하게</td><td>어깨와 팔을 넓고 굵게</td></tr><tr><td>차이가 작은 곳</td><td colspan="2">허벅지와 종아리. 둘 다 또렷하게 그려도 자연스럽다</td></tr></tbody></table></div>
<p class="hint">평균값입니다. 사람마다 차이가 커서 운동한 여성이 운동하지 않은 남성보다 근육이 많을 수 있습니다. 표의 그리는 요령은 이 숫자에서 이 편이 고른 방법입니다.</p></div></div></section>"""
def flow(cur=None):
    c = ""
    for n, t, w, q in FLOW:
        if n in FILES:
            st = ' style="border-color:var(--orange);background:var(--orange-soft)"' if n == cur else ""
            c += f'<a href="{FILES[n]}"{st}><b>{n}장</b>{E(t)}</a>'
        else: c += f'<span class="soon"><b>{n}장</b>{E(t)}<small>준비 중</small></span>'
    return f'<div class="flowgrid fl19">{c}</div>'
def footer():
    r = " · ".join(E(f"{x['author']}, {x['title']}, {x['year']}") for x in REFS)
    return f"""<footer><div class="wrap"><p>글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p>
<p>원리 참고: {r}</p><p>책에서는 원리만 참고했습니다. 책의 그림·문장·도식은 싣지 않았습니다. 표지는 80년대 격투 극화라는 장르를 흉내 낸 것으로, 특정 작품의 인물이나 디자인은 쓰지 않았습니다.</p>
<p>그림은 GPT 이미지로, 실험 인형은 페이지 안에서 직접 계산해 그렸습니다. 예시라고 적은 숫자는 교육용입니다. 캐릭터: <a href="{CHARREPO}">fruitfly-lab-expressions</a> · 앞 편: <a href="{PREV_SITE}">18 포즈·격투 편</a> · <a href="{REPO}">저장소</a></p></div></footer>
<script src="assets/panels.js"></script><script>document.querySelectorAll('.copy').forEach(function(b){{b.addEventListener('click',function(){{var t=b.parentNode.querySelector('pre').textContent;function done(){{b.textContent='복사했습니다';setTimeout(function(){{b.textContent='복사하기';}},1500);}}if(navigator.clipboard)navigator.clipboard.writeText(t).then(done,function(){{b.textContent='펼쳐서 직접 복사해 주세요';}});else b.textContent='펼쳐서 직접 복사해 주세요';}});}});</script></body></html>
"""
def write(f, s): open(os.path.join(ROOT, f), "w", encoding="utf-8").write(s)
def build_part(P):
    n = P["no"]; f = FILES[n]
    s = head(f"{SERIES} {n}장 — {P['title']}", P["desc"], f"og_{n:02d}.jpg", f)
    s += nav([(f"#{x['id']}", f"{k+1}단계") for k, x in enumerate(P["steps"])] + [("#mf", "남녀의 근육")] * (n == 1) + [("#make", "직접 만들기"), ("#judge", "채점"), ("#sum", "정리")] + ([(FILES[n + 1], "다음 →")] if n + 1 in FILES else [("index.html", "목차")]))
    s += cover(f"cover_{n:02d}", P["cover_alt"])
    s += f"""<header class="hero"><div class="wrap"><span class="kicker">{E(P['kicker'])}</span><h1>{E(P['title'])}</h1><p class="lead">{E(P['lead'])}</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section><div class="wrap">{three(*P['three'], ABBR)}</div></section><section><div class="wrap"><h2>오늘의 과제</h2>{talk(P['intro'])}{flow(n)}</div></section>"""
    for k, st in enumerate(P["steps"]): s += step(P, k + 1, st)
    s += f'<section id="wow"><div class="wrap"><h2>작화선생의 연필</h2>{talk(P["wow"])}</div></section>'
    if n == 1: s += MF
    s += make(P) + judge(P["judge"])
    s += f"""<section id="sum"><div class="wrap"><h2>{n}장 정리</h2><div class="tbl"><table><thead><tr><th>주제</th><th>한 줄</th><th>작업에서는</th></tr></thead><tbody>{''.join('<tr>' + ''.join(f'<td>{E(c)}</td>' for c in r) + '</tr>' for r in P['summary'])}</tbody></table></div></div></section>"""
    pv = (FILES[n - 1], f"← {n-1}장") if n - 1 in FILES else ("index.html", "← 목차")
    nx = (FILES[n + 1], f"{n+1}장 {FLOW[n][1]} →") if n + 1 in FILES else ("index.html", f"{n+1}장 {FLOW[n][1]}은 준비 중 · 목차로 →")
    s += f'<section id="outro"><div class="wrap"><h2>다음으로</h2>{talk(P["outro"])}<div class="next"><a href="{pv[0]}">{E(pv[1])}</a><a href="{nx[0]}">{E(nx[1])}</a></div></div></section>'
    write(f, s + kg_block(f.replace(".html", ""), [f]) + footer())
def build_index():
    s = head(SERIES, "왜 이 그림은 때리는 척하는 것처럼 보일까? 연구소 식구의 단체전으로 거리, 힘의 길, 근육을 실험합니다.", "og_index.jpg", "")
    s += nav([("#parts", "편 목록"), ("#map", "전체 흐름"), ("#cast", "등장인물"), ("#source", "원리와 출처")])
    s += cover("cover_index", "연구소 식구들의 단체전 — 80년대 열혈 격투 극화를 흉내 낸 픽셀아트 표지")
    cards = ""
    for n, t, w, q in FLOW:
        im = f'<img src="assets/img/cover_{n:02d}.webp" alt="" width="1600" height="900" loading="lazy">' if n not in (5, 12) else '<div class="redraw">표지를 다시 그리는 중</div>'
        inn = f'{im}<span class="n">{n}장 · {E(w)}</span><h3>{E(t)}</h3><p>{E(q)}</p>'
        cards += f'<a class="card c19" href="{FILES[n]}">{inn}</a>' if n in FILES else f'<div class="card c19 soon">{inn}<small>준비 중</small></div>'
    s += f"""<header class="hero"><div class="wrap"><span class="kicker">그리기와 렌더링 · 열아홉 번째 편 · 만드는 중(1·2장 공개)</span><h1>구조 먼저 그리기 연구실 19<br>격투·전투 편</h1>
<p class="lead"><b>왜 이 그림은 때리는 척하는 것처럼 보일까?</b> 하루, 시아, 모아가 X2와 단체전을 벌입니다. 작화선생이 연필을 들고 거리와 힘의 길, 그리고 남녀의 근육이 하는 일을 짚어 줍니다.</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section><div class="wrap">{three("두 사람이 겨루는 장면에서 거리, 힘의 길, 순간, 받는 몸을 정하는 방법을 익힙니다.", "혼자 선 포즈는 좋은데 둘이 붙으면 어색해지는 까닭을 알 수 있습니다.", "만화·애니메이션의 격투 장면, 게임의 타격 동작, AI 그림의 검수에 씁니다.", ABBR)}<p class="muted">한 장에 15분쯤 걸립니다. 앞 편을 안 읽어도 됩니다. 혼자 서는 포즈는 <a href="{PREV_SITE}">18 포즈·격투 편</a>에서 다룹니다.</p></div></section>
<section id="parts"><div class="wrap"><h2>편 목록</h2><div class="cards">{cards}</div></div></section>
<section id="map"><div class="wrap"><h2>전체 흐름 — 1장부터 12장까지 이어지는 순서</h2>{flow()}</div></section>
<section id="cast"><div class="wrap"><h2>등장인물</h2><div class="cast-grid">{''.join(f'<div class="who">{face(k, "e01")}<b>{E(CH[k][0])}</b><span>{E(CH[k][1])}</span></div>' for k in CH)}</div><p class="muted">등장인물은 모두 성인입니다. 친선 경기라 다치는 장면은 없습니다.</p></div></section>
<section id="source"><div class="wrap"><h2>원리와 출처</h2><p>격투 동작의 원리는 하야마 준이치(羽山淳一)의 『アニメーターズ・スケッチ 動きのある人物スケッチ集 ―筋肉キャラクター編―』(玄光社, 2018)를 참고했습니다. 우리말로는 "애니메이터의 스케치, 움직임이 있는 인물 스케치집, 근육 캐릭터 편"이라는 뜻입니다. 책의 그림과 문장은 옮기지 않고, 연구실 식구와 직접 움직이는 실험으로 새로 만들었습니다.</p><p>배우는 그림은 연필선으로, 표지는 픽셀아트로 만들었습니다.</p></div></section>"""
    write("index.html", s + kg_block("index", list(FILES.values())) + footer())
CSS = """
/* 19편 추가 */
.muscle{margin:18px 0;padding:14px 18px;border-radius:12px;background:#fff5ea;border:1px solid #f3cfa6}.muscle>b{color:#a84f08}.muscle p{margin:4px 0 0}
.res{background:#fff7ec;border-left:4px solid var(--orange);padding:10px 14px;border-radius:6px}
.fl19{grid-template-columns:repeat(auto-fit,minmax(110px,1fr));margin-top:16px}.fl19 .soon{display:block;border:1px dashed #cfd7e0;border-radius:10px;padding:8px 10px;color:#5b6874;font-size:14px}.fl19 .soon b,.fl19 .soon small{display:block}
.c19 img,.c19 .redraw{width:100%;height:auto;aspect-ratio:16/9;border-radius:8px;display:block;object-fit:cover;margin-bottom:8px}.c19 .redraw{background:#f3f6fa;color:#5b6874;display:grid;place-items:center;font-size:14px}.c19.soon{border-style:dashed}.c19.soon small{color:#5b6874}
.box+.box{margin-top:14px}.pair .box+.box{margin-top:0}
.promptbox summary{cursor:pointer;padding:6px 0}.whyl{padding-left:18px}
@media(max-width:600px){.panel{margin-left:-8px;margin-right:-8px}}
"""
if __name__ == "__main__":
    base = open(os.path.join(ROOT, "assets", "lab.css"), encoding="utf-8").read().split("\n/* 19편 추가 */")[0]
    open(os.path.join(ROOT, "assets", "lab.css"), "w", encoding="utf-8").write(base + CSS)
    write("assets/panels.js", "\n".join(open(os.path.join(ROOT, "build", f + ".js"), encoding="utf-8").read() for f in ("js_base", "js_tools", "js_fig", "js_xbody", "js_duel", "js_tail", "js_fit")))
    for P in PARTS: build_part(P)
    build_index()
    from PIL import Image
    for k, c in (("og_index", "cover_index"), ("og_01", "cover_01"), ("og_02", "cover_02")):
        im = Image.open(os.path.join(ROOT, "assets", "img", c + ".webp")).convert("RGB"); w, h = im.size; nh = int(w * 630 / 1200)
        im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh)).resize((1200, 630)).save(os.path.join(ROOT, "assets", "og", k + ".jpg"), quality=82)
    print("ok")
