# -*- coding: utf-8 -*-
"""구조 먼저 그리기 연구실 19 · 격투·전투 편 — 페이지 빌드"""
from parts19 import *
from parts19 import _K
from content19 import PARTS, T, MFTALK, MFCTRL, MFTALK2, MFTALK3, MFTALK4, MFTALK5, MFTALK6, MFTALK7, MFTALK8, MF2CTRL, TEASE1, TEASE2, TEASE3
REFDL = [("haru_shorts_sheet.png", "하루"), ("sia_shorts_sheet.png", "시아"), ("moa_shorts_sheet.png", "모아"), ("x2_male.png", "X2"), ("style_front.png", "연필선 화풍")]
REFKO = {"refs/moa_body_nohead.png": "머리를 지운 모아 체형 시트", "refs/sheet_moa.png": "모아 체형 시트", "out:shape_m_front": "X2 체형 그림(03번 묶음)", "refs/x2_male.png": "X2 기준 그림", "refs/moa_shorts_sheet.png": "모아 반바지 시트", "refs/style_front.png": "연필선 화풍 그림", "out:ref_x2_male": "X2 기준 그림", "refs/haru_shorts_sheet.png": "하루 반바지 시트", "refs/sia_shorts_sheet.png": "시아 반바지 시트", "refs/x2_shape_front.png": "X2 체형 그림", "refs/weapons.png": "연습용 무기 그림", "refs/style_color.png": "채색 화풍 그림", "out:b7_2_a": "7장 2단계 A 그림", "refs/group_women.png": "하루·시아·모아 전신", "out:ref_team_b": "X1·X2·작화선생 전신"}
EXTRA = {10: [("sheet_body_moa_nohead.webp", "모아 체형(머리 지움)")], 6: [("weapons.webp", "연습용 무기")], 7: [("weapons.webp", "연습용 무기"), ("style_color.webp", "채색 화풍")], 9: [("group_women.webp", "하루·시아·모아 전신"), ("team_b.webp", "상대 팀 전신")]}
GUIDE19 = """<details class="code howto"><summary>영어 프롬프트가 낯설다면 — 줄마다 무엇을 적었나</summary><div class="tbl"><table><thead><tr><th>줄의 첫머리</th><th>우리말로 하면</th></tr></thead><tbody>
<tr><td>Art style: …</td><td>연필선 화풍. 힘이 실린 곳은 진하게, 끝은 옅게</td></tr>
<tr><td>Match the attached …</td><td>붙인 참고 그림과 얼굴·머리·옷을 똑같이</td></tr>
<tr><td>Character 1, 2: …</td><td>두 사람의 머리 모양, 눈, 옷, 체격</td></tr>
<tr><td><b>Scene: …</b></td><td><b>이 장에서 배운 자세와 거리가 들어 있는 줄</b></td></tr>
<tr><td>Muscles …</td><td>어느 근육의 선을 진하게 그릴지</td></tr>
<tr><td>Exactly two people …</td><td>사람 수와 팔다리 수. 두 사람이 붙는 그림에서 꼭 적습니다</td></tr>
<tr><td><b>Change only: …</b></td><td><b>B에서 바꾸는 한 가지</b></td></tr></tbody></table></div></details>"""
from content1012 import *
from video19 import vid, clip, build_video
def muscle(t):
    return f'<div class="muscle"><b>일하는 근육</b><p>{t}</p></div>'
def step(P, i, s):
    why = "".join(f"<li><b>{h}</b> {E(t)}</li>" for h, t in zip(("무엇이 문제인가", "그냥 하면 막히는 곳", "이렇게 푼다"), s["why"]))
    see = "".join(f"<li><b>{E(a)}</b> — {E(b)}</li>" for a, b in s["see"])
    x = s.get('sfx', ''); J = JOBS[s["key"] + "_a" + x]; q, a = s["ai"]
    return f"""<section class="room" id="{s['id']}"><div class="wrap"><div class="roomno">{P['no']}장 · {i}단계</div><h2>{E(s['title'])}</h2><p class="muted">{E(s['sub'])}</p>
<p><span class="chip">방법: {E(s['how'])}</span><span class="chip">일상: {E(s['day'])}</span></p>
{art(s['key'] + '_a' + x, s.get('alt', J['alt']), "16/9", s.get('alt', J['alt']))}{clip(P['no'], s['id'])}
<div class="{'pair' if s.get('math') else ''}"><div class="box"><h4>왜 이렇게 하나</h4><ul class="whyl">{why}</ul><div class="easy"><b>쉽게 말하면</b> — {E(s['easy'])}</div></div>{mathbox(s['math']) if s.get('math') else ''}</div>
<div class="pair"><div class="box"><h4>일상으로 치면</h4><p>{E(s['daily'])}</p></div><div class="box"><h4>그림 현장에서는</h4><p>{E(s['field'])}</p></div></div>
{talk(s['talk'])}{panel(P['no'], i, s['panel'])}
<ol class="solve">{''.join(f'<li>{E(x)}</li>' for x in s['solve'])}</ol>
{muscle(s['muscle'])}
<div class="box"><h4>{'위 그림에서 찾아보기' if has_img(s['key'] + '_a' + x) else '그림에서 확인할 곳'}</h4><ul>{see}</ul></div>
<div class="box"><h4>AI 결과, 그대로 써도 될까?</h4>{art(*s['fail']) if s.get('fail') else ''}<p>{E(q)}</p><details><summary>답 보기</summary><p>{E(a)}</p></details></div>
<div class="limit"><b>주의할 점</b> — {E(s['limit'])}</div>
{quiz(*s['quiz'])}</div></section>
"""
def make(P):
    dl = " · ".join(f'<a href="assets/refs/{f}" download>{n} 참고 그림</a>' for f, n in REFDL if n == "X2" or n == {1: "하루", 2: "시아", 3: "모아", 4: "하루", 5: "시아", 6: "모아", 7: "하루", 8: "시아", 10: "모아"}.get(P["no"], n if P["no"] == 9 and n in ("하루", "시아", "모아") else "") or (P["no"] > 2 and f == "style_front.png"))
    dl += "".join(f' · <a href="assets/refs/{f}" download>{n} 참고 그림</a>' for f, n in [("x2_shape_front.webp", "X2 체형")] * (P["no"] > 4) + EXTRA.get(P["no"], []))
    o = f"""<section class="room" id="make"><div class="wrap"><div class="roomno">{P['no']}장 · 직접 만들기</div><h2>프롬프트로 직접 만들어 보기</h2>
<div class="box"><p><b>A</b>는 위 단계의 그림을 실제로 만든 프롬프트이고, <b>B</b>는 원리 하나만 바꾼 비교용입니다.</p><ol><li>새 대화에 참고 그림을 올리고 A를 넣습니다.</li><li>나온 A 그림을 맨 앞에 붙이고 B를 넣습니다.</li><li>두 그림을 나란히 놓고 확인할 것을 봅니다. 결과는 매번 다릅니다.</li></ol><p class="hint">내려받기: {dl}</p></div>{GUIDE19}"""
    for i, s in enumerate(P["steps"], 1):
        x = s.get("sfx", ""); A, B, b = JOBS[s["key"] + "_a" + x], JOBS[s["key"] + "_b" + x], s["B"]
        at = " · ".join(REFKO[r] for r in A["refs"])
        def bx(t, att, j): return f'<div class="promptbox"><b>{E(t)}</b><p class="hint">첨부: {E(att)}</p><details><summary>프롬프트 펼치기</summary><pre>{E(j["prompt"])}</pre></details><button type="button" class="btn copy">복사하기</button></div>'
        o += f"""<div class="failcard" id="make{i}"><h3>실습 {i} · {E(s['title'])}</h3><p>연결된 원리: <a href="#{s['id']}">{i}단계로 가기</a></p>
<div class="pair"><div>{art(s['key'] + '_a' + x, s.get('alt', A['alt']), '16/9', 'A 결과')}{bx('A — 이 페이지 그림을 만든 프롬프트', at, A)}</div><div>{art(s['key'] + '_b' + x, b['alt'], '16/9', 'B 결과')}{bx('B — ' + b['ko'], 'A 결과 그림 · ' + at, B)}</div></div>
<h4>결과에서 확인할 것</h4><ol>{''.join(f'<li><a href="#{s["id"]}">{E(c)}</a></li>' for c in b['chk'])}</ol><p class="res"><b>실제 결과</b> — {E(b['res'])}</p></div>"""
    return o + "</div></section>"
