/* ===================== 10~12장 실험 ===================== */
function frame(s,x,y,w,h,vb,flip){el('rect',{x:x,y:y,width:w,height:h,fill:'#fff'},s);var n=el('svg',{x:x,y:y,width:w,height:h,viewBox:vb,preserveAspectRatio:'xMidYMid slice'},s),g=el('g',flip?{transform:'translate(440 0) scale(-1 1)'}:{},n);el('rect',{x:x,y:y,width:w,height:h,fill:'none',stroke:C.ink,'stroke-width':2.4},s);return g;}
/* 모아와 X2의 자세 여섯 가지. k: 닿은 뒤 지난 시간(초) */
function slideAt(t){t=Math.min(t,2/3.92);return 2*t-1.96*t*t;}
function duoPose(g,kind,k){var H=36,D=hold(g,H),X=300;ln(g,-300,GY,800,GY,{stroke:'#b9c3cf',w:2.4});
  if(kind==='far'){x2At(D,370);return D('moa',{dir:1,px:70,py:176,lean:3,ff:[116,GY-7],rf:[26,GY-7]});}
  if(kind==='wind'){x2At(D,356);return D('moa',{dir:1,px:116,py:181,lean:-10,sw:.7,ff:[184,GY-7],rf:[74,GY-7],fa:[-80,248],face:'anger',hf:-28,rh:[130,100]});}
  if(kind==='calm'){D('x2',{dir:-1,px:370,py:164,lean:0,ff:[360,GY-7],rf:[380,GY-7],fa:[4,6],rh:[388,176]});return D('moa',{dir:1,px:70,py:164,lean:0,sw:.5,ff:[80,GY-7],rf:[60,GY-7],fa:[4,6],rh:[54,176]});}
  /* hit: 닿은 순간부터 이어지는 자세 */
  var t=k||0,u=Math.min(1,t/.35),r=clamp((t-.45)/1.1,0,1),sl=slideAt(t)/CM*100*H,x=X+sl,px=140+16*u-26*r;
  D('x2',{dir:-1,px:x,py:176,lean:-4-14*u+16*r,ff:[x-44,GY-7],rf:[x+42,GY-7],fh:[x-50,104],rh:[x-46,116],face:r>.8?'calm':'surprise'});
  return D('moa',{dir:1,px:px,py:177,lean:10+4*u-12*r,sw:.45+.15*r,ff:[182,GY-7],rf:[88+22*u-10*r,GY-(u<1&&t>0?13:7)],fh:[lerp(X-56+12*u,px+42,r),lerp(108,100,r)],face:r>.8?'calm':'anger',hf:-26+44*u-20*r});}
