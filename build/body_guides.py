from PIL import Image,ImageFilter,ImageDraw,ImageFont
import numpy as np,glob,sys,json
from scipy import ndimage as N
from scipy.interpolate import PchipInterpolator as I
sys.path.insert(0,'/home/claude')
from meas import bodies
R=lambda k:np.array(Image.open(glob.glob(f'/home/claude/in*/**/{k}.png',recursive=True)[0]).convert('L')).astype(int)
def crop(m):
    ys=np.where(m.any(1))[0];xs=np.where(m.any(0))[0];return m[ys[0]:ys[-1]+1,xs[0]-0:xs[-1]+1]
S0=np.array(Image.open('/home/claude/lab19/p9/refs/outline_12.png').convert('RGB')).astype(int)
m=(S0.sum(2)<700)&(S0.sum(2)>420);l,c=N.label(N.binary_closing(m,iterations=2));m=l==1+np.argmax(N.sum(m,l,range(1,c+1)));SIDE=crop(N.binary_opening(m,iterations=3))
g=R('lineup_back_r');g[int(g.shape[0]*.958):]=255
B=bodies(g,4);print([int(b.sum()) for b in B]);BACK=crop(N.binary_opening(B[1],iterations=3))
# 바닥 그림자 자르기
def feet(m):
    w=m.sum(1);h=len(w);k=h-1
    while k>h*.95 and w[k]>w[int(h*.93)]*1.9:k-=1
    return m[:k+1]
SIDE,BACK=feet(SIDE),feet(BACK)
h=len(SIDE);k=int(h*.985);SIDE[k:]&=N.binary_opening(SIDE,structure=np.ones((9,1)))[k:]
h=len(BACK);k=int(h*.945);t=BACK[k-3];l,n=N.label(t);BACK[k:]=False
yy,xx=np.mgrid[0:h,0:BACK.shape[1]]
for i in range(1,n+1):
    x=np.where(l==i)[0];c0=x.mean();w=x[-1]-x[0]+1;out=1 if c0>BACK.shape[1]/2 else -1
    BACK|=(yy>=k-4)&(yy<=h*.975)&(abs(xx-c0-out*(yy-k)*.10)<=w/2*(1+.25*np.clip((yy-k)/(h*.03),0,1)))
    BACK|=(((xx-c0-out*w*.10)/(w*.74))**2+((yy-h*.976)/(h*.022))**2<=1)&(yy<=h*.994)
# y: 0 정수리 .15 턱 .19 어깨 .27 가슴 .38 허리 .48 엉덩이 .58 허벅지 .72 무릎 .80 종아리 .93 발목
YK=[0,.14,.19,.27,.38,.48,.58,.72,.80,.93,1]
C={ # 이름, 키, 가슴 안내(cm), 뒤(몸통 폭 / 팔 굵기 / 다리 굵기), 옆 앞쪽, 옆 뒤쪽, 다리 길이 비
"haru":("하루",160,8.5,([1,1,1.04,1.02,1.0,1.05,1.05,1.05,1.05,1,1],1.05,[1,1,1,1,1,1.03,1.12,1.10,1.15,1.05,1.02]),[1,1,1.0,1,1.0,1.02,1.12,1.06,1.05,1.0,1],[1,1,1.02,1.0,1.0,1.08,1.10,1.05,1.16,1.03,1],1.0),
"sia":("시아",163,8,([1,1,.94,.94,.92,.92,.92,.92,.92,.95,1],.88,[1,1,1,1,1,.95,.87,.90,.87,.92,.95]),[1,1,.96,.96,.94,.94,.90,.93,.93,.96,1],[1,1,.94,.94,.94,.92,.90,.93,.90,.95,1],1.05),
"moa":("모아",163,10,([1,1,1.06,1.07,1.10,1.09,1.09,1.08,1.05,1,1],1.12,[1,1,1,1,1,1.05,1.12,1.06,1.03,1.0,1]),[1,1,1.02,1.03,1.08,1.09,1.08,1.03,1.02,1,1],[1,1,1.07,1.05,1.04,1.12,1.09,1.03,1.03,1,1],.98),
"teacher":("작화선생",168,9,([1,1,1.10,1.06,.95,1.06,1.05,1.04,1.02,1,1],1.0,[1,1,1,1,1,1.02,1.02,1.0,1.0,1,1]),[1,1,1.04,1.04,.98,1.02,1.03,1.0,1.0,1,1],[1,1,1.08,1.05,.95,1.09,1.04,1.0,1.02,1,1],1.02)}
def remap(h,leg):
    q=np.linspace(0,1,h);cut=.48;nc=1-(1-cut)*leg;return np.where(q<nc,q*cut/nc,cut+(q-nc)*(1-cut)/(1-nc))
