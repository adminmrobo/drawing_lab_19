/* ===================== 5~9장 실험 ===================== */
function floorB(s){floorOf(s,440);}
/* 이미 그린 사람의 팔다리 하나를 맨 앞에 다시 그린다. rim: 흰 테두리 */
function limbOver(s,p,k,dark,rim,plain){var L=p[k],H=p.H,X=dark?XD:XL,W=k[1]==='l'?[.36,.3,.21,.16]:[.2,.17,.14,.1],pts=[L[0],md(L[0],L[1],.5),L[1],md(L[1],L[2],.5),L[2]],w=[W[0],W[0]*.95,W[1],W[2],W[3]].map(function(z){return z*H*.62;}),d=sleeve(pts,w);
  if(rim)el('path',{d:d,fill:'#fff',stroke:'#fff','stroke-width':7,'stroke-linejoin':'round'},s);
  el('path',{d:d,fill:plain||X.body,stroke:plain?'#4a5368':X.dark,'stroke-width':1.8,'stroke-linejoin':'round'},s);
  if(k[1]==='a')el('circle',{cx:md(L[2],L[3],.6)[0],cy:md(L[2],L[3],.6)[1],r:H*.155,fill:plain||X.body,stroke:plain?'#4a5368':X.dark,'stroke-width':1.8},s);}
function stick(s,a,b,w,col){ln(s,a[0],a[1],b[0],b[1],{stroke:'#6b4a20',w:w+2.4});ln(s,a[0],a[1],b[0],b[1],{stroke:col||'#d79a4c',w:w});}
function rng(n){var x=n*9301+49297;return function(){x=(x*9301+49297)%233280;return x/233280;};}

/* 5-1 닿는 곳부터 */
P.p5_1=function(h){panelOf(h,440,300,function(s,v){var H=36,D=hold(s,H),q,sh,a=v.a/100,b=v.b/100;floorB(s);
  q=D('x2',{dir:-1,px:322,py:176,lean:-8,ff:[280,GY-7],rf:[368,GY-7],fh:[188,112]});var L=q[q.F+'a'],S0=L[0],S1=L[2],pt=function(t){return t<.53?md(L[0],L[1],t/.53):md(L[1],L[2],(t-.53)/.47);},A=pt(a),B=pt(b);
  var up=v.c?0:-13,p=D('sia',{dir:1,px:112,py:180,lean:8,sw:.46,ff:[150,GY-7],rf:[66,GY-7],fh:[A[0],A[1]+(v.c?6:up)],rh:[B[0],B[1]+(v.c?-6:up)],back:['ll']});
  if(v.m){mus(s,p,p.F+'a',1,.05,.6,.08,0);mus(s,p,p.R+'a',1,.05,.6,.08,0);}
  [A,B].forEach(function(z){el('circle',{cx:z[0],cy:z[1],r:8,fill:'none',stroke:v.c?C.green:C.red,'stroke-width':3},s);});
  var g=Math.abs(a-b)*53,ok=v.c&&g>=18;
  return '두 손 사이의 거리 <b>'+f2(g,0)+'cm</b> · 손가락 '+(v.c?'감음':'펴짐')+'<br>'+verdict(ok,!v.c?'손이 팔에서 떠 있습니다. 붙잡은 것이 아니라 옆에 있는 손입니다.':g<18?'두 손이 한곳에 몰렸습니다. 팔이 팽이처럼 돌아 빠져나갑니다.':'손목 쪽과 팔꿈치 쪽, 떨어진 두 곳을 붙잡아 팔이 빠져나가지 못합니다.');});};
/* 5-2 앞뒤 차례 */
P.p5_2=function(h){panelOf(h,440,300,function(s,v){var H=37,D=hold(s,H),pl=v.g?'#d7dbe4':null;floorB(s);
  var q=D('x2',{dir:-1,px:262,py:172,lean:-16,sw:.7,ff:[214,GY-7],rf:[330,GY-7],fh:[118,112],rh:[330,140]}),p=D('sia',{dir:-1,px:206,py:196,lean:-20,sw:.5,ff:[140,GY-7],rf:[250,GY-7],fh:[134,104],rh:[158,112],hf:26});
  if(v.g)s.setAttribute('style','filter:grayscale(1)');else s.removeAttribute('style');
  if(v.o==='arm')limbOver(s,q,q.F+'a',true,v.r);
  if(v.o==='arm'){limbOver(s,p,p.F+'a',false,v.r);}
  var ok=v.o==='arm'&&v.r;
  return '앞에서부터: <b>'+(v.o==='arm'?'시아의 손 → X2의 팔 → 시아의 어깨 → X2의 몸':'시아의 몸 → X2의 팔과 몸')+'</b><br>'+verdict(ok,v.o!=='arm'?'X2의 팔이 시아 뒤로 사라졌습니다. 메친 것이 아니라 그냥 앞에 서 있습니다.':v.r?'겹치는 곳마다 흰 테두리가 있어 누구의 팔인지 바로 보입니다.':'차례는 맞지만 겹친 선이 붙어 있습니다. 흰 테두리를 켜 보세요.');});};