/* 10-1 두 사람을 잇는 선 */
P.p10_1=function(h){panelOf(h,440,330,function(s,v){var a=v.a,c=Math.cos(rad(a)),n=Math.sin(rad(a)),cx=110,cy=150,R=92;
  lab(s,110,22,'위에서 본 자리',{size:13});el('path',{d:'M'+P2(8,cy)+' A102,102 0 0 0 '+P2(212,cy)+' Z',fill:'#dff3e4'},s);ln(s,6,cy,214,cy,{stroke:C.red,w:2.6,dash:'8 6'});
  [[cx-44,'모아',XL.body,XL.dark],[cx+44,'X2',XD.body,XD.dark]].forEach(function(z){el('circle',{cx:z[0],cy:cy,r:13,fill:z[2],stroke:z[3],'stroke-width':2.4},s);lab(s,z[0],cy-20,z[1],{size:12.5});});
  function cam(an,col,t){var x=cx+Math.sin(rad(an))*R,y=cy+Math.cos(rad(an))*R;ln(s,x,y,cx,cy,{stroke:col,w:1.6,dash:'3 5',op:.7});el('circle',{cx:x,cy:y,r:13,fill:col,stroke:'#fff','stroke-width':2.4},s);lab(s,x,y+5,t,{size:13,fill:'#fff'});}
  cam(0,C.blue,'1');cam(Math.abs(a)<9?9:a,C.orange,'2');lab(s,110,284,'초록 쪽에 있으면 좌우가 지켜집니다',{size:12,fill:C.green});
  lab(s,332,22,'첫째 장면 · 카메라 1',{size:12.5,fill:C.blue});duoPose(frame(s,232,30,200,125,'-110 -70 660 412'),'far');
  lab(s,332,180,'둘째 장면 · 카메라 2',{size:12.5,fill:C.orange});var g=frame(s,232,188,200,125,'-110 -70 660 412'),A=Math.abs(a),face=A>78&&A<102;
  ln(g,-300,GY,800,GY,{stroke:'#b9c3cf',w:2.4});
  /* 카메라에 가까운 사람을 나중에 크게 그린다. a>0이면 X2 쪽에서 본다 */
  var L=[['moa',-1],['x2',1]].map(function(z){var de=1/(1-z[1]*n*.34);return {w:z[0],x:220+z[1]*c*120,k:de,d:c>=0?-z[1]:z[1]};}).sort(function(p,q){return p.k-q.k;});
  L.forEach(function(z){var q=el('g',{transform:'translate('+z.x.toFixed(1)+' '+GY+') scale('+(z.k*.92).toFixed(3)+')'},g),D=hold(q,36);D(z.w,{dir:z.d,px:0,py:-110,lean:4,ff:[z.d*44,-7],rf:[-z.d*42,-7]});});
  var ok=A<=78;return '카메라 2는 카메라 1에서 <b>'+f2(A,0)+'°</b> 옮긴 자리<br>'+verdict(ok,ok?'모아는 여전히 왼쪽에서 오른쪽을 봅니다. 두 장면이 이어집니다.':face?'두 사람을 잇는 선 위입니다. 한 사람이 다른 사람을 가려 좌우가 사라집니다.':'선을 넘었습니다. 모아가 오른쪽에서 왼쪽을 봅니다. 자리를 바꾼 것처럼 읽힙니다.');});};
/* 10-2 끊기지 않는 동작 */
P.p10_2=function(h){panelOf(h,440,250,function(s,v){var t=v.t/100;lab(s,110,22,'첫째 장면 · 닿은 순간',{size:13});duoPose(frame(s,6,32,208,170,'10 20 420 343'),'hit',0);
  lab(s,330,22,'둘째 장면 · '+f2(t,2)+'초 뒤',{size:13,fill:C.orange});var g=frame(s,226,32,208,170,'10 20 420 343'),x0=342,x1=342+slideAt(t)/CM*100*36;duoPose(g,'hit',t);if(t>0)ln(g,x0,GY+9,x1,GY+9,{stroke:C.orange,w:6});
  ln(s,20,226,420,226,{stroke:'#c9d3df',w:6});ln(s,20+400*.1/2,226,20+400*.5/2,226,{stroke:C.green,w:6});el('circle',{cx:20+200*t,cy:226,r:7,fill:C.orange,stroke:'#fff','stroke-width':2},s);
  var ok=t>=.1&&t<=.5;return 'X2가 밀려난 거리 <b>'+f2(slideAt(t)*100,0)+'cm</b>(주황 선)<br>'+verdict(ok,t<.1?'두 장면이 거의 같습니다. 한 장이면 충분합니다.':ok?'몸과 머리카락이 아직 움직이고 있습니다. 눈이 저절로 다음 장면으로 갑니다.':'밀림이 이미 끝났습니다. 그사이에 무슨 일이 있었는지 끊겨 보입니다.');});};
/* 10-3 눈길이 부르는 장면 */
P.p10_3=function(h){panelOf(h,440,250,function(s,v){var ey=[112,96],a=v.e;lab(s,108,22,'첫째 장면 · 모아의 눈길',{size:13});lab(s,332,22,'둘째 장면 · 모아가 본 것',{size:13,fill:C.orange});
  var g=frame(s,6,32,204,200,'96 20 102 100');D0(g);function D0(q){hold(q,36)('moa',{dir:1,px:130,py:172,lean:3,ff:[172,GY-7],rf:[90,GY-7],rh:[150,118],fh:[190,116],face:'anger',look:1.6});}
  var g2=frame(s,226,32,208,200,'0 0 208 200'),ty=30+v.y*1.4,q=el('g',{transform:'translate('+(110-282*1.15).toFixed(1)+' '+(ty-138*1.15).toFixed(1)+') scale(1.15)'},g2);x2At(hold(q,36),300,{fh:[262,70],rh:[272,84]});
  el('circle',{cx:336,cy:32+ty,r:13,fill:'none',stroke:C.orange,'stroke-width':4},s);
  var x1=336,y1=ey[1]+(x1-ey[0])*Math.tan(rad(a)),m=Math.abs(y1-(32+ty))/200*100,ok=m<=12;arrow(s,ey,[x1,clamp(y1,8,244)],ok?C.green:C.red,3);
  return '눈길이 닿은 곳과 보여 줄 곳(주황 동그라미)의 차이는 화면 높이의 <b>'+f2(m,0)+'%</b><br>'+verdict(ok,ok?'눈길을 따라간 자리에 X2의 빈 옆구리가 있습니다. 설명이 없어도 다음 공격이 짐작됩니다.':'독자의 눈이 빈 곳에 떨어집니다. 눈길이나 다음 장면의 자리를 옮겨 보세요.');});};