def judge(J):
    rows = "".join(f"<tr><td>{E(it)}</td><td>{J['a'][1][k]}</td><td>{J['b'][1][k]}</td></tr>" for k, it in enumerate(J["items"]))
    return f"""<section class="room" id="judge"><div class="wrap"><div class="roomno">쉬는 시간 · 채점</div><h2>{E(J['title'])}</h2>{talk(J['setup'])}
<div class="tbl"><table><thead><tr><th>항목</th><th>{E(J['a'][0])}</th><th>{E(J['b'][0])}</th></tr></thead><tbody>{rows}<tr><th>합계</th><th>{sum(J['a'][1])}</th><th>{sum(J['b'][1])}</th></tr></tbody></table></div>
{talk(J['comments'])}{talk(J['result'])}<p class="hint">점수는 이야기 속 예시입니다.</p></div></section>"""
MF = f"""<section class="room" id="mf"><div class="wrap"><div class="roomno">1장 · 더 알아보기</div><h2>근육 100인데 왜 같은 사람처럼 보일까</h2><p class="muted">남녀의 근육은 이름과 하는 일이 같습니다. 그런데 근육이 붙는 뼈대의 비율이 다릅니다.</p>
{art("talk_shape_1", "똑같아 보이는 뒷모습 그림 두 장을 들고 고민하는 작화선생", "16/9")}
{talk(MFTALK)}
<h3>실제로 이렇게 나왔습니다</h3><div class="pair"><div>{art("z_back", "줄을 당기는 여성과 X2의 등과 어깨 확대", "16/9", "처음 받은 그림 — 왼쪽 여성, 오른쪽 X2")}</div><div>{art("z_back_sil", "두 뒷모습을 검은색으로 채운 윤곽. 머리 모양 말고는 거의 같다", "16/9", "같은 그림의 색을 지운 윤곽")}</div></div>
<p class="res"><b>실제 결과</b> — 어깨 아래의 두 윤곽을 겹쳐 재니 <b>93%</b>가 같았습니다. 어깨 폭도 허리의 곡선도 닮았습니다. "두 사람을 같은 자세, 같은 크기로"라고만 적고 체형은 적지 않은 탓입니다.</p>
{panel(1, 4, dict(key="mf", note="그림을 세 가지로 바꿔 가며 '색 지우기'를 눌러 보세요 · 처음은 한 몸에 색만 다르게 칠한 예", ctrl=MFCTRL))}
{art("talk_shape_2", "두 몸의 윤곽을 벽에 붙이고 설명하는 박사와 연필을 부러뜨리는 작화선생", "16/9")}
{talk(MFTALK2)}
<div class="box"><h4>숫자로 보면</h4><div class="tbl"><table><thead><tr><th>잰 곳(평균)</th><th>여성</th><th>남성</th></tr></thead><tbody><tr><td>어깨 폭(팔 바깥까지)</td><td>45.0cm</td><td>51.0cm</td></tr><tr><td>허리 폭(배꼽 높이)</td><td>30.0cm</td><td>32.6cm</td></tr><tr><td>골반 폭</td><td>35.4cm</td><td>34.6cm</td></tr><tr><td><b>어깨 ÷ 골반</b></td><td><b>1.27</b></td><td><b>1.47</b></td></tr></tbody></table></div>
<p>골반 폭은 1cm도 차이 나지 않습니다. 어깨가 6cm 벌어져 뒷모습이 달라집니다.</p>
<p>근육도 같은 비율로 늘지 않습니다. 단련한 운동선수를 잰 연구에서 여성의 근육 두께는 남성에 견주어 <b>윗몸 68~78%, 아랫몸 85~92%</b>였습니다. 그래서 '근육 100'은 남녀가 함께 쓰는 자가 아니라, <b>그 사람의 몸이 단련으로 닿는 끝</b>으로 정합니다.</p></div>
<h3>두 번째 문제 — 시아가 헤비급 프로레슬러가 됐다</h3>{art("pair_back", "나란히 선 시아와 X2의 뒷모습. 시아의 어깨와 골반이 크게 넓어졌다", "16/9", "여성 평균 체형을 기준으로 다시 만든 그림")}
{art("talk_fix_1", "크고 넓게 그려진 레슬러 그림 앞에서 놀란 작화선생과 말없이 바라보는 시아", "16/9")}
{talk(MFTALK3)}
<div class="pair"><div>{art("pair_silhouette", "두 뒷모습을 검은색으로 채운 윤곽. 두 사람이 구분된다", "16/9", "색을 지운 윤곽 — 첫 번째 문제는 풀렸다")}</div><div>{art("shape_f_front", "어깨와 허벅지가 두꺼워진 시아의 앞모습", "16/9", "그런데 이 사람은 시아일까")}</div></div>
<p class="res"><b>실제 결과</b> — 두 사람은 확실히 구분됩니다. 그런데 이 그림에서 시아의 어깨 폭을 재면 키의 <b>26%</b>, 골반은 <b>22%</b>입니다. 원래 시트의 21%와 18%보다 훨씬 넓습니다.</p>
<div class="box"><p>시아의 시트에서 재면 어깨 폭은 키의 약 <b>21%</b>입니다. 기준으로 쓴 여성 평균은 약 <b>28%</b>였습니다. 평균을 입히는 순간 시아의 어깨가 1.3배 넘게 넓어진 셈입니다. 위 실험에서 '시아 본인의 체형으로'를 골라 견줘 보세요.</p>
</div>
<h3>범인 찾기 — 한 번에 하나만 바꾼 네 장</h3>{art("talk_fix_2", "넓은 체형과 날씬한 체형의 윤곽을 벽에 붙이고 견주는 식구들", "16/9")}
<p>기준 그림 둘과 문장 둘을 짝지어 네 장을 만들었습니다. 네 장 모두 근육 100입니다.</p>
<div class="four">{art("fix_avg_old", "평균 체형과 센 문장으로 만든 시아의 등", "16/15", "① 평균 체형 + 센 문장 (고치기 전)")}{art("fix_avg_new", "평균 체형과 고친 문장으로 만든 시아의 등", "16/15", "② 문장만 고침")}{art("fix_sia_old", "시아 체형과 센 문장으로 만든 시아의 등", "16/15", "③ 기준 그림만 고침")}{art("fix_sia_new", "시아 체형과 고친 문장으로 만든 시아의 등", "16/15", "④ 둘 다 고침")}</div>
<div class="tbl"><table><thead><tr><th>어깨 폭 ÷ 머리 폭</th><th>센 문장</th><th>고친 문장</th></tr></thead><tbody><tr><th>평균 체형</th><td>① 2.53</td><td>② 2.10</td></tr><tr><th>시아 체형</th><td>③ 2.41</td><td>④ 1.99</td></tr></tbody></table></div>
<p class="res"><b>실제 결과</b> — 문장을 고치면 어깨가 <b>17%</b> 좁아졌고, 기준 그림을 고치면 <b>5%</b>만 좁아졌습니다. 기준 그림이 더 큰 원인일 것이라던 짐작은 빗나갔습니다. 한 장씩 만들어 견준 것이고 팔의 각도도 조금씩 달라, 다시 만들면 숫자가 달라질 수 있습니다.</p>
{talk(MFTALK4)}
<h3>돌아온 시아</h3>{art("talk_fix_3_r", "제 모습을 찾은 그림 옆에서 팔짱을 낀 시아, 뿌듯한 작화선생, 물을 건네는 X2", "16/9")}{art("pair_back_r", "나란히 선 시아와 X2의 뒷모습. 시아가 본래의 날씬한 체형으로 돌아왔다", "16/9", "시아의 시트와 고친 문장으로 다시 만든 두 사람")}
<div class="pair"><div>{art("shape_f_front_r", "본래 체형으로 돌아온 시아의 앞모습", "16/9", "이제 시아입니다")}</div><div>{art("duo_100_100_r", "근육 100의 시아와 근육 100의 X2 뒷모습", "16/9", "같은 근육 100, 다른 두 몸")}</div></div>
<div class="box"><h4>고친 문장</h4><p>"최고 수준의 선수, 튼튼한 허벅지" 대신 이렇게 적었습니다.</p><div class="promptbox"><pre>More LINES, not more SIZE: her outer contour, shoulder width, arm thickness and neck stay almost the same as at level 0. She is never heavy, broad, thick or bulky.</pre><button type="button" class="btn copy">복사하기</button></div><p>무엇을 늘릴지와 <b>무엇을 그대로 둘지</b>를 함께 적은 것이 핵심입니다.</p></div>
<h3>세 번째 문제 — 이번엔 친구들이 똑같다</h3>{art("lineup_back_r", "나란히 선 하루, 시아, 모아, X2의 뒷모습", "16/9", "하루, 시아, 모아, X2")}
{talk(MFTALK5)}
<p class="res"><b>실제 결과</b> — 목 아래의 윤곽을 겹치면 하루와 시아, 모아와 시아가 모두 <b>99%</b> 같습니다. 시아 그림을 자세의 본보기로 붙이면서 "자세만 따라 하라"고 적었지만 몸까지 따라왔습니다. 답은 아래 <a href="#four">세 번째 문제를 풀다</a>에 있습니다.</p>
<h3>네 번째 문제 — 옆에서 보면 또 같은 사람</h3>{art("z_side", "옆구리 확대. 왼쪽 여성과 오른쪽 X2의 윤곽이 거의 같다", "16/9", "특별편에 쓰려고 만든 옆구리 그림")}
{talk(MFTALK6)}
<p class="res"><b>실제 결과</b> — 여성의 가슴 앞이 조금 더 나왔을 뿐, 갈비와 허리, 엉덩이로 이어지는 윤곽은 거의 같습니다. 요청문에 "두 사람을 같은 부위, 같은 크기로"라고 적고 <b>옆에서 본 두께</b>는 적지 않았습니다. 뒷모습에서 했던 실수를 옆모습에서 되풀이한 것입니다.</p>
{panel(1, 5, dict(key="mf2", note="처음은 한 몸에 색만 다르게 칠한 예 · '남녀를 따로'를 고르고 가슴이 나온 정도를 바꿔 보세요", ctrl=MF2CTRL))}
<div class="box"><h4>몸통 두께와 가슴의 돌출은 다르다</h4><div class="tbl"><table><thead><tr><th>옆에서 잰 곳</th><th>여성</th><th>남성</th></tr></thead><tbody><tr><td>몸통 전체 두께, 가슴 높이(등에서 앞까지)</td><td>24.5cm</td><td>25.3cm</td></tr><tr><td>몸통 전체 두께, 배꼽 높이</td><td>20.9cm</td><td>23.4cm</td></tr><tr><td><b>가슴이 갈비보다 나온 정도</b>(이 편에서 정한 값)</td><td><b>6~8cm</b></td><td>거의 없음</td></tr></tbody></table></div>
<p>몸통을 통째로 재면 남녀가 비슷합니다. 남성의 갈비통이 크기 때문입니다. 그래서 전체 두께만 보고 그리면 옆모습이 같아집니다. <b>보아야 할 것은 가슴이 갈비보다 얼마나 앞에 있는가</b>입니다.</p>
<p>18~30세 여성 88명을 옆에서 잰 터키 연구에서 가슴의 돌출은 평균 약 11cm, 작게는 7cm, 크게는 19~20cm였습니다. 처음에는 이 평균에 맞춰 9~12cm를 부탁했습니다. 그런데 그려 보니 날씬한 식구들의 몸에는 너무 컸습니다. 연구마다 재는 시작점도 달라 숫자를 그대로 옮길 수 없습니다. 그래서 눈으로 보고 자연스러운 <b>6~8cm</b>로 낮췄습니다.</p></div>
<div class="muscle"><b>옆구리를 그리는 차례</b><p>① 여성은 갈비보다 6~8cm 나온 가슴 → 쑥 들어간 갈비와 허리 → 나온 엉덩이를 <b>S자 한 줄</b>로, 남성은 높고 두꺼운 가슴통에서 허리까지 <b>곧은 줄</b>로 긋습니다. ② 그다음에 갈비 위의 앞톱니근과 비스듬한 배바깥빗근을 넣습니다. 여성의 가슴은 근육이 아니라 부드러운 살이므로 빗금 없이 둥근 외곽선과 옷 주름으로만 보입니다.</p></div>
<div class="box"><h4>요청문에 더할 문장</h4><div class="promptbox"><pre>SIDE OUTLINE (most important). The two torsos must have DIFFERENT outlines, not the same outline in two colors.
Woman: the bust projects clearly, about 6 to 8 cm in front of the ribs just below it (about a third of her head height), softly rounded under the tank top; directly below the bust the front line turns IN to the ribs and a slim waist, and the back line curves in at the waist and out again at the hips, one flowing S-curve.
Man: a deep, high rib cage with a flat, firm chest; the thickest point is higher, near the armpit; from the chest to the waist the front line is almost straight, the waist is thick, and the hips are narrow and flat.
Test: filled with solid black, the two silhouettes must still be told apart.</pre><button type="button" class="btn copy">복사하기</button></div></div>
<h3>다시 만든 옆모습</h3>{art("side_pair_09", "옆으로 선 시아와 X2. 두 사람의 앞쪽 윤곽이 뚜렷이 다르다", "16/9", "완성 — 윤곽 안내 그림을 붙여 만든 시아와 X2")}
{art("side_pair_sil", "두 옆모습을 검은색으로 채운 윤곽. 왼쪽 시아는 S자, 오른쪽 X2는 곧은 줄이다", "16/9", "색을 지운 윤곽 — 목 아래는 74%만 겹칩니다")}
<div class="pair"><div>{art("z_side", "윤곽이 거의 같은 처음 옆구리 그림", "16/9", "처음")}</div><div>{art("z_side_09", "가슴과 허리의 굴곡이 다른 여성과 X2의 옆구리", "16/9", "고친 뒤")}</div></div>
<h3>AI는 센티미터를 재지 못한다</h3>
{talk(MFTALK7)}
<div class="four">{art("side_pair_text", "숫자만 적어 만든 시아와 X2의 옆모습", "16/9", "① 숫자만 적음")}{art("outline_12", "12cm로 재어 그린 납작한 윤곽 안내 그림", "16/9", "② 붙인 윤곽 안내(12cm)")}{art("side_pair_09", "9cm 윤곽 안내를 붙여 만든 옆모습", "16/9", "③ 9cm 안내 — 고른 그림")}{art("side_pair_12", "12cm 윤곽 안내를 붙여 만든 옆모습", "16/9", "④ 12cm 안내 — 너무 크다")}</div>
<div class="tbl"><table><thead><tr><th>부탁한 방법</th><th>부탁한 값</th><th>그림에서 잰 값</th></tr></thead><tbody><tr><td>① 문장에 숫자만</td><td>9~12cm</td><td>4.7cm</td></tr><tr><td>③ 9cm로 그린 윤곽 그림</td><td>9cm</td><td><b>6.5cm</b></td></tr><tr><td>④ 12cm로 그린 윤곽 그림</td><td>12cm</td><td>9.5cm</td></tr><tr><td>X2(남성) 세 그림</td><td>거의 곧게</td><td>1.2~2.3cm</td></tr></tbody></table></div>
<p class="res"><b>실제 결과</b> — 숫자만 적으면 절반쯤에 그쳤습니다. 윤곽 그림을 붙이면 훨씬 가까워지지만, 그래도 부탁한 값의 <b>72~79%</b>만 나왔습니다. 그래서 7cm쯤을 얻으려면 안내 그림은 9cm로 그립니다. 한 장씩 만들어 잰 것이라 다시 만들면 조금씩 달라질 수 있습니다.</p>
<div class="box"><h4>윤곽 안내 그림을 쓰는 법</h4><ol><li>원하는 자세의 그림을 한 장 만들고 검은색으로 채웁니다.</li><li>고치고 싶은 곳의 윤곽만 지우개와 붓으로 바꿉니다. 원하는 것보다 <b>조금 크게</b> 고칩니다.</li><li>맨 앞에 붙이고 "안내 그림의 윤곽을 따라 그리고, 시트와 다르면 안내 그림을 따른다"고 적습니다.</li></ol><p class="hint">내려받기: <a href="assets/refs/outline_09.webp" download>9cm 윤곽 안내</a></p>
<div class="promptbox"><pre>OUTLINE GUIDE (most important): the first attached picture is a flat silhouette guide. TRACE it: same size, same position, same front and back contour for both people. Where the guide and the character sheet disagree about body shape, THE GUIDE WINS. The guide shows shape only: replace its flat colors with a finished drawing.</pre><button type="button" class="btn copy">복사하기</button></div></div>
{art("side_lineup_09", "옆으로 나란히 선 하루, 시아, 모아, 작화선생. 몸의 윤곽이 모두 같다", "16/9", "안내 그림 하나로 만든 네 사람")}
<p class="res"><b>실제 결과</b> — 네 사람 모두 6.6~7.1cm로 고르게 나왔습니다. 안내 그림이 하나라 몸의 윤곽도 똑같습니다. '세 번째 문제'가 그대로 남았습니다.</p>
<h3 id="four">세 번째 문제를 풀다 — 안내 그림도 네 장</h3>
{talk(MFTALK8)}
{art("body_all_back", "저마다 다른 몸으로 나란히 선 하루, 시아, 모아, 작화선생의 뒷모습", "16/9", "사람마다 다른 안내 그림으로 만든 네 사람")}{art("body_all_side", "저마다 다른 몸으로 나란히 선 네 사람의 옆모습", "16/9", "같은 네 사람의 옆모습")}
<div class="panel" id="b4p"><div class="ph"><b>실험 1-6</b><small>두 사람을 골라 키를 맞춰 겹쳐 보세요 · 짙은 곳이 함께 겹친 부분</small></div>
<div class="ctrl"><label>첫 사람 <select id="b4a"><option value="0">하루</option><option value="1" selected>시아</option><option value="2">모아</option><option value="3">작화선생</option></select></label><label>둘째 사람 <select id="b4b"><option value="0">하루</option><option value="1">시아</option><option value="2" selected>모아</option><option value="3">작화선생</option></select></label></div>
<div class="b4box" role="img" aria-label="두 사람의 뒷모습 윤곽을 겹친 그림"><img id="b4x" alt="" width="340" height="600"><img id="b4y" alt="" width="340" height="600"></div><div class="readout" id="b4r" aria-live="polite"></div></div>
<div class="tbl"><table><thead><tr><th>뒤에서 잰 폭(키를 100으로)</th><th>하루</th><th>시아</th><th>모아</th><th>작화선생</th></tr></thead><tbody><tr><td>키(설정)</td><td>160cm</td><td>163cm</td><td>163cm</td><td>168cm</td></tr><tr><td>허리</td><td>10.1</td><td><b>9.3</b></td><td><b>11.4</b></td><td>11.1</td></tr><tr><td>골반</td><td>20.6</td><td><b>18.5</b></td><td><b>23.4</b></td><td>22.4</td></tr><tr><td>종아리(한쪽)</td><td>7.9</td><td><b>5.8</b></td><td>8.0</td><td>7.2</td></tr></tbody></table></div>
<p class="res"><b>실제 결과</b> — 처음 그림의 시아와 모아는 다리 사이까지 따로 재면 94%가 같았습니다. 이제는 <b>65%</b>만 겹칩니다. 키는 둘 다 163cm인데 딴사람입니다. 아쉬운 곳도 있습니다. 하루의 종아리를 가장 굵게 부탁했지만 모아도 비슷하게 나왔고, 모아와 작화선생의 뒷모습은 아직 <b>89%</b>가 같습니다. 두 사람은 뒤보다 옆에서 더 잘 구분됩니다(83%).</p>
<h3>한 사람씩 — 기준 체형 시트</h3><div class="pair"><div>{art("body_haru", "하루의 옆과 뒤. 허벅지와 종아리가 탄탄하다", "16/9", "하루 · 160cm · 탄탄한 다리")}</div><div>{art("body_sia", "시아의 옆과 뒤. 가늘고 다리가 길다", "16/9", "시아 · 163cm · 길고 가는 몸")}</div></div><div class="pair"><div>{art("body_moa", "모아의 옆과 뒤. 어깨와 골반이 둥글다", "16/9", "모아 · 163cm · 둥근 어깨와 골반")}</div><div>{art("body_teacher", "작화선생의 옆과 뒤. 어깨가 넓고 허리가 잘록하다", "16/9", "작화선생 · 168cm · 키가 크고 성숙한 몸")}</div></div>
<p>모아의 시트에는 하루에게만 있는 한 가닥 솟은 머리가 잘못 붙었습니다. 몸의 기준으로만 쓰고 머리는 원래 시트를 따릅니다.</p>
<p class="hint">체형 시트 내려받기: <a href="assets/refs/sheet_body_haru.webp" download>하루</a> · <a href="assets/refs/sheet_body_sia.webp" download>시아</a> · <a href="assets/refs/sheet_body_moa.webp" download>모아</a> · <a href="assets/refs/sheet_body_teacher.webp" download>작화선생</a> / 윤곽 안내 그림: <a href="assets/refs/body_haru.webp" download>하루</a> · <a href="assets/refs/body_sia.webp" download>시아</a> · <a href="assets/refs/body_moa.webp" download>모아</a> · <a href="assets/refs/body_teacher.webp" download>작화선생</a></p>
<script>(function(){{var N=['하루','시아','모아','작화선생'],K=['haru','sia','moa','teacher'],V={{'0-1':75,'0-2':83,'0-3':80,'1-2':65,'1-3':64,'2-3':89}},a=document.getElementById('b4a'),b=document.getElementById('b4b');function go(){{var x=+a.value,y=+b.value,v=x===y?100:V[Math.min(x,y)+'-'+Math.max(x,y)];document.getElementById('b4x').src='assets/img/bsil_'+K[x]+'.webp';document.getElementById('b4y').src='assets/img/bsil_'+K[y]+'.webp';document.getElementById('b4r').innerHTML='<b>'+N[x]+'</b>'+(x===y?' 한 사람을 두 번 골랐습니다. 다른 사람을 골라 보세요.':' · <b>'+N[y]+'</b> — 목 아래 윤곽이 <b>'+v+'%</b> 겹칩니다.<br>'+(v<78?'색을 지워도 바로 구분됩니다.':v<86?'나란히 놓으면 구분됩니다.':'아직 닮았습니다. 옆모습이나 키로 구분해야 합니다.'));}}a.onchange=b.onchange=go;go();}})();</script>
<div class="muscle"><b>그리는 차례</b><p>① 성별 평균이 아니라 <b>그 사람의 시트에서 잰</b> 뼈대의 폭과 <b>옆에서 본 두께</b> → ② 목·어깨·가슴·허리·골반의 윤곽 → ③ 근육의 정도 0~100 → ④ 빗금. 앞의 것이 정해지기 전에 빗금을 넣지 않습니다.</p></div>
<div class="box"><h4>AI 결과, 그대로 써도 될까?</h4><p>AI에게 '근육 100'이라고 남녀에게 똑같이 적었습니다. 무엇부터 확인할까요?</p><details><summary>답 보기</summary><p>그림을 검은색 하나로 채워 윤곽만 봅니다. 구분되지 않으면 체형을 먼저 적습니다. 여성은 'shoulders about 1.27 times as wide as the hips, waist clearly the narrowest place', 남성은 'shoulders about 1.47 times as wide as the hips, almost straight side line from waist to thigh'처럼 씁니다.</p></details></div>
<p><a href="muscle.html"><b>특별편 — 근육의 정도 0부터 100까지 움직여 보기 →</b></a></p>
<div class="limit"><b>주의할 점</b> — 폭은 미군 6,068명을 잰 평균이고, 몸통 두께는 같은 조사의 가운뎃값입니다. 가슴의 크기는 사람마다 크게 다르고, 6~8cm는 이 편의 그림 기준입니다, 운동선수 연구는 몸집이 큰 선수 31명의 결과입니다. 사람마다 차이가 커서 어깨가 넓은 여성도, 골반이 넓은 남성도 있습니다. 시아의 폭은 그림 시트에서 재어 키 163cm로 바꾼 어림값이고, X2는 남성 평균을 썼습니다. 목과 팔다리의 윤곽은 그림용으로 고른 값입니다.</div>
{quiz("여성의 근육 100과 남성의 근육 50을 나란히 그렸습니다. 알맞은 그림은?", ["여성은 근육의 선이 더 많고, 남성은 어깨가 여전히 더 넓다", "여성의 어깨가 남성의 두 배로 넓다", "두 사람의 윤곽이 똑같다"], 0, "근육의 정도는 선과 굴곡을 바꾸고, 뼈대의 폭은 거의 바꾸지 않습니다.", "실험에서 '시아 본인의 체형으로'를 고르고 폭 재기를 켜 보세요.")}
</div></section>"""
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
    if n == 10: s += board()
    s += make(P) + judge(P["judge"])
    s += f"""<section id="sum"><div class="wrap"><h2>{n}장 정리</h2><div class="tbl"><table><thead><tr><th>주제</th><th>한 줄</th><th>작업에서는</th></tr></thead><tbody>{''.join('<tr>' + ''.join(f'<td>{E(c)}</td>' for c in r) + '</tr>' for r in P['summary'])}</tbody></table></div></div></section>"""
    pv = (FILES[n - 1], f"← {n-1}장") if n - 1 in FILES else ("index.html", "← 목차")
    nx = (FILES[n + 1], f"{n+1}장 {FLOW[n][1]} →") if n + 1 in FILES else ("index.html", f"{n+1}장 {FLOW[n][1]}은 준비 중 · 목차로 →")
    s += f'<section id="outro"><div class="wrap"><h2>다음으로</h2>{talk(P["outro"])}<div class="next"><a href="{pv[0]}">{E(pv[1])}</a><a href="{nx[0]}">{E(nx[1])}</a></div></div></section>'
    write(f, s + kg_block(f.replace(".html", ""), [f]) + footer())
