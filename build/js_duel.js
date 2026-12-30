/* ===================== 두 사람 겨루기 엔진 (19 격투·전투 편) =====================
   손과 발이 닿을 자리를 정하면 팔꿈치·무릎 각도를 거꾸로 계산해 자세를 만든다.
   머리 높이 1 = 22.5cm로 바꿔 거리를 잰다. */
var CM=22.5,GY=286;
function dist(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1]);}
function dega(a,b){return Math.atan2(b[0]-a[0],b[1]-a[1])*180/Math.PI;}
function ik(a,t,L1,L2,sg){var d=clamp(dist(a,t),Math.abs(L1-L2)+1,L1+L2-.01),b=dega(a,t),A=Math.acos(clamp((L1*L1+d*d-L2*L2)/(2*L1*d),-1,1))*180/Math.PI,a1=b+sg*A,e=pol(a,L1,a1),w=pol(a,d,b);return [a1,dega(e,w)];}
/* o: who dir(1=오른쪽을 봄) px py(골반) lean sw hw ff rf(앞발·뒷발 발목 [x,y]) fh rh(앞손·뒷손 주먹 자리) */
function duelist(s,o){var H=o.H||36,d=o.dir,F=d>0?'r':'l',R=d>0?'l':'r',male=o.who==='x2',q={who:o.who,light:!male,H:H,x:o.px,y:o.py,lean:o.lean||0,sh:o.sh||0,hp:o.hp||0,head:o.head||0,sw:o.sw==null?(male?.62:.6):o.sw,hw:o.hw==null?(male?.34:.4):o.hw,look:d*(o.look==null?1.6:o.look),face:o.face||'calm',fd:{ll:o.fdr&&d<0?o.fdr:d,rl:d},side:d,back:o.back||[R+'a',R+'l'],open:o.open||null,curve:o.curve||0};
  if(!male){q.hf=o.hf==null?-6*d:o.hf;q.hl=o.hl||2.3;}
  var p0=fpts(q),S={r:'sR',l:'sL'},Hh={r:'hR',l:'hL'};
  function legTo(k,t){q[k+'l']=ik(p0[Hh[k]],t,1.72*H,1.68*H,d*(o.kn||1));}
  function armTo(k,t){var a=p0[S[k]],D=dist(a,t),u=[(t[0]-a[0])/D,(t[1]-a[1])/D],w=[t[0]-u[0]*.25*H,t[1]-u[1]*.25*H];q[k+'a']=ik(a,w,1.25*H,1.1*H,-d);}
  var gd=function(k,x,y){var a=p0[S[k]];return [a[0]+d*x*H/36,a[1]+y*H/36];};legTo(F,o.ff);legTo(R,o.rf);if(o.fa)q[F+'a']=d>0?o.fa:[-o.fa[0],-o.fa[1]];else armTo(F,o.fh||gd(F,30,o.gy_||0));armTo(R,o.rh||gd(R,36,-4));
  var p=fighter(s,q);p.F=F;p.R=R;p.fs=p0[S[F]];p.rs=p0[S[R]];p.fhp=p0[Hh[F]];p.H=H;return p;}
function floorOf(s,W){ln(s,8,GY,W-8,GY,{stroke:'#b9c3cf',w:2});}
/* 일하는 근육: 팔다리 마디 위에 주황 살결을 얹는다 */
function mus(s,p,k,seg_,t0,t1,w,side){var L=p[k],a=L[seg_],b=L[seg_+1],n=pol([0,0],p.H*(side||0),dega(a,b)+90),A=md(a,b,t0),B=md(a,b,t1),M=md(A,B,.5),sh=function(q){return [q[0]+n[0],q[1]+n[1]];};
  el('path',{d:sleeve([sh(A),sh(md(A,B,.3)),sh(M),sh(md(A,B,.7)),sh(B)],[p.H*w*.25,p.H*w*.85,p.H*w,p.H*w*.85,p.H*w*.25]),fill:C.orange,opacity:.78,stroke:'#fff','stroke-width':1.2},s);}