/* 5-3 합친 무게중심 */
P.p5_3=function(h){panelOf(h,440,300,function(s,v){var H=34,D=hold(s,H),px=214,gap=v.g/CM*H/2,sh=v.x/CM*H;floorB(s);
  var lean=v.l,ch=[px+Math.sin(rad(lean))*70,192-Math.cos(rad(lean))*70],cx=md([px,192],ch,.62)[0]+sh,cy=md([px,192],ch,.62)[1]-30;
  var q=fighter(s,{who:'x2',H:H,x:cx-36,y:cy+4,lean:84,curve:.22,head:14,sw:.42,hw:.3,ll:[-70,-58],rl:[-62,-84],la:[24,10],ra:[14,30],look:1.6,face:'surprise',back:['la']});
  var p=D('sia',{dir:1,px:px,py:192,lean:lean,sw:.56,ff:[px+gap,GY-7],rf:[px-gap,GY-7],fh:[cx+46,cy+34],rh:[cx-20,cy+16],hf:-10});
  var m=(55*p.com[0]+70*q.com[0])/125,y=(55*p.com[1]+70*q.com[1])/125,l=px-gap-H*.2,r=px+gap+H*.4,ok=m>l&&m<r,mg=Math.min(m-l,r-m)/H*CM;
  [[p.com,'#7f8aa0'],[q.com,'#26306b']].forEach(function(z){el('circle',{cx:z[0][0],cy:z[0][1],r:5,fill:z[1],stroke:'#fff','stroke-width':2},s);});
  ln(s,m,y,m,GY,{stroke:ok?C.green:C.red,w:3,dash:'6 5'});el('circle',{cx:m,cy:y,r:9,fill:C.orange,stroke:'#fff','stroke-width':3},s);ln(s,l,GY+5,r,GY+5,{stroke:C.teal,w:5});
  if(v.m){mus(s,p,p.F+'l',0,.15,.85,.13,0);mus(s,p,p.R+'l',0,.15,.85,.13,0);}
  return '주황 점은 합친 무게중심(시아 55kg, X2 70kg) · 발 바깥까지 남은 여유 <b>'+(ok?f2(mg,0)+'cm':'없음')+'</b><br>'+verdict(ok&&mg>=8,ok?(mg>=8?'두 사람의 무게가 시아의 두 발 사이에 떨어집니다. 버틸 수 있습니다.':'아슬아슬합니다. 발을 더 벌리거나 X2를 가운데로 옮겨 보세요.'):'무게가 발 밖으로 나갔습니다. 둘이 함께 넘어집니다.');});};

/* 6-1 쥐는 손 */
P.p6_1=function(h){panelOf(h,440,300,function(s,v){var L=v.w==='x2'?19.5:17.5,d=v.d,k=15,R=d/2*k,cx=220,cy=150,c=v.w==='x2'?XD:XL,reach=L*.95,per=Math.PI*d,r=reach/per,th=Math.min(reach/(d/2+.8),2*Math.PI*1.25),w=1.5*k;
  /* 손바닥은 오른쪽, 손가락은 위로 돌아 감는다 */
  var P0=function(a,rr){return [cx+Math.cos(a)*rr,cy-Math.sin(a)*rr];};
  el('rect',{x:cx+R-2,y:cy-26,width:120,height:58,rx:26,fill:c.body,stroke:c.dark,'stroke-width':2.4},s);
  var fin='',n=40,e=th*.72,i,q;for(i=0;i<=n;i++){q=P0(-.15+e*i/n,R+w/2+ (i/n>1?0:0));fin+=(i?' L':'M')+P2(q[0],q[1]);}
  var tm='',e2=th*.4;for(i=0;i<=n;i++){q=P0(.15-e2*i/n,R+w/2+(e+e2>2*Math.PI?w*.9*Math.min(1,i/n*2):0));tm+=(i?' L':'M')+P2(q[0],q[1]);}
  [[tm,1.15],[fin,1]].forEach(function(z){el('path',{d:z[0],fill:'none',stroke:c.dark,'stroke-width':w*z[1]+4.5,'stroke-linecap':'round'},s);el('path',{d:z[0],fill:'none',stroke:c.body,'stroke-width':w*z[1],'stroke-linecap':'round'},s);});
  el('circle',{cx:cx,cy:cy,r:R,fill:'#d79a4c',stroke:'#6b4a20','stroke-width':2.6},s);[.7,.4].forEach(function(z){el('circle',{cx:cx,cy:cy,r:R*z,fill:'none',stroke:'#b57a33','stroke-width':1.3},s);});
  lab(s,cx,28,'자루를 자른 면에서 본 손',{size:14});
  var ok=r>=.75&&r<=1.35;
  return '자루 둘레 3.14 × '+f2(d,1)+' = <b>'+f2(per,1)+'cm</b> · 감는 손 길이 '+f2(reach,1)+'cm → <b>'+f2(r*100,0)+'%</b> 감음<br>'+verdict(ok,r>1.35?'자루가 너무 가늘어 손가락이 겹치고 남습니다. 연필을 쥔 손처럼 보입니다.':r>=1?'엄지가 손가락 위로 겹칩니다. 꽉 쥔 손입니다.':r>=.75?'엄지가 손가락에 조금 못 미칩니다. 굵은 자루를 쥔 자연스러운 모습입니다.':'손이 반쯤만 감깁니다. 힘주어 휘두르기 어려운 굵기입니다. 두 손으로 쥐게 하거나 자루를 줄이세요.');});};
