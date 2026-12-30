# -*- coding: utf-8 -*-
"""구조 분해 페이지의 자료(19편 격투·전투 편). 좌표는 1200×675 그림에서 눈으로 짚은 위치이고, 비율과 각도는 이 좌표로 계산한다.
사람마다 색 하나: 파랑 = 하루·시아·모아·작화선생, 주황 = 상대. 빨강 점 = 닿는 곳, 노랑 화살표 = 힘이 가는 길."""
import math
A, B = "#2458d6", "#e8731a"
def D(a, b): return math.hypot(a[0]-b[0], a[1]-b[1])
def up(a, b): return abs(math.degrees(math.atan2(b[0]-a[0], a[1]-b[1])))      # 세로선에서 기운 각도
def flat(a, b): t = abs(math.degrees(math.atan2(b[1]-a[1], b[0]-a[0]))); return min(t, 180-t)
def bend(a, k, b): return abs((math.degrees(math.atan2(a[1]-k[1], a[0]-k[0]) - math.atan2(b[1]-k[1], b[0]-k[0])) + 180) % 360 - 180)
def fig(c, head, *limbs, w=8):
    x, y, r = head; s = [("path", f"M{x-r},{y} a{r},{r} 0 1,0 {2*r},0 a{r},{r} 0 1,0 {-2*r},0", c, 4)]
    for L in limbs: s.append(("line", list(L), c, w))
    for L in limbs: s += [("dot", p, c, 8) for p in L]
    return s
def hit(p, r=15): return [("dot", p, "con", r)]
def force(*p): return [("line", list(p), "sun", 6, "", True)]
def floor(y, a=40, b=1160): return [("line", [(a, y), (b, y)], "out", 3)]
W = {"haru": "Haru, an adult woman in her twenties with very long light hair, two round buns on top of the head and one navy streak in the center of the bangs",
     "sia": "Sia, an adult woman in her twenties with waist-long straight black hair and calm eyes",
     "moa": "Moa, an adult woman in her twenties with long loose wavy light hair and a small white ribbon at her LEFT ear",
     "teacher": "the Drawing Teacher, an adult woman in her late twenties with a chin-length dark navy bob and a yellow pencil behind her LEFT ear",
     "x2": "the man in the beret, an adult man, a solid dark graphite figure with round teal glasses, teal wristbands and a small white cheek mark"}
def two(l, r): return f"two adults in a friendly sparring match. LEFT PERSON: {W[l]}. RIGHT PERSON: {W[r]}. All wear a light-gray sleeveless training top, dark-gray training shorts and bare feet. Each woman has two sheets: first her body shape, then her face and hair"
def two_top(l, r): return two(l, r).replace("LEFT PERSON", "LOWER PERSON (standing)").replace("RIGHT PERSON", "UPPER PERSON (carried on the back)")
def two_deep(l, r): return two(l, r).replace("LEFT PERSON", "FRONT PERSON (large, near the camera, left side)").replace("RIGHT PERSON", "BACK PERSON (small, far away, right side)")
PENCIL = "clean graphite pencil drawing on white paper, confident contour lines, darker hatching only on the muscles that work, almost no color except small teal accents."
BG = "Plain white background with one simple floor shadow."
CNT = "Exactly two people, four arms and four legs in total. No blood, no injury, no effect lines."
META = dict(repo="drawing_lab_19", series="구조 먼저 그리기 연구실 19 · 격투·전투 편", short="격투·전투 편", wide=True, art=PENCIL,
 h1="구조 분해 — 두 사람이 정말 닿았는지 선으로 확인한다",
 desc="완성 그림 6장에서 두 사람의 뼈대, 닿은 곳, 힘이 가는 길을 짚고, 그 구조를 문장으로 옮겨 다른 식구로 다시 만듭니다.",
 lead="때리는 척하는 그림과 정말 때린 그림은 근육이 아니라 자리에서 갈립니다. 두 사람의 뼈대를 겹쳐 보면 닿은 곳과 버티는 발이 바로 보입니다.",
 how="그림마다 완성 그림, 구조만, 겹쳐 보기를 나란히 놓았습니다. 파랑은 여성 식구, 주황은 상대인 X2입니다. 먼저 빨간 점(닿은 곳)을 찾고, 노란 화살표를 발끝에서부터 따라가 보세요.",
 note="각도와 비율은 짚은 점으로 계산한 값입니다. 눈으로 짚었기 때문에 몇 도쯤 다를 수 있습니다.",
 key=[(A, "여성 식구의 뼈대"), (B, "상대 X2의 뼈대"), ("con", "닿은 곳"), ("sun", "힘이 가는 길, 무기"), ("out", "바닥")],
 guide_en="It is a map of two bodies: the BLUE skeleton is one person, the ORANGE skeleton is the other person, circles are heads, dots are joints, red dots mark the exact contact points, golden arrows only show the direction of force and must not be drawn, the gray line is the floor.",
 foot="구조 분해 방식은 18편 포즈 구조도에서 이어졌습니다. 자리는 자동 추출이 아니라 그림을 보고 직접 짚었습니다.")