def board():
    c = "".join(f'<div>{art(k + "_r", JOBS[k]["alt"], "16/9", f"{i}. {w} — {z}")}</div>' for i, (k, z, cm, r, w) in enumerate(SB, 1))
    o = "".join(f'<div>{art(k, JOBS[k]["alt"] + " (처음 그림)", "16/9", f"처음 {i}")}</div>' for i, (k, *_z) in enumerate(SB, 1))
    t = "".join(f"<tr><td>{i}</td><td>{E(w)}</td><td>{E(z)}</td><td>{E(cm)}</td><td>{E(r)}</td></tr>" for i, (k, z, cm, r, w) in enumerate(SB, 1))
    pr = "".join(f'<div class="promptbox"><b>{i}. {E(w)}</b><details><summary>프롬프트 펼치기</summary><pre>{E(JOBS[k + "_r"]["prompt"])}</pre></details><button type="button" class="btn copy">복사하기</button></div>' for i, (k, z, cm, r, w) in enumerate(SB, 1))
    return f"""<section class="room" id="board"><div class="wrap"><div class="roomno">10장 · 모아 보기</div><h2>모아와 X2의 한 판, 네 장면</h2><p class="muted">세 단계를 모두 넣은 네 장입니다. 모아는 늘 왼쪽에 있고, 장면마다 크기와 카메라 높이가 다릅니다.</p><div class="four">{c}</div>{vid("four", "네 장면을 영상으로 만들어 이은 것")}<p class="hint">한 장면씩 만들어 2~3초씩 잘라 이었습니다. ③에서 X2는 부탁과 달리 밀려나지 않았습니다. <a href="video.html#fourv">만든 과정 보기</a></p>{talk(SBTALK)}<h3>처음에는 모아가 다른 사람처럼 보였다</h3><div class="four">{o}</div><p class="res"><b>처음 결과</b> — 좌우, 크기, 카메라 높이는 부탁한 대로입니다. 그런데 <b>모아의 머리 모양이 장면마다 다릅니다.</b> ①은 뒤로 풀어 내렸고 ②~④는 위로 묶었습니다. 하루에게만 있는 한 가닥 솟은 머리도 붙었습니다. ③에서는 앞발을 크게 해 달라고 했는데 뒷발이 크게 나왔습니다.</p>{talk(SBFIX)}<div class="pair"><div>{art("body_moa", "머리를 묶은 모아의 체형 시트", "16/9", "붙였던 시트 — 머리까지 따라왔다")}</div><div>{art("body_moa_nohead", "목 위를 지운 모아의 체형 시트", "16/9", "고친 시트 — 몸만 남겼다")}</div></div><p>붙인 그림에 있는 것은 부탁하지 않아도 따라올 수 있습니다. 따라오면 안 되는 것은 문장으로 막기만 하지 말고 <b>그림에서도 지웁니다.</b> <a href="assets/refs/sheet_body_moa_nohead.webp" download>고친 시트 내려받기</a></p><p class="res"><b>고친 결과</b> — 위의 네 장입니다. 바꾼 것은 세 가지입니다. ① 시트에서 머리를 지웠습니다. ② 첫 장을 나머지 세 장에 함께 붙였습니다. ③ 머리 모양을 "묶지 않는다"까지 한 줄로 적었습니다. 네 장 모두 풀어 내린 긴 머리로 나왔고, 셋째 장은 앞발이 가장 크게 나왔습니다. 세 가지를 함께 바꿨으므로 무엇이 가장 큰 도움이 됐는지는 알 수 없습니다. 둘째 장의 눈은 호박색이 아니라 회색에 가깝습니다.</p>{talk(SBOK)}
<div class="tbl"><table><thead><tr><th></th><th>장면</th><th>크기</th><th>카메라</th><th>맡은 일</th></tr></thead><tbody>{t}</tbody></table></div>
<div class="box"><h4>네 장에 똑같이 넣는 문장</h4><div class="promptbox"><pre>One shot of a four-shot sequence; keep the people identical in every shot. SCREEN DIRECTION: Moa is always on the left looking right, the man always on the right looking left.</pre><button type="button" class="btn copy">복사하기</button></div></div>{pr}</div></section>"""
def page_top(n, title, desc, kick, lead, links):
    s = head(f"{SERIES} {n}장 — {title}", desc, f"og_{n:02d}.jpg", FILES[n]) + nav(links) + cover(f"cover_{n:02d}", JOBS[f"cover_{n:02d}"]["alt"])
    return s + f"""<header class="hero"><div class="wrap"><span class="kicker">{E(kick)}</span><h1>{E(title)}</h1><p class="lead">{E(lead)}</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>"""
