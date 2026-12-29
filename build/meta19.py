# -*- coding: utf-8 -*-
CH = {"teacher": ("작화선생", "이 편의 메인 설명자. 근육이 하는 일을 보면 흥분해서 연필을 부러뜨린다"), "haru": ("하루", "선수(1·4·7장) + 수식 상자의 조수"), "sia": ("시아", "선수(2·5·8장). 말수가 적고 동작이 정확하다"), "moa": ("모아", "선수(3·6·10장)"),
 "x2": ("X2", "상대 선수. 세 사람의 공격을 모두 받아 준다"), "x1": ("X1", "쉬는 동안 물 담당 + 채점"), "x3": ("X3", "쉬는 동안 수건 담당 + 채점"), "doctor": ("박사", "보조 출연. 원리를 한마디로 정리한다"), "jupanbot": ("주판봇", "보조 출연. 점수 기록원. 결과부터 서두르다 틀린다"), "fruitfly": ("초파리", "보조 출연. 심판. 닿았는지 끝까지 의심한다")}
COLOR = {"doctor": "doc", "haru": "asst", "fruitfly": "fly", "jupanbot": "robo", "sia": "sia", "moa": "moa", "teacher": "doc", "x1": "x", "x2": "x", "x3": "x"}
FILES = {1: "01_distance.html", 2: "02_attack_line.html", 3: "03_moment.html", 4: "04_reaction.html"}
ABBR = [("겨눔 자세", "공격도 방어도 바로 할 수 있게 서 있는 준비 자세(1장)"), ("앞손·뒷손", "상대에게 가까운 손과 먼 손(1장)"), ("무게중심", "몸무게가 모이는 점. 서 있을 때는 배꼽 근처"), ("디딘 폭", "앞발에서 뒷발까지의 거리(1·2장)"), ("흘리기", "날아오는 주먹을 옆으로 밀어 길을 바꾸는 방어(2장)"), ("배바깥빗근", "옆구리에 비스듬히 붙어 몸통을 돌리고 굽히는 근육(2장)"), ("넙다리네갈래근", "허벅지 앞 근육. 무릎을 편다(1장)"), ("장딴지근", "종아리 뒤 근육. 발꿈치를 든다(2장)")]
C_, M_, A_, Q_, N_ = "Concept", "Method", "Application", "OpenQuestion", "Analogy"
K = [
 ("concept/bladed-stance", C_, "비스듬한 겨눔", "Bladed stance", 1, 1, "몸을 옆으로 돌려 상대에게 보이는 폭을 줄인 준비 자세"),
 ("concept/support-base", C_, "디딘 폭", "Base of support", 1, 1, "두 발 사이의 폭. 넓을수록 밀려도 덜 넘어간다"),
 ("concept/lead-rear-hand", C_, "앞손과 뒷손", "Lead and rear hand", 1, 2, "앞손은 거리를 재고 뒷손은 얼굴을 지킨다"),
 ("concept/fighting-range", C_, "겨루는 거리", "Fighting range", 1, 3, "발차기, 주먹, 잡기가 알맞게 닿는 서로 다른 거리"),
 ("method/reach-ratio", M_, "뻗은 비율", "Reach ratio", 1, 3, "목표까지의 거리를 다 편 팔다리 길이로 나눈 값"),
 ("analogy/closing-door", N_, "문을 밀 때 서는 자세", "Pushing a heavy door", 1, 1, "발을 앞뒤로 벌리고 무릎을 굽혀야 문이 밀린다"),
 ("concept/kinetic-chain", C_, "이어지는 힘", "Kinetic chain", 2, 1, "뒷발에서 허리, 어깨, 주먹 차례로 힘을 넘기는 흐름"),
 ("concept/counter-lean", C_, "반대로 기우는 몸", "Counter-lean", 2, 2, "다리를 들면 윗몸이 반대로 기울어 무게중심을 디딘 발 위에 둔다"),
 ("concept/block-parry-slip", C_, "막기·흘리기·피하기", "Block, parry, slip", 2, 3, "힘을 받는 방어, 길을 바꾸는 방어, 자리를 비우는 방어"),
 ("method/push-balance", M_, "버티기 견주기", "Push balance", 2, 3, "미는 힘과 높이를 곱한 값을 몸무게와 디딘 폭을 곱한 값과 견준다"),
 ("concept/body-frame", C_, "체형의 비율", "Body frame ratio", 1, "mf", "어깨 폭을 골반 폭으로 나눈 값. 여성 평균 1.27, 남성 평균 1.47"),
 ("method/silhouette-test", M_, "색 지우기 검사", "Silhouette test", 1, "mf", "그림을 한 색으로 채워 윤곽만으로 두 사람이 구분되는지 본다"),
 ("concept/key-moment", C_, "고를 순간", "Key moment", 3, 1, "이어지는 동작 가운데 주먹이 거의 멈춰 자세가 또렷한 순간"),
 ("concept/wind-up", C_, "힘 모으기", "Wind-up", 3, 2, "치기 전에 몸을 반대로 젖혀 밀고 갈 거리를 늘리는 동작"),
 ("concept/weight-transfer", C_, "실린 몸무게", "Weight transfer", 3, 3, "무게중심이 앞발 위에 놓인 채 닿는 상태"),
 ("concept/hit-fold", C_, "맞은 자리로 접히는 몸", "Folding around the hit", 4, 1, "맞은 점을 가운데 두고 앞뒤가 반대로 움직여 몸이 휘는 모양"),
 ("concept/slide-distance", C_, "밀려난 거리", "Slide distance", 4, 2, "막은 뒤 미끄러진 거리. 빠르기를 제곱한 만큼 길어진다"),
 ("concept/follow-through", C_, "늦게 따라오는 움직임", "Overlapping action", 4, 3, "몸이 먼저 움직이고 머리카락과 옷이 뒤늦게 따라오는 현상"),
 ("application/ab-prompt", A_, "한 줄만 바꾸는 프롬프트", "One-change prompt", 1, "make", "원리 한 가지만 바꿔 A와 B를 견준다"),
 ("question/ai-contact", Q_, "AI는 닿는 곳을 얼마나 지키나", "Contact accuracy of image AI", 2, "make", "손과 발이 닿는 자리를 문장만으로 어디까지 정할 수 있을까")]