/* 11장 진단 */
P.p11_1=function(h){var ANS={a:'far',b:'legs',c:'split',d:'body',e:'arm'},WHY={a:'주먹 끝과 X2 사이가 비었습니다. 거리부터 다시 정합니다.',b:'두 다리를 모으고 무릎을 폈습니다. 밀리면 그대로 넘어갑니다.',c:'주먹은 오른쪽으로, 골반과 발은 왼쪽으로 갑니다. 힘이 이어지지 않습니다.',d:'주먹이 닿았는데 X2가 꼿꼿합니다. 맞은 몸이 없습니다.',e:'뒷손이 머리 위에 떠 있습니다. 턱 옆으로 돌려놓습니다.'};
  panelOf(h,440,300,function(s,v){var H=36,D=hold(s,H),k=v.k,f=v.f,far=k==='a'&&!f,x=far?350:300;floorOf(s,440);
    var o={dir:1,px:140,py:177,lean:12,sw:.45,ff:[186,GY-7],rf:[88,GY-13],fh:[244,108],face:'anger',hf:-24};
    if(!f){if(k==='b')Object.assign(o,{px:166,py:158,lean:0,ff:[170,GY-7],rf:[158,GY-7]});if(k==='c')Object.assign(o,{px:112,lean:20,ff:[60,GY-7],rf:[150,GY-7],kn:-1});if(k==='e')Object.assign(o,{rh:[112,34]});}
    var hit=!(k==='d'&&!f);D('x2',{dir:-1,px:x,py:hit?178:159,lean:hit&&!far?-14:-2,ff:[x-(hit?46:8),GY-7],rf:[x+(hit?44:8),GY-7],fh:k==='d'&&!f?null:[x-52,104],rh:k==='d'&&!f?[x+14,170]:[x-46,116],open:null,face:hit&&!far?'surprise':'calm'});D('moa',o);
    if(f)return verdict(true,'고친 그림입니다. 어디가 달라졌는지 견줘 보세요.');
    if(v.q==='no')return '틀린 곳을 하나 고르세요. 그림마다 틀린 곳은 하나입니다.';
    var ok=v.q===ANS[k];return verdict(ok,ok?WHY[k]:'그곳은 괜찮습니다. 거리, 발, 이어지는 힘, 받는 몸, 남는 팔 차례로 다시 보세요.');});};

/* ===================== 12장 실전 연습장 ===================== */
var STAMP={};
function host(id,who,e,t){var b=document.getElementById('host-'+id);if(!b)return;var NM={teacher:'작화선생',haru:'하루',sia:'시아',moa:'모아',x2:'X2',fruitfly:'초파리',jupanbot:'주판봇',doctor:'박사',x1:'X1',x3:'X3'};
  b.innerHTML=t.map?t.map(function(z){return row(z[0],z[1],z[2]);}).join(''):row(who,e,t);function row(w,x,y){return '<div class="line"><img src="assets/chars/'+w+'_'+x+'.webp" alt="" width="96" height="96"><div class="bub"><b>'+NM[w]+'</b>'+y+'</div></div>';}}