F = lambda k: "Framing: full bodies, all feet visible, side view."
# 1 옆차기
a1 = dict(n=(268,152), h=(385,300)); k1 = (712,200)
s1 = floor(655) + fig(A, (258,78,56), [(268,152),(385,300)], [(228,190),(190,265),(103,346)], [(315,148),(415,186),(334,112)], [(385,300),(585,216),k1], [(385,300),(320,470),(266,620),(228,652)]) \
   + fig(B, (868,92,54), [(886,152),(872,345)], [(826,168),(738,216),(768,94)], [(970,168),(1016,282),(955,206)], [(872,345),(726,425),(712,612),(655,652)], [(872,345),(985,482),(1090,612),(1130,650)]) + force((262,600),(330,445),(400,285),(560,205),(690,182)) + hit(k1)
# 2 실린 주먹
k2 = (668,163)
s2 = floor(650) + fig(A, (424,92,56), [(405,168),(355,378)], [(445,188),(545,176),k2], [(345,184),(288,286),(375,205)], [(355,378),(535,446),(505,616),(562,648)], [(355,378),(215,495),(108,618),(90,650)]) \
   + fig(B, (800,98,54), [(812,156),(805,350)], [(868,182),(736,216),(660,102)], [(756,168),(682,236),(716,112)], [(805,350),(646,456),(700,612),(628,650)], [(805,350),(930,490),(1060,620),(1095,650)]) + force((120,592),(230,462),(345,350),(425,210),(530,157),(636,147)) + hit(k2)
# 3 말리는 몸
k3 = (768,250); sp = [(752,122),(880,118),(948,212),(890,342)]
s3 = floor(652) + fig(A, (436,108,56), [(412,192),(345,396)], [(466,208),(590,236),k3], [(340,202),(254,292),(350,242)], [(345,396),(530,442),(490,612),(562,650)], [(345,396),(196,500),(86,616),(62,650)]) \
   + [("path", "M752,122 C860,92 960,150 950,230 C946,280 925,315 890,342", B, 8)] + fig(B, (690,102,54), [(815,145),(800,290),(735,402),(700,482)], [(762,165),(725,282),(675,386),(646,456)], [(890,342),(776,476),(930,612),(862,652)], [(890,342),(872,482),(1010,612),(1045,646)]) + force((470,180),(600,205),(735,218)) + hit(k3)
# 4 메치기
s4 = floor(650) + fig(A, (776,132,50), [(715,184),(555,352)], [(655,172),(526,182),(526,284)], [(764,216),(806,280),(906,260)], [(555,352),(740,426),(716,606),(792,645)], [(555,352),(420,452),(262,616),(238,650)]) \
   + [("path", "M845,72 C770,22 620,40 455,150", B, 8)] + fig(B, (915,82,48), [(802,82),(880,202),(930,300),(962,376)], [(906,340),(906,408),(886,482)], [(455,150),(290,236),(166,332),(146,394)], [(455,150),(322,316),(190,412),(166,502)]) + [("line", [(585,110),(585,650)], "#16212b", 3, "8 7")] + hit((600,170)) + hit((912,262), 12)