function musT(s,p,a,b,w){el('path',{d:sleeve([a,md(a,b,.3),md(a,b,.7),b],[p.H*w*.3,p.H*w,p.H*w,p.H*w*.3]),fill:C.orange,opacity:.78,stroke:'#fff','stroke-width':1.2},s);}
function hold(s,H){return function(who,o){o.who=who;o.H=H;return duelist(s,o);};}
function arrow(s,a,b,col,w){ln(s,a[0],a[1],b[0],b[1],{stroke:'#fff',w:(w||3)+3});ln(s,a[0],a[1],b[0],b[1],{stroke:col,w:w||3});var t=dega(a,b),x=pol(b,9,t+152),y=pol(b,9,t-152);poly(s,[[b[0]+Math.sin(rad(t))*3,b[1]+Math.cos(rad(t))*3],x,y],col,col,1);}
/* 받는 X2의 기본 자세 (왼쪽을 본다) */
function x2At(D,x,o){o=o||{};return D('x2',{dir:-1,px:x,py:o.py||176,lean:o.lean==null?-4:o.lean,ff:o.ff||[x-44,GY-7],rf:o.rf||[x+42,GY-7],fh:o.fh,rh:o.rh,open:o.open,face:o.face,head:o.head});}

/* ---------- 1장 1단계: 비스듬히, 무릎 굽혀 겨누기 ---------- */
P.p1_1=function(h){panelOf(h,440,300,function(s,v){var H=36,D=hold(s,H),t=rad(v.turn),px=128,gap=v.gap/CM*H,k=v.knee,L=3.4*H;floorOf(s,440);
  x2At(D,346);
  /* 무릎 굽힘으로 골반 높이를 정한다: 두 마디의 코사인 법칙 */
  var c=Math.sqrt(Math.pow(1.72*H,2)+Math.pow(1.68*H,2)+2*1.72*H*1.68*H*Math.cos(rad(k))),hw=.12+.28*Math.sin(t),half=gap/2,dy=Math.sqrt(Math.max(1,c*c-half*half));
  var p=D('haru',{dir:1,px:px,py:GY-7-dy,lean:4,sw:.2+.5*Math.sin(t),hw:hw,ff:[px+half+hw*H*.6,GY-7],rf:[px-half-hw*H*.6,GY-7],gy_:4});
  if(v.m){mus(s,p,p.F+'l',0,.15,.85,.13,.05);mus(s,p,p.R+'l',1,.1,.55,.1,0);}
  comMark(s,p,GY,true);
  var W=Math.sqrt(Math.pow(40*Math.cos(t),2)+Math.pow(22*Math.sin(t),2)),rear=p[p.R+'l'][2][0]-H*.18,b=(p.com[0]-rear)/H*CM,hh=(GY-p.com[1])/H*CM,a=Math.atan(b/hh)*180/Math.PI;
  var g=el('g',{},s),cx=228,w=W*1.05;el('rect',{x:cx-34,y:8,width:68,height:88,rx:8,fill:'#fff',stroke:'#c9d3df'},g);el('ellipse',{cx:cx,cy:27,rx:8,ry:10,fill:XL.body,stroke:XL.dark,'stroke-width':1.5},g);el('path',{d:'M'+P2(cx-w/2,44)+' Q'+P2(cx,36)+' '+P2(cx+w/2,44)+' L'+P2(cx+w*.36,84)+' L'+P2(cx-w*.36,84)+'Z',fill:'#f9d9c2',stroke:C.orange,'stroke-width':2,'stroke-linejoin':'round'},g);
  var ok1=W<=33,ok2=a>=20;
  return '<b>X2 눈에 보이는 몸통 폭 '+f2(W,0)+'cm</b> (위쪽 작은 그림) · 뒤로 밀려 넘어가기까지 <b>'+f2(a,0)+'°</b> · 무게중심 높이 '+f2(hh,0)+'cm<br>'+verdict(ok1,ok1?'맞을 자리가 좁습니다.':'가슴이 활짝 열려 있습니다. 몸을 더 돌려 보세요.')+' '+verdict(ok2,ok2?'밀려도 버틸 여유가 있습니다.':'살짝만 밀려도 뒤로 넘어갑니다. 발을 벌리고 무릎을 굽혀 보세요.');});};

