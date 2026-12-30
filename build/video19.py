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
CLIP = {(1, "s1"): ("combo_guard", "움직이는 예 — 곧게 섰다가 겨눔을 잡고 앞손을 뻗는 하루. 끝에서 뒷손이 얼굴보다 높이 올라간 것은 어색합니다."), (1, "s3"): ("combo_kick", "움직이는 예 — 무릎을 접어 올렸다가 펴서 차고, 다시 접어 거두는 하루"), (2, "s1"): ("combo_punch", "움직이는 예 — 뒷발과 허리가 함께 나가는 시아의 주먹"), (3, "s2"): ("combo_moa", "움직이는 예 — 힘을 모았다가 내지르는 모아. 모으는 시간이 치는 시간보다 훨씬 깁니다.")}
def clip(no, sid):
    c = CLIP.get((no, sid)); return vid(c[0], c[1], True) + '<p class="hint">10초짜리 연속 동작 영상에서 잘라 낸 부분입니다. <a href="video.html#prompts">영상 요청문 보기</a></p>' if c else ""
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
def prompts():
    c = "".join(f'<div class="failcard"><h3>{E(t)}</h3>{pics(ks, [f"{i}번 그림" for i in range(1, len(ks) + 1)])}{pbx("요청문", rd("video_jobs_02", "C_연속동작", d, "요청문.txt"))}</div>' for d, t, ks in PC)
    a = "".join(f'<div class="failcard"><h3>{E(t)}</h3><p>고친 점: {E(w)}</p>{pics([x, y], ["처음 그림", "끝 그림"])}{pbx("고친 요청문 · 4초", rd("video_jobs_02", "A_다시_4초", d, "플로우.txt"))}{pbx("처음 요청문 — 위의 실수가 나온 것", rd("video_jobs", "A_지금_바로", d, "플로우.txt"))}</div>' for d, t, x, y, w in PA)
    b = "".join(f'<div class="failcard"><h3>{E(d[3:].replace("_", " · "))}</h3>{pics([f"fs_{k}_soft", f"fs_{k}_hard"], ["처음 그림", "끝 그림"])}{pbx("요청문 · 4초", rd("video_jobs_02", "B_부드럽게_단단하게", d, "요청문.txt"))}</div>' for k, d in PB)
    return f"""<section class="room" id="prompts"><div class="wrap"><h2>영상 요청문 모음 — 복사해서 바로 쓰기</h2><div class="box"><ol><li>그림을 눌러 내려받습니다.</li><li>영상 도구에서 처음 그림과 끝 그림 자리에 올립니다. 연속 동작은 번호 차례대로 올립니다.</li><li>요청문을 붙여 넣고 길이를 고릅니다.</li></ol><p class="hint">여기 있는 고친 요청문은 아직 결과를 확인하지 못했습니다. 만든 결과가 나오면 처음 것과 나란히 싣습니다.</p></div>
<h3>연속 동작</h3><p>'세 사람 · 10초'는 위의 제일 잘된 영상과 같은 흐름을 만들려고 새로 쓴 것입니다. 그 영상을 실제로 만든 요청문은 아닙니다.</p>{c}
<h3>처음 그림에서 끝 그림까지</h3>{a}
<details class="code"><summary>부드럽게에서 단단하게 — 힘이 들어가는 영상 9개 펼치기</summary>{b}</details></div></section>"""
def build_video(write, kg, footer, AUTHOR):
    data = E(json.dumps([dict(k=k, n=n, a=a, f=f) for k, n, a, f in V], ensure_ascii=False))
    cs = "".join(f'<div class="failcard"><h3>{i}. {E(t)}</h3>{art(k, t, "16/9", "영상에서 멈춘 장면")}<p>{E(w)}</p><div class="tbl"><table><tbody><tr><th>처음 문장</th><td><code>{E(a)}</code></td></tr><tr><th>고친 문장</th><td><code>{E(b)}</code></td></tr></tbody></table></div></div>' for i, (k, t, w, a, b) in enumerate(CAUSE, 1))
    seg = [(0, "하루 겨눔"), (3.0, "옆차기"), (4.45, "시아 주먹"), (6.15, "모아 힘 모으기"), (7.6, "내지르기"), (8.6, "모두 모임")]
    s = head(f"{SERIES} 동영상편 — 움직이면 드러나는 실수", "멈춘 그림에서는 안 보이던 실수를 영상 열 개에서 찾고, 요청문을 고칩니다.", "og_index.jpg", "video.html")
    s += nav([("#best", "잘된 영상"), ("#find", "이상한 곳 찾기"), ("#why", "네 가지 까닭"), ("#time", "길이"), ("#fix", "고친 틀"), ("#prompts", "요청문 모음"), ("index.html", "목차")])
    s += f"""<header class="hero"><div class="wrap"><span class="kicker">동영상편 · 영상 열 개</span><h1>움직이면 드러나는 실수</h1><p class="lead">처음 그림과 끝 그림은 완벽한데, 그 사이에 활이 나타나고 글자가 떠오릅니다. 어디서 왜 그랬는지 찾아봅니다.</p>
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
<div class="box"><h4>AI 결과, 그대로 써도 될까?</h4><p>8초 영상의 가운데 3초가 엉망입니다. 버려야 할까요?</p><details><summary>답 보기</summary><p>앞이나 뒤의 멀쩡한 부분만 잘라 쓰면 됩니다. 위의 옆차기 8초도 마지막 2초는 깨끗합니다. 이 편의 1~3장에 넣은 움직이는 예도 긴 영상에서 1~3초만 잘라 낸 것입니다.</p></details></div></div></section>
<section class="room" id="fix"><div class="wrap"><h2>고친 요청문의 틀</h2><div class="promptbox"><pre>Start on the first frame and finish exactly on the last frame. 4 seconds.
0.0-1.5s: ONE movement only: [움직일 부분과 시작 자리, 끝 자리].
1.5-4.0s: she holds the last pose. Only the hair and the hem settle.
The man in the beret keeps his pose the whole time; his feet do not move.
Her hands are empty in every frame. No new objects, no letters, no effect lines, no sparks.
His arms and legs stay solid dark in every frame; hers stay white paper in every frame.
She never turns her back to the camera and never kneels.
Locked camera, no cuts. Pencil drawing on white paper from start to end.</pre><button type="button" class="btn copy">복사하기</button></div>
<ol class="solve"><li>동작은 하나, 시간은 짧게, 남은 시간은 '멈춤'이라고 적습니다.</li><li>비유와 이름을 지우고 손, 팔꿈치, 발의 자리로 바꿉니다.</li><li>한 번 나온 실수는 '하지 않는다'로 한 줄 더합니다.</li></ol>
{quiz("'번개처럼 빠르게 찬다'라고 적으려고 합니다. 어떤 일이 생기기 쉬울까요?", ["발차기가 정확해진다", "화면에 번개가 그려진다", "영상이 짧아진다"], 1, "활과 같은 일입니다. 'the leg extends in 0.3 seconds'처럼 시간으로 적는 편이 안전합니다.", "모아의 손에 활이 생긴 까닭을 떠올려 보세요.")}</div></section>{prompts()}"""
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
