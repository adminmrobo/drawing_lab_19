/* ===================== 두 사람 겨루기 엔진 (19 격투·전투 편) =====================
   손과 발이 닿을 자리를 정하면 팔꿈치·무릎 각도를 거꾸로 계산해 자세를 만든다.
   머리 높이 1 = 22.5cm로 바꿔 거리를 잰다. */
var CM=22.5,GY=286;
function dist(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1]);}
function dega(a,b){return Math.atan2(b[0]-a[0],b[1]-a[1])*180/Math.PI;}
function ik(a,t,L1,L2,sg){var d=clamp(dist(a,t),Math.abs(L1-L2)+1,L1+L2-.01),b=dega(a,t),A=Math.acos(clamp((L1*L1+d*d-L2*L2)/(2*L1*d),-1,1))*180/Math.PI,a1=b+sg*A,e=pol(a,L1,a1),w=pol(a,d,b);return [a1,dega(e,w)];}
/* o: who dir(1=오른쪽을 봄) px py(골반) lean sw hw ff rf(앞발·뒷발 발목 [x,y]) fh rh(앞손·뒷손 주먹 자리) */
function duelist(s,o){var H=o.H||36,d=o.dir,F=d>0?'r':'l',R=d>0?'l':'r',male=o.who==='x2',q={who:o.who,light:!male,H:H,x:o.px,y:o.py,lean:o.lean||0,sh:o.sh||0,hp:o.hp||0,head:o.head||0,sw:o.sw==null?(male?.62:.6):o.sw,hw:o.hw==null?(male?.34:.4):o.hw,look:d*(o.look==null?1.6:o.look),face:o.face||'calm',fd:{ll:o.fdr&&d<0?o.fdr:d,rl:d},back:o.back||[R+'a',R+'l'],open:o.open||null,curve:o.curve||0};
  if(!male){q.hf=o.hf==null?-6*d:o.hf;q.hl=2.3;}
  var p0=fpts(q),S={r:'sR',l:'sL'},Hh={r:'hR',l:'hL'};
  function legTo(k,t){q[k+'l']=ik(p0[Hh[k]],t,1.72*H,1.68*H,d*(o.kn||1));}
  function armTo(k,t){var a=p0[S[k]],D=dist(a,t),u=[(t[0]-a[0])/D,(t[1]-a[1])/D],w=[t[0]-u[0]*.25*H,t[1]-u[1]*.25*H];q[k+'a']=ik(a,w,1.25*H,1.1*H,-d);}
  var gd=function(k,x,y){var a=p0[S[k]];return [a[0]+d*x*H/36,a[1]+y*H/36];};legTo(F,o.ff);legTo(R,o.rf);armTo(F,o.fh||gd(F,30,o.gy_||0));armTo(R,o.rh||gd(R,36,-4));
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