/* ---------- 1장 2단계: 앞손과 뒷손 ---------- */
P.p1_2=function(h){panelOf(h,440,300,function(s,v){var H=36,D=hold(s,H),px=120,g=v.guard/100,f=v.front/100;floorOf(s,440);
  var o={dir:1,px:px,py:174,lean:3,sw:.6,ff:[px+48,GY-7],rf:[px-44,GY-7],fh:[px+30+f*66,(v.go?122:104)-f*10],rh:[px-4+g*42,164-g*82]};
  var face=[px+16,74],px2=v.go?294:336,hit=g>=.72,tip=v.go?(hit?[px+42,82]:[px+50,76]):null;
  var q=x2At(D,px2,{lean:v.go?-14:-4,fh:tip,face:'calm'}),p=D('haru',Object.assign(o,{face:v.go&&!hit?'surprise':'calm'}));
  if(v.m){[p.F+'a',p.R+'a'].forEach(function(k){mus(s,p,k,0,-.02,.5,.13,0);});}
  var rf=md(p[p.R+'a'][2],p[p.R+'a'][3],.6),A=Math.max(0,dist(rf,[px+26,80])/H*CM-4),X=[px2-52,98],B=dist(X,face)/H*CM,need=v.go?null:B;
  if(!v.go){arrow(s,X,[face[0]+18,face[1]+4],C.red,2.6);}
  if(!hit)arrow(s,[rf[0],rf[1]-8],[px+26,92],C.blue,2.6);
  var tm=[px2-px-0]/H*CM;
  return '뒷손이 얼굴 앞까지 가야 할 거리 <b>'+f2(A,0)+'cm</b> (파랑)'+(v.go?'':' · X2의 주먹이 얼굴까지 올 거리 <b>'+f2(B,0)+'cm</b> (빨강)')+'<br>'+verdict(hit,hit?(v.go?'주먹이 얼굴보다 손에 먼저 닿습니다.':'뒷손이 이미 턱 옆에 있습니다.'):(v.go?'얼굴 앞이 비었습니다. X2는 한 뼘 앞에서 주먹을 멈춰 주었습니다.':'얼굴 앞이 비었습니다. 뒷손을 올려 보세요.'))+' '+verdict(f>=.4,f>=.4?'앞손이 나가 있어 X2와의 거리를 잴 수 있습니다.':'앞손까지 거두면 거리를 잴 것이 없습니다.');});};

/* ---------- 1장 3단계: 발차기·주먹·잡기의 거리 ---------- */
P.p1_3=function(h){panelOf(h,440,300,function(s,v){var H=33,D=hold(s,H),px=104,x2=px+v.d/CM*H,k=v.k,Lp;floorOf(s,440);var o={dir:1,px:px,py:182,ff:[px+42,GY-7],rf:[px-38,GY-7],lean:4},T,seg,name,q,x={};
  if(k==='kick'){T=[x2-50,126];}
  if(k==='punch'){T=[x2-54,106];x={open:{la:180}};}
  if(k==='grab'){T=[x2-24,112];x={fh:[x2-54,126],rh:[x2-20,130],lean:-8};}
  q=x2At(D,x2,Object.assign({py:182},x));
  if(k==='kick'){o=Object.assign(o,{px:px+12,py:170,lean:-24,sw:.5,rf:[px-8,GY-7]});var a=[px+12+.4*H,170];Lp=3.4*H+.12*H;var u=dist(a,T),tt=Math.min(u,Lp)/u;o.ff=[a[0]+(T[0]-a[0])*tt,a[1]+(T[1]-a[1])*tt];}
  else{o.lean=k==='punch'?6:16;o.sw=k==='punch'?.45:.5;o.fh=T;o.rh=k==='punch'?null:[T[0]-4,T[1]+14];Lp=(1.25+1.1+.42)*H;}
  o.py=o.py;var p=D('haru',Object.assign(o,k==='kick'?{kn:1}:{}));
  var from=k==='kick'?p.fhp:p.fs,d=dist(from,T),r=d/Lp*100;
  if(v.m){if(k==='kick'){mus(s,p,p.F+'l',0,.15,.85,.13,0);}else mus(s,p,p.F+'a',0,.25,.95,.09,0);}
  if(r>100.5){var e=pol(from,Lp,dega(from,T));ln(s,e[0]+6,e[1],T[0],T[1],{stroke:C.red,w:3,dash:'5 5'});}
  el('circle',{cx:T[0],cy:T[1],r:7,fill:'none',stroke:r>100.5?C.red:C.green,'stroke-width':3},s);
  var g=k==='grab',lo=g?55:85,hi=g?85:100,ok=r>=lo&&r<=hi+.5,nm={kick:'다리',punch:'팔',grab:'팔'}[k];
  return '목표까지 '+f2(d/H*CM,0)+'cm ÷ 다 편 '+nm+' '+f2(Lp/H*CM,0)+'cm = <b>'+f2(r,0)+'%</b><br>'+verdict(ok,r>100.5?'닿지 않습니다. 붉은 점선만큼 모자랍니다.':ok?(g?'팔꿈치가 굽은 채 두 손이 닿습니다. 당길 여유가 남았습니다.':(k==='kick'?'다리가':'팔이')+' 거의 펴진 곳에서 닿습니다.'):(r<lo?(k==='kick'?'너무 가까워 무릎이 접힙니다.':g?'품에 너무 붙어 손을 쓸 틈이 없습니다.':'너무 가까워 팔꿈치가 접힙니다.'):'팔이 다 펴져 당길 힘이 남지 않습니다.'));});};

