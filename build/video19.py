# -*- coding: utf-8 -*-
"""동영상편 video.html"""
import json
from parts19 import *
from meta19 import *
from content19 import T
# 이름, 제목, 길이, 부탁한 동작, [(시작, 끝, 이상한 일)]
V = [("guard_1", "하루 · 겨눔 잡기 ①", "곧게 섰다가 몸을 옆으로 돌려 겨눔 자세를 잡는다", [(1.1, 3.0, "앞으로 돌면 되는데 등까지 보이며 한 바퀴를 돕니다."), (3.4, 5.4, "부탁하지 않은 무릎 꿇기를 하고 2초쯤 머무릅니다."), (6.5, 7.2, "X2의 가슴에 글자 X2가 나타났다가 사라집니다.")]),
 ("guard_2", "하루 · 겨눔 잡기 ②", "①과 같은 요청문으로 한 번 더 만든 것", [(.9, 3.0, "이번에도 한 바퀴를 돕니다."), (6.5, 7.5, "X2의 둘레에 글자 X2가 여러 개 떠오릅니다.")]),
 ("rear_hand", "하루 · 뒷손 올리기", "앞손은 뻗은 채 두고 뒷손만 턱 옆으로 올린다", [(1.3, 5.3, "그대로 두라고 한 앞손까지 거두고 두 팔을 함께 올립니다.")]),
 ("punch", "시아 · 주먹에 몸 싣기", "주먹을 손바닥에 댄 채 뒷발부터 허리, 어깨를 차례로 돌린다", [(2.8, 4.9, "주먹을 떼었다가 다시 때리고, 손바닥을 지나쳐 버립니다."), (5.5, 6.05, "X2의 팔이 잠깐 하얗게 바뀝니다."), (6.2, 7.2, "X2의 둘레에 떨림 자국이 생깁니다.")]),
 ("windup", "모아 · 힘 모으기", "몸을 낮추며 한 주먹을 어깨 뒤로 당긴다", [(4.4, 7.0, "손에 활이 생겼습니다!"), (6.4, 7.35, "X2의 정강이에 고리 같은 것이 감깁니다.")]),
 ("strike", "모아 · 내지르기", "당겨 둔 주먹을 내질러 X2의 교차한 팔에 댄다", [(.4, 3.7, "모아의 다리가 X2처럼 짙은 색으로 변합니다. 그 사이 한 바퀴도 돕니다."), (3.8, 4.8, "X2의 몸에서 검은 털 같은 효과가 터집니다.")]),
 ("kick_8s", "하루 · 옆차기 (8초)", "접힌 무릎을 펴서 X2를 한 걸음 밀어낸다", [(.9, 1.9, "펴면 되는 다리를 바닥에 내려놓습니다."), (2.3, 5.8, "한 번 차고도 시간이 남아 X2가 물러났다 돌아오고, 하루가 다시 찹니다.")]),
 ("kick_4s_a", "하루 · 옆차기 (4초) ①", "같은 요청문, 길이만 4초", [(.3, 1.0, "다리를 내리고 몸을 돌렸다가 찹니다."), (1.6, 2.5, "부탁하지 않은 청록색 불꽃이 튀고 X2의 팔이 하얗게 바뀝니다."), (2.5, 3.4, "발을 내렸다가 한 번 더 찹니다.")]),
 ("kick_4s_b", "하루 · 옆차기 (4초) ②", "같은 요청문, 길이만 4초", [(.15, .7, "접힌 다리를 한 번 내렸다가 찹니다."), (3.5, 4.1, "끝 장면에서 멈추지 않고 발을 거둡니다.")])]
def vid(name, cap, loop=False, extra=""):
    return f'<figure class="art"><video src="assets/video/{name}.mp4" poster="assets/video/{name}.jpg" controls muted playsinline preload="none"{" loop" if loop else ""}{extra} width="960" height="540"></video><figcaption>{E(cap)}</figcaption></figure>'
CLIP = {(1, "s1"): ("fix_guard", "움직이는 예 — 곧게 섰다가 발을 벌리고 몸을 비스듬히 돌려 겨눔을 잡는 하루"), (1, "s2"): ("fix_rear", "움직이는 예 — 앞손은 그대로 두고 뒷손만 턱 옆으로 올리는 하루"), (1, "s3"): ("fix_kick", "움직이는 예 — 접힌 무릎을 펴서 X2를 한 걸음 밀어내는 하루"), (2, "s1"): ("fix_punch", "움직이는 예 — 주먹을 댄 채 뒷발, 허리, 어깨를 차례로 돌리는 시아"), (2, "s3"): ("fix_parry", "움직이는 예 — X2의 주먹을 몸 밖으로 흘려보내는 시아. 8초 영상에서 잘라 냈습니다"), (3, "s2"): ("fix_windup", "움직이는 예 — 몸을 낮추며 주먹을 뒤로 모으는 모아"), (3, "s3"): ("fix_strike", "움직이는 예 — 모은 주먹을 내질러 X2의 두 팔에 대는 모아")}
def clip(no, sid):
    c = CLIP.get((no, sid)); return vid(c[0], c[1], True) + '<p class="hint">고친 요청문으로 만든 영상입니다. <a href="video.html#after">만든 과정 보기</a></p>' if c else ""
