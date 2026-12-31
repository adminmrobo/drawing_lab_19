# -*- coding: utf-8 -*-
"""화면 스크립트(assets/*.js)의 언어판을 만든다.
wrap   → 스크립트마다 _js_<이름>_src.html (언어팩이 읽을 임시 페이지, 커밋하지 않음)
unwrap → dist/_js_<이름>_src.<언어>.html 에서 assets/<이름>.<언어>.js 를 꺼냄
번역판 페이지는 언어팩 postReplace로 assets/<이름>.js → assets/<이름>.<언어>.js 를 가리킨다."""
import os, sys, glob, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A, B = "<script>\n", "\n</script>\n</body></html>\n"
def names(): return [os.path.basename(f)[:-3] for f in sorted(glob.glob(os.path.join(ROOT, "assets", "*.js"))) if os.path.basename(f).count(".") == 1 and re.search("[가-힣]", open(f, encoding="utf-8").read())]
def wrap():
    for n in names():
        js = open(os.path.join(ROOT, "assets", n + ".js"), encoding="utf-8").read(); assert "</script" not in js
        open(os.path.join(ROOT, f"_js_{n}_src.html"), "w", encoding="utf-8").write('<!DOCTYPE html>\n<html lang="ko"><head><meta charset="utf-8"><title>panels</title></head><body>\n' + A + js + B)
    print("wrap", names())
def unwrap():
    k = 0
    for f in sorted(glob.glob(os.path.join(ROOT, "dist", "_js_*_src.*.html"))):
        n, l = re.match(r"_js_(.+)_src\.(\w+)\.html", os.path.basename(f)).groups(); s = open(f, encoding="utf-8").read()
        i = s.rindex(A) + len(A); j = s.rindex("\n</script>")
        open(os.path.join(ROOT, "assets", f"{n}.{l}.js"), "w", encoding="utf-8").write(s[i:j] + "\n"); k += 1
    print("unwrap", k)
if __name__ == "__main__": {"wrap": wrap, "unwrap": unwrap}[sys.argv[1]]()
