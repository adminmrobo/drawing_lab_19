import sys;sys.path.insert(0,'/home/claude')
from m10 import *
def sep(k,d,n):
    g=load(k,d);H=g.shape[0];B=cols(g,n);o=[]
    for b in B:
        xs=np.where(b.any(0))[0];x0,x1=max(0,xs[0]-8),xs[-1]+9;s=g[:,x0:x1];dk=s<200;ys=np.where(dk.any(1))[0];t,bt=ys[0],ys[-1];h=bt-t;cut=t+int(h*.95)
        e=N.binary_closing(np.pad(s<225,6),iterations=3)[6:-6,6:-6];e[cut:]=False
        # 바깥에서 이어진 흰 곳만 배경. 다리 끝은 다리 폭만큼 막는다
        r=e[cut-1];l,c=N.label(~r);wall=e.copy();R=[np.where(l==i+1)[0] for i in range(c)]
        mid=(np.where(r)[0][0]+np.where(r)[0][-1])/2
        for q in R:
            if q[0]>0 and q[-1]<len(r)-1 and not(q[0]-4<=mid<=q[-1]+4): wall[cut-1,q]=True
        l,c=N.label(~np.pad(wall,1));m=(l!=l[0,0])[1:-1,1:-1];m[cut:]=False
        L,c2=N.label(m);m=L==1+np.argmax(N.sum(m,L,range(1,c2+1)))
        r=m[cut-3];L,c2=N.label(r);yy,xx=np.mgrid[0:H,0:m.shape[1]]
        for i in range(c2):
            q=np.where(L==i+1)[0];w=len(q);cx=q.mean()
            if w<12: continue
            m|=(yy>=cut-4)&(yy<=bt-h*.012)&(abs(xx-cx)<=w/2*(1+.35*(yy-cut+4)/(h*.04)))
        o.append(m[t:bt+1])
    return o
def nz(m):
    M=Image.fromarray((m*255).astype('uint8')).resize((int(m.shape[1]*600/m.shape[0]),600));a=np.pad(np.array(M)>127,((0,0),(300,300)));c=int(N.center_of_mass(a[130:320])[1]);return a[:,c-170:c+170]
iou=lambda a,b:round((a[95:565]&b[95:565]).sum()/(a[95:565]|b[95:565]).sum()*100)
K=('haru','sia','moa','teacher')
B=[nz(m) for m in sep('body_all_back','in10',4)];print('뒤',{f'{i}-{j}':iou(B[i],B[j]) for i in range(4) for j in range(i+1,4)})
for d in('in04',):
    O=[nz(m) for m in sep('lineup_back_r',d,4)];print('고치기 전 뒤(하루 시아 모아 X2)',{f'{i}-{j}':iou(O[i],O[j]) for i in range(4) for j in range(i+1,4)})
C=[(226,110,150),(60,70,96),(205,150,80),(70,96,190)];W=Image.new('RGB',(1360,600),'white')
for i,(k,a,c) in enumerate(zip(K,B,C)):
    o=np.zeros((600,340,4),'uint8');o[...,:3]=c;o[...,3]=N.binary_opening(a,iterations=1)*255;im=Image.fromarray(o);im.save(f'/home/claude/drawing_lab_19/assets/img/bsil_{k}.webp',quality=90);W.paste(im,(i*340,0),im)
W.save('/home/claude/bs.png')