/* ---------- 2장 1단계: 발 → 허리 → 주먹 ---------- */
P.p2_1=function(h){panelOf(h,440,300,function(s,v){var H=36,D=hold(s,H),px=140+(v.leg?12:0),lean_=(v.leg?8:0)+(v.hip?10:0),T=[px+Math.sin(rad(lean_))*74+(v.hip?.42:.66)*H+97,106];floorOf(s,440);
  x2At(D,T[0]+58,{open:{la:180}});
  var rk=[94,GY-(v.leg?14:7)],p=D('sia',{dir:1,px:px,py:v.leg?180:176,lean:(v.leg?8:0)+(v.hip?10:0),sw:v.hip?.42:.66,sh:v.hip?-6:0,ff:[196,GY-7],rf:rk,fh:v.arm?T:null,back:['ll']});
  var f=p[p.F+'l'],b=p[p.R+'l'],a=p[p.F+'a'],pts=[b[2],b[1],p.pel,p.ch,a[0],a[1],md(a[2],a[3],.6)],on=[v.leg,v.leg,v.hip,v.hip,v.arm,v.arm];
  for(var i=0;i<6;i++){ln(s,pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],{stroke:'#fff',w:7});ln(s,pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],{stroke:on[i]?C.orange:'#b9c3cf',w:4,dash:on[i]?null:'3 6'});}
  if(v.m){if(v.leg){mus(s,p,p.R+'l',1,.1,.55,.1,0);}if(v.hip)musT(s,p,md(p.pel,p.ch,.15),md(p.pel,p.ch,.7),.15);if(v.arm)mus(s,p,p.F+'a',0,.2,.95,.09,0);}
  var M=v.lv==='pro'?[38.46,37.42,24.12]:[16.51,45.5,37.99],t=(v.leg?M[0]:0)+(v.hip?M[1]:0)+(v.arm?M[2]:0),all=v.leg&&v.hip&&v.arm;
  return '다리 '+f2(M[0],1)+'% + 몸통 '+f2(M[1],1)+'% + 팔 '+f2(M[2],1)+'% 가운데 <b>켠 부분의 몫 '+f2(t,1)+'%</b><br>'+verdict(all,all?'주황 선이 뒷발에서 주먹까지 끊기지 않습니다.':!v.arm?'팔을 뻗지 않아 주먹이 손바닥에 닿지 않습니다.':(!v.leg&&!v.hip?'팔만 뻗었습니다. 닿기는 하지만 때리는 척처럼 보입니다.':'주황 선이 중간에 끊깁니다. 회색 점선을 찾아보세요.'));});};

/* ---------- 2장 2단계: 비틀면 기운다 ---------- */
P.p2_2=function(h){panelOf(h,440,300,function(s,v){var H=34,D=hold(s,H),px=150,pel=[px+8,172],ft=[px-2,GY-7],hip=[pel[0]+.4*H,pel[1]],L=3.4*H*v.x/100*.99,T=pol(hip,L,112),E_=pol(hip,3.4*H*.99,112);floorOf(s,440);
  x2At(D,E_[0]+60);
  var p=D('sia',{dir:1,px:pel[0],py:pel[1],lean:-v.lean,head:v.lean*.45,hp:0,sw:.56,ff:T,rf:ft}),fx=(p.com[0]-(ft[0]+H*.12))/H*CM,ok=Math.abs(fx)<=4;
  if(v.m){musT(s,p,md(p.pel,p.ch,.15),md(p.pel,p.ch,.7),.15);mus(s,p,p.R+'l',0,-.02,.3,.13,-.08);}
  comMark(s,p,GY,ok);
  return '무게중심에서 내린 선이 디딘 발 가운데에서 <b>'+(Math.abs(fx)<1?'거의 0cm':f2(Math.abs(fx),0)+'cm '+(fx>0?'X2 쪽':'뒤쪽'))+'</b><br>'+verdict(ok,ok?'선이 발 가운데 가까이 떨어집니다. 한 발로도 설 수 있어 보입니다.':fx>0?'뻗은 다리의 무게에 끌려 앞으로 쏠립니다. 윗몸을 더 기울여 보세요.':'너무 기울여 뒤로 쏠립니다. 조금 세워 보세요.');});};