def warp_back(m,W,arm,legw,leg,c):
    h,w=m.shape;src=remap(h,leg);P=200;o=np.zeros((h,w+2*P),bool);fw,fl=I(YK,W),I(YK,legw)
    fs=I([0,.19,.30,.50,1],[1,W[2],W[2],W[5],W[5]])
    for y in range(h):
        q=src[y];r=m[min(h-1,int(q*(h-1)))];l,n=N.label(r)
        for i in range(1,n+1):
            x=np.where(l==i)[0];a,b=x[0],x[-1]+1;mid=(a+b)/2
            if a<=c<=b: A,B=c-(c-a)*fw(q),c+(b-c)*fw(q)
            else:
                far=abs(mid-c)>w*.27 if q<.62 else False
                t=arm if far else fl(q);z=c+(mid-c)*fs(q);A,B=z-(b-a)/2*t,z+(b-a)/2*t
            o[y,int(round(A))+P:int(round(B))+P]=True
    return N.binary_closing(o,iterations=3),src
def warp(m,sf,sb,leg,axis):
    h,w=m.shape;H=h;P=200;out=np.zeros((H,w+2*P),bool)
    # 다리 길이: 엉덩이 아래(.48~1)를 늘리고 위를 줄인다
    q=np.linspace(0,1,H);cut=.48;nc=1-(1-cut)*leg;src=np.where(q<nc,q*cut/nc,cut+(q-nc)*(1-cut)/(1-nc))
    f,b=I(YK,sf),I(YK,sb)
    for y in range(H):
        s=min(h-1,int(src[y]*(h-1)));c=axis(src[y]);xs=np.arange(w+2*P)-P;d=xs-c;u=np.where(d>=0,c+d/f(src[y]),c+d/b(src[y]));ui=np.round(u).astype(int);ok=(ui>=0)&(ui<w);out[y,ok]=m[s,ui[ok]]
    return out,src
fx=np.array([np.where(r)[0].max() for r in SIDE]);
def side_axis():
    h,w=SIDE.shape;neck=np.where(SIDE[int(.165*h)])[0].mean();foot=np.where(SIDE[int(.9*h)])[0].mean();return lambda q:neck+(foot-neck)*np.clip((q-.165)/.735,0,1)
def bust(m,src,cm,H):
    pc=len(m)/H;fr=np.array([np.where(r)[0].max() if r.any() else 0 for r in m]);Y=lambda q:int(np.argmin(abs(src-q)))
    un=fr[Y(.40)];s0=fr[Y(.178)];ap=un+cm*pc;L=lambda t:s0+(ap-s0)*t
    P=[(Y(.178),s0),(Y(.205),L(.30)),(Y(.235),L(.64)),(Y(.262),L(.90)),(Y(.283),ap),(Y(.303),un+cm*pc*.93),(Y(.324),un+cm*pc*.62),(Y(.342),un+cm*pc*.22),(Y(.362),un+cm*pc*.03),(Y(.385),un),(Y(.42),fr[Y(.42)])]
    c=I([p[0] for p in P],[p[1] for p in P]);o=m.copy()
    for y in range(P[0][0],P[-1][0]):
        x=int(c(y));o[y,x:]=False;a=np.where(m[y])[0];o[y,max(a.min(),min(fr[y],x)-60):x]=True
    return N.binary_fill_holes(o)