def build_fail():
    s = page_top(11, "실패 실험실 — 왜 때리는 척하는 것처럼 보일까", "때리는 척처럼 보이는 그림 여덟 장을 다섯 가지 순서로 진단하고 고칩니다.", "11장 · 전원 · 틀린 그림 여덟 장", "첫 장의 질문으로 돌아왔습니다. 틀린 그림을 다섯 가지 차례로 살펴 까닭을 찾고, 문장을 고쳐 다시 그립니다.", [("#order", "진단 순서"), ("#fails", "실패 여덟 장"), ("#sum", "정리"), (FILES[12], "다음 →")])
    o = "".join(f'<tr><td><b>{E(a)}</b></td><td>{E(b)}</td><td><a href="{u}">{E(l)}</a></td></tr>' for a, b, u, l in ORDER)
    s += f"""<section><div class="wrap">{three("그림을 거리, 발과 무릎, 이어지는 힘, 받는 몸, 남는 팔다리의 차례로 살핍니다.", "어디가 이상한지 말하지 못하면 다시 그려도 같은 곳에서 틀립니다.", "내 그림을 고칠 때, 다른 사람의 그림에 의견을 줄 때, AI 그림을 검수할 때 씁니다.", ABBR)}</div></section><section><div class="wrap"><h2>오늘의 과제</h2>{talk(F_INTRO)}{flow(11)}</div></section>
<section class="room" id="order"><div class="wrap"><div class="roomno">11장 · 진단 순서</div><h2>다섯 가지를 차례로 본다</h2><p>앞의 것이 틀리면 뒤의 것은 고쳐도 소용이 없습니다. 닿지 않은 주먹에 근육을 더 넣어도 닿지 않기 때문입니다.</p>
<div class="tbl"><table><thead><tr><th>차례</th><th>묻는 말</th><th>배운 곳</th></tr></thead><tbody>{o}</tbody></table></div>{panel(11, 1, F_PANEL)}
<ol class="solve"><li>처음 걸리는 곳에서 멈추고 그것부터 고칩니다.</li><li>고친 뒤에는 ①부터 다시 봅니다. 발을 옮기면 거리도 달라집니다.</li><li>다섯 가지를 모두 지나면 근육과 표정을 다듬습니다.</li></ol>
{quiz("주먹이 닿지 않았고 맞은 사람의 몸도 곧습니다. 무엇부터 고칠까요?", ["표정", "거리", "맞은 사람의 몸"], 1, "닿아야 몸이 휠 까닭이 생깁니다.", "진단 순서의 첫 줄을 보세요.")}</div></section>
<section class="room" id="fails"><div class="wrap"><h2>실패 여덟 장</h2><p class="muted">고치기 전과 뒤를 나란히 놓았습니다. 1·2·3·4·6번은 일부러 틀리게 부탁한 그림입니다.</p>"""
    for i, (t, a, b, who, q, w, u, l, en) in enumerate(FAILS, 1):
        s += f"""<div class="failcard" id="f{i}"><h3>{i}. {E(t)}</h3><p><b>물어볼 말</b> — {E(q)}</p><div class="pair"><div>{art(a, JOBS[a]['alt'], '16/9', '고치기 전')}</div><div>{art(b, JOBS[b]['alt'], '16/9', '고친 뒤')}</div></div><p>{E(w)} <a href="{u}">{E(l)}에서 다시 보기</a></p><div class="promptbox"><b>고친 문장</b><pre>{E(en)}</pre><button type="button" class="btn copy">복사하기</button></div></div>"""
    s += f"""<div class="box"><h4>AI 결과, 그대로 써도 될까?</h4>{talk(F_AI)}<p>이번에는 일부러 틀리게 부탁한 다섯 장이 모두 부탁한 대로 틀리게 나왔습니다. 하지만 AI가 실수를 알아서 고쳐 그리는 일도 있습니다. 받은 그림을 보고 판단합니다.</p></div>
<div class="limit"><b>주의할 점</b> — 여덟 가지는 이 편을 만들며 자주 만난 실수를 모은 것입니다. 모든 실수를 담지는 못했습니다. 웃기려고, 또는 꿈처럼 보이려고 일부러 어긋나게 그리는 작품도 있습니다.</div></div></section>
<section id="sum"><div class="wrap"><h2>11장 정리</h2>{talk(F_JUDGE)}<div class="tbl"><table><thead><tr><th>실패</th><th>먼저 볼 곳</th></tr></thead><tbody>{''.join(f'<tr><td><a href="#f{i}">{E(f[0])}</a></td><td>{E(f[4])}</td></tr>' for i, f in enumerate(FAILS, 1))}</tbody></table></div></div></section>
<section id="outro"><div class="wrap"><h2>다음으로</h2>{talk(F_OUT)}<div class="next"><a href="{FILES[10]}">← 10장</a><a href="{FILES[12]}">12장 실전 연습장 →</a></div></div></section>"""
    write(FILES[11], s + kg_block("11_failure_lab", [FILES[11]]) + footer())