function stamp(k){STAMP[k]=1;var n=Object.keys(STAMP).length,c=document.querySelector('[data-stamp="'+k+'"]');if(c){c.classList.add('got');c.querySelector('small').textContent='통과';}
  var r=document.getElementById('stamp-n');if(r)r.textContent=n;if(n===4){var w=document.getElementById('finale');if(w)w.hidden=false;host('end','teacher','e19',[['teacher','e19','넷 다 통과! 아, 방금 연필이 또… 이건 기뻐서 부러진 거야.'],['x2','e16','저도 네 번 다 맞은 보람이 있습니다.'],['jupanbot','e24','제 예상 점수는 0점이었습니다. 계산을 다시 하겠습니다.']]);}else host('end','teacher','e13','도장 '+n+'개. 네 개를 모으면 마지막 장면이 열려.');}
/* 부스 1: 순간 고르기 */
P.pr_a=function(h){var MI=[['곧 큰 주먹이 나올 것 같은 장면',function(t){return t>=21&&t<=31;},'뒤로 당긴 채 멈춘 곳을 찾아요.'],['잔상선을 그려 넣기 좋은, 가장 빠른 장면',function(t){return sp(t)/mx>=.7;},'초록 곡선의 꼭대기 가까이를 보세요.'],['힘이 다 실려 닿은 장면',function(t){return t>=57&&t<=74;},'주먹이 X2의 팔에 닿고 곡선이 바닥인 곳이에요.']],i=0,last=null,btn=ctl(h).querySelector('button');
  function sp(z){return Math.abs(fist31(Math.min(100,z+1))-fist31(Math.max(0,z-1)));}var mx=0;for(var j=0;j<=100;j++)mx=Math.max(mx,sp(j));
  panelOf(h,440,330,function(s,v){var H=36,D=hold(s,H),t=v.t,k=at31(t),px=118+k[1],tip=fist31(60),d='';floorOf(s,440);x2At(D,tip+58,{fh:[tip+8,102],rh:[tip+12,114]});
    D('moa',{dir:1,px:px,py:177,lean:k[2],sw:.55,ff:[176,GY-7],rf:[72,GY-(t>25&&t<80?13:7)],fh:[px+Math.sin(rad(k[2]))*74+.55*36+k[3],177-Math.cos(rad(k[2]))*74+k[4]],face:t>20&&t<76?'anger':'calm'});
    for(var q=0;q<=100;q+=2)d+=(q?' L':'M')+P2(20+q*4,326-sp(q)/mx*28);pth(s,d,{stroke:C.teal,w:2.4});ln(s,20+t*4,296,20+t*4,327,{stroke:C.orange,w:2.4});
    return i>2?'세 장면을 모두 골랐습니다. 막대를 다시 움직여 보아도 됩니다.':'주문 '+(i+1)+' / 3 — <b>'+MI[i][0]+'</b>'+(last?'<br>'+last:'');});
  btn.addEventListener('click',function(){if(i>2)return;var t=V(h).t,ok=MI[i][1](t);if(ok){i++;last=verdict(true,'찰칵! 바로 그 순간입니다.');if(i>2){host('a','','',[['moa','e19','세 장 다 마음에 들어요! 제 주먹이 이렇게 멋있었나요?'],['x2','e16','저는 세 번 다 맞은 셈입니다.']]);stamp('a');}else host('a','moa',i===1?'e10':'e16',i===1?'당긴 장면, 찾았네요! 다음은 가장 빠른 장면이에요.':'빠른 장면도 찾았어요! 마지막은 제일 세게 닿은 장면이에요.');}
    else{last=verdict(false,'이 순간은 주문과 다릅니다.');host('a','moa',t<21?'e09':'e20','음, 이 장면은 아니에요. '+MI[i][2]);}ctl(h).querySelector('input').dispatchEvent(new Event('input'));});};