# 5 봉
t5, r5, f5 = (290,208), (868,224), (515,208)
s5 = floor(637) + fig(A, (166,108,50), [(166,168),(215,370)], [(146,188),(140,270),(240,152)], [(206,188),(234,302),(270,274)], [(215,370),(370,456),(385,612),(448,637)], [(215,370),(166,490),(62,618),(100,632)]) \
   + fig(B, (786,112,52), [(818,160),(860,366)], [(766,182),(650,191),f5], [(905,178),(1004,246),r5], [(860,366),(650,420),(636,612),(558,637)], [(860,366),(1000,500),(1122,612),(1090,632)]) + force((1100,585),(985,470),(868,340),(840,250)) + [("line", [r5, t5], "sun", 11, "", True)] + hit(t5, 12)
# 6 앞에 크게
s6 = floor(622, 520) + [("path", "M210,120 a115,125 0 1,0 230,0 a115,125 0 1,0 -230,0", A, 5), ("path", "M620,270 a105,95 0 1,0 210,0 a105,95 0 1,0 -210,0", A, 8), ("line", [(320,262),(325,596)], A, 12), ("line", [(410,268),(545,330),(640,290)], A, 14), ("line", [(205,275),(90,496),(185,285)], A, 12), ("line", [(205,590),(445,590)], A, 8)] + [("dot", p, A, 11) for p in [(320,262),(410,268),(545,330),(205,275),(90,496),(185,285),(325,596)]] \
   + fig(B, (994,284,26), [(995,318),(995,424)], [(960,328),(930,382),(955,326)], [(1034,328),(1058,382),(1020,334)], [(995,424),(918,482),(880,602),(862,620)], [(995,424),(1072,482),(1106,602),(1126,620)], w=5) + [("line", [(745,175),(994,250)], "ln", 3, "9 7"), ("line", [(745,362),(1110,620)], "ln", 3, "9 7")]