def build_practice():
    s = page_top(12, "실전 연습장 — 직접 연출하기", "부스 네 곳에서 식구들과 순간 고르기, 문장 만들기, 장면 잇기, 진단을 해 봅니다.", "12장 · 전원 · 부스 네 곳", "이제 감독은 여러분입니다. 부스마다 식구가 맞이하고, 고른 것에 따라 표정과 말이 달라집니다. 도장 네 개를 모으면 마지막 장면이 열립니다.", [("#booths", "도장판")] + [(f"#b{k}", t) for k, t, *_r in BOOTH] + [("#real", "진짜 도구로"), ("#outro", "마무리")])
    st = "".join(f'<a href="#b{k}" data-stamp="{k}"><b>{E(t)}</b><span>{E(w)}</span><small>아직</small></a>' for k, t, w, *_r in BOOTH)
    s += f"""<section><div class="wrap">{three("순간, 문장, 장면 잇기, 진단을 직접 해 봅니다.", "읽어서 아는 것과 골라서 맞히는 것은 다릅니다.", "내 장면을 연출하거나 AI에게 그림을 맡기기 전에 연습용으로 씁니다.", ABBR)}</div></section>
<section id="booths"><div class="wrap"><h2>연습장에 오신 것을 환영합니다</h2>{art("pr_gate", JOBS["pr_gate"]["alt"])}{talk(G_INTRO)}<div class="stamps">{st}</div><p class="hint">모은 도장 <b id="stamp-n">0</b> / 4 · 순서는 상관없습니다. 기록은 이 화면을 닫으면 사라집니다.</p></div></section>"""
    for i, (k, t, w, im, d, ho, key, ctrl, note, bk) in enumerate(BOOTH, 1):
        h0 = "".join(f'<div class="line">{face(c, e)}<div class="bub"><b>{E(CH[c][0])}</b>{E(x)}</div></div>' for c, e, x in ho)
        s += f"""<section class="room" id="b{k}"><div class="wrap"><div class="roomno">부스 {i} · {E(w)}</div><h2>{E(t)}</h2>{art(im, JOBS[im]["alt"])}<p>{E(d)}</p><div class="talk">{h0}</div>{panel(12, i, dict(key=key, note=note, ctrl=ctrl))}<div class="talk host" id="host-{k}" aria-live="polite"></div><p class="hint">막히면 <a href="{bk[0]}">{E(bk[1])}</a>에서 다시 볼 수 있습니다.</p></div></section>"""
    s += f"""<section class="room" id="result"><div class="wrap"><h2>오늘의 결과</h2><div class="talk host" id="host-end" aria-live="polite"><div class="line">{face("teacher", "e13")}<div class="bub"><b>작화선생</b>도장 네 개를 모으면 마지막 장면이 열려.</div></div></div><div id="finale" hidden>{art("pr_win", JOBS["pr_win"]["alt"])}<p><b>축하합니다. 이제 이 편의 감독입니다.</b></p></div>
<details><summary>아직 네 개를 못 모았다면</summary>{art("pr_lose", JOBS["pr_lose"]["alt"])}<p>작화선생도 매번 엎드렸다가 일어납니다. 여기서 한 번 쉬어도 괜찮습니다.</p></details></div></section>
<section class="room" id="real"><div class="wrap"><h2>진짜 도구에 넣어 보기</h2>{talk(G_REAL)}<ol class="solve"><li>문장 공방에서 만든 다섯 줄을 그림 도구에 넣습니다.</li><li>나온 그림을 <a href="{FILES[11]}#order">다섯 가지 진단 순서</a>로 봅니다.</li><li>처음 걸린 곳의 문장 한 줄만 고쳐 다시 만듭니다. 두 그림을 나란히 놓고 달라진 것을 적습니다.</li></ol>
<div class="four">{''.join(art(f"key_{k}", JOBS[f"key_{k}"]["alt"], "16/9", CH[k][0]) for k in ("haru", "sia", "moa", "teacher"))}</div>{art("key_x2", JOBS["key_x2"]["alt"], "16/9", "X2")}
<div class="limit"><b>주의할 점</b> — 연습장의 정답은 '읽기 쉬운 장면'을 기준으로 정한 것입니다. 이야기에 따라 다른 선택이 더 좋을 수 있습니다. 겨루기 기술을 가르치는 내용이 아니니 그림으로만 봐 주세요.</div></div></section>
<section id="outro"><div class="wrap"><h2>단체전이 끝났습니다</h2>{art("pr_end", JOBS["pr_end"]["alt"])}{talk(G_END)}{flow(12)}<div class="next"><a href="{FILES[11]}">← 11장</a><a href="index.html">목차로 →</a></div></div></section>"""
    write(FILES[12], s + kg_block("12_practice", [FILES[12]]) + footer())
def build_index():
    s = head(SERIES, "왜 이 그림은 때리는 척하는 것처럼 보일까? 연구소 식구의 단체전으로 거리, 힘의 길, 근육을 실험합니다.", "og_index.jpg", "")
    s += nav([("#parts", "편 목록"), ("#map", "전체 흐름"), ("#cast", "등장인물"), ("#source", "원리와 출처")])
    s += cover("cover_index", "연구소 식구들의 단체전 — 80년대 열혈 격투 극화를 흉내 낸 픽셀아트 표지")
    cards = ""
    for n, t, w, q in FLOW:
        im = f'<img src="assets/img/cover_{n:02d}.webp" alt="" width="1600" height="900" loading="lazy">'
        inn = f'{im}<span class="n">{n}장 · {E(w)}</span><h3>{E(t)}</h3><p>{E(q)}</p>'
        cards += f'<a class="card c19" href="{FILES[n]}">{inn}</a>' if n in FILES else f'<div class="card c19 soon">{inn}<small>준비 중</small></div>'
    s += f"""<header class="hero"><div class="wrap"><span class="kicker">그리기와 렌더링 · 열아홉 번째 편 · 12장 + 특별편, 촬영편, 동영상편</span><h1>구조 먼저 그리기 연구실 19<br>격투·전투 편</h1>
<p class="lead"><b>왜 이 그림은 때리는 척하는 것처럼 보일까?</b> 하루, 시아, 모아가 X2와 단체전을 벌입니다. 작화선생이 연필을 들고 거리와 힘의 길, 그리고 남녀의 근육이 하는 일을 짚어 줍니다.</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section><div class="wrap">{three("두 사람이 겨루는 장면에서 거리, 힘의 길, 순간, 받는 몸을 정하는 방법을 익힙니다.", "혼자 선 포즈는 좋은데 둘이 붙으면 어색해지는 까닭을 알 수 있습니다.", "만화·애니메이션의 격투 장면, 게임의 타격 동작, AI 그림의 검수에 씁니다.", ABBR)}<p class="muted">한 장에 15분쯤 걸립니다. 앞 편을 안 읽어도 됩니다. 혼자 서는 포즈는 <a href="{PREV_SITE}">18 포즈·격투 편</a>에서 다룹니다.</p></div></section>
<section id="parts"><div class="wrap"><h2>편 목록</h2><div class="cards">{cards}<a class="card c19" href="muscle.html"><img src="assets/img/lv_f_075.webp" alt="" width="1200" height="675" loading="lazy"><span class="n">특별편 · 남녀의 근육</span><h3>근육의 정도 0~100</h3><p>막대를 움직이며 선과 문장이 함께 바뀌는 것을 봅니다</p></a><a class="card c19" href="camera.html"><img src="assets/img/cam_punch_front.webp" alt="" width="1672" height="941" loading="lazy"><span class="n">촬영편 · 한 사람씩</span><h3>한 동작, 일곱 대의 카메라</h3><p>주먹과 표정을 확대하고 네 장면을 이어 봅니다</p></a><a class="card c19" href="video.html"><img src="assets/img/vs_bow.webp" alt="" width="1280" height="720" loading="lazy"><span class="n">동영상편 · 영상 열 개</span><h3>움직이면 드러나는 실수</h3><p>활이 왜 나타났을까요? 이상한 순간을 찾고 요청문을 고칩니다</p></a></div></div></section>
<section id="map"><div class="wrap"><h2>전체 흐름 — 1장부터 12장까지 이어지는 순서</h2>{flow()}</div></section>
<section id="cast"><div class="wrap"><h2>등장인물</h2><div class="cast-grid">{''.join(f'<div class="who">{face(k, "e01")}<b>{E(CH[k][0])}</b><span>{E(CH[k][1])}</span></div>' for k in CH)}</div><p class="muted">등장인물은 모두 성인입니다. 친선 경기라 다치는 장면은 없습니다.</p></div></section>
<section id="source"><div class="wrap"><h2>원리와 출처</h2><p>격투 동작의 원리는 하야마 준이치(羽山淳一)의 『アニメーターズ・スケッチ 動きのある人物スケッチ集 ―筋肉キャラクター編―』(玄光社, 2018)를 참고했습니다. 우리말로는 "애니메이터의 스케치, 움직임이 있는 인물 스케치집, 근육 캐릭터 편"이라는 뜻입니다. 책의 그림과 문장은 옮기지 않고, 연구실 식구와 직접 움직이는 실험으로 새로 만들었습니다.</p><p>배우는 그림은 연필선으로, 표지는 픽셀아트로 만들었습니다.</p></div></section>"""
    write("index.html", s + kg_block("index", list(FILES.values())) + footer())
