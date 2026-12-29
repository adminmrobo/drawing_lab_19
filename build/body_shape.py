"""뒤에서 본 두 몸의 기준 실루엣. 어깨·허리·골반 폭은 ANSUR II 평균(cm), 나머지는 그림용으로 고른 값"""
import math
D={"f":dict(H=163,sh=45.0,wa=30.0,hi=35.4,neck=5.2,chest=14.3,nw=12.7,head=7.4,ua=4.1,fa=3.5,th=8.9,ca=5.3,trap=1.5),
   "s":dict(H=163,sh=33.5,wa=23.0,hi=29.2,neck=3.9,chest=11.6,nw=10.4,head=8.3,ua=2.75,fa=2.4,th=6.9,ca=4.2,trap=1.0),
   "m":dict(H=176,sh=51.0,wa=32.6,hi=34.6,neck=6.6,chest=18.0,nw=15.4,head=7.8,ua=5.4,fa=4.4,th=8.9,ca=5.7,trap=4.2)}
def smooth(p):
    n=len(p);d=f"M{p[0][0]:.1f},{p[0][1]:.1f}"
    for i in range(n):
        a,b,c,e=p[i-1],p[i],p[(i+1)%n],p[(i+2)%n]
        d+=f"C{b[0]+(c[0]-a[0])/6:.1f},{b[1]+(c[1]-a[1])/6:.1f} {c[0]-(e[0]-b[0])/6:.1f},{c[1]-(e[1]-b[1])/6:.1f} {c[0]:.1f},{c[1]:.1f}"
    return d+"Z"
def limb(P,R):
    L,Q=[],[]
    for i in range(len(P)):
        a,b=P[max(0,i-1)],P[min(len(P)-1,i+1)];t=math.atan2(b[1]-a[1],b[0]-a[0]);x,y=-math.sin(t),math.cos(t)
        L.append((P[i][0]+x*R[i],P[i][1]+y*R[i]));Q.insert(0,(P[i][0]-x*R[i],P[i][1]-y*R[i]))
    return smooth(L+Q)
def body(k,cx,gy,s,fill,line=None):
    """gy 바닥, s = 1cm 화소. 돌려주는 값: svg 조각, 높이 사전"""
    d=D[k];H=d["H"];X=lambda c:cx+c*s;Y=lambda f:gy-f*H*s
    st=f'fill="{fill}"'+(f' stroke="{line}" stroke-width="{.5*s:.1f}" stroke-linejoin="round"' if line else "")
    o=[];S=d["sh"]/2;W=d["wa"]/2;P=d["hi"]/2-.75;C=d["chest"]
    for q in(-1,1):
        ax=S-d["ua"]-.2
        o.append(limb([(X(q*(ax-3.6)),Y(.822)),(X(q*(ax-.9)),Y(.806)),(X(q*(ax)),Y(.775)),(X(q*(ax+.6)),Y(.72)),(X(q*(ax+2.4)),Y(.63)),(X(q*(ax+3.8)),Y(.565)),(X(q*(ax+5.2)),Y(.485)),(X(q*(ax+5.8)),Y(.44)),(X(q*(ax+5.6)),Y(.40))],[v*s for v in(d["ua"]*.35,d["ua"]*.8,d["ua"]*1.0,d["ua"]*.93,d["ua"]*.78,d["fa"],d["fa"]*.62,d["fa"]*.85,1.4)]))
        hx=P-d["th"]
        o.append(limb([(X(q*(hx-1.2)),Y(.56)),(X(q*(hx-.1)),Y(.50)),(X(q*(hx+.1)),Y(.43)),(X(q*(hx-.4)),Y(.34)),(X(q*(hx-.3)),Y(.275)),(X(q*(hx+.1)),Y(.21)),(X(q*(hx+.2)),Y(.11)),(X(q*(hx+.4)),Y(.045)),(X(q*(hx+(.9 if k!="s" else .7))),Y(.012))],[v*s for v in(d["th"]*.55,d["th"]*.985,d["th"]*.97,d["th"]*.76,d["ca"]*.95,d["ca"],d["ca"]*.62,d["ca"]*.62,(3.7 if k!="s" else 3.0))]))
    n=d["neck"];L=[(n*.6,.91),(n,.88),(n,.857),(n+d["trap"],.838),(S*.62,.829),(S-4.5,.817),(S-6.2,.775),(C,.735),(C*.96,.70),(d["nw"],.65),(W,.605),(P*.965,.55),(P,.50),(P*.97,.455),(1.4,.452)]
    o.append(smooth([(X(a),Y(b)) for a,b in L]+[(X(-a),Y(b)) for a,b in reversed(L)]))
    r=d["head"];hy=.932
    head=f'<ellipse cx="{cx}" cy="{Y(hy):.1f}" rx="{r*s:.1f}" ry="{.066*H*s:.1f}" {st}/>'
    if k!="m": head=f'<circle cx="{cx}" cy="{Y(1.005):.1f}" r="{4*s:.1f}" {st}/>'+head
    return "<g>"+"".join(f'<path d="{x}" {st}/>' for x in o)+head+"</g>",dict(sh=Y(.77),wa=Y(.605),hi=Y(.50))
def svg(W,H,inner): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><rect width="100%" height="100%" fill="#fff"/>{inner}</svg>'