pct = lambda x: f"{x*100:.0f}%"; dg = lambda x: f"{x:.0f}°"
ITEMS = [
 dict(id="kick", key="st19_kick", img="b2_2_a", name="옆차기 — 몸이 기운 만큼 다리가 나간다", lead="윗몸이 뒤로 기울고, 디딘 발에서 닿은 발까지 한 길로 이어집니다.", **{"from": ("02_attack_line.html#s2", "2장 2단계")}, s=s1,
  n=[("윗몸이 세로선에서 기운 각도", dg(up(a1["h"], a1["n"])), "골반에서 목까지 이은 선"), ("찬 다리의 무릎이 펴진 각도", dg(bend((385,300),(585,216),k1)), "180°면 곧게 편 것"), ("닿은 발의 높이", pct((655-200)/(655-22)), "바닥에서 X2 머리끝까지를 100%로"), ("닿은 곳", "발과 위팔이 맞닿음", "")],
  pr=[("자세", "왼쪽 사람이 옆차기를 합니다.", "Pose: the left person does a high side kick to the right; her upper body leans back to the left about 40 degrees from vertical; the kicking leg is almost straight."), ("닿는 곳", "발이 상대의 세운 팔에 닿습니다.", "Contact: her foot touches the outside of the right person's raised upper arm; no gap."), ("받는 몸", "상대는 발을 앞뒤로 벌리고 버팁니다.", "Receiver: the right person braces with feet wide apart, both knees bent."), ("구도", "두 사람의 온몸", F(1))],
  fix=("찬 다리의 뒤쪽, 디딘 발의 뒤꿈치가 향한 곳", CNT), to="하루가 차고 시아가 막는 장면", why="뼈대는 그대로 두고 사람만 바꿉니다. 막는 쪽도 여성 식구로 바꿔 체형이 따라오는지 봅니다.", who=two("haru", "sia"), refs=["haru", "sia"], bg=BG),
 dict(id="punch", key="st19_punch", img="b3_3_a", name="실린 주먹 — 뒷발에서 주먹까지 한 길", lead="뒷발, 골반, 어깨, 주먹이 차례로 오른쪽을 향합니다. 주먹만 앞으로 나간 그림이 아닙니다.", **{"from": ("03_moment.html#s3", "3장 3단계")}, s=s2,
  n=[("뒷다리가 세로선에서 기운 각도", dg(up((108,618),(355,378))), "뒷발목에서 골반까지"), ("뻗은 팔의 팔꿈치 각도", dg(bend((445,188),(545,176),k2)), "180°면 곧게 편 것"), ("앞무릎이 굽은 각도", dg(bend((355,378),(535,446),(505,616))), ""), ("두 발 사이", f"{D((108,618),(505,616))/D((424,36),(424,650)):.2f}배", "머리끝에서 바닥까지의 높이와 견준 값")],
  pr=[("자세", "뒷발로 밀며 곧은 주먹을 뻗습니다.", "Pose: the left person throws a straight punch to the right; rear leg stretched far back and pushing, front knee bent over the front foot, hips and shoulders turned to the right; the other fist guards the chin."), ("닿는 곳", "주먹이 교차한 두 팔의 가운데에 닿습니다.", "Contact: her fist touches the center of the right person's crossed forearms; no gap."), ("받는 몸", "상대는 팔을 교차하고 낮게 버팁니다.", "Receiver: the right person crosses both forearms in front of the face, knees bent, one foot far back."), ("구도", "두 사람의 온몸", F(1))],
  fix=("교차한 두 팔의 앞뒤 차례", CNT + " His front forearm is clearly drawn in front of the other one."), to="작화선생이 치고 X2가 막는 장면", why="키가 큰 작화선생으로 바꾸면 어깨 높이가 달라집니다. 그래도 닿는 곳이 지켜지는지 봅니다.", who=two("teacher", "x2"), refs=["teacher", "x2"], bg=BG),
 dict(id="fold", key="st19_fold", img="b4_1_a", name="말리는 몸 — 맞은 곳을 감싸며 접힌다", lead="주먹이 닿은 곳을 가운데 두고 등이 둥글게 말립니다. 머리와 두 손은 앞으로 떨어집니다.", **{"from": ("04_reaction.html#s1", "4장 1단계")}, s=s3,
  n=[("등이 굽은 각도", dg(bend(sp[0], (945,200), sp[3])), "목, 등의 가장 튀어나온 곳, 골반을 이은 각도. 곧으면 180°"), ("머리가 골반보다 앞으로 나온 거리", pct((890-690)/D((890,342),(930,612))), "골반에서 발목까지의 길이와 견준 값"), ("뻗은 팔의 기울기", dg(flat((466,208), k3)), "거의 수평"), ("두 무릎", "앞으로 접힘", "발보다 무릎이 왼쪽에 있습니다")],
  pr=[("자세", "왼쪽 사람이 배를 향해 곧은 주먹을 댑니다.", "Pose: the left person in a deep lunge holds a straight punch to the right at belly height."), ("닿는 곳", "주먹이 상대의 배에 닿습니다.", "Contact: her fist touches the front of the right person's belly."), ("받는 몸", "등이 둥글게 말리고 두 팔이 늘어집니다.", "Receiver: the right person folds around the fist: belly pulled back, back strongly rounded like the letter C, head and shoulders fall forward, both arms hang down loosely, knees bent forward."), ("구도", "두 사람의 온몸", F(1))],
  fix=("등의 가장 둥근 곳", CNT + " The highest point of his back is behind the shoulders, not the head."), to="시아가 치고 X2가 접히는 장면", why="등의 C자 모양은 말로 적기 어렵습니다. 구조도가 있을 때와 없을 때 얼마나 달라지는지 봅니다.", who=two("sia", "x2"), refs=["sia", "x2"], bg=BG),
 dict(id="throw", key="st19_throw", img="b5_3_a_r", name="메치기 — 두 몸의 무게가 발 사이에 떨어진다", lead="두 사람의 팔 네 개를 어깨부터 손까지 따로 그어 보면 누구의 팔인지 헷갈리지 않습니다.", **{"from": ("05_grab.html#s3", "5장 3단계")}, s=s4,
  n=[("시아의 윗몸이 기운 각도", dg(up((555,352),(715,184))), "세로선에서"), ("두 몸이 포개진 곳의 아래", pct((585-262)/(716-262)), "뒷발목 0%, 앞발목 100%. 발 사이에 있으면 버팁니다"), ("앞무릎이 굽은 각도", dg(bend((555,352),(740,426),(716,606))), ""), ("X2의 몸", "비스듬히 누움", "머리는 오른쪽 위, 발은 왼쪽 아래")],
  pr=[("자세", "서 있는 사람이 상대를 등에 업어 넘깁니다.", "Pose: a shoulder throw. The standing person bends forward to the right in a wide lunge and carries the other person across the upper back."), ("닿는 곳", "등과 배, 손과 손목이 닿습니다.", "Contact: his belly lies on her upper back; her right-side hand holds his forearm near the wrist."), ("들린 몸", "상대의 몸이 비스듬히 떠 있습니다.", "Carried person: face down, head at the upper right, both feet in the air at the lower left, both arms hanging down on the right."), ("구도", "두 사람의 온몸", "Framing: full bodies, the standing person's two feet on the floor, side view.")],
  fix=("팔 네 개의 주인", "Exactly two people. Four arms: his two arms are solid dark from shoulder to hand, her two arms are light from shoulder to hand. Four legs. No blood, no injury, no effect lines."), to="하루가 X2를 메치는 장면", why="AI가 두 사람의 팔을 가장 자주 섞은 자세입니다. 팔 네 개를 그린 구조도가 도움이 되는지 봅니다.", who=two_top("haru", "x2"), refs=["haru", "x2"], bg=BG),
 dict(id="staff", key="st19_staff", img="b6_3_a", name="봉 찌르기 — 무기는 아래팔의 연장이다", lead="앞손, 뒷손, 봉 끝이 한 줄에 놓입니다. 그 줄이 상대의 두 손바닥 사이를 가리킵니다.", **{"from": ("06_weapon.html#s3", "6장 3단계")}, s=s5,
  n=[("봉의 기울기", dg(flat(t5, r5)), "거의 수평"), ("앞 아래팔과 봉이 벌어진 각도", dg(abs(flat((650,191), f5) + flat(t5, r5))), "작을수록 한 줄로 보입니다"), ("두 손 사이", pct(D(f5, r5)/D(t5, r5)), "봉 끝에서 뒷손까지를 100%로"), ("뒷다리가 세로선에서 기운 각도", dg(up((1122,612),(860,366))), "")],
  pr=[("자세", "오른쪽 사람이 봉을 왼쪽으로 찌릅니다.", "Pose: the right person thrusts a long blunt wooden staff with a round padded tip to the left in a wide lunge; both hands hold the staff; the staff is level and continues the line of the front forearm."), ("닿는 곳", "봉 끝이 두 손바닥 바로 앞에 있습니다.", "Contact: the padded tip stops just in front of the left person's two open palms."), ("받는 몸", "왼쪽 사람은 두 손바닥을 세웁니다.", "Receiver: the left person leans back a little with both open palms raised, knees bent, looking at the tip."), ("구도", "두 사람의 온몸", F(1))],
  fix=("두 손이 봉을 쥔 자리", CNT + " Only one staff."), to="작화선생이 찌르고 하루가 막는 장면", why="무기의 각도는 숫자로 적어도 자주 어긋납니다. 노란 줄 하나로 지켜지는지 봅니다.", who=two("haru", "teacher"), refs=["haru", "teacher"], bg=BG),
 dict(id="near", key="st19_near", img="b9_1_a", name="앞에 크게 — 주먹 하나로 화면을 차지한다", lead="앞사람의 주먹과 뒷사람의 온몸을 견주면 거리감이 숫자로 보입니다.", **{"from": ("09_team.html#s1", "9장 1단계")}, s=s6,
  n=[("모아의 주먹 높이", pct((362-175)/(622-250)), "X2의 키를 100%로"), ("X2의 키", pct((622-250)/675), "화면 높이를 100%로"), ("모아의 얼굴이 향한 쪽", "오른쪽", "눈길이 X2 쪽으로 갑니다"), ("주먹과 X2 사이", pct((930-830)/1200), "화면 너비를 100%로. 비워 두어야 둘이 겹치지 않습니다")],
  pr=[("자세", "앞사람이 카메라 쪽으로 주먹을 뻗습니다.", "Pose: the front person punches toward the right front of the camera; the other fist is held near her chest."), ("크기", "주먹이 뒷사람 키의 절반쯤입니다.", "Scale: her fist is huge, about half as tall as the whole body of the back person; strong wide-angle perspective."), ("뒷사람", "멀리서 두 주먹을 들고 섭니다.", "Back person: full body, small, feet wide apart, both fists up, standing on the floor at the right; clear empty space between the fist and this person."), ("구도", "앞사람은 허리까지, 뒷사람은 온몸", "Framing: the front person from the head to the hips at the left, the back person full body at the right.")],
  fix=("주먹과 뒷사람 사이의 빈자리", "Exactly two people. No blood, no injury, no effect lines. The two people do not overlap."), to="작화선생이 앞, 시아가 뒤에 선 장면", why="원근은 문장으로 적기 어려운 쪽입니다. 앞선 편들에서도 구조도가 도움이 된 갈래입니다.", who=two_deep("teacher", "sia"), refs=["teacher", "sia"], bg=BG),
]
RES = {
 "kick": ("B", "두 그림 모두 발이 시아의 팔에 닿아 찬 것으로 읽힙니다. 자세는 B가 구조도에 더 가깝습니다. 하루의 뒤로 내린 팔과 시아의 뻗은 뒷다리가 구조도와 거의 겹칩니다. A는 하루의 두 팔이 가슴 앞에 있고, 시아가 두 무릎을 벌려 낮게 버팁니다."),
 "punch": ("=", "주먹이 닿은 자리, 앞무릎, 뒷다리가 두 그림에서 거의 같습니다. 작화선생으로 바꾸어도 닿는 곳이 지켜졌습니다. 널리 알려진 자세는 문장만으로도 충분했습니다."),
 "fold": ("A", "A의 등이 더 둥글게 말렸습니다. B는 구조도보다 등이 작게 굽었고, 옷 위에 구조도의 등선이 옅은 곡선으로 남았습니다. 두 그림 모두 주먹이 배까지 가지 못하고 늘어진 팔 앞에서 멈춘 것처럼 보입니다."),
 "throw": ("B", "B는 하루의 두 팔이 모두 보입니다. 한 팔은 X2의 다리를 받치고 다른 팔은 X2의 팔을 잡습니다. 대신 하루의 긴 머리가 사라져 짧은 머리처럼 보입니다. A는 한 팔이 긴 머리 뒤로 숨어 어디를 잡았는지 알 수 없습니다. 두 그림 모두 팔 색은 섞이지 않았습니다."),
 "staff": ("B", "B의 봉 끝은 위아래로 벌린 두 손바닥 사이를 가리킵니다. A는 두 손이 나란히 붙고 봉 끝이 손바닥보다 조금 아래에 있습니다. 봉은 두 그림 모두 거의 수평입니다. B의 하루 옷에는 구조도의 몸통 선이 옅게 남았습니다."),
 "near": ("B", "두 그림 모두 주먹이 뒷사람 키의 절반을 넘습니다. 크기 차이는 문장만으로도 잘 나왔습니다. 주먹의 자리와 시아의 크기는 B가 구조도에 더 가깝습니다. A는 시아가 더 크게 나와 두 사람의 거리가 조금 짧아 보입니다."),
}
for _i in ITEMS: _i["res"] = RES[_i["id"]]
META["found"] = ("여섯 쌍을 견주어 보니", "구조도를 넣은 쪽이 구조도에 더 가까운 것이 네 쌍, 비슷한 것이 한 쌍, 문장만 넣은 쪽이 나은 것이 한 쌍입니다. 곧은 주먹이나 옆차기처럼 이름이 있는 기술은 문장만으로도 상대에게 닿았습니다.",
 "구조도는 뒤로 뺀 팔, 버티는 다리, 봉 끝의 자리에서 도움이 됐습니다. 대신 구조도의 선이 옷 위에 옅게 남은 그림이 두 장 있습니다. 받은 그림을 확대해 남은 선이 없는지 확인합니다.",
 "여섯 쌍을 한 번씩만 만든 결과입니다. 다시 만들면 달라질 수 있습니다.")