LVKO = {0: ("근육의 경계 없음", "팔이 매끈한 관 하나로 보인다", "바깥선은 부드러운 곡선 하나, 안쪽 선은 팔꿈치 주름뿐"), 25: ("살짝 단련", "어깨 아래와 위팔에 옅은 그늘이 하나씩", "빗금을 한 방향으로 옅게"), 50: ("꾸준히 단련", "어깨, 위팔 앞, 위팔 뒤가 구분된다", "그늘을 세 면으로 나누고 바깥선이 완만하게 휜다"), 75: ("뚜렷이 단련", "근육 사이에 골이 생기고 아래팔이 두세 갈래로 보인다", "면마다 빗금의 방향을 바꾸고 바깥선이 울퉁불퉁하다"), 100: ("대회 선수 수준", "근육 다발과 핏줄까지 보인다", "모든 면에 촘촘한 빗금, 깊은 골")}
ZOOM = [("z_arm", "어깨와 위팔", "팔을 옆으로 뻗어 어깨에서 손목까지 한 줄로", "어깨, 위팔 앞과 뒤, 아래팔이 차례로 이어진다", "남성의 바깥선에 굴곡이 더 많다. 여성은 빗금이 옅다", "deltoid, biceps, triceps and forearm muscles"), ("z_side", "옆구리", "몸을 비틀고 한 팔을 들어 옆구리가 보이게", "갈비 위의 손가락 모양 근육과 비스듬한 배바깥빗근", "비스듬한 빗금으로 비트는 방향을 보인다", "external obliques, the finger-shaped serratus muscle over the ribs"), ("z_thigh", "허벅지와 무릎", "굽힌 앞다리를 옆에서", "무릎 안쪽 위의 물방울 모양과 무릎뼈", "무릎뼈는 비우고 그 위를 진하게", "the quadriceps with the drop shape above the inner knee"), ("z_calf", "종아리와 발목", "발꿈치를 든 다리를 뒤에서 비스듬히", "두 갈래 종아리와 발꿈치로 내려가는 힘줄", "두 갈래의 경계를 길게, 힘줄은 곧은 선으로", "the two heads of the calf muscle, the Achilles tendon")]
PARTSEL = [("neck", "목과 어깨", "모아", "등세모근의 비탈, 어깨세모근", "목에서 어깨로 이어지는 비탈을 한 번에 긋는다", "비탈이 어깨 끝에서 꺾이고 어깨 근육이 따로 솟는다"),
 ("arm", "팔", "시아", "위팔두갈래근, 위팔세갈래근", "어깨에서 손목까지 끊기지 않는 곡선", "위팔 앞이 솟고 팔꿈치 앞에서 선이 끊긴다"),
 ("triceps", "위팔 뒤", "X1", "위팔세갈래근", "뒤쪽 선이 완만하게 휜다", "팔 뒤에 말발굽 모양의 골이 생긴다"),
 ("forearm", "아래팔과 손", "작화선생", "아래팔 근육, 손목 힘줄", "손목으로 갈수록 고르게 가늘어진다", "수건을 짜는 방향으로 근육과 힘줄이 비틀린다"),
 ("back", "등", "시아", "넓은등근, 척주세움근", "등뼈의 옅은 골 하나만 남긴다", "어깨뼈 둘레의 면이 나뉘고 등뼈 양옆에 두 줄기가 선다"),
 ("side", "옆구리", "모아", "배바깥빗근, 앞톱니근", "겨드랑이에서 골반까지 긴 S 곡선", "갈비 위에 손가락 모양 근육과 비스듬한 결"),
 ("belly", "배", "작화선생", "배곧은근", "가운데 옅은 세로선 하나와 배꼽 둘레의 그늘", "세로선 양옆이 솟고 가로 골이 나타난다"),
 ("thigh", "허벅지", "하루", "넙다리네갈래근", "골반에서 무릎까지 둥근 곡선 하나", "무릎 위 물방울 모양과 허벅지 바깥의 골"),
 ("calf", "종아리와 발목", "하루", "장딴지근, 발꿈치힘줄", "무릎 뒤에서 발목까지 부드럽게 가늘어진다", "두 갈래의 경계와 곧은 힘줄"),
 ("stand", "서 있는 자세", "작화선생", "온몸", "온몸이 S 곡선 하나로 이어진다", "어깨, 배, 허벅지의 면이 저마다 선다"),
 ("guard", "겨눔 자세", "하루", "어깨, 허벅지 앞, 종아리", "힘을 뺀 가벼운 준비 자세", "바로 튀어 나갈 듯한 긴장"),
 ("all", "다섯 명 모두", "여성 식구 전원", "저마다 다른 곳", "다섯 사람의 윤곽이 부드럽게 흐른다", "일하는 근육마다 결이 선다")]