/* 부스 2: 전투 문장 공방 */
var WS=[['누가 있나',[['Haru vs X2','이름만 적기',0,'이름은 AI에게 뜻이 없어. X2는 글자로 그려지기까지 했지!','vs_text'],['an adult woman with pink hair in two buns, and an adult man in a beret and round teal glasses','머리와 옷을 적기',1,'누구인지 눈에 보이게 적었어.'],['a girl and a big man','소녀와 큰 남자',0,'소녀라고 적으면 어린아이가 나올 수 있어. 하루는 어른이야!']]],
 ['무엇을 하나',[['her body is pulled back like a drawn bow','당긴 활에 비유하기',0,'악! 진짜 활이 나왔잖아! 비유는 그림이 되어 버려.','vs_bow'],['she attacks him powerfully','힘차게 공격하기',0,'어떻게 공격하는지가 없어. AI가 아무 동작이나 골라 버려.'],['she throws a straight right punch, rear heel lifted, front knee bent','주먹과 발을 적기',1,'손과 발이 다 들어 있어. 좋아!']]],
 ['어디에 닿나',[['her fist touches the center of his crossed forearms','닿는 자리를 적기',1,'닿는 곳이 정해졌어. 때리는 척은 이제 끝!'],['with incredible impact','엄청난 충격으로',0,'충격은 안 보여. 닿는 자리를 적어야 보이지.'],['she flies toward him','그에게 날아가기',0,'날아가다가 그대로 끝났어. 닿는 곳을 안 적었잖아.','b3_3_b']]],
 ['맞은 몸은',[['he stands there','그가 거기 서 있기',0,'맞았는데 서 있기만 해! 벽이야?','b4_1_b'],['he is defeated','그가 졌다고 적기',0,'이기고 진 건 이야기고, 우리는 몸을 그려야 해.'],['he leans back and his feet slide half a step, two short skid marks on the floor','기울기와 발을 적기',1,'밀린 자국까지! 아, 이 버티는 종아리…']]],
 ['카메라는',[['epic dynamic angle','웅장한 각도',0,'발이 잘려 나갈지도 몰라. 어디서 얼마나 보일지 적자.'],['side view, both people full body, all four feet visible on the floor','옆에서 온몸 보기',1,'발 네 개가 다 보이면 거리와 버팀이 보여.'],['cinematic','영화처럼',0,'영화도 카메라 자리는 사람이 정해.']]]];
P.pr_b=function(h){var pick=[],r=out(h),btns;h.innerHTML=WS.map(function(w,i){return '<fieldset class="ws"><legend>'+(i+1)+'. '+w[0]+'</legend>'+w[1].map(function(o,j){return '<button type="button" class="btn" data-i="'+i+'" data-j="'+j+'" aria-pressed="false">'+o[1]+'</button>';}).join('')+'</fieldset>';}).join('');
  btns=h.querySelectorAll('button');function show(){var n=0,t=WS.map(function(w,i){if(pick[i]==null)return '…';n+=w[1][pick[i]][2];return w[1][pick[i]][0];});r.innerHTML='<b>알맞은 문장 '+n+' / 5</b><div class="promptbox"><pre>'+t.join(',\n')+'.</pre></div>';if(n===5){host('b','','',[['teacher','e19','완벽해! 이대로 붙여 넣으면 돼. 연필 한 자루 더 가져와!'],['haru','e10','다섯 줄이면 되는 거였네요!']]);stamp('b');}}
  btns.forEach(function(b){b.addEventListener('click',function(){var i=+b.dataset.i,j=+b.dataset.j,o=WS[i][1][j];pick[i]=j;h.querySelectorAll('[data-i="'+i+'"]').forEach(function(x){x.classList.remove('on','ok','no');x.setAttribute('aria-pressed','false');});b.classList.add('on',o[2]?'ok':'no');b.setAttribute('aria-pressed','true');b.parentNode.appendChild(document.getElementById('host-b'));
    host('b','teacher',o[2]?'e10':o[4]?'e24':'e20',o[3]+(o[4]?'<img class="proof" src="assets/img/'+o[4]+'.webp" alt="그 문장 때문에 틀리게 나온 실제 그림"><small>실제로 이렇게 나온 그림입니다.</small>':''));show();});});show();};