/* 6-2 무게는 허리에 */
P.p6_2=function(h){panelOf(h,440,300,function(s,v){var H=36,D=hold(s,H),px0=158,hb=v.b/CM*H,px=px0-hb,kg=v.w,ff=[px0+42,GY-7],rf=[px0-52,GY-7],lean=6+v.b*.35;floorB(s);
  var ch=[px+Math.sin(rad(lean))*74,192-Math.cos(rad(lean))*74],hd=[ch[0]+72,ch[1]+44],tip=[hd[0]+72,hd[1]+34],rr=8+Math.sqrt(kg)*8;
  var p=D('moa',{dir:1,px:px,py:192-Math.max(0,6-v.b*.2),lean:lean,sw:.46,ff:ff,rf:rf,fh:hd,rh:[hd[0]-20,hd[1]-9],hf:-16,face:kg>5?'anger':'calm'});
  stick(s,[hd[0]-26,hd[1]-12],tip,5);var g=el('g',{transform:'translate('+tip[0]+' '+tip[1]+') rotate(25)'},s);el('rect',{x:-rr*.7,y:-rr,width:rr*1.4,height:rr*2,rx:5,fill:'#c98a3e',stroke:'#6b4a20','stroke-width':2.4},g);[-.55,.55].forEach(function(z){el('line',{x1:-rr*.7,x2:rr*.7,y1:rr*z,y2:rr*z,stroke:'#7a5428','stroke-width':4},g);});
  var m=(55*p.com[0]+kg*tip[0])/(55+kg),l=rf[0]-H*.2,r=ff[0]+H*.4,mid=(l+r)/2,off=(m-mid)/H*CM,ok=Math.abs(off)<=7;
  ln(s,m,p.com[1],m,GY,{stroke:ok?C.green:C.red,w:3,dash:'6 5'});el('circle',{cx:m,cy:p.com[1],r:8,fill:C.orange,stroke:'#fff','stroke-width':3},s);ln(s,l,GY+5,r,GY+5,{stroke:C.teal,w:5});
  if(v.m){musT(s,p,md(p.pel,p.ch,.1),md(p.pel,p.ch,.75),.13);mus(s,p,p.F+'a',1,.05,.6,.08,0);}
  return '모아 55kg + 무기 '+f2(kg,1)+'kg · 합친 무게중심은 두 발 가운데에서 <b>'+(Math.abs(off)<1?'거의 0':f2(Math.abs(off),0)+'cm '+(off>0?'앞':'뒤'))+'</b><br>'+verdict(ok,ok?(kg>=5?'허리를 뺀 만큼 무기가 무거워 보입니다.':'가벼운 무기는 허리를 거의 빼지 않아도 됩니다.'):off>0?'무기에 끌려 앞으로 쏠립니다. 허리를 더 빼 보세요.':'허리를 너무 뺐습니다. 이 무게에는 과한 자세입니다.');});};