AFTER = [("하루 · 겨눔 잡기", "guard_1", "fix_guard", "한 바퀴 돌고 무릎까지 꿇었습니다", "돌지 않고 발을 벌려 바로 겨눔을 잡습니다. X2의 글자도 없습니다"), ("하루 · 뒷손 올리기", "rear_hand", "fix_rear", "앞손까지 거두어 두 팔을 함께 올렸습니다", "앞손은 그대로 있고 뒷손만 올라갑니다"), ("하루 · 옆차기", "kick_8s", "fix_kick", "두 번 찼습니다", "한 번만 차고 발을 댄 채 머뭅니다. X2는 한 걸음 밀려납니다"), ("시아 · 주먹에 몸 싣기", "punch", "fix_punch", "주먹을 떼었다가 다시 때렸습니다", "주먹은 손바닥에 붙어 있고 뒷발, 허리, 어깨만 돌아갑니다"), ("모아 · 힘 모으기", "windup", "fix_windup", "손에 활이 생겼습니다", "빈 주먹만 뒤로 갑니다"), ("모아 · 내지르기", "strike", "fix_strike", "다리가 짙게 변하고 검은 효과가 터졌습니다", "다리 색이 그대로이고 효과가 없습니다. X2는 두 팔을 급히 교차해 막습니다")]
SEQ = [("seq_haru", "하루 — 겨눔, 거리 재기, 옆차기, 다시 겨눔", "발이 X2의 팔에 닿는 때는 부탁한 4초 즈음입니다. 찬 뒤에 다리를 접어 내리고 처음 겨눔으로 돌아옵니다."), ("seq_moa", "모아 — 천천히 모으고 빠르게 친다", "모으는 데 1초 넘게, 내지르는 데 0.5초도 걸리지 않습니다. 3장에서 배운 빠르기 차이가 그대로 보입니다."), ("seq_sia", "시아 — 치고, 받아 흘리고, 돌아온다", "이번에는 X2도 주먹을 뻗습니다. 시아가 몸을 낮추고 그 팔을 옆에서 밀어 흘립니다. 두 사람의 팔이 겹쳐도 색이 섞이지 않습니다.")]
def seq():
    c = "".join(f'<div class="failcard"><h3>{E(n)}</h3>{vid(k, w)}</div>' for k, n, w in SEQ)
    return f"""<section class="room" id="seqv"><div class="wrap"><h2>한 사람이 8초 동안 이어서 움직인다</h2><p>그림 두 장에서 네 장을 차례로 주고, 몇 초에 무엇을 할지 적어 만든 세 개입니다.</p>
{talk(T("주판|8초면 또 한 바퀴 돌겠군요!\n초파리|이번에는 8초를 대여섯 토막으로 나누어 적었습니다.\n시아:e16|…저도 이번엔 끝까지 안 멈췄어요.\n작화:e16|시아가 흘리는 순간의 어깨세모근 봤어? 힘을 빼면서도 버티… 앗, 연필."))}{c}
<p class="res"><b>실제 결과</b> — 세 개 모두 적은 차례대로 움직였습니다. 처음에 8초짜리 영상이 엉뚱한 일을 한 것과 견주면, <b>길이가 긴 것보다 할 일이 비어 있는 것</b>이 문제였을 수 있습니다. 8초라도 시간표를 채워 적으면 됩니다.</p>
<div class="box"><h4>시간표 적는 법</h4><ol><li>8초를 대여섯 토막으로 나눕니다.</li><li>토막마다 동작 하나와 끝나는 자세를 적습니다.</li><li>자세 그림이 있는 토막에는 (image 3)처럼 그림 번호를 붙입니다.</li><li>마지막 토막은 '제자리로 돌아와 멈춤'으로 둡니다.</li></ol></div></div></section>
<section class="room" id="softv"><div class="wrap"><h2>힘이 들어가는 다섯 사람</h2>{vid("soft_all", "왼쪽부터 하루, 시아, 모아, 작화선생, X1. 한 사람씩 차례로 근육이 드러난다")}<p>몸의 바깥선은 거의 그대로이고 안쪽 선과 빗금만 짙어집니다. 부위마다 만든 여덟 개는 <a href="muscle.html#soft">특별편</a>에서 볼 수 있습니다.</p>
<div class="limit"><b>주의할 점</b> — 실제로 힘을 주어도 이만큼 달라지지는 않습니다. 부드럽게 그린 그림과 단단하게 그린 그림 사이를 AI가 이은 것입니다. X1의 위팔은 처음 그림과 끝 그림의 팔 각도가 달라 팔꿈치도 함께 펴집니다. 작화선생의 아래팔 영상은 양옆이 검게 나와 가운데만 잘라 썼습니다.</div></div></section>"""
FOUR = [("four_1", "1_마주_선_겨눔", "① 마주 선 겨눔", "두 사람이 무릎을 굽혔다 폅니다. 한 번만 부탁했는데 두 번 했습니다."), ("four_2", "2_당긴_주먹", "② 당긴 주먹", "눈을 한 번 깜빡이고 눈썹에 힘이 들어갑니다. 웃음을 거두라고 했지만 입가의 웃음은 남았습니다."), ("four_3", "3_닿은_순간", "③ 닿은 순간", "머리카락만 흔들리고 X2는 밀려나지 않았습니다. 반걸음 미끄러지라고 부탁한 것이 나오지 않았습니다."), ("four_4", "4_내민_손", "④ 내민 손", "X2가 손을 뻗어 모아의 손을 잡습니다. 밝은 손과 짙은 손이 섞이지 않습니다.")]
def after():
    a = "".join(f'<div class="failcard"><h3>{E(t)}</h3><div class="pair"><div>{vid(x, "처음 — " + w)}</div><div>{vid(y, "고친 뒤 — " + z)}</div></div></div>' for t, x, y, w, z in AFTER)
    f = "".join(f'<div>{vid(k, n + " — " + w)}</div>' for k, d, n, w in FOUR)
    pr = "".join(pbx(n + " 요청문", rd("video_jobs_02", "D_네_장면", d, "플로우.txt")) for k, d, n, w in FOUR)
    return f"""<section class="room" id="after"><div class="wrap"><h2>고친 요청문으로 다시 만들었다</h2><p>같은 두 그림에 고친 문장을 넣어 다시 만든 여섯 개입니다. 도구에 4초가 없어 모두 5초로 나왔습니다.</p>
{talk(T("작화:e10|다시 재생해 봐!\n모아:e19|활이 없어요! 제 주먹이에요!\nX2:e16|제 이름도 이제 떠다니지 않습니다.\n주판|여섯 개 모두 성공입니다! 고친 줄이 전부 맞았습니다!\n초파리|여러 줄을 한꺼번에 고쳤습니다. 어느 줄이 고친 것인지는 아직 모릅니다."))}{a}
<p class="res"><b>실제 결과</b> — 처음 영상에서 찾은 실수가 여섯 개 모두에서 보이지 않습니다. 화면의 움직임은 앞의 2~3초에 몰려 있고, 그 뒤에는 거의 멈춰 있습니다. '남은 시간은 멈춤'이라고 적은 대로입니다.</p>
<div class="limit"><b>주의할 점</b> — 길이, 멈춤, 비유, 이름, 몸의 색을 한꺼번에 고쳤습니다. 그래서 어느 문장이 어떤 실수를 막았는지는 이 결과만으로 가를 수 없습니다. 하나씩 만든 것이라 다시 만들면 달라질 수도 있습니다.</div></div></section>
<section class="room" id="fourv"><div class="wrap"><h2>네 장면이 움직인다</h2><p><a href="10_four_cuts.html#board">10장의 네 장면</a>을 하나씩 영상으로 만들고 잘라 이었습니다.</p>{vid("four", "모아와 X2의 한 판 — 네 영상에서 2~3초씩 잘라 이은 9초")}<div class="four">{f}</div>
<div class="box"><h4>AI 결과, 그대로 써도 될까?</h4><p>③에서 X2가 밀려나지 않습니다. 왜 그럴까요?</p><details><summary>답 보기</summary><p>①~④에는 처음 그림만 주고 끝 그림을 주지 않았습니다. 위의 옆차기는 끝 그림이 있어 X2가 밀려난 자리까지 갔습니다. 크게 움직여야 하는 장면에는 <b>끝 그림</b>도 함께 주는 편이 안전해 보입니다. ④처럼 손만 움직이는 장면은 끝 그림이 없어도 나왔습니다.</p></details></div>
<details class="code"><summary>네 장면 요청문 펼치기</summary>{pr}</details></div></section>"""
CAUSE = [("vs_turn", "시간이 남으면 없는 동작을 만든다", "동작 하나에 8초를 주었습니다. 자세를 잡는 데는 1~2초면 되니, 남은 시간을 한 바퀴 돌기와 무릎 꿇기로 채웠습니다.", "8 seconds, one movement", "4 seconds. Seconds 0-1.5: the movement. Seconds 1.5-4: hold the last pose, almost still."),
 ("vs_bow", "비유를 글자 그대로 그린다", "'당겨진 활처럼 주먹을 당긴다'고 적었더니 정말 활을 쥐여 주었습니다. 사람에게는 비유지만 AI에게는 준비물입니다.", "pulls one fist far back behind her shoulder like a drawn bow", "pulls one closed empty fist back until it is beside her ear, elbow behind her shoulder"),
 ("vs_text", "이름을 화면에 쓴다", "요청문에 'X2 on the right'라고 적었더니 X2라는 글자를 그렸습니다. 글자를 넣지 말라는 말도 있었지만 이름이 더 강했습니다.", "X2 on the right only breathes", "The man in the beret on the right stays in his pose"),
 ("vs_arm", "겹치면 몸의 색이 바뀐다", "밝은 사람과 짙은 사람이 가까워지면 팔이나 다리의 색이 섞입니다. 짧은 순간이라 한 장씩 넘겨 봐야 보입니다.", "Each person keeps the same body", "His arms stay solid dark in every frame. Her arms and legs stay white paper in every frame.")]