/* 부스 3: 네 장면 잇기 */
var CUT=[['hit','near',1,'닿은 순간, 오른쪽에서 본 카메라'],['far','far',0,'멀리 마주 선 두 사람'],['calm','far',0,'나란히 서서 쉬는 두 사람'],['wind','near',0,'주먹을 당긴 모아, 가까이'],['aft','far',0,'밀려난 X2, 멀리'],['wind','near',1,'주먹을 당긴 모아, 반대쪽 카메라'],['hit','mid',0,'닿은 순간, 중간 크기'],['hit','far',0,'닿은 순간, 멀리']];
P.pr_c=function(h){var pk=[],VB={far:'-130 -100 700 477',mid:'20 30 400 272',near:'30 40 230 157'},r=out(h),btn=ctl(h).querySelector('button'),N=['시작','힘 모으기','닿음','그 뒤'];
  h.innerHTML='<div class="cutrow" data-r="slot"></div><p class="hint">아래에서 네 장을 차례로 고르세요. 위의 그림을 누르면 빠집니다.</p><div class="cutrow" data-r="pool"></div>';var S=h.querySelector('[data-r=slot]'),B=h.querySelector('[data-r=pool]');
  function thumb(b,c){var s=el('svg',{viewBox:'0 0 150 102','aria-hidden':'true'},b),v=c[0]==='hit'&&c[1]==='near'?'120 40 230 157':VB[c[1]];if(c[2]){var z=v.split(' ');v=[440-(+z[0])-(+z[2]),z[1],z[2],z[3]].join(' ');}duoPose(frame(s,1,1,148,100,v,c[2]),c[0]==='aft'?'hit':c[0],c[0]==='aft'?.4:0);}
  function card(p,i,f){var b=document.createElement('button');b.type='button';b.className='cut';b.setAttribute('aria-label',CUT[i][3]);b.dataset.c=i;thumb(b,CUT[i]);b.addEventListener('click',f);p.appendChild(b);return b;}
  function draw(){S.innerHTML='';for(var i=0;i<4;i++)(function(i){if(pk[i]!=null)card(S,pk[i],function(){pk.splice(i,1);draw();});else{var d=document.createElement('div');d.className='cut empty';d.textContent=(i+1)+' '+N[i];S.appendChild(d);}})(i);
    B.querySelectorAll('button').forEach(function(b){b.disabled=pk.indexOf(+b.dataset.c)>=0;});}
  CUT.forEach(function(c,i){card(B,i,function(){if(pk.length<4){pk.push(i);draw();}});});draw();r.textContent='여덟 장 가운데 네 장을 고른 뒤 이어 보기를 누르세요.';
  btn.addEventListener('click',function(){if(pk.length<4){host('c','sia','e13','…네 장이 다 차야 이어 볼 수 있어요.');return;}
    var c=pk.map(function(i){return CUT[i];}),o=['far','wind','hit','aft'],A=c.every(function(z,i){return z[0]===o[i];}),Bk=c.every(function(z){return !z[2];}),Cc=c.every(function(z,i){return !i||z[1]!==c[i-1][1];});
    r.innerHTML=[[A,A?'시작 → 힘 모으기 → 닿음 → 그 뒤가 모두 있습니다.':'차례가 이어지지 않습니다. 시작, 힘 모으기, 닿음, 그 뒤를 하나씩 둡니다.'],[Bk,Bk?'모아가 늘 왼쪽에 있습니다.':'모아가 오른쪽으로 넘어간 장면이 있습니다.'],[Cc,Cc?'이웃한 장면의 크기가 서로 다릅니다.':'같은 크기의 장면이 이어집니다. 제자리에서 튄 것처럼 보입니다.']].map(function(z){return verdict(z[0],z[1]);}).join('<br>');
    if(A&&Bk&&Cc){host('c','','',[['sia','e16','…이어졌어요. 소리가 들리는 것 같아요.'],['jupanbot','e04','네 장 모두 때리는 장면이 아닌데도 때린 이야기입니다!']]);stamp('c');}
    else host('c','sia',Bk?'e09':'e04',!Bk?'…제가 보기엔 모아가 갑자기 자리를 바꿨어요.':!A?'…주먹을 당기기 전에 이미 닿았거나, 빠진 장면이 있어요.':'…크기가 같은 장면이 붙어 있어요. 가까이와 멀리를 번갈아 보세요.');});};