/* 6-3 긴 무기 */
P.p6_3=function(h){panelOf(h,440,300,function(s,v){var H=36,D=hold(s,H),a=v.a;floorB(s);
  D('moa',{dir:1,px:70,py:178,lean:-14,sw:.5,ff:[104,GY-7],rf:[30,GY-7]});
  var o={dir:-1,px:326,py:182,lean:-16,sw:.72,ff:[270,GY-7],rf:[388,GY-7],fh:[216,112]},p0=fpts({H:H,x:326,y:182,lean:-16,sw:.72,hw:.34,sh:0,hp:0,head:0,la:[0,0],ra:[0,0],ll:[0,0],rl:[0,0]}),sh=p0.sL,f=[216,112],arm=dega(sh,f),dv=arm+a,u=[Math.sin(rad(dv)),Math.cos(rad(dv))],tip=[f[0]+u[0]*92,f[1]+u[1]*92],bk=[f[0]-u[0]*112,f[1]-u[1]*112];
  o.rh=[f[0]-u[0]*96,f[1]-u[1]*96];var q=D('x2',o);stick(s,bk,tip,5);el('circle',{cx:tip[0],cy:tip[1],r:11,fill:'#f2e6d6',stroke:'#8a7a63','stroke-width':2},s);limbOver(s,q,q.F+'a',true,false);
  ln(s,sh[0],sh[1],f[0]+(f[0]-sh[0]),f[1]+(f[1]-sh[1]),{stroke:C.orange,w:2.4,dash:'5 5'});
  if(v.m){mus(s,q,q.R+'l',0,.15,.85,.13,0);}
  var k=Math.cos(rad(a))*100,ok=Math.abs(a)<=10;
  return '팔과 봉이 벌어진 각도 <b>'+f2(Math.abs(a),0)+'°</b> · 앞으로 전해지는 힘 <b>'+f2(k,0)+'%</b><br>'+verdict(ok,ok?'뒷발, 어깨, 팔, 봉이 한 줄로 이어집니다.':Math.abs(a)>=25?'봉이 팔과 따로 놉니다. 찌르는 것이 아니라 들고 있는 그림입니다.':'조금 어긋났습니다. 주황 점선에 맞춰 보세요.');});};

/* 7-1 지나간 길 */
function arm71(t){return lerp(212,78,t);}
P.p7_1=function(h){panelOf(h,440,300,function(s,v){var H=36,D=hold(s,H),t=v.t/100,S0=[150,106],R=112,at=function(u){return pol(S0,R,arm71(u));};floorB(s);
  var q=D('x2',{dir:-1,px:322,py:176,ff:[282,GY-7],rf:[364,GY-7],fh:[257,96],rh:[271,140]});stick(s,[250,52],[275,176],5);
  var a=arm71(t),n=26,l=v.l/100,i,pt=[],t0=Math.max(0,t-l);
  if(v.f==='path'){for(i=0;i<n;i++){var u0=lerp(t0,t,i/n),u1=lerp(t0,t,(i+1)/n),A=at(u0),B=at(u1);ln(s,A[0],A[1],B[0],B[1],{stroke:'#58b4e8',w:1+13*(i/n),op:.75});}}
  else{[[-20,-60],[14,-74],[46,-66],[-50,-30]].forEach(function(z){var e=at(t);ln(s,e[0]+z[0],e[1]+z[1],e[0]+z[0]*1.9-10,e[1]+z[1]*1.8,{stroke:'#58b4e8',w:4});});}
  var e=at(t),hand=pol(S0,R-42,a);D('haru',{dir:1,px:126,py:180,lean:lerp(-6,12,t),sw:.44,ff:[166,GY-7],rf:[76,GY-7],fh:hand,hf:lerp(20,-40,t)});stick(s,pol(S0,R-40,a),e,6);
  var arc=(t-t0)*134*Math.PI/180*R/H*CM,ok=v.f==='path'&&arc>=25;
  return '잔상이 덮은 길이 <b>'+f2(v.f==='path'?arc:0,0)+'cm</b> · '+(v.f==='path'?'칼끝이 지나간 길을 따라감':'길과 상관없는 곧은 선')+'<br>'+verdict(ok,v.f!=='path'?'선은 많은데 어디서 와서 어디로 갔는지 알 수 없습니다.':arc<25?'잔상이 짧아 거의 멈춘 것처럼 보입니다. 동작을 더 진행하거나 잔상을 늘려 보세요.':'가늘게 시작해 굵게 끝나는 선이 칼끝의 길을 보여 줍니다.');});};
/* 7-2 불꽃 */
P.p7_2=function(h){panelOf(h,440,300,function(s,v){var H=36,D=hold(s,H),K=[214,108],c=[K[0]+v.o/CM*H,K[1]-v.o*.5/CM*H];floorB(s);
  D('haru',{dir:1,px:98,py:178,lean:10,sw:.44,ff:[142,GY-7],rf:[50,GY-7],fh:[178,108],hf:-30});stick(s,[176,109],K,6);
  D('x2',{dir:-1,px:338,py:178,lean:-6,ff:[296,GY-7],rf:[384,GY-7],fh:[272,120],rh:[330,136]});stick(s,[346,142],[226,109],5);el('circle',{cx:224,cy:108,r:9,fill:'#f2e6d6',stroke:'#8a7a63','stroke-width':2},s);
  var r=rng(7),i;for(i=0;i<v.n;i++){var a=r()*360,d0=10+r()*8,L=(14+r()*44)*(v.n/60+.6),p0=pol(c,d0,a),p1=pol(c,d0+L,a);ln(s,p0[0],p0[1],p1[0],p1[1],{stroke:i%3?'#f08a3c':'#ffc34d',w:1.4+r()*2.2});}
  el('circle',{cx:c[0],cy:c[1],r:9,fill:'#fff3c4',stroke:'#ffb53d','stroke-width':3},s);
  var ok=Math.abs(v.o)<=4&&v.n>=20;
  return '불꽃의 중심과 닿은 점 사이 <b>'+f2(Math.abs(v.o)*1.12,0)+'cm</b> · 불꽃 '+v.n+'줄<br>'+verdict(ok,Math.abs(v.o)>4?'불꽃이 닿은 곳과 따로 터집니다. 뒤에서 폭죽이 터진 것 같습니다.':v.n<20?'자리는 맞지만 불꽃이 적어 살짝 스친 것처럼 보입니다.':'닿은 점에서 불꽃이 퍼집니다. 눈이 바로 그곳으로 갑니다.');});};