/* ---------- 2장 3단계: 막기·흘리기·피하기 ---------- */
P.p2_3=function(h){panelOf(h,440,300,function(s,v){var H=35,D=hold(s,H),m=v.w,px=m==='slip'?112:128,py=m==='slip'?198:m==='parry'?184:178,base=v.b/CM*H,F=v.f,W=55*9.8;floorOf(s,440);
  var T=m==='block'?[px+54,118]:m==='parry'?[196,86]:[184,82];
  var q=x2At(D,m==='block'?318:314,{lean:-14,fh:T,ff:[m==='block'?270:266,GY-7],rf:[m==='block'?370:366,GY-7]});
  var o={dir:1,px:px,py:py,lean:m==='slip'?-16:2,sw:.56,ff:[px+40,GY-7],rf:[px-base+4,GY-7]};
  if(m==='block'){o.gy_=-6;o.rh=[px+44,98];o.back=['ll'];}
  if(m==='parry'){var c=md(q.la[1],q.la[2],.55);o.fh=[c[0]-2,c[1]+8];o.open={ra:180};}
  if(m==='slip'){o.head=-4;}
  var p=D('sia',o),k=m==='block'?1:m==='parry'?.3:0,b=(p.com[0]-(p[p.R+'l'][2][0]-H*.18))/H*CM/100,hh=(GY-T[1])/H*CM/100,push=F*k*hh,keep=W*b,ok=push<=keep;
  if(v.m){mus(s,p,p.R+'l',0,.15,.85,.13,0);if(m!=='slip')mus(s,p,p.F+'a',0,-.02,.5,.12,0);}
  comMark(s,p,GY,ok);
  if(k)arrow(s,[px+62,30],[px+62-20-F*k*.22,30],C.red,5);
  if(m==='parry')arrow(s,[T[0]+8,T[1]-14],[T[0]+8,T[1]-46],C.blue,3);
  return '밀어 넘기려는 세기 '+f2(F*k,0)+' × '+f2(hh,2)+'m = <b>'+f2(push,0)+'</b> · 버티는 세기 '+f2(W,0)+' × '+f2(b,2)+'m = <b>'+f2(keep,0)+'</b><br>'+verdict(ok,m==='slip'?'주먹이 지나간 자리에 몸이 없습니다. 받는 힘이 0입니다.':ok?(m==='parry'?'옆으로 밀어 냈으니 몸에 남는 힘이 적습니다.':'디딘 폭이 넓어 버팁니다.'):'막았지만 뒤로 밀려납니다. 뒷발을 더 멀리 디뎌 보세요.');});};

/* ---------- 3장 1단계: 이어지는 동작에서 한 장면 뽑기 ---------- */
var K31=[[0,0,3,30,2],[25,-10,-8,13,0],[60,14,14,97,2],[72,14,13,95,2],[100,0,3,30,2]];
function at31(t){for(var i=0;i<4;i++){var a=K31[i],b=K31[i+1];if(t<=b[0]){var u=(t-a[0])/(b[0]-a[0]);u=i===1?u*u:u*u*(3-2*u);return a.map(function(z,j){return lerp(z,b[j],u);});}}return K31[4];}
function fist31(t){var k=at31(t);return 118+k[1]+Math.sin(rad(k[2]))*74+.55*36+k[3];}
P.p3_1=function(h){panelOf(h,440,330,function(s,v){var H=36,D=hold(s,H),t=v.t,k=at31(t),px=118+k[1],tip=fist31(60);floorOf(s,440);
  x2At(D,tip+58,{open:{la:180}});var p=D('moa',{dir:1,px:px,py:177,lean:k[2],sw:.55,ff:[118+58,GY-7],rf:[118-46,GY-(t>25&&t<80?13:7)],fh:[px+Math.sin(rad(k[2]))*74+.55*36+k[3],177-Math.cos(rad(k[2]))*74+k[4]]});
  if(v.m){if(t<32){musT(s,p,md(p.pel,p.ch,.15),md(p.pel,p.ch,.7),.15);}else{mus(s,p,p.F+'a',0,.2,.95,.09,0);mus(s,p,p.R+'l',1,.1,.55,.1,0);}}
  var sp=function(z){return Math.abs(fist31(Math.min(100,z+1))-fist31(Math.max(0,z-1)));},mx=0,i;for(i=0;i<=100;i++)mx=Math.max(mx,sp(i));
  var d='';for(i=0;i<=100;i+=2)d+=(i?' L':'M')+P2(20+i*4,326-sp(i)/mx*28);pth(s,d,{stroke:C.teal,w:2.4});ln(s,20+t*4,296,20+t*4,327,{stroke:C.orange,w:2.4});el('circle',{cx:20+t*4,cy:326-sp(t)/mx*28,r:5,fill:C.orange,stroke:'#fff','stroke-width':1.5},s);
  var r=sp(t)/mx*100,n=t<12?'겨눔':t<21?'주먹을 당기는 중':t<31?'힘을 다 모은 순간':t<57?'주먹이 날아가는 중':t<74?'끝까지 뻗어 닿은 순간':'거두는 중',ok=(t>=21&&t<31)||(t>=57&&t<74);
  return '지금은 <b>'+n+'</b> · 주먹의 빠르기는 가장 빠를 때의 <b>'+f2(r,0)+'%</b> (아래 초록 곡선)<br>'+verdict(ok,ok?'주먹이 거의 멈춘 순간이라 자세가 또렷하게 읽힙니다.':(r>45?'한창 움직이는 중입니다. 이 장면만 그리면 어디로 가는 주먹인지 헷갈립니다.':'아직 무엇을 하려는지 보이지 않습니다. 앞뒤로 더 움직여 보세요.'));});};

