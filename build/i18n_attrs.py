"""번역용 사본에서만: JSON을 담은 큰따옴표 data 속성을 언어팩이 읽는 작은따옴표 꼴로 바꾼다(뜻은 같음)."""
import re, sys, glob
def run(files):
    for f in files:
        s = open(f, encoding="utf-8").read()
        t = re.sub(r' (data-[a-z0-9-]+)="([^"]*&quot;[^"]*)"', lambda m: " %s='%s'" % (m[1], m[2].replace("'", "&#39;").replace("&#x27;", "&#39;").replace("&quot;", '"')) if re.search("[가-힣]", m[2]) and m[2][:1] in "[{" else m[0], s)
        if t != s: open(f, "w", encoding="utf-8").write(t); print("attrs", f)
if __name__ == "__main__": run(sys.argv[1:])