/* 7-3 몸에 비치는 빛 */
P.p7_3=function(h){panelOf(h,440,300,function(s,v){var H=36,D=hold(s,H),K=[lerp(150,290,v.x/100),108];el('rect',{x:0,y:0,width:440,height:300,fill:'#1d2740',rx:8},s);ln(s,8,GY,432,GY,{stroke:'#4c5a7a',w:2});
  var A=D('haru',{dir:1,px:88,py:178,lean:10,sw:.44,ff:[132,GY-7],rf:[40,GY-7],fh:[168,108],hf:-30}),B=D('x2',{dir:-1,px:352,py:178,lean:-6,ff:[310,GY-7],rf:[398,GY-7],fh:[284,120],rh:[344,136]});
  function lit(p){var S1=[];['la','ra','ll','rl'].forEach(function(k){S1.push([p[k][0],p[k][1],k[1]==='l'?.15:.09],[p[k][1],p[k][2],k[1]==='l'?.1:.07]);});S1.push([p.pel,p.ch,.3]);S1.push([[p.hd[0],p.hd[1]+H*.3],[p.hd[0],p.hd[1]-H*.3],.3]);
    S1.forEach(function(z){var m=md(z[0],z[1],.5),d=dist(m,K),t=dega(z[0],z[1])+90,n=pol([0,0],1,t),sd=(K[0]-m[0])*n[0]+(K[1]-m[1])*n[1]>0?1:-1,al=Math.min(.95,Math.pow(82/d,2)*(v.on?1:0));if(al<.04)return;var o=H*z[2]*sd,q=function(a){return [a[0]+n[0]*o,a[1]+n[1]*o];};el('path',{d:sleeve([q(z[0]),q(m),q(z[1])],[H*.03,H*.07+H*z[2]*.18,H*.03]),fill:'#ff9b3d',opacity:al},s);});}
  lit(A);lit(B);el('circle',{cx:K[0],cy:K[1],r:26,fill:'#ff9b3d',opacity:.25},s);el('circle',{cx:K[0],cy:K[1],r:10,fill:'#fff3c4'},s);
  var da=dist(A.ch,K)/H*CM,db=dist(B.ch,K)/H*CM,ra=Math.pow(db/da,2);
  return '하루까지 '+f2(da,0)+'cm, X2까지 '+f2(db,0)+'cm → '+(ra>=1?'하루가 X2보다':'X2가 하루보다')+' <b>'+f2(ra>=1?ra:1/ra,1)+'배</b> 밝음<br>'+verdict(v.on,v.on?'불꽃을 보는 쪽만 밝습니다. 불꽃을 옮기면 밝은 쪽도 함께 바뀝니다.':'불꽃은 밝은데 몸이 그대로입니다. 불꽃 그림을 따로 붙인 것 같습니다.');});};

/* 8-1 먼지와 바람 */
P.p8_1=function(h){panelOf(h,440,300,function(s,v){var H=36,D=hold(s,H),r=rng(3),i,sum=0,w=v.w/100;floorB(s);
  for(i=0;i<46;i++){var x=150+r()*270,y=GY-6-Math.pow(r(),1.6)*150*(.35+w*.65),a=(r()-.5)*2*v.s,L=6+w*26*(.5+r()*.5),dx=Math.cos(rad(a))*L,dy=-Math.sin(rad(a))*L-L*.18;sum+=Math.cos(rad(a));ln(s,x,y,x+dx,y+dy,{stroke:i%5?'#c9b79a':'#8f7a52',w:i%5?2:3.4});}
  D('sia',{dir:1,px:92,py:180,lean:-16,sw:.5,ff:[204,262],rf:[62,GY-7],hf:20+w*62,hl:2.6});
  D('x2',{dir:-1,px:332,py:150,lean:10,ff:[286,214],rf:[352,222],fh:[270,104],rh:[388,96],face:'surprise'});
  var k=sum/46*100,ok=k>=85&&v.w>=30;
  return '방향이 모인 정도 <b>'+f2(k,0)+'%</b> (모두 한 방향이면 100)<br>'+verdict(ok,k<85?'먼지가 제각각 날아 어디로 힘이 갔는지 보이지 않습니다.':v.w<30?'방향은 맞지만 바람이 약해 가볍게 스친 발차기입니다.':'먼지와 머리카락이 발이 나간 쪽으로 함께 흐릅니다. 발차기의 방향이 배경에도 보입니다.');});};