/* ---------- 3장 2단계: 힘을 모으는 장면 ---------- */
P.p3_2=function(h){panelOf(h,440,300,function(s,v){var H=36,D=hold(s,H),w=v.w/100,px=132-w*16;floorOf(s,440);
  x2At(D,356);var p=D('moa',{dir:1,px:px,py:176+w*5,lean:3-w*13,sw:.56+w*.14,ff:[184,GY-7],rf:[92-w*18,GY-7],fa:[22-w*102,150+w*98],face:w>.55?'anger':'calm',hf:-6-w*22,rh:[px+Math.sin(rad(3-w*13))*74+14,100]});
  if(v.m&&w>.25){musT(s,p,md(p.pel,p.ch,.15),md(p.pel,p.ch,.7),.15);mus(s,p,p.F+'a',0,-.1,.35,.13,0);mus(s,p,p.R+'l',0,.15,.85,.13,0);}
  var f=md(p[p.F+'a'][2],p[p.F+'a'][3],.6),d=Math.max(0,300-f[0])/H*CM/100,E0=200*d,b=200*.5;arrow(s,[f[0]+10,f[1]-(w>.5?12:0)],[292,100],C.red,2.6);
  var ok=v.w>=70;
  return '주먹이 밀고 갈 거리 <b>'+f2(d,2)+'m</b> · 200 × '+f2(d,2)+' = 실리는 세기 <b>'+f2(E0,0)+'</b><br>'+verdict(ok,ok?'온몸이 활처럼 젖혀져 큰 주먹이 올 것이 보입니다.':v.w>=30?'힘을 모으는 것은 보이지만 아직 가볍습니다.':'주먹만 들고 있습니다. 다음에 무슨 일이 생길지 알 수 없습니다.');});};

/* ---------- 3장 3단계: 실린 주먹과 헛손질 ---------- */
P.p3_3=function(h){panelOf(h,440,300,function(s,v){var H=34,D=hold(s,H),px=92,x2=px+v.d/CM*H,T=[x2-53,112],lean=6,py=180,bxf=function(l){return px+(l-6)*1.8;},sx=function(l){return bxf(l)+Math.sin(rad(l))*70+.5*H+92;};floorOf(s,440);while(lean<36&&sx(lean)<T[0])lean+=1;
  var hit=sx(lean)>=T[0]-1;if(!hit)lean=44;x2At(D,x2,hit?{}:{lean:-10,fh:[x2-46,138],rh:[x2-24,140]});var bx=bxf(lean),sh=[bx+Math.sin(rad(lean))*70+.5*H,py-Math.cos(rad(lean))*70],ff=px+v.s/CM*H;
  var p=D('moa',{dir:1,px:bx,py:py,lean:lean,head:-lean*.4,sw:.5,ff:[ff,GY-7],rf:[Math.max(px-44,bx-86),GY-7-(lean>14?(lean-14)*.7:0)-(hit?0:16)],fh:hit?T:[sh[0]+92,sh[1]+8],rh:hit?null:[sh[0]-52,sh[1]-34],face:hit?'anger':'surprise',hf:-12-lean*.8});
  var toe=ff+H*.45,g=(toe-p.com[0])/H*CM,ok=hit&&g>=6;comMark(s,p,GY,g>=6);
  if(v.m){mus(s,p,p.F+'l',0,.15,.85,.13,.05);mus(s,p,p.R+'l',1,.1,.55,.1,0);}
  return '윗몸이 기운 각도 <b>'+lean+'°</b> · 무게중심 선은 앞발 끝보다 <b>'+f2(Math.abs(g),0)+'cm '+(g>=0?'안쪽':'바깥')+'</b><br>'+verdict(ok,ok?'앞발 위에 몸이 실린 채 닿았습니다. 묵직한 주먹입니다.':!hit?'닿지 않은 헛손질입니다. 몸이 주먹을 따라 앞으로 쏟아집니다.':'닿았지만 몸이 앞으로 쏟아집니다. 앞발을 더 디디거나 가까이 서 보세요.');});};

