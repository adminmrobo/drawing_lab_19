# -*- coding: utf-8 -*-
"""본문 숫자 검산"""
import math, os
s = open(os.path.join(os.path.dirname(__file__), "content19.py"), encoding="utf-8").read()
w = lambda t: math.hypot(40 * math.cos(math.radians(t)), 22 * math.sin(math.radians(t)))
T = [("정면 폭 40", round(w(0)) == 40), ("50도 폭 31", round(w(50)) == 31), ("72/80", 72 / 80 == .9), ("48/80", 48 / 80 == .6), ("100/80", 100 / 80 == 1.25),
 ("최고 수준 합", abs(38.46 + 37.42 + 24.12 - 100) < .01), ("2·3급 합", abs(16.51 + 45.5 + 37.99 - 100) < .01), ("2.3배", round(38.46 / 16.51, 1) == 2.3),
 ("몸무게 힘", round(55 * 9.8) == 539), ("150x1.2", round(150 * 1.2) == 180), ("539x.25", round(539 * .25) == 135), ("539x.4", round(539 * .4) == 216),
 ("어깨÷골반", round(45 / 35.4, 2) == 1.27 and round(51 / 34.6, 2) == 1.47), ("6,068명", 4082 + 1986 == 6068), ("200x.2, 200x.6", round(200 * .2) == 40 and round(200 * .6) == 120), ("어깨÷키", round(33.5 / 163 * 100) == 21 and round(45 / 163 * 100) == 28 and round(45 / 33.5, 1) in (1.3, 1.4)), ("윗몸 27>19", 9 * 3 == 27 and 9 + 4 + 6 == 19 and 9 + 3 + 5 == 17), ("본문에 있음", all(x in s for x in ("38.46 + 몸통 37.42", "약 135", "약 216", "31cm")))]
bad = [n for n, ok in T if not ok]
print(len(T), "개 검산, 틀린 것", bad); raise SystemExit(bool(bad))