def pbx(t, x): return f'<div class="promptbox"><b>{E(t)}</b><details><summary>요청문 펼치기</summary><pre>{E(x.strip())}</pre></details><button type="button" class="btn copy">복사하기</button></div>'
def rd(*p):
    import os
    return open(os.path.join(ROOT, "docs", *p), encoding="utf-8").read()
PA = [("01_하루_겨눔_잡기", "하루 · 겨눔 잡기", "b1_1_b", "b1_1_a", "한 바퀴 돌지 않게, 무릎 꿇지 않게"), ("02_하루_뒷손_올리기", "하루 · 뒷손 올리기", "b1_2_b", "b1_2_a", "앞손은 제자리에"), ("03_하루_옆차기", "하루 · 옆차기", "b1_3_b", "b1_3_a", "한 번만 차고 멈추기"), ("04_시아_주먹에_몸_싣기", "시아 · 주먹에 몸 싣기", "b2_1_b", "b2_1_a", "주먹을 떼지 않기"), ("05_모아_힘_모으기", "모아 · 힘 모으기", "b3_2_b", "b3_2_a", "활이라는 말 빼기"), ("06_모아_내지르기", "모아 · 내지르기", "b3_2_a", "b3_3_a", "한 번만 치고 효과 없이")]
PB = [("neck", "01_모아_목과어깨"), ("arm", "02_시아_팔"), ("triceps", "03_X1_위팔뒤"), ("forearm", "04_작화선생_아래팔"), ("back", "05_시아_등"), ("side", "06_모아_옆구리"), ("belly", "07_작화선생_배"), ("thigh", "08_하루_허벅지"), ("all", "09_다섯명_전신")]
PC = [("4_세_사람_10초", "세 사람 · 10초", ["b1_1_a", "b1_2_a", "b1_3_a", "b2_1_a", "b3_2_a", "b3_3_a"]), ("1_하루_연속동작", "하루 · 8초", ["b1_1_b", "b1_1_a", "b1_2_a", "b1_3_a"]), ("2_모아_연속동작", "모아 · 8초", ["b3_2_b", "b3_2_a", "b3_3_a"]), ("3_시아_연속동작", "시아 · 8초", ["b2_1_a", "b2_3_a"])]
def pics(ks, lab):
    return '<div class="four">' + "".join(f'<figure class="art"><a href="assets/img/{k}.webp" download><img src="assets/img/{k}.webp" alt="{E(l)}" width="1672" height="941" loading="lazy"></a><figcaption>{E(l)}</figcaption></figure>' for k, l in zip(ks, lab)) + '</div>'