def soft_hard():
    def em(k): return next(x for x in JOBS[k]["prompt"].split("\n") if x.startswith("EMPHASIS"))
    so, ha, mi = em("fs_arm_soft"), em("fs_arm_hard"), em("fs_arm_mix")
    tabs = "".join(f'<button type="button" class="btn pt" data-k="{k}" aria-pressed="{"true" if not i else "false"}">{E(n)}</button>' for i, (k, n, *_r) in enumerate(PARTSEL))
    bx = "".join(f'<div class="ptb" data-k="{k}"{" hidden" if i else ""}><p><b>{E(n)}</b> · 모델 {E(m)} · {E(mu)}</p><div class="pair"><div>{art(f"fs_{k}_soft", JOBS[f"fs_{k}_soft"]["alt"], "16/9", "부드러움을 강조한 문장")}</div><div>{art(f"fs_{k}_hard", JOBS[f"fs_{k}_hard"]["alt"], "16/9", "근육을 강조한 문장")}</div></div>{vid(f"soft_{k}", "부드러운 그림에서 단단한 그림으로 — 5초", True) if os.path.exists(os.path.join(ROOT, "assets", "video", f"soft_{k}.mp4")) else ""}<div class="tbl"><table><thead><tr><th>부드럽게</th><th>단단하게</th></tr></thead><tbody><tr><td>{E(a)}</td><td>{E(b)}</td></tr></tbody></table></div></div>' for i, (k, n, m, mu, a, b) in enumerate(PARTSEL))
    pb = lambda t, x: f'<div class="promptbox"><b>{t}</b><pre>{E(x)}</pre><button type="button" class="btn copy">복사하기</button></div>'
    ready = all(has_img(f"fs_{k}_{x}") for k, *_r in PARTSEL for x in ("soft", "hard"))
    return f"""<section class="room" id="tease"><div class="wrap"><div class="roomno">특별편 · 쉬는 시간</div><h2>"시아, 남자였습니까?"</h2>
{art("tease_1", JOBS["tease_1"]["alt"])}{talk(TEASE1)}{art("tease_2", JOBS["tease_2"]["alt"])}{talk(TEASE2)}{art("tease_3", JOBS["tease_3"]["alt"])}</div></section>
<section class="room" id="soft"><div class="wrap"><h2>같은 자세를 부드럽게, 단단하게</h2><p>모델은 여성 식구 전원입니다. 복근까지 보이도록 배가 드러나는 짧은 운동용 탱크톱과 반바지를 똑같이 입었습니다. 자세는 그대로 두고 <b>강조하는 문장 하나</b>만 바꿉니다.</p>
<div class="panel" id="ptp"><div class="ph"><b>실험 특-3</b><small>부위를 눌러 두 그림을 견줘 보세요</small></div><div class="tabs">{tabs}</div>{bx}</div>{'' if ready else '<p class="hint">그림은 만드는 중입니다. 표와 문장은 먼저 읽어 볼 수 있습니다.</p>'}
<p class="res"><b>실제 결과</b> — 부드러운 그림과 단단한 그림의 윤곽을 겹쳐 재니 열 가지 자세에서 <b>95~99%</b>가 같았습니다. 근육을 강조해도 몸집은 거의 그대로이고, 달라진 것은 안쪽 선과 빗금입니다. 시아가 레슬러가 되던 문제가 이번에는 생기지 않았습니다.</p>
<p class="res"><b>아쉬운 점</b> — 단단한 그림은 피부가 없는 <b>해부도</b>처럼 보일 만큼 강합니다. 이야기 장면에는 아래의 '둘을 섞은 그림' 정도가 알맞습니다. 종아리는 부드러운 쪽이 온몸, 단단한 쪽이 확대로 나와 크기가 맞지 않습니다. 확대해 달라고 똑같이 적었는데도 그랬습니다.</p>
<h3>무엇을 바꿔 적나</h3><div class="tbl"><table><thead><tr><th></th><th>부드러움을 강조</th><th>근육을 강조</th></tr></thead><tbody><tr><th>힘</th><td>뺀다</td><td>끝까지 준다</td></tr><tr><th>윤곽</th><td>길고 끊기지 않는 곡선 하나</td><td>짧고 단단한 곡선 여럿, 만나는 곳에 모서리</td></tr><tr><th>면</th><td>경계 없이 이어진다</td><td>밝은 면과 어두운 면이 나뉜다</td></tr><tr><th>안쪽 선</th><td>거의 없다</td><td>근육 사이의 골을 긋는다</td></tr><tr><th>빗금</th><td>옅고 고르게, 둥근 면을 따라</td><td>진하고 촘촘하게, 근육마다 방향을 바꿔</td></tr></tbody></table></div>
<div class="pair"><div>{pb("부드러움을 강조하는 문장", so)}</div><div>{pb("근육을 강조하는 문장", ha)}</div></div>
<h3>둘을 섞으면</h3><p>윤곽은 부드럽게 두고 일하는 근육 하나만 또렷하게 그립니다.</p><div class="pair"><div>{art("fs_arm_mix", JOBS["fs_arm_mix"]["alt"], "16/9", "시아의 팔")}</div><div>{art("fs_side_mix", JOBS["fs_side_mix"]["alt"], "16/9", "모아의 옆구리")}</div></div><p class="res"><b>실제 결과</b> — 섞은 그림의 윤곽은 부드러운 그림과 <b>99%</b> 같은데, 팔의 두 근육과 갈비 옆의 결은 보입니다. 세 가지 가운데 가장 살아 있는 사람에 가깝습니다.</p>{pb("둘을 함께 쓰는 문장", mi)}
{art("tease_4", JOBS["tease_4"]["alt"])}{talk(TEASE3)}
<div class="box"><h4>AI 결과, 그대로 써도 될까?</h4><p>AI에게 'feminine'이라고만 적었는데 근육이 모두 사라진 그림이 나왔다고 해 봅시다. 어떻게 할까요?</p><details><summary>답 보기</summary><p>'여성스럽게', '남자답게'는 사람마다 떠올리는 것이 달라 AI가 알아서 정합니다. 윤곽, 면, 선, 빗금 가운데 무엇을 어떻게 할지 적습니다. 부드러운 윤곽과 또렷한 근육은 한 그림에 함께 있을 수 있습니다.</p></details></div>
{quiz("쉬고 있는 선수를 그리려고 합니다. 근육은 있는데 편안해 보이게 하려면?", ["근육을 모두 지운다", "윤곽은 길고 부드럽게, 안쪽 선은 옅게 줄인다", "빗금을 온몸에 진하게 넣는다"], 1, "근육을 없애는 것이 아니라 힘을 뺀 모습으로 바꿉니다.", "표의 '힘'과 '안쪽 선' 줄을 다시 보세요.")}</div></section>"""
def build_muscle():
    lines = {}
    for v in (0, 25, 75, 100):
        t = JOBS[f"lv_f_{v:03d}"]["prompt"]; lines[v] = t.split(f"to {v} out of 100: ")[1].split(". Bone length")[0]
    lines[50] = JOBS["lv_f_050"]["prompt"].split("Muscle level 50 out of 100: ")[1].split(".\n")[0]
    data = E(json.dumps({v: dict(ko=LVKO[v], en=lines[v]) for v in LVKO}, ensure_ascii=False))
    imgs = lambda s, n: f'<figure class="art lvbox"><div class="lvs" data-s="{s}">' + "".join(f'<img src="assets/img/lv_{s}_{v:03d}.webp" data-v="{v}" alt="{n}의 팔 — 근육의 정도 {v}" width="1200" height="675" decoding="async"{" style=opacity:0" if v else ""}>' for v in LVKO) + f'</div><figcaption>{n}</figcaption></figure>'
    bimgs = lambda s, n, x="": f'<figure class="art lvbox"><div class="lvs bks" style="aspect-ratio:900/844">' + "".join(f'<img src="assets/img/back_{s}_{v:03d}{x}.webp" data-v="{v}" alt="{n} 뒷모습 — 근육의 정도 {v}" width="900" height="844" loading="lazy" decoding="async"{" style=opacity:0" if v else ""}>' for v in LVKO) + f'</div><figcaption>{n}</figcaption></figure>'
    zs = "".join(f'<div class="failcard"><h3>{E(n)}</h3>{art(k, JOBS[k]["alt"], "16/9", JOBS[k]["alt"])}<div class="tbl"><table><tbody><tr><th>구도</th><td>{E(a)}</td></tr><tr><th>묘사</th><td>{E(b)}</td></tr><tr><th>선</th><td>{E(c)}</td></tr><tr><th>프롬프트</th><td><code>{E(d)}</code></td></tr></tbody></table></div></div>' for k, n, a, b, c, d in ZOOM)
    s = head(f"{SERIES} 특별편 — 근육의 정도 0부터 100까지", "막대를 움직이면 팔의 근육과 프롬프트 문장이 함께 바뀝니다. 숫자만 적은 결과와도 견줍니다.", "og_index.jpg", "muscle.html")
    s += nav([("#level", "0~100"), ("#back", "뒷모습"), ("#soft", "부드럽게·단단하게"), ("#num", "숫자만 적으면"), ("#zoom", "부위 확대"), ("01_distance.html#mf", "체형 이야기"), ("index.html", "목차")])
    s += f"""<header class="hero"><div class="wrap"><span class="kicker">특별편 · 남녀의 근육</span><h1>근육의 정도 0부터 100까지</h1><p class="lead">"근육을 더 넣어 줘"라는 말은 사람마다 다르게 듣습니다. 0에서 100까지 숫자를 정하고, 숫자마다 눈에 보이는 것을 적어 봅니다.</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section><div class="wrap">{three("근육의 정도를 숫자로 정하고, 숫자마다 보이는 결과를 문장으로 적습니다.", "정도를 말로만 부탁하면 그릴 때마다 달라집니다.", "같은 인물을 여러 장 그릴 때, 성장하는 인물을 그릴 때, AI 그림의 정도를 맞출 때 씁니다.", ABBR)}</div></section>
<section class="room" id="level"><div class="wrap"><h2>막대로 움직여 보기</h2>{talk(T("작화|0은 매끈한 팔, 100은 대회 선수. 그 사이를 눈으로 봐 둬.\n주판|100이 제일 좋은 그림입니다!\n초파리|이야기에 맞는 숫자가 좋은 그림입니다. 1~3장의 식구들은 50쯤이죠."))}
<div class="panel" id="lvp" data-lv="{data}"><div class="ph"><b>실험 특-1</b><small>막대를 0에서 100까지 천천히 밀어 보세요</small></div><div class="pair">{imgs("f", "여성")}{imgs("m", "남성(X2)")}</div>
<div class="ctrl"><label>근육의 정도 <input type="range" id="lvr" min="0" max="100" step="1" value="0"></label></div><div class="readout" aria-live="polite"><b id="lvn"></b><p id="lvd"></p></div>
<div class="promptbox"><b>이 정도를 적는 문장</b><pre id="lvt"></pre><button type="button" class="btn copy">복사하기</button></div></div>
<div class="limit"><b>주의할 점</b> — 실제로 만든 그림은 0, 25, 50, 75, 100의 다섯 장입니다. 사이의 값은 이웃한 두 장을 겹쳐 보인 것입니다. 또 이 열 장은 <b>남녀의 팔 윤곽이 91~97% 같은, 체형을 잊은 묶음</b>입니다. 단계마다 선이 어떻게 늘어나는지만 보시고, 남녀의 차이는 <a href="01_distance.html#mf">체형 이야기</a>를 먼저 보세요. 체형을 나눈 묶음은 바로 아래에 있습니다.</div>
{quiz("50에서 75로 올릴 때 가장 먼저 달라지는 것은?", ["팔의 길이", "근육 사이의 골과 빗금의 방향", "손의 크기"], 1, "뼈의 길이는 그대로 두고 경계와 빗금이 달라집니다.", "막대를 50과 75 사이에서 천천히 움직여 보세요.")}</div></section>
<section class="room" id="back"><div class="wrap"><h2>뒷모습으로 다시 — 체형을 나눈 두 번째 묶음</h2><p>이번에는 체형을 남녀 따로 적었습니다. 막대는 위와 같은 방법으로 움직입니다.</p>
<div class="panel" id="bkp"><div class="ph"><b>실험 특-2</b><small>두 사람의 어깨 폭이 얼마나 달라지는지 보세요</small></div><div class="tri">{bimgs("f", "시아 — 고치기 전")}{bimgs("f", "시아 — 고친 뒤", "_r")}{bimgs("m", "X2")}</div><div class="ctrl"><label>근육의 정도 <input type="range" id="bkr" min="0" max="100" step="1" value="0"></label></div><div class="readout" aria-live="polite" id="bkd"></div></div>
<p class="res"><b>실제 결과</b> — X2는 숫자를 올릴수록 빗금이 늘고 100에서 어깨가 <b>9%</b> 넓어졌습니다. 시아는 0부터 이미 근육질이고 100까지 어깨 폭이 <b>1%</b>만 달라졌습니다. 오히려 0보다 25가 더 매끈합니다. 앞 단계의 체형 그림에 근육이 들어 있어서 0으로 지워지지 않은 것입니다.</p>
<p class="res"><b>고친 뒤</b> — 가운데 시아는 어깨 폭이 처음부터 끝까지 그대로이고, 선은 100에서야 <b>28%</b>쯤 진해졌습니다. 몸집을 지키는 데는 성공했지만 0·25·50·75는 눈으로 가려내기 어렵습니다. 몸을 지키려는 문장이 강해서 근육의 차이까지 눌린 셈입니다. <a href="01_distance.html#mf">시아를 되찾은 과정 보기</a></p></div></section>
{soft_hard()}
<section class="room" id="num"><div class="wrap"><h2>숫자만 적으면 어떻게 될까</h2><p>설명을 모두 빼고 '근육의 정도를 25(또는 75)로'라고만 적은 결과입니다.</p>
<h3>25</h3><div class="pair">{art("num_f_025", JOBS["num_f_025"]["alt"], "16/9", "숫자만 적은 25")}{art("lv_f_025", JOBS["lv_f_025"]["alt"], "16/9", "보이는 결과까지 적은 25")}</div>
<h3>75</h3><div class="pair">{art("num_f_075", JOBS["num_f_075"]["alt"], "16/9", "숫자만 적은 75")}{art("lv_f_075", JOBS["lv_f_075"]["alt"], "16/9", "보이는 결과까지 적은 75")}</div>
<p class="res"><b>실제 결과</b> — 숫자만 적어도 방향은 맞았습니다. 25는 약해지고 75는 강해졌습니다. 그런데 25에서는 빗금만 줄어든 것이 아니라 <b>팔 자체가 가늘어졌고</b>, 75에서는 팔이 더 굵어졌습니다. 무엇을 그대로 둘지 적지 않으면 AI가 스스로 정합니다. 이번 한 번의 결과이고, 다시 만들면 달라질 수 있습니다.</p>
<div class="pair">{art("num_m_025", JOBS["num_m_025"]["alt"], "16/9", "X2 — 숫자만 적은 25")}{art("num_m_075", JOBS["num_m_075"]["alt"], "16/9", "X2 — 숫자만 적은 75")}</div>
<div class="box"><h4>AI 결과, 그대로 써도 될까?</h4><p>근육을 100으로 올렸더니 팔이 해부도처럼 보입니다. 어떻게 할까요?</p><details><summary>답 보기</summary><p>골과 핏줄이 피부 위로 다 드러난 상태입니다. 'a thin soft layer of skin covers the muscle, grooves stay shallow'를 더하거나 숫자를 85쯤으로 낮추고 보이는 결과를 다시 적습니다.</p></details></div></div></section>
<section class="room" id="zoom"><div class="wrap"><h2>부위를 확대해 네 가지로 나눠 보기</h2><p>한 그림을 구도, 묘사, 선, 프롬프트로 나눠 적으면 마음에 안 드는 하나만 고칠 수 있습니다. 등은 <a href="01_distance.html#mf">체형 이야기</a>에 있습니다.</p>{zs}
<p class="res"><b>실제 결과</b> — 네 부위 모두 근육의 자리는 남녀가 같게, 빗금은 남성이 더 진하게 나왔습니다. 그런데 몸의 폭과 윤곽은 거의 같습니다. 색과 빗금을 바꾸기 전에 체형부터 적어야 한다는 것을 이 그림들에서 배웠습니다. 옆구리의 윤곽을 고치는 방법은 <a href="01_distance.html#mf">체형 이야기의 네 번째 문제</a>에 있습니다.</p></div></section>"""
    js = """<script>(function(){var p=document.getElementById('lvp'),D=JSON.parse(p.dataset.lv),r=document.getElementById('lvr');function go(){var v=+r.value,a=Math.floor(v/25)*25,t=(v-a)/25,n=Math.round(v/25)*25;p.querySelectorAll('.lvs img').forEach(function(i){var k=+i.dataset.v;i.style.opacity=k===a?1:k===a+25?t:0;});document.getElementById('lvn').textContent=v+' — '+D[n].ko[0]+(t?' 쪽 (두 그림을 겹친 모습)':' (실제로 만든 그림)');document.getElementById('lvd').textContent='보이는 것: '+D[n].ko[1]+'. 선: '+D[n].ko[2]+'.';document.getElementById('lvt').textContent='Muscle level '+v+' out of 100: '+D[n].en+'.';}r.addEventListener('input',go);go();var q=document.getElementById('bkp'),z=document.getElementById('bkr'),F=[426,427,428,432,430],M=[539,534,543,548,589],G=[349,348,349,349,348];function gb(){var v=+z.value,a=Math.floor(v/25),t=(v-a*25)/25,n=Math.round(v/25);q.querySelectorAll('.bks img').forEach(function(i){var k=+i.dataset.v/25;i.style.opacity=k===a?1:k===a+1?t:0;});var f=function(A){var d=(A[n]/A[0]-1)*100;return Math.abs(d)<.5?'그대로':(d>0?'+':'−')+Math.abs(d).toFixed(0)+'%';};document.getElementById('bkd').innerHTML='<b>'+v+'</b>'+(t?' — 두 그림을 겹친 모습':' — 실제로 만든 그림')+'<br>근육 0과 견준 어깨 폭(가까운 그림에서 잰 값): 시아(고치기 전) <b>'+f(F)+'</b> · 시아(고친 뒤) <b>'+f(G)+'</b> · X2 <b>'+f(M)+'</b>';}z.addEventListener('input',gb);gb();document.querySelectorAll('.pt').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('.pt').forEach(function(c){c.setAttribute('aria-pressed',c===b);});document.querySelectorAll('.ptb').forEach(function(x){x.hidden=x.dataset.k!==b.dataset.k;});});});})();</script>"""
    write("muscle.html", s + kg_block("muscle", [FILES[1]]) + footer().replace("</body>", js + "</body>"))