/* 부스 4: 진단 데스크 */
var DG=[['cam_hammer_high','망치를 휘두르는 모아를 위에서 본 그림',[[20,60,28,73],[31,78,41,96],[38,47,47,69]],'발이 셋입니다. 뒤쪽 그늘에 하나가 더 숨어 있습니다.','발을 세어 보세요.'],['b5_3_a','X2를 허리에 멘 시아',[[48,4,59,33]],'X2의 위팔이 팔꿈치부터 밝은 팔로 바뀝니다. 두 사람의 팔이 이어져 버렸습니다.','X2의 어깨에서 손까지 따라가 보세요.'],['vs_text','마주 선 하루와 X2',[[65,14,72,24],[79,13,86,22],[66,41,74,51]],'X2라는 글자가 그림이 되었습니다. 이름을 요청문에 적은 탓입니다.','그림에 있으면 안 되는 것이 있습니다.'],['vs_arm','마주 선 시아와 X2',[[63,23,78,46]],'X2의 팔 하나가 밝은 색입니다.','두 사람의 몸 색을 견줘 보세요.'],['cam_punch_back','주먹을 뻗은 하루의 뒷모습',[[39,2,52,17]],'묶은 머리가 셋입니다. 하루의 묶은 머리는 둘입니다.','하루의 시트와 머리를 견줘 보세요.'],['b3_3_b','X2에게 달려드는 모아',[[57,5,72,45],[3,68,20,97]],'주먹이 닿지 않았고 두 발은 바닥에서 떠 있습니다. 몸무게를 실을 곳이 없습니다.','주먹 끝과 발끝을 보세요.']];
P.pr_d=function(h){var i=0,miss=0,got=0,done=false,r=out(h),btn=ctl(h).querySelectorAll('button');h.innerHTML='<div class="dgbox"><img alt="" width="1200" height="675"><div class="pins"></div></div>';var im=h.querySelector('img'),pn=h.querySelector('.pins');
  function load(){var d=DG[i];im.src='assets/img/'+d[0]+'.webp';im.alt=d[1]+' — 틀린 곳이 하나 있다';pn.innerHTML='';miss=0;done=false;btn[1].disabled=true;r.innerHTML='환자 '+(i+1)+' / '+DG.length+' — '+d[1]+'. 틀린 곳을 그림에서 눌러 보세요.';}
  function pin(x,y,ok){var p=document.createElement('span');p.className='pin '+(ok?'ok':'no');p.style.left=x+'%';p.style.top=y+'%';p.textContent=ok?'✔':'✘';pn.appendChild(p);}
  function end(own){var d=DG[i],b=d[2][d[2].length-1];done=true;if(own)got++;else d[2].forEach(function(z){pin((z[0]+z[2])/2,(z[1]+z[3])/2,true);});btn[1].disabled=false;btn[1].textContent=i===DG.length-1?'결과 보기':'다음 환자 →';r.innerHTML=verdict(own,d[3]);host('d',own?'fruitfly':'jupanbot',own?'e01':'e15',own?'찾으셨군요. 의심은 늘 도움이 됩니다.':'정답을 보셨군요. 저는 처음에 "이상 없음" 도장을 찍었습니다…');}
  im.parentNode.addEventListener('click',function(e){if(done||i>=DG.length)return;var q=im.getBoundingClientRect(),x=(e.clientX-q.left)/q.width*100,y=(e.clientY-q.top)/q.height*100,ok=DG[i][2].some(function(b){return x>=b[0]-1&&x<=b[2]+1&&y>=b[1]-1&&y<=b[3]+1;});pin(x,y,ok);
    if(ok)end(true);else{miss++;r.innerHTML=verdict(false,'그곳은 괜찮습니다. '+miss+'번째 시도였습니다.');host('d',miss>1?'fruitfly':'jupanbot',miss>1?'e07':'e01',miss>1?'힌트입니다. '+DG[i][4]:'이상 없음! 통과시키겠습니다! …아닙니까?');}});
  btn[0].addEventListener('click',function(){if(!done&&i<DG.length)end(false);});
  btn[1].addEventListener('click',function(){if(!done)return;if(i<DG.length-1){i++;load();host('d','fruitfly','e10','다음 환자입니다. 거리, 발, 팔의 주인, 그리고 개수를 봅니다.');return;}
    var ok=got>=4;r.innerHTML=verdict(ok,'여섯 명 가운데 '+got+'명을 스스로 진단했습니다.'+(ok?'':' 네 명부터 통과입니다.'));btn[1].disabled=true;if(ok){host('d','','',[['fruitfly','e19','훌륭합니다. 이제 저 없이도 되겠습니다.'],['jupanbot','e14','그럼 제 도장은 어디에 씁니까.']]);stamp('d');}else{host('d','fruitfly','e20','조금 더 의심해 봅시다. 처음 환자부터 다시 볼까요?');btn[1].disabled=false;btn[1].textContent='처음부터 다시';i=-1;got=0;}});load();};