/* 8-2 갈라진 바닥 */
P.p8_2=function(h){panelOf(h,440,300,function(s,v){var H=36,D=hold(s,H),X=300+v.o/CM*H,Y=GY-10,r=rng(11),i,j;el('path',{d:'M8 236 L432 236 L432 296 L8 296Z',fill:'#eef1f5'},s);[250,268].forEach(function(y){ln(s,8,y,432,y,{stroke:'#d5dbe3',w:1.4});});
  var W0=v.t/100;for(i=0;i<16;i++){var a=i/16*360+r()*14,p0=[X,Y],R=0,N=5,len=(52+r()*46);for(j=0;j<N;j++){var R1=R+len/N,q=[X+Math.sin(rad(a+(r()-.5)*26))*R1,Y+Math.cos(rad(a+(r()-.5)*26))*R1*.3];ln(s,p0[0],p0[1],clamp(q[0],4,436),q[1],{stroke:'#4b5563',w:lerp(2.6,Math.max(.6,5.2*(1-j/N)),W0)});p0=[clamp(q[0],4,436),q[1]];R=R1;}}
  [.45,.8].forEach(function(z){el('ellipse',{cx:X,cy:Y,rx:74*z,ry:22*z,fill:'none',stroke:'#4b5563','stroke-width':lerp(2.4,3.4-z*2.6,W0)},s);});
  D('sia',{dir:1,px:88,py:184,lean:-12,ff:[128,GY-7],rf:[44,GY-7],fh:[126,86],hf:-40});
  D('x2',{dir:-1,px:300,py:222,lean:-26,sw:.66,ff:[256,GY-7],rf:[346,GY-7],fh:[262,GY-12],rh:[352,170],kn:1});
  var ok=Math.abs(v.o)<=10&&v.t>=60;
  return '금의 중심과 X2 사이 <b>'+f2(Math.abs(v.o),0)+'cm</b> · 굵기 차이 '+v.t+'%<br>'+verdict(ok,Math.abs(v.o)>10?'X2가 아닌 다른 곳에 무언가 떨어진 것 같습니다.':v.t<60?'자리는 맞지만 굵기가 고르니 바닥 무늬처럼 보입니다.':'가운데가 굵고 멀수록 가늘어집니다. X2의 무게가 바닥에 남았습니다.');});};
/* 8-3 카메라 높이 */
P.p8_3=function(h){panelOf(h,440,300,function(s,v){var c=v.c,D0=v.d*100,k=226/176/(D0/250),hz=GY-c*k;
  var cp=el('clipPath',{id:'cp83'},s);el('rect',{x:6,y:6,width:428,height:288,rx:6},cp);var g=el('g',{'clip-path':'url(#cp83)'},s);
  el('rect',{x:6,y:6,width:428,height:288,fill:'#f3f8fd'},g);el('rect',{x:6,y:hz,width:428,height:300,fill:'#e9e2d3'},g);
  var H2=176*k/7.1,H1=163*k/7.1;
  fighter(g,{who:'x2',H:H2,x:306,y:GY-3.42*H2,lean:0,sw:.92,hw:.38,ll:[-14,-10],rl:[14,10],la:[-24,-10],ra:[24,10],look:-1,face:'calm'});
  fighter(g,{who:'sia',light:true,H:H1,x:120,y:GY-3.3*H1,lean:4,sw:.6,hw:.36,ll:[-20,-10],rl:[18,14],la:[-14,130],ra:[30,130],look:1.4,face:'calm',side:1});
  ln(s,8,hz,432,hz,{stroke:C.orange,w:2.6,dash:'8 5'});lab(s,214,Math.max(22,hz-8),'지평선',{size:14});
  var df=Math.hypot(D0,c),dh=Math.hypot(D0,176-c),ok=c<=45;
  return '카메라 높이 '+c+'cm = 지평선이 두 사람의 몸 <b>'+c+'cm 높이</b>를 지남<br>카메라에서 X2의 발까지 '+f2(df,0)+'cm, 머리까지 '+f2(dh,0)+'cm<br>'+verdict(ok,ok?'지평선이 무릎 아래에 걸려 X2가 하늘을 등지고 우뚝 섭니다.':c<=110?'허리쯤의 카메라입니다. 평범하게 마주 본 느낌입니다.':'눈높이 카메라입니다. X2의 머리가 지평선 가까이에 있어 커 보이지 않습니다.');});};