EDGES = [("concept/hit-fold", "leadsTo", "concept/slide-distance"), ("concept/slide-distance", "leadsTo", "concept/follow-through"), ("concept/key-moment", "leadsTo", "concept/wind-up"), ("concept/wind-up", "leadsTo", "concept/weight-transfer"), ("method/silhouette-test", "measures", "concept/body-frame"), ("concept/bladed-stance", "leadsTo", "concept/lead-rear-hand"), ("concept/support-base", "partOf", "concept/bladed-stance"), ("concept/lead-rear-hand", "leadsTo", "concept/fighting-range"), ("method/reach-ratio", "measures", "concept/fighting-range"), ("analogy/closing-door", "illustrates", "concept/support-base"), ("concept/kinetic-chain", "leadsTo", "concept/counter-lean"), ("concept/counter-lean", "leadsTo", "concept/block-parry-slip"), ("method/push-balance", "measures", "concept/block-parry-slip")]
REFS = [dict(id="hayama2018", type="book", author="羽山淳一(하야마 준이치)", year="2018", title="アニメーターズ・スケッチ 動きのある人物スケッチ集 ―筋肉キャラクター編―. 玄光社", note="격투 동작의 원리 참고. 그림과 문장은 옮기지 않음"),
 dict(id="filimonov1985", type="article-journal", author="Filimonov, V. I. et al.", year="1985", title="Means of increasing strength of the punch. NSCA Journal 7(6)", note="주먹 힘에서 다리·몸통·팔의 몫. Cordes 1991 등을 정리한 ISBS 발표문에 인용된 값을 사용"),
 dict(id="janssen2000", type="article-journal", author="Janssen, I. et al.", year="2000", title="Skeletal muscle mass and distribution in 468 men and women aged 18-88 yr. J Appl Physiol 89(1), 81-88", note="남녀의 근육량과 윗몸·아랫몸 분포"),
 dict(id="ansur2", type="report", author="Gordon, C. C. et al.", year="2014", title="2012 Anthropometric Survey of U.S. Army Personnel (ANSUR II)", note="남녀의 어깨·허리·골반 폭 평균"),
 dict(id="abe2020", type="article-journal", author="Abe, T. et al.", year="2020", title="Skeletal muscle size distribution in large-sized male and female athletes. American Journal of Human Biology", note="단련한 남녀 선수의 부위별 근육 두께"),
 dict(id="winter2009", type="book", author="Winter, D. A.", year="2009", title="Biomechanics and Motor Control of Human Movement, 4th ed. Wiley", note="몸 부위의 무게 비율")]
FLOW = [(1, "거리", "하루–X2", "어디에 서야 하나"), (2, "공격의 길", "시아–X2", "힘은 어디서 오나"), (3, "순간", "모아–X2", "어느 순간을 그리나"), (4, "맞은 몸", "하루–X2", "맞으면 어떻게 되나"), (5, "잡기", "시아–X2", "두 몸이 붙으면"), (6, "무기", "모아–X2", "도구를 들면"), (7, "맞부딪힘", "하루–X2", "힘이 맞서면"), (8, "배경의 힘", "시아–X2", "주변을 어떻게 쓰나"), (9, "여럿", "셋 대 셋", "여섯 명을 한 화면에"), (10, "네 장면", "모아–X2", "그림을 이어 이야기로"), (11, "실패 실험실", "전원", "왜 때리는 척 같을까"), (12, "실전 연습장", "전원", "직접 연출하기")]