def soft(k):
    k=np.pad(k,((14,0),(16,16)))
    return Image.fromarray((k*255).astype('uint8')).filter(ImageFilter.GaussianBlur(3)).point(lambda v:255 if v>127 else 0).filter(ImageFilter.GaussianBlur(1))
ax=side_axis();cx=np.where(BACK[int(.30*len(BACK))])[0].mean();M={};EX={}
for k,(n,H,cm,wb,sf,sb,leg) in C.items():
    a0,src=warp(SIDE,sf,sb,leg,ax);a=bust(a0,src,cm,H);e=bust(a0,src,cm*.77,H);b,_=warp_back(BACK,*wb,leg,cx);px=5.15*H
    def rs(m):
        m=crop(m)
        return pd(m,px)
    def pd(m,px):
        return soft(np.array(Image.fromarray((m*255).astype('uint8')).resize((int(m.shape[1]*px/m.shape[0]),int(px)),Image.LANCZOS))>127)
    M[k]=(rs(a),rs(b));EX[k]=rs(e)
def put(items,W=1672,Hh=941,base=905,gap=None):
    im=Image.new('RGB',(W,Hh),'white')
    for x,m,col in items: im.paste(col,(int(x-m.width/2),base-m.height),m)
    return im
G=(120,128,148)
for k in C: put([(560,M[k][0],G),(1130,M[k][1],G)]).save(f'refs/body_{k}.png')
xs=[230,630,1040,1440]
put([(x,M[k][0],G) for x,k in zip(xs,C)]).save('refs/body_all_side.png');put([(x,M[k][1],G) for x,k in zip(xs,C)]).save('refs/body_all_back.png')
F=ImageFont.truetype(glob.glob('/usr/share/fonts/**/*CJK*Bold*.ttc',recursive=True)[0],34);f2=ImageFont.truetype(glob.glob('/usr/share/fonts/**/*CJK*Regular*.ttc',recursive=True)[0],24)
T={"haru":["160cm · 탄탄한 다리","허벅지와 종아리에 힘"],"sia":["163cm · 길고 가는 몸","다리가 가장 길다"],"moa":["163cm · 둥근 어깨와 골반","선이 모두 부드럽다"],"teacher":["168cm · 키가 크고 성숙한 몸","어깨가 넓고 허리가 잘록"]}
col={"haru":(214,120,150),"sia":(74,82,104),"moa":(190,150,105),"teacher":(76,92,150)}
W=Image.new('RGB',(1672,2010),'white');d=ImageDraw.Draw(W)
for j in(0,1):
    im=put([(x,EX[k] if j==0 else M[k][j],col[k]) for x,k in zip(xs,C)]);W.paste(im,(0,70+j*890))
for x,k in zip(xs,C):
    d.text((x,18),C[k][0],font=F,fill=(30,34,42),anchor='ma')
    for i,t in enumerate(T[k]):d.text((x,1900+i*38),t,font=f2,fill=(60,66,78),anchor='ma')
W.save('/home/claude/lab19/네_사람_체형_예상결과.png');W.resize((1000,1202)).save('/home/claude/b4.png')
def iou(a,b):
    A,B=[np.array(x.resize((int(x.width*600/x.height),600)))>127 for x in(a,b)]
    def ce(z):
        c=np.where(z[110:560].any(0))[0];return z,int(N.center_of_mass(z[150:300])[1])
    (A,p),(B,q)=ce(A),ce(B);w=170;g=lambda z,c:np.pad(z,((0,0),(300,300)))[:,c+300-w:c+300+w][100:]
    A,B=g(A,p),g(B,q);return round((A&B).sum()/(A|B).sum()*100)
ks=list(C)
for j,n in((0,'옆'),(1,'뒤')):print(n,{f'{a}-{b}':iou(M[a][j],M[b][j]) for i,a in enumerate(ks) for b in ks[i+1:]})

A=Image.new('RGB',(1672,941),'white');A=put([(x,M[k][0],G) for x,k in zip(xs,C)]);A.resize((836,470)).save('/home/claude/ga.png')