/* ---------- 4장 1단계: 맞은 몸이 꺾이는 방향 ---------- */
P.p4_1=function(h){panelOf(h,440,300,function(s,v){var H=36,D=hold(s,H),k=v.k/100,belly=v.p==='belly',x0=300,xp=belly?x0+k*24:x0+k*8,py=176+(belly?k*8:k*3),lean=belly?-4-k*38:-4+k*24;floorOf(s,440);
  var ch=[xp+Math.sin(rad(lean))*74,py-Math.cos(rad(lean))*74],T=belly?[md(ch,[xp,py],.55)[0]-19,md(ch,[xp,py],.55)[1]]:[ch[0]-.62*36*Math.cos(rad(lean))-9,ch[1]+6];
  var o={dir:-1,px:xp,py:py,lean:lean,head:belly?-k*14:-k*20,ff:[x0-44,GY-7],rf:[x0+42+k*10,GY-7],face:k>.4?'surprise':'calm'};
  if(belly&&k>.25){o.fh=[ch[0]-34,ch[1]+62];o.rh=[ch[0]-8,ch[1]+66];}else if(!belly&&k>.25){o.fh=[ch[0]-58,ch[1]+40];o.rh=[ch[0]+64,ch[1]+44];}
  if(belly)o.curve=k*.28;var q=D('x2',o);
  var px=T[0]-122,p=D('haru',{dir:1,px:px,py:belly?188:180,lean:12,sw:.42,ff:[px+52,GY-7],rf:[px-54,GY-11],fh:T});
  if(v.m){if(belly){musT(s,q,md(q.pel,q.ch,.15),md(q.pel,q.ch,.8),.14);}else mus(s,q,q.R+'l',0,.1,.8,.13,0);mus(s,p,p.F+'a',0,.2,.95,.09,0);}
  el('circle',{cx:T[0]+5,cy:T[1],r:8,fill:'none',stroke:C.red,'stroke-width':3},s);
  var hd=(x0-5-q.hd[0])/H*CM,pl=(xp-x0)/H*CM,ok=v.k>=60;
  return '맞은 곳에서 골반은 뒤로 <b>'+f2(pl,0)+'cm</b>, 머리는 '+(hd>=0?'앞으로':'뒤로')+' <b>'+f2(Math.abs(hd),0)+'cm</b><br>'+verdict(ok,ok?(belly?'맞은 점을 가운데 두고 등이 둥글게 말렸습니다. 배를 맞은 몸입니다.':'어깨가 먼저 밀리고 윗몸이 뒤로 젖혀졌습니다. 어깨를 맞은 몸입니다.'):(v.k>=25?'조금 움직였지만 아직 스친 것처럼 보입니다.':'닿았는데 몸이 그대로입니다. 때리는 척하는 그림입니다.'));});};