/* 9-1 앞뒤 크기 */
P.p9_1=function(h){panelOf(h,440,300,function(s,v){var hz=100,a=v.a,b=v.b,T=[['moa',a,118,1,163],['x2',b,322,-1,176]];ln(s,8,hz,432,hz,{stroke:'#d5dbe3',w:2});if(a<b)T.reverse();
  T.forEach(function(t){var H=t[4]/7.1/22.9*46/t[1],y=hz+110/22.9*46/t[1]*.98,q={who:t[0],light:t[0]!=='x2',H:H,x:t[2],y:y-3.05*H,lean:t[3]*4,sw:.62,hw:.36,look:t[3]*1.6,face:'calm',hf:-8,hl:2.3,side:t[3]};if(t[3]>0){q.ll=[-34,-22];q.rl=[36,8];q.la=[10,150];q.ra=[74,96];}else{q.rl=[34,22];q.ll=[-36,-8];q.ra=[-10,-150];q.la=[-74,-96];}fighter(s,q);});
  var r=(1/a*163)/(1/b*176),ok=r>=1.5||r<=1/1.5;
  return '모아까지 '+f2(a,1)+'m, X2까지 '+f2(b,1)+'m → 화면에서 모아의 키는 X2의 <b>'+f2(r,1)+'배</b><br>'+verdict(ok,ok?(r>1?'모아가 크게 다가옵니다. 이 장면의 주인공은 모아입니다.':'X2가 크게 다가옵니다. 모아가 몰린 장면입니다.'):'두 사람이 비슷한 크기라 누가 앞서는지 보이지 않습니다.');});};
/* 9-2 덩치 대비 */
P.p9_2=function(h){panelOf(h,440,300,function(s,v){var H=36,D=hold(s,H),k=v.k/100,w=v.w/100;floorB(s);
  var p=D('haru',{dir:1,px:120-k*6,py:168+k*42,lean:4+k*20,sw:.56,ff:[142+k*26,GY-7],rf:[100-k*34,GY-7]}),q=D('x2',{dir:-1,px:316,py:166+w*8,lean:-2,sw:.62+w*.34,ff:[300-w*36,GY-7],rf:[334+w*42,GY-7],fh:[282-w*16,104-w*4],rh:[330+w*26,108]});
  var ha=(GY-(p.hd[1]-H*.55))/H*CM,hb=(GY-(q.hd[1]-H*.7))/H*CM,d=hb-ha,wa=(p[p.F+'l'][2][0]-p[p.R+'l'][2][0])/H*CM,wb=Math.abs(q[q.R+'l'][2][0]-q[q.F+'l'][2][0])/H*CM,ok=d>=22&&wb>=55;
  ln(s,24,GY-ha/CM*H,200,GY-ha/CM*H,{stroke:C.orange,w:2.4,dash:'6 5'});ln(s,236,GY-hb/CM*H,424,GY-hb/CM*H,{stroke:C.blue,w:2.4,dash:'6 5'});
  return '머리 높이 차이 <b>'+f2(d,0)+'cm</b> · 발 폭 하루 '+f2(wa,0)+'cm, X2 <b>'+f2(wb,0)+'cm</b><br>'+verdict(ok,ok?'하루는 낮은 용수철, X2는 넓은 벽처럼 보입니다. 서로가 서로를 돋보이게 합니다.':d<22?'키가 비슷해 덩치의 차이가 흐려집니다. 하루를 더 낮춰 보세요.':'X2가 좁게 서 있습니다. 두 발과 어깨를 더 벌려 보세요.');});};
/* 9-3 앞줄과 뒷줄 */
P.p9_3=function(h){panelOf(h,440,300,function(s,v){var z=v.z/100,op=1-v.f/100,H=34*z,by=lerp(214,GY-7,z);floorB(s);
  function duo(L,R,x,x2){var g=el('g',{opacity:op},s);[[L,x,1],[R,x2,-1]].forEach(function(t){var dk=t[0][0]==='x',q={who:t[0],light:!dk,H:H,x:t[1],y:by-3.05*H,lean:t[2]*6,sw:.5,hw:.34,look:t[2]*1.5,face:'calm',hf:-6*t[2],hl:2,side:t[2]};if(t[2]>0){q.ll=[-28,-20];q.rl=[30,8];q.la=[20,140];q.ra=[40,140];}else{q.rl=[28,20];q.ll=[-30,-8];q.ra=[-20,-140];q.la=[-40,-140];}fighter(g,q);});}
  duo('sia','x1',46,46+58*Math.max(.8,z));duo('moa','teacher',394-58*Math.max(.8,z),394);
  var D=hold(s,40);D('haru',{dir:1,px:176,py:158,lean:12,sw:.44,ff:[214,222],rf:[126,272],fh:[248,92],hf:-48,face:'anger'});D('x2',{dir:-1,px:300,py:174,lean:8,ff:[262,GY-7],rf:[346,GY-7],fh:[258,92],rh:[280,84]});
  var ok=v.z<=70&&v.f>=30;
  return '뒷줄의 크기는 앞줄의 <b>'+f2(z*34/40*100,0)+'%</b> · 선의 진하기 <b>'+f2(op*100,0)+'%</b><br>'+verdict(ok,ok?'여섯 명이 모두 보이는데도 눈은 하루에게 먼저 갑니다.':v.z>70?'모두 비슷하게 커서 여섯 명이 한꺼번에 눈에 들어옵니다. 뒷줄을 줄여 보세요.':'크기는 줄었지만 뒷줄이 여전히 진해 눈길을 끕니다. 옅게 해 보세요.');});};