CSS = """
/* 19편 추가 */
.stamps{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:16px 0}.stamps a{border:2px dashed #b9c3cf;border-radius:14px;padding:12px;text-align:center;text-decoration:none;color:var(--ink);display:block}.stamps b,.stamps span,.stamps small{display:block}.stamps span{font-size:13px;color:#5b6874}.stamps small{margin-top:4px;font-weight:700;color:#5b6874}.stamps a.got{border:2px solid #13733a;background:#e9f7ee}.stamps a.got small{color:#13733a}@media(max-width:600px){.stamps{grid-template-columns:1fr 1fr}}
.ws .host{flex-basis:100%;margin:4px 0}.host:empty{display:none}.host .proof{display:block;width:100%;max-width:420px;height:auto;border-radius:10px;border:1px solid #dfe5ec;margin-top:8px}.host .bub small{display:block;color:#5b6874}.host .line img:not(.proof){width:72px;height:72px}
.ws{border:0;padding:0;margin:0 0 12px;display:flex;flex-wrap:wrap;gap:8px}.ws legend{font-weight:700;margin-bottom:6px}.panel .ws .btn.ok{background:#13733a;border-color:#13733a;color:#fff}.panel .ws .btn.no{background:#b3261e;border-color:#b3261e;color:#fff}
.cutrow{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.panel .cut{padding:3px;border:2px solid #c9d3df;border-radius:8px;background:#fff;aspect-ratio:150/108;min-width:0}.panel .cut:disabled{opacity:.3}.cut svg{width:100%;height:100%;display:block}.panel .cut.empty{display:grid;place-items:center;border-style:dashed;color:#5b6874;font-size:13px;text-align:center}@media(max-width:600px){.cutrow{grid-template-columns:1fr 1fr}}
.dgbox{position:relative;cursor:crosshair;max-width:820px;margin:0 auto}.dgbox img{display:block;width:100%;height:auto;border-radius:10px;border:1px solid #dfe5ec}.pins{position:absolute;inset:0;pointer-events:none}.pin{position:absolute;transform:translate(-50%,-50%);width:28px;height:28px;border-radius:50%;display:grid;place-items:center;color:#fff;font-weight:700;border:2px solid #fff}.pin.ok{background:#13733a}.pin.no{background:#b3261e}

.art video{width:100%;height:auto;display:block}.muscle{margin:18px 0;padding:14px 18px;border-radius:12px;background:#fff5ea;border:1px solid #f3cfa6}.muscle>b{color:#a84f08}.muscle p{margin:4px 0 0}
.res{background:#fff7ec;border-left:4px solid var(--orange);padding:10px 14px;border-radius:6px}
.fl19{grid-template-columns:repeat(auto-fit,minmax(110px,1fr));margin-top:16px}.fl19 .soon{display:block;border:1px dashed #cfd7e0;border-radius:10px;padding:8px 10px;color:#5b6874;font-size:14px}.fl19 .soon b,.fl19 .soon small{display:block}
.c19 img,.c19 .redraw{width:100%;height:auto;aspect-ratio:16/9;border-radius:8px;display:block;object-fit:cover;margin-bottom:8px}.c19 .redraw{background:#f3f6fa;color:#5b6874;display:grid;place-items:center;font-size:14px}.c19.soon{border-style:dashed}.c19.soon small{color:#5b6874}
.box+.box{margin-top:14px}.pair .box+.box{margin-top:0}
.lvs{position:relative;aspect-ratio:16/9}.lvs img{position:absolute;inset:0;width:100%;height:100%}
.four{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:14px 0}.four .art{margin:0}@media(max-width:760px){.four{grid-template-columns:1fr 1fr}}
.tri{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.tri .art{margin:0}@media(max-width:600px){.tri{gap:6px}.tri figcaption{font-size:12px;padding:6px}}
.b4box{position:relative;max-width:300px;margin:10px auto;aspect-ratio:340/600;isolation:isolate}.b4box img{position:absolute;inset:0;width:100%;height:100%;mix-blend-mode:multiply;opacity:.75}
.tabs{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 12px}.pt[aria-pressed="true"]{background:var(--teal,#0f8a7e);color:#fff}
.promptbox summary{cursor:pointer;padding:6px 0}.whyl{padding-left:18px}
@media(max-width:600px){.panel{margin-left:-8px;margin-right:-8px}}
.ctrl label{max-width:100%;flex-wrap:wrap}.ctrl select,.ctrl button{max-width:100%}.ctrl select{min-width:0}
"""
if __name__ == "__main__":
    base = open(os.path.join(ROOT, "assets", "lab.css"), encoding="utf-8").read().split("\n/* 19편 추가 */")[0]
    open(os.path.join(ROOT, "assets", "lab.css"), "w", encoding="utf-8").write(base + CSS)
    write("assets/panels.js", "\n".join(open(os.path.join(ROOT, "build", f + ".js"), encoding="utf-8").read() for f in ("js_base", "js_tools", "js_fig", "js_xbody", "js_duel", "js_body", "js_team", "js_last","js_tail", "js_fit")))
    for P in PARTS + [P10]: build_part(P)
    build_fail(); build_practice()
    build_index()
    build_muscle()
    from camera19 import build_camera
    build_camera(write, kg_block, footer, AUTHOR_URL)
    build_video(write, kg_block, footer, AUTHOR_URL)
    from PIL import Image
    for k, c in (("og_index", "cover_index"), ("og_01", "cover_01"), ("og_02", "cover_02"), ("og_03", "cover_03"), ("og_04", "cover_04")):
        im = Image.open(os.path.join(ROOT, "assets", "img", c + ".webp")).convert("RGB"); w, h = im.size; nh = int(w * 630 / 1200)
        im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh)).resize((1200, 630)).save(os.path.join(ROOT, "assets", "og", k + ".jpg"), quality=82)
    import structure_page  # 구조 분해 페이지와 첫 화면의 움직이는 메뉴
    open(os.path.join(ROOT, "structure.html"), "w", encoding="utf-8").write(structure_page.page()); structure_page.link()
    import add_dolls; add_dolls.run()  # 인형으로 직접 돌려 보기
    print("ok")