/* ---------- 4장 2단계: 밀려난 거리 ---------- */
P.p4_2=function(h){panelOf(h,440,300,function(s,v){var H=34,D=hold(s,H),mu={mat:.8,wood:.4,sand:.6}[v.g],vel=v.j/55,d=vel*vel/(2*mu*9.8),dp=Math.min(d/CM*100*H,112),hx=176-dp;floorOf(s,440);
  var hip=[318,170],F=[230,118],L=3.4*H*.99,sole=[hip[0]-Math.sqrt(L*L-Math.pow(hip[1]-F[1],2)),F[1]];
  D('x2',{dir:-1,px:332,py:170,lean:20,sw:.5,head:-8,ff:[sole[0]+4,sole[1]],rf:[340,GY-7]});
  var bk=Math.min(24,d*38),p=D('haru',{dir:1,px:hx,py:178+Math.min(6,d*8),lean:-bk,sw:.5,ff:[hx+34+bk*.6,GY-7],rf:[hx+4+bk*.6,GY-7],gy_:-4,rh:[hx-Math.sin(rad(bk))*70+38,104],face:d>.3?'surprise':'calm',hf:10+bk*1.6});
  if(d>.03){[0,1].forEach(function(i){var a=p[['ll','rl'][i]][2][0];ln(s,a+10,GY-1-i*2,a+10+dp,GY-1-i*2,{stroke:C.orange,w:3.4});});if(v.g!=='mat')for(var i=0;i<6;i++)el('circle',{cx:hx+30+i*dp/7,cy:GY-8-(i*7)%16,r:2+i%3,fill:'#c9b79a',opacity:.8},s);}
  if(v.m){mus(s,p,p.F+'l',0,.15,.85,.13,.05);mus(s,p,p.R+'l',0,.15,.85,.13,.05);}
  var cm=d*100,ok=cm>=12;
  return '막은 순간의 빠르기 '+f2(v.j,0)+' ÷ 55 = <b>'+f2(vel,1)+'</b> · 미끄러진 거리 <b>'+f2(cm,0)+'cm</b> (주황 자국)<br>'+verdict(ok,ok?(cm>50?'아주 센 공격으로 보입니다. 자국이 길수록 힘이 크게 읽힙니다.':'막았지만 밀려난 자국이 힘을 말해 줍니다.'):'거의 제자리입니다. 가벼운 공격이거나 아주 잘 버틴 그림입니다.');});};

/* ---------- 4장 3단계: 머리카락은 늦게 따라온다 ---------- */
function hair43(L){var g=9.8,dt=.005,th=0,w=0,A=[],t,x,k=2*Math.PI/.3;for(var i=0;i<=240;i++){t=i*dt;var a=(t>.1&&t<.4)?.5/.3*k*Math.sin(k*(t-.1)):0;x=t<.1?0:t>.4?.5:.5*((t-.1)/.3-Math.sin(k*(t-.1))/(2*Math.PI));A.push([x,th]);for(var j=0;j<2;j++){w+=(-g/L*Math.sin(th)-a/L*Math.cos(th)-1.2*w)*dt/2;th+=w*dt/2;}}return A;}
P.p4_3=function(h){panelOf(h,440,300,function(s,v){var H=36,D=hold(s,H),A=hair43(v.l/100),i=Math.round(v.t*2.4),x=A[i][0],an=A[i][1]*180/Math.PI,px=70+x/CM*100*H,u=x/.5,hit=[70+80+Math.sin(rad(12))*74+.45*H+97,110];floorOf(s,440);
  var aft=Math.max(0,Math.min(1,(v.t-34)/24));x2At(D,hit[0]+34+aft*12,{lean:-4+aft*16,face:aft>.3?'surprise':'calm',head:-aft*10});
  var tx=px+Math.sin(rad(4+u*8))*74+.45*H;D('haru',{dir:1,px:px,py:178,lean:4+u*8,hl:v.l/CM,sw:.45,ff:[px+30+u*26,GY-7],rf:[px-34-u*8,GY-7-(u>.1&&u<.9?5:0)],fh:[tx+30+u*67,104+u*6],hf:clamp(an,-88,88)});
  /* 긴 머리카락의 길이를 다시 그린다 */
  var mv=i>0&&i<240?(A[i+1][0]-A[i-1][0])/.01:0,ok=Math.abs(an)>=16;
  return '몸의 빠르기 <b>'+f2(mv,1)+'m/s</b> · 머리카락이 기운 각도 <b>'+f2(Math.abs(an),0)+'° '+(Math.abs(an)<2?'':an<0?'뒤쪽':'앞쪽')+'</b><br>'+verdict(ok,ok?(an<0?(mv>.3?'몸이 먼저 나가고 머리카락이 뒤에 남았습니다. 달려드는 순간입니다.':'몸은 멈췄는데 머리카락은 아직 뒤에 있습니다. 막 닿은 순간입니다.'):'머리카락이 뒤늦게 앞으로 쏠립니다. 닿은 바로 뒤의 순간입니다.'):(v.t<12?'아직 움직이지 않았습니다.':'머리카락이 거의 곧습니다. 이 장면만 그리면 멈춰 선 그림처럼 보입니다.'));});};