/* 1장 더 알아보기: 옆모습 (ANSUR II 중앙값, cm) */
P.mf2=function(h){panelOf(h,440,300,function(s,v){var K=3.3,e=1,pr=v.p,Y0=62,
  W={ch:[10.1+pr,9.5],wa:[11.4,9.5],hi:[10.4,12.7],yc:25,yw:43,yh:60,st:162.8},M={ch:[13.6,11.7],wa:[13,10.4],hi:[12.2,12.4],yc:19,yw:45,yh:62,st:175.6},res=[];
  function mix(a,b){return [0,1].map(function(i){var m=(a[i]+b[i])/2;return m+(a[i]-m)*e;});}
  var F={ch:mix(W.ch,M.ch),wa:mix(W.wa,M.wa),hi:mix(W.hi,M.hi),yc:25,yw:43,yh:60},N={ch:mix(M.ch,W.ch),wa:mix(M.wa,W.wa),hi:mix(M.hi,W.hi),yc:19,yw:45,yh:62};if(v.b==='same')F=N;
  [[116,F,XL,1],[322,N,XD,0]].forEach(function(t){var cx=t[0],q=t[1],c=v.c?{body:'#2a2f3a',dark:'#2a2f3a',head:'#2a2f3a'}:t[2],fem=t[3]&&v.b!=='same',X=function(a,y){return [cx+a*K,Y0+y*K];};
    var pts=[X(4.6,-7),X(5.2,1),fem?X(8.2,10):X(10.6,8),fem?X(9.0+pr*.45,q.yc-9):X(q.ch[0]*.97,q.yc-5),].concat(fem?[X(10.1+pr*.86,q.yc-4),X(q.ch[0],q.yc+.5),X(10.1+pr*.84,q.yc+5)]:[X(q.ch[0],q.yc)]).concat([fem?X(10.1,q.yc+9.5):X(q.ch[0]*.95,q.yc+9),X(q.wa[0],q.yw),X(q.hi[0],q.yh),X(9,74),X(-9,74),X(-q.hi[1],q.yh),X(-q.wa[1],q.yw),X(-q.ch[1],q.yc-2),X(-9,6),X(-5.6,0),X(-5,-7)]);
    el('ellipse',{cx:cx+3,cy:26,rx:22,ry:25,fill:c.head,stroke:c.dark,'stroke-width':2},s);el('path',{d:catm(pts),fill:c.body,stroke:c.dark,'stroke-width':2.4},s);
    if(!v.c)[[q.yh-7,.99]].forEach(function(z){ln(s,cx-(q.wa[1]+1)*K,Y0+z[0]*K,cx+(q.wa[0]-.6)*K,Y0+z[0]*K,{stroke:c.seam,w:2});});
    if(v.w)[['ch',q.yc],['wa',q.yw],['hi',q.yh]].forEach(function(z){var a=X(-q[z[0]][1],z[1]),b=X(q[z[0]][0],z[1]);ln(s,a[0],a[1],b[0],b[1],{stroke:C.orange,w:3});lab(s,b[0]+8,b[1]+5,f2(q[z[0]][0]+q[z[0]][1],1),{size:14,anchor:'start'});});
    res.push([q.ch[0]+q.ch[1],q.wa[0]+q.wa[1],q.hi[0]+q.hi[1]]);});
  lab(s,36,290,'여성',{size:14});lab(s,244,290,'남성',{size:14});
  var same=v.b==='same',ok=!same&&pr>=5.5&&pr<=8.5;
  return (same?'두 사람의 옆모습이 같은 상태입니다.':'여성의 가슴은 바로 아래 갈비보다 <b>'+f2(pr,1)+'cm</b> 앞 (머리 높이의 '+f2(pr/22.5*100,0)+'%)')+'<br>'+verdict(ok,same?'색만 다르고 옆모습이 똑같습니다. 옆구리 그림에서 생긴 문제입니다.':ok?'색을 지워도 여성과 남성이 바로 구분됩니다.':pr<5.5?'아직 밋밋해 남성의 옆모습과 헷갈립니다. 조금 더 앞으로 내 보세요.':'실제로 있는 크기지만, 이 편의 식구들에게는 너무 큽니다. 6~8cm로 정했습니다.');});};