def oneshot():
    ps = "".join(pbx(n, rd("video_jobs_02", "플로우_10초_그림3장", f)) for n, f in (("세 사람 요청문 · 그림 3장", "A_세사람_요청문.txt"), ("네 장면 요청문 · 그림 3장", "B_네장면_요청문.txt")))
    return f"""<section class="room" id="oneshot"><div class="wrap"><h2>한 번에 만든 10초</h2><p>지금까지는 영상을 따로 만들어 이어 붙였습니다. 이번에는 그림 석 장과 시간표 하나로, 장면이 바뀌는 10초를 한 번에 부탁했습니다. 구글 플로우로 만들었습니다.</p>
{talk(T("주판|자르고 붙일 필요가 없습니다! 이제 편집은 끝났습니다!\n초파리|부탁한 시각에 장면이 바뀌었는지부터 재 봅시다.\n모아|네 장면은 정확해요. 2초, 4초, 7초!\n하루|저는… 머리가 짧아졌어요."))}
<div class="failcard"><h3>네 장면 — 모아와 X2의 한 판</h3>{vid("one_four", "마주 섬, 당긴 주먹, 닿은 순간, 내민 손이 10초 안에 이어진다")}
<ul><li><b>잘된 곳</b> — 장면이 부탁한 2초, 4초, 7초에 바뀝니다. 그림을 주지 않고 글로만 부탁한 첫 장면도 같은 인물과 연필선으로 나왔습니다.</li><li><b>더 좋아진 곳</b> — 주먹이 닿은 채로 시작하라고 적었는데, 모아가 한 발 내디디며 때립니다. 부탁과 다르지만 때린 느낌은 더 잘 납니다.</li><li><b>어긋난 곳</b> — X2의 두 발은 이번에도 제자리입니다. 마지막에는 손끝이 살짝 닿았다가 다시 떨어지고, 두 손을 맞잡지 않습니다.</li></ul></div>
<div class="failcard"><h3>세 사람 — 하루, 시아, 모아</h3>{vid("one_three", "세 사람이 차례로 X2와 겨룬다. 발과 주먹은 한 번씩만 닿는다")}
<ul><li><b>잘된 곳</b> — 발과 주먹이 X2의 팔과 손바닥에 한 번씩만 닿습니다. 세 사람의 얼굴이 서로 섞이지 않고, 팔다리의 밝기도 바뀌지 않습니다.</li><li><b>어긋난 곳</b> — 거리를 한 번만 재라고 했는데 하루가 두 주먹을 번갈아 뻗습니다. 하루의 긴 머리가 사라지고 번만 남았습니다. 모아는 부탁한 6초보다 조금 늦게 나옵니다.</li><li><b>눈여겨볼 곳</b> — X2의 어깨가 참고 그림보다 넓고, 모두 정강이에서 화면이 잘려 발이 보이지 않습니다. 발 디딤을 보여 줄 영상이라면 'full body, both feet visible'을 더합니다.</li></ul></div>
<p class="res"><b>실제 결과</b> — 장면을 바꾸는 시각과 닿는 횟수는 잘 지켰습니다. 몸이 밀려나거나 손을 맞잡는 것처럼 <b>자세의 끝이 달라지는 일</b>은 두 영상 모두에서 약했습니다. 참고 그림에 있는 자세까지만 가고 멈춘 것으로 보입니다.</p>
<div class="box"><h4>따로 만들까, 한 번에 만들까</h4><div class="tbl"><table><thead><tr><th></th><th>따로 만들어 잇기</th><th>한 번에 만들기</th></tr></thead><tbody><tr><th>좋은 점</th><td>끝 그림을 줄 수 있어 밀려나는 자리까지 정할 수 있습니다. 나쁜 장면만 다시 만듭니다.</td><td>자르고 붙이지 않아도 됩니다. 장면마다 종이 색과 선 굵기가 비슷합니다.</td></tr><tr><th>아쉬운 점</th><td>장면마다 만들고 이어야 합니다.</td><td>한 장면이 틀려도 10초를 모두 다시 만들어야 합니다.</td></tr><tr><th>알맞은 때</th><td>때리고 밀려나는 큰 동작</td><td>장면이 빠르게 바뀌는 짧은 이야기</td></tr></tbody></table></div></div>
<details class="code"><summary>두 영상의 요청문 펼치기</summary>{ps}</details>
<div class="limit"><b>주의할 점</b> — 한 번씩만 만든 결과입니다. 앞의 네 영상과는 만든 도구와 준 그림이 달라서, 어느 방법이 낫다고 단정하기는 이릅니다.</div></div></section>"""
def warp():
    im = lambda k, a: f'<figure class="art"><img src="assets/img/{k}.webp" alt="{E(a)}" width="1280" height="720" loading="lazy"><figcaption>{E(a)}</figcaption></figure>'
    return f"""<section class="room" id="warp"><div class="wrap"><h2>손을 흔들었더니 빌딩이 휘었다</h2><p>GPT에 하루가 8초 동안 인사하는 영상을 부탁해 받은 파일입니다. 연필선이 아니라 채색 그림이고, 하루의 손 둘레를 보면 됩니다.</p>{vid("warp_wave", "GPT에서 받은 8초 인사 영상 — 손 뒤의 빌딩과 창가 선반이 물결친다", True)}
{talk(T("주판|완성! 하루가 손을 흔듭니다!\n초파리|손은 그대로입니다. 흔들리는 것은 뒤에 있는 빌딩입니다.\n하루|저는 인사만 했는데 도시가 휘고 있어요.\n작화:e10|손가락 마디가 하나도 안 움직였잖아! 이건 동작이 아니라 고무판이야!"))}
<div class="pair"><div>{im("warp_0s", "0초 — 빨간 점선에 맞춰 곧게 선 빌딩")}</div><div>{im("warp_2s", "2.5초 — 같은 빌딩의 옆선이 점선에서 벗어나 휜다")}</div></div>
<p class="res"><b>실제 결과</b> — 8초 내내 하루의 자세와 표정, 손 모양이 거의 같습니다. 대신 손 뒤의 빌딩이 S자로 휘고 선반이 물결칩니다. 그림 한 장에서 손 둘레를 당겼다 놓은 것으로 보입니다. 새로 그린 동작이 없습니다.</p>
<div class="box"><h4>가짜 움직임을 알아보는 세 가지</h4><ol><li><b>관절</b> — 손가락과 팔꿈치의 각도가 바뀌는지 봅니다.</li><li><b>뒤의 곧은 선</b> — 창틀이나 빌딩이 함께 휘지 않는지 봅니다.</li><li><b>가려진 곳</b> — 손이 지나간 자리에 뒤 배경이 새로 그려지는지 봅니다.</li></ol></div>
<div class="box"><h4>AI 결과, 그대로 써도 될까?</h4><p>이 방법은 언제나 쓸모가 없을까요?</p><details><summary>답 보기</summary><p>머리카락이 살짝 흔들리거나 숨을 쉬는 정도라면 그림 한 장을 조금 당기는 것으로도 넉넉합니다. 배경이 비어 있으면 휜 것도 눈에 띄지 않습니다. 주먹이 나가거나 몸이 밀려나는 장면은 자세를 새로 그려야 합니다.</p></details></div>
<div class="limit"><b>주의할 점</b> — GPT가 어떤 방법으로 만들었는지는 볼 수 없어 영상만 보고 짐작했습니다. 한 번 부탁해 받은 결과이므로, 다시 부탁하면 다르게 나올 수 있습니다.</div>
{quiz("AI가 만든 영상에서 하루가 손을 흔듭니다. 동작을 새로 그렸는지 알아보려면 어디를 먼저 볼까요?", ["얼굴의 웃음", "손 뒤에 있는 창틀", "영상의 길이"], 1, "그림을 당겨서 만든 움직임은 뒤에 있는 곧은 선까지 끌고 갑니다. 창틀이 휘면 의심해 볼 만합니다.", "휘어진 빌딩을 떠올려 보세요.")}</div></section>"""
def prompts():
    c = "".join(f'<div class="failcard"><h3>{E(t)}</h3>{pics(ks, [f"{i}번 그림" for i in range(1, len(ks) + 1)])}{pbx("요청문", rd("video_jobs_02", "C_연속동작", d, "요청문.txt"))}</div>' for d, t, ks in PC)
    a = "".join(f'<div class="failcard"><h3>{E(t)}</h3><p>고친 점: {E(w)}</p>{pics([x, y], ["처음 그림", "끝 그림"])}{pbx("고친 요청문 · 4초", rd("video_jobs_02", "A_다시_4초", d, "플로우.txt"))}{pbx("처음 요청문 — 위의 실수가 나온 것", rd("video_jobs", "A_지금_바로", d, "플로우.txt"))}</div>' for d, t, x, y, w in PA)
    b = "".join(f'<div class="failcard"><h3>{E(d[3:].replace("_", " · "))}</h3>{pics([f"fs_{k}_soft", f"fs_{k}_hard"], ["처음 그림", "끝 그림"])}{pbx("요청문 · 4초", rd("video_jobs_02", "B_부드럽게_단단하게", d, "요청문.txt"))}</div>' for k, d in PB)
    return f"""<section class="room" id="prompts"><div class="wrap"><h2>영상 요청문 모음 — 복사해서 바로 쓰기</h2><div class="box"><ol><li>그림을 눌러 내려받습니다.</li><li>영상 도구에서 처음 그림과 끝 그림 자리에 올립니다. 연속 동작은 번호 차례대로 올립니다.</li><li>요청문을 붙여 넣고 길이를 고릅니다.</li></ol><p class="hint"><a href="#after">처음 그림에서 끝 그림까지</a> 여섯 개, <a href="#seqv">8초 연속 동작</a> 세 개, <a href="#softv">힘이 들어가는 영상</a> 아홉 개는 결과를 확인했습니다. '세 사람 · 10초'는 아직 만들어 보지 못했습니다.</p></div>
<h3>연속 동작</h3><p>'세 사람 · 10초'는 위의 제일 잘된 영상과 같은 흐름을 만들려고 새로 쓴 것입니다. 그 영상을 실제로 만든 요청문은 아닙니다.</p>{c}
<h3>처음 그림에서 끝 그림까지</h3>{a}
<details class="code"><summary>부드럽게에서 단단하게 — 힘이 들어가는 영상 9개 펼치기</summary>{b}</details></div></section>"""
def build_video(write, kg, footer, AUTHOR):
    data = E(json.dumps([dict(k=k, n=n, a=a, f=f) for k, n, a, f in V], ensure_ascii=False))
    cs = "".join(f'<div class="failcard"><h3>{i}. {E(t)}</h3>{art(k, t, "16/9", "영상에서 멈춘 장면")}<p>{E(w)}</p><div class="tbl"><table><tbody><tr><th>처음 문장</th><td><code>{E(a)}</code></td></tr><tr><th>고친 문장</th><td><code>{E(b)}</code></td></tr></tbody></table></div></div>' for i, (k, t, w, a, b) in enumerate(CAUSE, 1))
    seg = [(0, "하루 겨눔"), (3.0, "옆차기"), (4.45, "시아 주먹"), (6.15, "모아 힘 모으기"), (7.6, "내지르기"), (8.6, "모두 모임")]
    s = head(f"{SERIES} 동영상편 — 움직이면 드러나는 실수", "멈춘 그림에서는 안 보이던 실수를 영상 열 개에서 찾고, 요청문을 고쳐 다시 만듭니다.", "og_index.jpg", "video.html")
    s += nav([("#best", "잘된 영상"), ("#find", "이상한 곳 찾기"), ("#why", "네 가지 까닭"), ("#time", "길이"), ("#fix", "고친 틀"), ("#after", "다시 만들기"), ("#fourv", "네 장면"), ("#seqv", "연속 동작"), ("#oneshot", "한 번에 10초"), ("#warp", "휘어진 빌딩"), ("#prompts", "요청문 모음"), ("index.html", "목차")])
    s += f"""<header class="hero"><div class="wrap"><span class="kicker">동영상편 · 영상 서른다섯 개</span><h1>움직이면 드러나는 실수</h1><p class="lead">처음 그림과 끝 그림은 완벽한데, 그 사이에 활이 나타나고 글자가 떠오릅니다. 어디서 왜 그랬는지 찾아봅니다.</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section><div class="wrap">{three("두 그림 사이를 AI가 이은 영상에서 이상한 순간을 찾고, 그 까닭을 요청문에서 찾습니다.", "시작과 끝이 맞아도 가운데는 AI가 지어냅니다. 재생만 해서는 놓치기 쉽습니다.", "짧은 영상 만들기, 게임 동작의 초안, AI 영상을 쓰기 전 검사에 씁니다.", ABBR)}
{talk(T("작화|드디어 움직인다! 재생해 봐!\\n모아:e15|제가 힘을 모으고… 어? 저 왜 활을 들고 있어요?\\n주판|신무기입니다! 공격력이 올랐습니다!\\nX2|제 가슴에 제 이름이 적혔습니다.\\n초파리|주문에 없던 물건입니다. 주문서를 봅시다."))}</div></section>
<section class="room" id="best"><div class="wrap"><h2>제일 잘된 영상 — 10초에 여섯 동작</h2>{vid("combo", "하루, 시아, 모아가 차례로 X2와 겨루는 연속 동작", extra=' id="cbv"')}
<div class="tabs">{''.join(f'<button type="button" class="btn" data-t="{t}">{E(n)}</button>' for t, n in seg)}</div>
<div class="box"><h4>왜 잘됐을까</h4><ul><li><b>동작 하나에 1~2초</b> — 시아의 주먹은 0.2초 만에 뻗고 1초쯤 머뭅니다. 남는 시간이 없어 엉뚱한 일을 하지 않습니다.</li><li><b>때리기 전에 모은다</b> — 모아는 1초 넘게 몸을 낮추고 0.3초쯤 만에 내지릅니다. 3장에서 배운 차례 그대로입니다.</li><li><b>인물이 바뀔 때 장면을 끊는다</b> — 한 사람이 다른 사람으로 녹아 변하지 않습니다.</li></ul></div>
<div class="box"><h4>그래도 고칠 곳</h4><ul><li>마지막 단체 장면에서 하루처럼 생긴 사람이 둘이고 모아가 보이지 않습니다. 맨 왼쪽은 모아의 머리결에 하루의 번과 남색 줄이 섞였습니다.</li><li>같은 장면에서 어떤 사람은 연필선, 어떤 사람은 색칠한 그림입니다. 화풍이 다른 참고 그림을 섞은 탓으로 보입니다.</li><li>X2는 모아의 주먹을 막을 때 두 팔을 교차하지 않고 겨눔 자세 그대로 받습니다.</li></ul></div></div></section>
<section class="room" id="find"><div class="wrap"><h2>이상한 곳 찾기</h2>
<div class="panel" id="vf" data-v="{data}"><div class="ph"><b>실험 영-1</b><small>이상한 순간에 '여기!'를 눌러 보세요</small></div>
<div class="ctrl"><label>영상 <select id="vs">{''.join(f'<option value="{i}"{" selected" if k == "windup" else ""}>{E(n)}</option>' for i, (k, n, _a, _f) in enumerate(V))}</select></label><label>빠르기 <select id="vr"><option value="1">보통</option><option value="0.5" selected>절반</option><option value="0.25">4분의 1</option></select></label></div>
<p id="va" class="hint"></p><video id="vv" controls muted playsinline preload="metadata" style="width:100%;height:auto;border-radius:10px;border:1px solid #d5dce5" width="960" height="540"></video>
<svg id="vl" viewBox="0 0 440 34" role="img" aria-label="찾은 구간을 보여 주는 시간 줄"></svg>
<div class="tabs"><button type="button" class="btn" id="vh">여기!</button><button type="button" class="btn" id="vb">한 장 뒤로</button><button type="button" class="btn" id="vn">한 장 앞으로</button><button type="button" class="btn" id="vo">답 보기</button></div><div class="readout" id="vd" aria-live="polite"></div></div>
<p>보통 빠르기에서는 X2의 팔이 하얗게 바뀌는 순간이 0.5초도 안 됩니다. 절반 빠르기로 한 번, 한 장씩 넘기며 한 번, 두 번은 보아야 합니다.</p></div></section>
<section class="room" id="why"><div class="wrap"><h2>네 가지 까닭과 고친 문장</h2>{cs}
{talk(T("작화:e04|'활처럼'은 내가 제일 좋아하는 설명인데!\\n초파리|사람에게는 좋은 설명입니다. 그림 주문서에는 재료로 읽힙니다.\\n박사|비유는 배울 때 쓰고, 주문할 때는 손과 팔꿈치의 자리를 적습니다."))}
<div class="limit"><b>주의할 점</b> — 까닭은 요청문과 결과를 견주어 짐작한 것입니다. 활과 글자는 요청문에 그 말이 있어 거의 분명하지만, 색이 섞이는 까닭은 더 만들어 견줘 봐야 알 수 있습니다.</div></div></section>
<section class="room" id="time"><div class="wrap"><h2>길이만 바꿔 보기 — 8초와 4초</h2><p>같은 그림, 같은 문장으로 길이만 다르게 만든 옆차기입니다.</p><div class="pair"><div>{vid("kick_8s", "8초 — 두 번 차고 X2가 물러났다 돌아온다")}</div><div>{vid("kick_4s_b", "4초 — 한 번 차고 머문다")}</div></div>
<p class="res"><b>실제 결과</b> — 4초 둘 가운데 하나는 한 번만 차고 2초 넘게 자세를 지켰습니다. 다른 하나는 4초 안에서도 두 번 찼습니다. 길이를 줄이면 나아지지만, <b>남은 시간에 무엇을 할지</b>도 적어야 합니다.</p>
<div class="box"><h4>AI 결과, 그대로 써도 될까?</h4><p>8초 영상의 가운데 3초가 엉망입니다. 버려야 할까요?</p><details><summary>답 보기</summary><p>앞이나 뒤의 멀쩡한 부분만 잘라 쓰면 됩니다. 위의 옆차기 8초도 마지막 2초는 깨끗합니다. 아래의 네 장면도 5초짜리 영상 네 개에서 2~3초씩 잘라 이은 것입니다.</p></details></div></div></section>
<section class="room" id="fix"><div class="wrap"><h2>고친 요청문의 틀</h2><div class="promptbox"><pre>Start on the first frame and finish exactly on the last frame. 4 seconds.
0.0-1.5s: ONE movement only: [움직일 부분과 시작 자리, 끝 자리].
1.5-4.0s: she holds the last pose. Only the hair and the hem settle.
The man in the beret keeps his pose the whole time; his feet do not move.
Her hands are empty in every frame. No new objects, no letters, no effect lines, no sparks.
His arms and legs stay solid dark in every frame; hers stay white paper in every frame.
She never turns her back to the camera and never kneels.
Locked camera, no cuts. Pencil drawing on white paper from start to end.</pre><button type="button" class="btn copy">복사하기</button></div>
<ol class="solve"><li>동작은 하나, 시간은 짧게, 남은 시간은 '멈춤'이라고 적습니다.</li><li>비유와 이름을 지우고 손, 팔꿈치, 발의 자리로 바꿉니다.</li><li>한 번 나온 실수는 '하지 않는다'로 한 줄 더합니다.</li></ol>
{quiz("'번개처럼 빠르게 찬다'라고 적으려고 합니다. 어떤 일이 생기기 쉬울까요?", ["발차기가 정확해진다", "화면에 번개가 그려진다", "영상이 짧아진다"], 1, "활과 같은 일입니다. 'the leg extends in 0.3 seconds'처럼 시간으로 적는 편이 안전합니다.", "모아의 손에 활이 생긴 까닭을 떠올려 보세요.")}</div></section>{after()}{seq()}{oneshot()}{warp()}{prompts()}"""
    js = """<script>(function(){var q=function(i){return document.getElementById(i);},p=q('vf'),D=JSON.parse(p.dataset.v),v=q('vv'),got=[],marks=[];
document.querySelectorAll('[data-t]').forEach(function(b){b.onclick=function(){var c=q('cbv');var go=function(){c.currentTime=+b.dataset.t;c.play();};if(c.readyState>0)go();else{c.addEventListener('loadedmetadata',go,{once:true});c.preload='auto';c.load();}};});
function cur(){return D[+q('vs').value];}
function draw(){var d=v.duration||8,s=q('vl'),h='<rect x="4" y="12" width="432" height="10" rx="5" fill="#e4e9f0"/>';cur().f.forEach(function(f,i){if(got[i])h+='<rect x="'+(4+432*f[0]/d)+'" y="9" width="'+(432*(Math.min(f[1],d)-f[0])/d)+'" height="16" rx="4" fill="#f2a65a"/>';});marks.forEach(function(m){h+='<path d="M'+(4+432*m/d)+' 4 v26" stroke="#c0392b" stroke-width="2"/>';});h+='<circle cx="'+(4+432*v.currentTime/d)+'" cy="17" r="6" fill="#0f8a7e"/>';s.innerHTML=h;}
function say(x){var f=cur().f,n=got.filter(Boolean).length;q('vd').innerHTML='<b>'+n+' / '+f.length+' 찾음</b>'+(x?'<br>'+x:'')+f.map(function(z,i){return got[i]?'<br>'+z[0].toFixed(1)+'초부터 — '+z[2]:'';}).join('');draw();}
function load(){got=[];marks=[];v.src='assets/video/'+cur().k+'.mp4';v.poster='assets/video/'+cur().k+'.jpg';v.playbackRate=+q('vr').value;q('va').textContent='부탁한 동작: '+cur().a;say('');}
v.addEventListener('timeupdate',draw);v.addEventListener('loadedmetadata',function(){v.playbackRate=+q('vr').value;draw();});q('vs').onchange=load;q('vr').onchange=function(){v.playbackRate=+q('vr').value;};
q('vh').onclick=function(){v.pause();var t=v.currentTime,ok=false,old=false;cur().f.forEach(function(f,i){if(t>=f[0]-.15&&t<=f[1]+.15){if(got[i])old=true;else{got[i]=true;ok=true;}}});marks.push(t);say(ok?'찾았습니다!':old?'이미 찾은 곳입니다.':t.toFixed(1)+'초에는 눈에 띄는 문제가 없습니다. 손, 다리의 색, X2 둘레를 다시 보세요.');};
function step(d){v.pause();v.currentTime=Math.max(0,Math.min((v.duration||8)-.02,v.currentTime+d/24));}q('vb').onclick=function(){step(-1);};q('vn').onclick=function(){step(1);};q('vo').onclick=function(){got=cur().f.map(function(){return true;});say('');};load();})();</script>"""
    write("video.html", s + kg("video", ["03_moment.html"]) + footer().replace("</body>", js + "</body>"))
