/* 구조 먼저 그리기 연구실 19 · 격투·전투 편 — 실험 패널 모음 (외부 라이브러리 없음) */
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
var C={teal:'#0f8f84',orange:'#e8731a',navy:'#1e2f6e',blue:'#2458d6',green:'#13733a',red:'#c9302c',purple:'#6b4fb0',grid:'#e3e8ee',muted:'#5b6874',ink:'#16212b'};
var KFONT='"IBM Plex Sans KR","Malgun Gothic","Noto Sans KR",sans-serif';
var RM=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var P={};

/* ---------- 공용 도구 ---------- */
function el(tag,a,parent){var e=document.createElementNS(NS,tag);for(var k in a){if(a[k]!=null)e.setAttribute(k,a[k]);}if(parent)parent.appendChild(e);return e;}
function ktxt(p,x,y,s,a){a=a||{};var t=el('text',{x:x,y:y,'font-size':a.size||13,fill:a.fill||C.muted,'font-family':KFONT,'text-anchor':a.anchor||'start','font-weight':a.weight||'normal'},p);t.textContent=s;return t;}
function svgOf(h,W,H,label){h.innerHTML='';return el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'Test drawing: '+(label||noteOf(h))},h);}
function noteOf(h){var n=h.parentNode&&h.parentNode.querySelector('.ph small');return n?n.textContent:'';}
function canvasOf(h,W,H,mw){h.innerHTML='';var c=document.createElement('canvas');c.width=W;c.height=H;c.style.width='100%';c.style.maxWidth=(mw||W*1.2)+'px';c.style.margin='0 auto';c.style.height='auto';c.style.display='block';c.style.borderRadius='10px';c.setAttribute('role','img');c.setAttribute('aria-label','Test drawing: '+noteOf(h));h.appendChild(c);return c;}
function out(h){return h.parentNode.querySelector('.readout');}
function ctl(h){return h.parentNode.querySelector('.ctrl');}
function f2(v,d){d=d==null?2:d;if(d===0)return String(Math.round(v));var m=Math.pow(10,d);var s=(Math.round(v*m)/m).toFixed(d);s=s.replace(/\.?0+$/,'');if(s==='-0')s='0';return s;}
function num(v,d){return v<0?'−'+f2(-v,d):f2(v,d);}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function lerp(a,b,t){return a+(b-a)*t;}
function hex(c){c=c.replace('#','');return[parseInt(c.substr(0,2),16),parseInt(c.substr(2,2),16),parseInt(c.substr(4,2),16)];}
function rgb(a){return 'rgb('+a.map(function(v){return Math.round(clamp(v,0,255));}).join(',')+')';}
function mix(c1,c2,t){var a=hex(c1),b=hex(c2);return rgb([lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)]);}
function shade(c,k){var a=hex(c);return rgb([a[0]*k,a[1]*k,a[2]*k]);}
function rad(d){return d*Math.PI/180;}
function seg(h,sel,cb){var bs=ctl(h).querySelectorAll(sel);bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.remove('on');});b.classList.add('on');cb(b);});});}
function rng(seed){var s=seed>>>0||1;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function onIn(inp,f){inp.addEventListener('input',f);}
function svgPt(s,e){var m=s.getScreenCTM().inverse();var q=s.createSVGPoint();q.x=e.clientX;q.y=e.clientY;return q.matrixTransform(m);}


var PC={ink:'#3a3f47',soft:'#9aa5b1',guide:'#e0337f',paper:'#ffffff',hot:'#e8731a',fill:'#dfe6ee'};
function pth(s,d,a){a=a||{};return el('path',{d:d,fill:a.fill||'none',stroke:a.stroke||PC.ink,'stroke-width':a.w||2,'stroke-linecap':'round','stroke-linejoin':'round','stroke-dasharray':a.dash||null,opacity:a.op==null?null:a.op},s);}
function ln(s,x1,y1,x2,y2,a){a=a||{};return el('line',{x1:x1,y1:y1,x2:x2,y2:y2,stroke:a.stroke||PC.ink,'stroke-width':a.w||2,'stroke-linecap':'round','stroke-dasharray':a.dash||null,opacity:a.op==null?null:a.op},s);}
function P2(x,y){return x.toFixed(1)+','+y.toFixed(1);}
function wrapT(t,n){var out=[],cur='';t.split(' ').forEach(function(w){if((cur+' '+w).trim().length>n&&cur){out.push(cur);cur=w;}else cur=(cur?cur+' ':'')+w;});if(cur)out.push(cur);var o2=[];out.forEach(function(l){while(l.length>n+2){o2.push(l.slice(0,n));l=l.slice(n);}o2.push(l);});return o2;}
function wtxt(s,x,y,t,n,lh,a){wrapT(t,n).forEach(function(l,i){ktxt(s,x,y+i*lh,l,a);});}
function pick(h,sel){return ctl(h).querySelector(sel);}
function rv(h,name){var e=pick(h,'[name='+name+']');return e?(e.type==='checkbox'?e.checked:(e.tagName==='SELECT'?e.value:+e.value)):null;}
function allIn(h,f){ctl(h).querySelectorAll('input,select').forEach(function(i){i.addEventListener(i.tagName==='SELECT'||i.type==='checkbox'?'change':'input',f);});}
function bg(s,W,H){el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);}
function seg2(h,cb){var bs=ctl(h).querySelectorAll('button[data-v]');bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.remove('on');});b.classList.add('on');cb(b.dataset.v);});});}
function verdict(ok,txt){return '<span style="color:'+(ok?C.green:C.red)+';font-weight:700">'+(ok?'✔ ':'⚠ ')+txt+'</span>';}
function frame(s,x,y,w,h,a){a=a||{};return el('rect',{x:x,y:y,width:w,height:h,fill:a.fill||PC.paper,stroke:a.stroke||PC.ink,'stroke-width':a.w||1.6,rx:a.rx||0},s);}
var CLIPN=0;

/* ===================== 겨루기 인형 엔진 (18 포즈·격투 편) =====================
   뼈마다 화면 기준 각도로 자세를 준다. 각도: 0 = 아래, +90 = 보는 사람 오른쪽, −90 = 왼쪽, 180 = 위.
   무게중심은 몸 부위의 무게 비율(Winter 2009)로 실제 계산한다. */
var BC={skin:'#fff0e4',line:'#3a3f47',guide:'#e0337f',box:'#e9eef5',boxd:'#c9d3df',sil:'#2b3038'};
function lab(s,x,y,t,o){o=o||{};ktxt(s,x,y,t,{size:o.size||13,anchor:o.anchor||'middle',fill:o.fill||C.ink,weight:o.weight||'bold'});}
function V(h){var v={};ctl(h).querySelectorAll('input,select').forEach(function(i){v[i.name]=i.type==='checkbox'?i.checked:(i.tagName==='SELECT'?i.value:+i.value);});return v;}
function okRow(s,x,y,t,ok){ktxt(s,x,y,(ok?'✔ ':'✘ ')+t,{size:12.5,fill:ok?C.green:C.red,weight:'bold'});}
function bar(s,x,y,w,lab_,v,mn,mx,good,txt){ktxt(s,x,y-6,lab_,{size:12,fill:C.muted,weight:'bold'});el('rect',{x:x,y:y,width:w,height:12,rx:6,fill:'#e9edf2'},s);
  if(good)el('rect',{x:x+w*(good[0]-mn)/(mx-mn),y:y,width:w*(good[1]-good[0])/(mx-mn),height:12,rx:4,fill:'#d6f0dd'},s);
  var t=clamp((v-mn)/(mx-mn),0,1);el('rect',{x:x,y:y,width:w*t,height:12,rx:6,fill:C.teal,opacity:0.8},s);ktxt(s,x+w+6,y+11,txt,{size:12,fill:C.ink,weight:'bold'});}
function panelOf(h,W,H,draw){function go(){var s=svgOf(h,W,H);bg(s,W,H);var t=draw(s,V(h));out(h).innerHTML=t||'';}allIn(h,go);go();}
function pol(p,L,a){return [p[0]+Math.sin(rad(a))*L,p[1]+Math.cos(rad(a))*L];}
function md(a,b,t){return [lerp(a[0],b[0],t),lerp(a[1],b[1],t)];}
function rotv(x,y,a){var c=Math.cos(rad(a)),n=Math.sin(rad(a));return [x*c-y*n,x*n+y*c];}
function poly(s,pts,fill,stroke,w,op){return el('path',{d:'M'+pts.map(function(p){return P2(p[0],p[1]);}).join(' L')+'Z',fill:fill,stroke:stroke||BC.line,'stroke-width':w==null?1.8:w,'stroke-linejoin':'round',opacity:op},s);}
function cap(s,pts,w,fill,stroke,sw){var d='M'+pts.map(function(p){return P2(p[0],p[1]);}).join(' L');sw=sw==null?1.9:sw;
  el('path',{d:d,fill:'none',stroke:stroke||BC.line,'stroke-width':w+sw*2,'stroke-linecap':'round','stroke-linejoin':'round'},s);el('path',{d:d,fill:'none',stroke:fill,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round'},s);}
/* 점점 굵어지는 마디: 과장 원근에 쓴다 */
function taper(s,a,b,wa,wb,fill,sil){var g=Math.atan2(b[1]-a[1],b[0]-a[0]),nx=-Math.sin(g),ny=Math.cos(g);var st=sil?BC.sil:BC.line;
  el('circle',{cx:a[0],cy:a[1],r:wa/2,fill:fill,stroke:st,'stroke-width':1.9},s);el('circle',{cx:b[0],cy:b[1],r:wb/2,fill:fill,stroke:st,'stroke-width':1.9},s);
  poly(s,[[a[0]+nx*wa/2,a[1]+ny*wa/2],[b[0]+nx*wb/2,b[1]+ny*wb/2],[b[0]-nx*wb/2,b[1]-ny*wb/2],[a[0]-nx*wa/2,a[1]-ny*wa/2]],fill,'none',0);
  ln(s,a[0]+nx*wa/2,a[1]+ny*wa/2,b[0]+nx*wb/2,b[1]+ny*wb/2,{stroke:st,w:1.9});ln(s,a[0]-nx*wa/2,a[1]-ny*wa/2,b[0]-nx*wb/2,b[1]-ny*wb/2,{stroke:st,w:1.9});}
var WHO={haru:{top:'#dcd0f5',bot:'#ffffff',belt:'#26306b',hair:'#f4a9c4',long:1},sia:{top:'#4a4d5a',bot:'#5b5f6e',belt:'#c9ced8',hair:'#23252d',long:1},moa:{top:'#e6c9a0',bot:'#fffaf2',belt:'#b8434b',hair:'#cdbb9f',long:1},
 teacher:{top:'#aab0b9',bot:'#3d4453',belt:'#e9c14e',hair:'#2c3560',long:0},doctor:{top:'#ffffff',bot:'#ffffff',belt:'#24262c',hair:'#3a3840',long:0},'':{top:'#eef2f7',bot:'#e3e9f1',belt:'#9aa5b1',hair:'',long:0}};
/* o: x,y(골반 가운데) · H(머리 높이) · lean 몸통 · sh 어깨선 · hp 골반선 · curve 몸통 휨 · head · la,ra,ll,rl=[위 마디, 아래 마디] · sw,hw 너비 · gy 바닥(가장 낮은 발을 맞춤) · who · sil · hf 머리카락 방향 · hl 길이 · back 뒤에 그릴 팔다리 · face */
function fpts(o){var H=o.H||34,x=o.x,y=o.y==null?200:o.y,lean=o.lean||0;var up=function(L,a){return [Math.sin(rad(a))*L,-Math.cos(rad(a))*L];};
  var pel=[x,y];var u=up(H*2.05,lean);var ch=[pel[0]+u[0],pel[1]+u[1]];var sw=(o.sw==null?0.72:o.sw)*H,hw=(o.hw==null?0.42:o.hw)*H;
  var a=rotv(-sw,0,(o.sh||0)+lean),b=rotv(sw,0,(o.sh||0)+lean),c=rotv(-hw,0,(o.hp||0)),d=rotv(hw,0,(o.hp||0));
  var P_={H:H,pel:pel,ch:ch,sL:[ch[0]+a[0],ch[1]+a[1]],sR:[ch[0]+b[0],ch[1]+b[1]],hL:[pel[0]+c[0],pel[1]+c[1]],hR:[pel[0]+d[0],pel[1]+d[1]]};
  var ls=o.ls||{};function limb(s0,an,L1,L2,L3,k){k=k||[1,1,1];var e=pol(s0,L1*H*k[0],an[0]),w=pol(e,L2*H*k[1],an[1]);return [s0,e,w,pol(w,L3*H*k[2],an[2]==null?an[1]:an[2])];}
  P_.la=limb(P_.sL,o.la||[-8,-4],1.25,1.1,0.42,ls.la);P_.ra=limb(P_.sR,o.ra||[8,4],1.25,1.1,0.42,ls.ra);
  P_.ll=limb(P_.hL,o.ll||[-4,-3],1.72,1.68,0,ls.ll);P_.rl=limb(P_.hR,o.rl||[4,3],1.72,1.68,0,ls.rl);
  var nk=up(H*0.32,lean+(o.head||0)*0.4);P_.nk=[ch[0]+nk[0],ch[1]+nk[1]];var hd=up(H*0.5,lean*0.6+(o.head||0));P_.hd=[P_.nk[0]+hd[0],P_.nk[1]+hd[1]];P_.ht=lean*0.6+(o.head||0);
  if(o.gy!=null){var low=Math.max(P_.ll[2][1],P_.rl[2][1])+H*0.2;var dy=o.gy-(o.air||0)-low;['pel','ch','sL','sR','hL','hR','nk','hd'].forEach(function(k){P_[k]=[P_[k][0],P_[k][1]+dy];});['la','ra','ll','rl'].forEach(function(k){P_[k]=P_[k].map(function(q){return [q[0],q[1]+dy];});});}
  P_.com=comOf(P_);return P_;}
var MASS=[['hd',0.081],['tr',0.497],['la',0.05],['ra',0.05],['ll',0.161],['rl',0.161]];
function comOf(p){var X=0,Y=0;function ad(q,m){X+=q[0]*m;Y+=q[1]*m;}ad(p.hd,0.081);ad(md(p.ch,p.pel,0.5),0.497);['la','ra'].forEach(function(k){ad(md(p[k][0],p[k][1],0.44),0.028);ad(md(p[k][1],p[k][2],0.68),0.022);});['ll','rl'].forEach(function(k){ad(md(p[k][0],p[k][1],0.43),0.1);ad(md(p[k][1],p[k][2],0.61),0.061);});return [X,Y];}
/* 굵기가 점점 변하는 팔다리: 선을 먼저, 살을 나중에 그려 한 덩어리로 보이게 한다 */
function tlimb(g,pts,ws,fill,st){[1,0].forEach(function(k){for(var i=0;i<pts.length;i++){el('circle',{cx:pts[i][0],cy:pts[i][1],r:ws[i]/2+k*1.9,fill:k?st:fill},g);if(i<pts.length-1){var a=pts[i],b=pts[i+1],t=Math.atan2(b[1]-a[1],b[0]-a[0]),nx=-Math.sin(t),ny=Math.cos(t),p=ws[i]/2+k*1.9,q=ws[i+1]/2+k*1.9;poly(g,[[a[0]+nx*p,a[1]+ny*p],[b[0]+nx*q,b[1]+ny*q],[b[0]-nx*q,b[1]-ny*q],[a[0]-nx*p,a[1]-ny*p]],k?st:fill,'none',0);}}});}
function footShape(s,a,H,dir,fill,st){el('path',{d:'M'+P2(a[0]-H*0.14*dir,a[1]-H*0.05)+' L'+P2(a[0]+H*0.12*dir,a[1]-H*0.05)+' Q'+P2(a[0]+H*0.5*dir,a[1]+H*0.06)+' '+P2(a[0]+H*0.5*dir,a[1]+H*0.2)+' L'+P2(a[0]-H*0.18*dir,a[1]+H*0.2)+'Z',fill:fill,stroke:st,'stroke-width':1.7,'stroke-linejoin':'round'},s);}
function fighter(s,o){var p=fpts(o),H=p.H,W=WHO[o.who||''],sil=o.sil,st=sil?(o.silc||BC.sil):BC.line,g=el('g',{opacity:o.op==null?1:o.op},s);var F=function(c){return sil?(o.silc||BC.sil):c;};
  var bk=o.back||[],aw=H*0.27,lw=H*0.36;var fd=o.fd||{};
  if(W.long){var hl=(o.hl||1.9)*H,hf=o.hf==null?0:o.hf;var r=[p.hd[0],p.hd[1]-H*0.25],e=pol(r,hl,hf),m=pol(r,hl*0.5,hf*0.7),n=hf>=0?1:-1;var q=pol([0,0],H*0.36,hf*0.7+90);
    el('path',{d:'M'+P2(r[0]-H*0.36,r[1])+' Q'+P2(m[0]-q[0],m[1]-q[1])+' '+P2(e[0]-q[0]*0.5,e[1]-q[1]*0.5)+' L'+P2(e[0]+q[0]*0.4,e[1]+q[1]*0.4)+' Q'+P2(m[0]+q[0],m[1]+q[1])+' '+P2(r[0]+H*0.36,r[1])+'Z',fill:F(W.hair),stroke:st,'stroke-width':1.6,'stroke-linejoin':'round'},g);}
  var fem=o.who==='haru'||o.who==='sia'||o.who==='moa'||o.who==='teacher';
  function arm(k){var L=p[k];if(o.wide&&o.wide[k]){var z=o.wide[k];taper(g,L[0],L[1],aw*z[0],aw*z[1],F(W.top),sil);taper(g,L[1],L[2],aw*z[1],aw*z[2],F(W.top),sil);fist(g,L[2],H*0.2*z[3],F(BC.skin),st,o.open&&o.open[k]);return;}
    if(fem)tlimb(g,[L[0],md(L[0],L[1],.5),L[1],md(L[1],L[2],.3),L[2]],[H*.27,H*.245,H*.2,H*.21,H*.15],F(W.top),st);else cap(g,[L[0],L[1],L[2]],aw,F(W.top),st);var hc=md(L[2],L[3],0.6);fist(g,hc,H*0.17,F(BC.skin),st,o.open&&o.open[k]);}
  function leg(k){var L=p[k];if(o.wide&&o.wide[k]){var z=o.wide[k];taper(g,L[0],L[1],lw*z[0],lw*z[1],F(W.bot),sil);taper(g,L[1],L[2],lw*z[1],lw*z[2],F(W.bot),sil);el('ellipse',{cx:L[2][0],cy:L[2][1],rx:H*0.2*z[3],ry:H*0.3*z[3],fill:F(BC.skin),stroke:st,'stroke-width':1.8},g);return;}
    if(fem)tlimb(g,[L[0],md(L[0],L[1],.4),L[1],md(L[1],L[2],.3),L[2]],[H*.5,H*.46,H*.31,H*.32,H*.18],F(W.bot),st);else cap(g,[L[0],L[1],L[2]],lw,F(W.bot),st);footShape(g,L[2],H,fd[k]||(k==='ll'?-1:1),F(BC.skin),st);}
  var hd_=o.hide||[];bk.forEach(function(k){if(hd_.indexOf(k)>=0)return;if(k[1]==='l')leg(k);else arm(k);});['ll','rl'].forEach(function(k){if(bk.indexOf(k)<0)leg(k);});
  var cv=(o.curve||0)*H;var wl=md(p.sL,p.hL,0.62),wr=md(p.sR,p.hR,0.62);var ww=H*(fem?0.2:0.1),hx=H*(fem?0.23:0.14);
  el('path',{d:'M'+P2(p.sL[0],p.sL[1])+' L'+P2(p.sR[0],p.sR[1])+' Q'+P2(wr[0]-ww+cv,wr[1])+' '+P2(p.hR[0]+hx,p.hR[1]+H*0.1)+' L'+P2(p.hL[0]-hx,p.hL[1]+H*0.1)+' Q'+P2(wl[0]+ww+cv,wl[1])+' '+P2(p.sL[0],p.sL[1])+'Z',fill:F(W.top),stroke:st,'stroke-width':2,'stroke-linejoin':'round'},g);
  if(!sil){var bl=md(p.hL,p.sL,0.16),br=md(p.hR,p.sR,0.16);cap(g,[[bl[0]+cv*0.3,bl[1]],[br[0]+cv*0.3,br[1]]],H*0.13,W.belt,W.belt,0);var nk=md(p.sL,p.sR,0.5),cc=md(p.ch,p.pel,0.45);pth(g,'M'+P2(nk[0]-H*0.18,nk[1])+' L'+P2(cc[0]+cv*0.6,cc[1])+' L'+P2(nk[0]+H*0.18,nk[1]),{w:1.4,stroke:'#7b8592'});}
  ['la','ra'].forEach(function(k){if(bk.indexOf(k)<0)arm(k);});
  cap(g,[md(p.ch,p.nk,0.3),p.nk],H*0.24,F(BC.skin),st,1.5);
  var hg=el('g',{transform:'rotate('+p.ht+' '+p.hd[0]+' '+p.hd[1]+')'},g),c=p.hd,w=H*0.8,h=H;
  if(o.who==='doctor')el('path',{d:'M'+P2(c[0]-w*0.62,c[1]-h*0.05)+' l'+P2(w*0.06,-h*0.3)+' l'+P2(w*0.14,-h*0.02)+' l'+P2(w*0.08,-h*0.24)+' l'+P2(w*0.2,h*0.08)+' l'+P2(w*0.2,-h*0.16)+' l'+P2(w*0.18,h*0.18)+' l'+P2(w*0.2,h*0.02)+' l'+P2(w*0.02,h*0.2)+' l'+P2(w*0.16,h*0.24)+'Z',fill:F(W.hair),stroke:st,'stroke-width':1.6,'stroke-linejoin':'round'},hg);
  else if(o.who==='teacher')el('path',{d:'M'+P2(c[0]-w*0.62,c[1]+h*0.4)+' Q'+P2(c[0]-w*0.75,c[1]-h*0.62)+' '+P2(c[0],c[1]-h*0.6)+' Q'+P2(c[0]+w*0.75,c[1]-h*0.62)+' '+P2(c[0]+w*0.62,c[1]+h*0.4)+'Z',fill:F(W.hair),stroke:st,'stroke-width':1.6},hg);
  el('ellipse',{cx:c[0],cy:c[1],rx:w/2,ry:h/2,fill:F(BC.skin),stroke:st,'stroke-width':1.9},hg);
  if(o.who==='haru')[-1,1].forEach(function(k){el('circle',{cx:c[0]+k*w*0.36,cy:c[1]-h*0.48,r:w*0.17,fill:F(W.hair),stroke:st,'stroke-width':1.5},hg);});
  if(o.who&&!sil){if(W.long)el('path',{d:'M'+P2(c[0]-w*0.52,c[1]+h*0.05)+' Q'+P2(c[0]-w*0.55,c[1]-h*0.55)+' '+P2(c[0],c[1]-h*0.54)+' Q'+P2(c[0]+w*0.55,c[1]-h*0.55)+' '+P2(c[0]+w*0.52,c[1]+h*0.05)+' Q'+P2(c[0]+w*0.3,c[1]-h*0.2)+' '+P2(c[0],c[1]-h*0.12)+' Q'+P2(c[0]-w*0.3,c[1]-h*0.2)+' '+P2(c[0]-w*0.52,c[1]+h*0.05)+'Z',fill:W.hair,stroke:st,'stroke-width':1.4},hg);
    if(o.who==='haru')ln(hg,c[0],c[1]-h*0.5,c[0],c[1]-h*0.14,{stroke:'#26306b',w:Math.max(2.4,H*0.09)});
    if(o.who==='teacher'){pth(hg,'M'+P2(c[0]-w*0.48,c[1])+' Q'+P2(c[0]-w*0.2,c[1]-h*0.5)+' '+P2(c[0]+w*0.48,c[1]-h*0.02),{fill:W.hair,w:1});ln(hg,c[0]+w*0.5,c[1]+h*0.02,c[0]+w*0.8,c[1]-h*0.2,{stroke:'#e0a520',w:3});}
    if(o.who==='moa'){pth(hg,'M'+P2(c[0]-w*0.5,c[1]-h*0.28)+' Q'+P2(c[0],c[1]-h*0.72)+' '+P2(c[0]+w*0.5,c[1]-h*0.28),{stroke:'#fff',w:H*0.12});pth(hg,'M'+P2(c[0]-w*0.5,c[1]-h*0.28)+' Q'+P2(c[0],c[1]-h*0.72)+' '+P2(c[0]+w*0.5,c[1]-h*0.28),{stroke:'#9aa5b1',w:1,dash:'2 3'});var bx=c[0]+w*0.52,by=c[1]-h*0.12;poly(hg,[[bx,by],[bx-H*0.16,by-H*0.12],[bx-H*0.16,by+H*0.12]],'#fff');poly(hg,[[bx,by],[bx+H*0.18,by-H*0.12],[bx+H*0.18,by+H*0.12]],'#fff');}
    faceOf(hg,c,w,h,o.face||'calm',o.look||0,o.who==='doctor');
    if(o.who==='doctor'){[-1,1].forEach(function(k){el('rect',{x:c[0]+k*w*0.22-w*0.15+(o.look||0)*w*0.1,y:c[1]-h*0.02,width:w*0.3,height:h*0.15,fill:'none',stroke:C.teal,'stroke-width':1.7,rx:1.5},hg);});}}
  return p;}
function fist(g,c,r,fill,st,open){if(open){[-50,-20,10,40].forEach(function(a){var e=pol(c,r*1.9,a+open);cap(g,[c,e],r*0.42,fill,st,1.3);});}el('circle',{cx:c[0],cy:c[1],r:r,fill:fill,stroke:st,'stroke-width':1.8},g);if(!open&&r>9){[-0.45,0,0.45].forEach(function(k){ln(g,c[0]+k*r,c[1]-r*0.62,c[0]+k*r,c[1]-r*0.05,{w:1.4,stroke:st,op:0.7});});}}
/* 표정: 기쁨 joy · 분노 anger · 슬픔 sad · 즐거움 fun · 기합 shout · 차분 calm */
var FACE={joy:[-1,1,1],anger:[1.2,-1,0.7],sad:[-1.3,-1,0],fun:[-0.4,1,0],shout:[1,-0.2,1],calm:[0,0.15,0],surprise:[-1.2,0,1]};
function faceOf(g,c,w,h,k,look,big){var f=FACE[k]||FACE.calm,dx=look*w*0.1;[-1,1].forEach(function(q){var ex=c[0]+q*w*0.21+dx,ey=c[1]+h*0.05;if(k==='joy'||k==='fun')pth(g,'M'+P2(ex-w*0.08,ey+h*0.02)+' Q'+P2(ex,ey-h*0.07)+' '+P2(ex+w*0.08,ey+h*0.02),{w:1.6});else el('ellipse',{cx:ex,cy:ey,rx:w*0.055,ry:h*(k==='surprise'?0.085:0.06),fill:BC.line},g);
    ln(g,ex-w*0.1,ey-h*0.13-q*f[0]*h*0.035,ex+w*0.1,ey-h*0.13+q*f[0]*h*0.035,{w:big?3.2:1.7});});
  var my=c[1]+h*0.27,mw=w*0.15;if(f[2])el('path',{d:'M'+P2(c[0]+dx-mw,my-f[1]*h*0.02)+' Q'+P2(c[0]+dx,my+f[1]*h*0.02-h*0.04)+' '+P2(c[0]+dx+mw,my-f[1]*h*0.02)+' Q'+P2(c[0]+dx,my+h*0.15)+' '+P2(c[0]+dx-mw,my-f[1]*h*0.02)+'Z',fill:'#9c3b48',stroke:BC.line,'stroke-width':1.2},g);
  else pth(g,'M'+P2(c[0]+dx-mw,my-f[1]*h*0.03)+' Q'+P2(c[0]+dx,my+f[1]*h*0.05)+' '+P2(c[0]+dx+mw,my-f[1]*h*0.03),{w:1.6});}
/* 자세 사전 */
var PZ={stand:{},guard:{lean:6,sh:-4,hp:5,la:[-28,-150],ra:[42,150],ll:[-22,-8],rl:[24,6]},
 punch:{lean:16,sh:-3,hp:4,la:[-60,-150],ra:[88,90],ll:[-38,-30],rl:[36,-2]},wind:{lean:-8,sh:8,hp:-5,la:[60,112],ra:[-62,40],ll:[-22,-10],rl:[26,4]},
 mid:{lean:8,sh:2,hp:2,la:[-30,-125],ra:[30,110],ll:[-34,-26],rl:[34,0]},kick:{lean:-26,sh:-8,hp:-20,la:[-40,-140],ra:[30,120],ll:[-4,4],rl:[104,98],hf:-70},
 hook:{lean:10,sh:10,hp:-8,la:[-70,60],ra:[95,170],ll:[-28,-14],rl:[30,4]},dodge:{lean:-34,curve:-0.2,sh:-6,hp:10,la:[-60,-150],ra:[20,100],ll:[-30,14],rl:[22,20]},
 fall:{lean:-48,sh:-12,hp:-14,la:[-120,-150],ra:[70,110],ll:[10,30],rl:[60,40],head:-10},win:{sh:-5,hp:6,la:[-160,-170],ra:[60,150],ll:[-14,-6],rl:[14,8],head:-6},
 squat:{lean:18,la:[-20,60],ra:[30,120],ll:[-68,10],rl:[70,-12]},jump:{lean:8,sh:8,hp:-8,la:[-50,-120],ra:[165,172],ll:[-30,-80],rl:[24,-60]},
 cast:{lean:-6,sh:-5,hp:6,la:[-70,-110],ra:[100,86],ll:[-26,-10],rl:[26,4]},bow:{lean:34,head:26,la:[6,2],ra:[10,4],ll:[-3,-2],rl:[3,2]}};
function pz(n,o){var r={};for(var k in PZ[n])r[k]=PZ[n][k];for(var j in o)r[j]=o[j];return r;}
/* 좌우 뒤집기 */
function flip(o){var r={};for(var k in o)r[k]=o[k];function ng(a){return a?a.map(function(v){return -v;}):a;}r.lean=-(o.lean||0);r.sh=-(o.sh||0);r.hp=-(o.hp||0);r.head=-(o.head||0);r.curve=-(o.curve||0);r.hf=-(o.hf||0);r.la=ng(o.ra);r.ra=ng(o.la);r.ll=ng(o.rl);r.rl=ng(o.ll);
  if(o.open){r.open={};if(o.open.ra)r.open.la=-o.open.ra;if(o.open.la)r.open.ra=-o.open.la;}if(o.back)r.back=o.back.map(function(k){return (k[0]==='l'?'r':'l')+k[1];});if(o.wide){r.wide={};for(var q in o.wide)r.wide[(q[0]==='l'?'r':'l')+q[1]]=o.wide[q];}if(o.fd){r.fd={};for(var z in o.fd)r.fd[(z[0]==='l'?'r':'l')+z[1]]=-o.fd[z];}r.look=-(o.look||0);return r;}
function floor(s,y,W){ln(s,16,y,(W||560)-16,y,{stroke:'#c3ccd6',w:2.4});}
function lineThru(s,a,b,ext,col,w){var g=Math.atan2(b[1]-a[1],b[0]-a[0]),c=Math.cos(g)*ext,n=Math.sin(g)*ext;ln(s,a[0]-c,a[1]-n,b[0]+c,b[1]+n,{stroke:col,w:w||4,op:0.6});}
function comMark(s,p,gy,ok){var c=p.com;ln(s,c[0],c[1],c[0],gy,{stroke:ok?C.green:C.red,w:2.6,dash:'6 4'});el('circle',{cx:c[0],cy:c[1],r:6,fill:'#fff',stroke:ok?C.green:C.red,'stroke-width':3},s);}
function baseOf(p,gy){var H=p.H,xs=[];[p.ll[2],p.rl[2]].forEach(function(a,i){if(a[1]+H*0.2>gy-6){var d=i?1:-1;xs.push(a[0]-H*0.18*d,a[0]+H*0.5*d);}});return xs.length?[Math.min.apply(null,xs),Math.max.apply(null,xs)]:null;}
function rays(s,cx,cy,r0,r1,n,col,w,op){for(var i=0;i<n;i++){var a=i*360/n+((i*37)%11),k=1+((i*53)%7)/9;var p1=pol([cx,cy],r0*k,a),a1=pol([cx,cy],r1,a-w),a2=pol([cx,cy],r1,a+w);poly(s,[p1,a1,a2],col,'none',0,op);}}
function magicCircle(s,cx,cy,rx,ry,col){[1,0.86,0.5].forEach(function(k){el('ellipse',{cx:cx,cy:cy,rx:rx*k,ry:ry*k,fill:'none',stroke:col,'stroke-width':k===1?3:1.6,opacity:0.8},s);});for(var j=0;j<2;j++){var pts=[];for(var i=0;i<3;i++){var a=rad(i*120+j*60-90);pts.push([cx+Math.cos(a)*rx*0.86,cy+Math.sin(a)*ry*0.86]);}poly(s,pts,'none',col,1.8,0.8);}}
/* 실루엣 넓이: 몸을 격자 점으로 재서 둘러싼 상자에서 빈 곳의 비율을 구한다 */
function areaOf(p){var H=p.H,S=[];function ad(a,b,w){S.push([a,b,w/2]);}ad(md(p.sL,p.sR,0.25),md(p.hL,p.hR,0.2),H*0.62);ad(md(p.sL,p.sR,0.75),md(p.hL,p.hR,0.8),H*0.62);ad(p.sL,p.sR,H*0.3);ad(p.hd,p.hd,H*0.94);['la','ra'].forEach(function(k){ad(p[k][0],p[k][1],H*0.31);ad(p[k][1],p[k][2],H*0.31);ad(p[k][3],p[k][3],H*0.36);});['ll','rl'].forEach(function(k){ad(p[k][0],p[k][1],H*0.4);ad(p[k][1],p[k][2],H*0.4);});
  var x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;S.forEach(function(q){[q[0],q[1]].forEach(function(z){x0=Math.min(x0,z[0]-q[2]);x1=Math.max(x1,z[0]+q[2]);y0=Math.min(y0,z[1]-q[2]);y1=Math.max(y1,z[1]+q[2]);});});
  var st=H/8,n=0,m=0;for(var x=x0;x<=x1;x+=st)for(var y=y0;y<=y1;y+=st){n++;for(var i=0;i<S.length;i++){var a=S[i][0],b=S[i][1],vx=b[0]-a[0],vy=b[1]-a[1],L=vx*vx+vy*vy,t=L?clamp(((x-a[0])*vx+(y-a[1])*vy)/L,0,1):0,dx=x-a[0]-t*vx,dy=y-a[1]-t*vy;if(dx*dx+dy*dy<=S[i][2]*S[i][2]){m++;break;}}}
  return {empty:1-m/n,box:[x0,y0,x1,y1]};}

/* ===================== 타이즈를 입은 X1·X2·X3 (실험 인형) =====================
   관절 자리(fpts)와 무게 계산은 그대로 두고, 겉모습만 이음매 없는 한 덩어리 몸으로 그린다.
   하루 자리는 X1, 시아 자리는 X2, 모아 자리는 X3가 대신 선다. */
var XW={haru:1,sia:2,moa:3,teacher:2,doctor:3,x1:1,x2:2,x3:3};
var XD={body:'#46527f',dark:'#1a2040',seam:'#aab6e2',lite:'#5d6b9e',head:'#39436c'},XL={body:'#dfe5f2',dark:'#4a5368',seam:'#8a97b8',lite:'#eef1f8',head:'#fff1e6'},XF='#ffffff';
var HAIR={haru:'#f4a9c4',sia:'#2b2f3a',moa:'#cdb08a',teacher:'#39406b'};
function catm(pts){var n=pts.length,d='M'+P2(pts[0][0],pts[0][1]);for(var i=0;i<n;i++){var a=pts[(i-1+n)%n],b=pts[i],c=pts[(i+1)%n],e=pts[(i+2)%n];d+=' C'+P2(b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6)+' '+P2(c[0]-(e[0]-b[0])/6,c[1]-(e[1]-b[1])/6)+' '+P2(c[0],c[1]);}return d+'Z';}
/* 여러 굵기를 매끈하게 잇는 팔다리의 바깥선 */
function sleeve(P,R){var L=[],Q=[],n=P.length;for(var i=0;i<n;i++){var a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],t=Math.atan2(b[1]-a[1],b[0]-a[0]),x=-Math.sin(t),y=Math.cos(t);L.push([P[i][0]+x*R[i],P[i][1]+y*R[i]]);Q.unshift([P[i][0]-x*R[i],P[i][1]-y*R[i]]);}return catm(L.concat(Q));}
function fighter(s,o){var XC=o.light?XL:XD,man=o.who==='x2'&&!o.light,ak=man?1.22:.95,lk0=man?1.1:1;var p=fpts(o),H=p.H,sil=o.sil,x=o.light?0:(XW[o.who]||1),g=el('g',{opacity:o.op==null?1:o.op},s);
  var B=sil?(o.silc||BC.sil):XC.body,D=sil?B:XC.dark,bk=o.back||[],hide=o.hide||[],fd=o.fd||{},cv=(o.curve||0)*H,lw=Math.max(1.4,H*.045);
  function shape(d,w){el('path',{d:d,fill:B,stroke:D,'stroke-width':w==null?lw:w,'stroke-linejoin':'round'},g);}
  function dot(c,r){el('circle',{cx:c[0],cy:c[1],r:r,fill:B},g);}
  function seam(pts,w,bent){if(sil)return;pth(g,'M'+P2(pts[0][0],pts[0][1])+(pts.length>2?(bent?' L':' Q')+P2(pts[1][0],pts[1][1])+(bent?' L':' ')+P2(pts[2][0],pts[2][1]):' L'+P2(pts[1][0],pts[1][1])),{stroke:XC.seam,w:w||Math.max(.8,H*.022),op:.75});}
  function arm(k){var L=p[k];if(o.wide&&o.wide[k]){var z=o.wide[k],aw=H*.27;taper(g,L[0],L[1],aw*z[0],aw*z[1],B,sil);taper(g,L[1],L[2],aw*z[1],aw*z[2],B,sil);dot(L[1],aw*z[1]/2-.6);fist(g,L[2],H*.2*z[3],sil?B:XC.lite,D,o.open&&o.open[k]);return;}
    var hc=md(L[2],L[3],.6);fist(g,hc,H*.155,B,D,o.open&&o.open[k]);
    shape(sleeve([L[0],md(L[0],L[1],.35),md(L[0],L[1],.75),L[1],md(L[1],L[2],.3),md(L[1],L[2],.75),L[2]],[H*.135,H*.135,H*.112,H*.1,H*.108,H*.085,H*.07].map(function(q){return q*ak;})));dot(L[2],H*.066*ak);seam([md(L[0],L[1],.15),L[1],md(L[1],L[2],.9)],0,1);}
  function leg(k){var L=p[k];if(o.wide&&o.wide[k]){var z=o.wide[k],w=H*.36;taper(g,L[0],L[1],w*z[0],w*z[1],B,sil);taper(g,L[1],L[2],w*z[1],w*z[2],B,sil);dot(L[1],w*z[1]/2-.6);el('ellipse',{cx:L[2][0],cy:L[2][1],rx:H*.2*z[3],ry:H*.3*z[3],fill:sil?B:XC.lite,stroke:D,'stroke-width':lw},g);return;}
    footShape(g,L[2],H,fd[k]||(k==='ll'?-1:1),B,D);
    shape(sleeve([L[0],md(L[0],L[1],.25),md(L[0],L[1],.65),L[1],md(L[1],L[2],.28),md(L[1],L[2],.65),L[2]],[H*.24,H*.255,H*.195,H*.145,H*.16,H*.115,H*.082].map(function(q){return q*lk0;})));dot(L[2],H*.076*lk0);seam([md(L[0],L[1],.2),L[1],md(L[1],L[2],.92)],0,1);}
  /* 리본으로 묶은 옆머리(X1)와 바람 실험용 긴 머리카락 */
  var windy=o.hf!=null||o.hl!=null,hcol=sil?B:(o.light?HAIR[o.who]||'#777':'#2b2f45');
  if(windy){var hl=(o.hl||1.9)*H,hf=o.hf||0,r=[p.hd[0],p.hd[1]-H*.25],e=pol(r,hl,hf),m=pol(r,hl*.5,hf*.7),q=pol([0,0],H*.3,hf*.7+90);
    el('path',{d:'M'+P2(r[0]-H*.3,r[1])+' Q'+P2(m[0]-q[0],m[1]-q[1])+' '+P2(e[0]-q[0]*.3,e[1]-q[1]*.3)+' L'+P2(e[0]+q[0]*.3,e[1]+q[1]*.3)+' Q'+P2(m[0]+q[0],m[1]+q[1])+' '+P2(r[0]+H*.3,r[1])+'Z',fill:hcol,stroke:D,'stroke-width':lw,'stroke-linejoin':'round'},g);}
  bk.forEach(function(k){if(hide.indexOf(k)>=0)return;if(k[1]==='l')leg(k);else arm(k);});
  ['ll','rl'].forEach(function(k){if(bk.indexOf(k)<0&&hide.indexOf(k)<0)leg(k);});
  /* 목에서 골반까지 한 번에 이은 몸통 */
  var n0=md(p.ch,p.nk,.45),ax=[p.pel[0]-p.ch[0],p.pel[1]-p.ch[1]],T=Math.hypot(ax[0],ax[1])||1,dn=[ax[0]/T,ax[1]/T],sx=[(p.sR[0]-p.sL[0]),(p.sR[1]-p.sL[1])],S=Math.hypot(sx[0],sx[1])||1;sx=[sx[0]/S,sx[1]/S];var hx=[p.hR[0]-p.hL[0],p.hR[1]-p.hL[1]],Hh=Math.hypot(hx[0],hx[1])||1;hx=[hx[0]/Hh,hx[1]/Hh];
  function at(c,u,a,b){return [c[0]+u[0]*a*H+dn[0]*b*H,c[1]+u[1]*a*H+dn[1]*b*H];}
  var mid=md(p.ch,p.pel,.62),ux=[(sx[0]+hx[0])/2,(sx[1]+hx[1])/2],w0=[mid[0]+cv,mid[1]],rib=md(p.ch,p.pel,.28);rib=[rib[0]+cv*.45,rib[1]];
  /* 남녀의 몸통: 옆을 볼 때(o.side) 여성은 가슴 앞이 나오고 허리가 들어가며, 남성은 가슴통이 높고 두껍고 허리선이 곧다 */
  function half(k){var S=k<0?p.sL:p.sR,h=k<0?p.hL:p.hR,fr=o.side&&k===o.side,q;
    var top=man?[at(S,sx,-k*.1,-.17),at(S,sx,k*.12,-.02),at(S,sx,k*.02,.26)]:[at(S,sx,-k*.1,-.13),at(S,sx,k*.05,-.02),at(S,sx,-k*.03,.24)];
    if(o.side)q=man?(fr?[at(rib,sx,k*.62,-.16),at(rib,sx,k*.55,.3),at(w0,ux,k*.44,0),at(h,hx,k*.12,-.1),at(h,hx,k*.15,.2)]:[at(rib,sx,k*.58,0),at(w0,ux,k*.42,0),at(h,hx,k*.17,-.1),at(h,hx,k*.22,.2)])
      :(fr?[at(rib,sx,k*.52,-.3),at(rib,sx,k*.68,-.06),at(rib,sx,k*.77,.14),at(rib,sx,k*.68,.3),at(rib,sx,k*.47,.44),at(w0,ux,k*.31,.05),at(h,hx,k*.13,-.12),at(h,hx,k*.17,.2)]:[at(rib,sx,k*.46,0),at(w0,ux,k*.29,0),at(h,hx,k*.24,-.1),at(h,hx,k*.33,.2)]);
    else q=man?[at(rib,sx,k*.6,0),at(w0,ux,k*.45,0),at(h,hx,k*.14,-.12),at(h,hx,k*.17,.2)]:[at(rib,sx,k*.48,0),at(w0,ux,k*.33,0),at(h,hx,k*.19,-.12),at(h,hx,k*.25,.2)];
    return top.concat(q,[at(p.pel,hx,k*.2,.42)]);}
  var tor=[at(n0,sx,-.115,0)].concat(half(-1),[at(p.pel,hx,0,.36)],half(1).reverse(),[at(n0,sx,.115,0)]);
  shape(catm(tor));
  /* 다리와 이어지는 곳의 선을 살로 덮어 한 덩어리로 */
  ['ll','rl'].forEach(function(k){if(bk.indexOf(k)<0&&hide.indexOf(k)<0&&!(o.wide&&o.wide[k])){var L=p[k];el('path',{d:sleeve([md(p.pel,L[0],.75),L[0],md(L[0],L[1],.14),md(L[0],L[1],.26)],[H*.1,H*.2,H*.215,H*.215]),fill:B},g);}});
  if(!sil){var cw=[w0[0],w0[1]],nb=at(p.ch,sx,0,.02);seam([nb,[cw[0]+(cw[0]-(nb[0]+p.pel[0])/2),cw[1]],at(p.pel,hx,0,.2)]);seam([at(p.hL,hx,-.1,.02),at(p.pel,hx,0,.3),at(p.hR,hx,.1,.02)]);}
  ['la','ra'].forEach(function(k){if(bk.indexOf(k)>=0||hide.indexOf(k)>=0)return;arm(k);if(!(o.wide&&o.wide[k])){var L=p[k],i=k==='la'?1:-1;el('path',{d:sleeve([at(L[0],sx,i*.12,.05),L[0],md(L[0],L[1],.18)],[H*.1,H*.115,H*.118]),fill:B},g);}});
  shape(sleeve([md(p.ch,p.nk,.1),md(p.ch,p.nk,.9),md(p.nk,p.hd,.5)],[H*.13*ak,H*.105*ak,H*.11*ak]),lw*.8);dot(md(p.ch,p.nk,.05),H*.12);
  /* 머리 */
  var hg=el('g',{transform:'rotate('+p.ht+' '+p.hd[0]+' '+p.hd[1]+')'},g),c=p.hd,w=H*.78,h=H,lk=(o.look||0)*w*.12,hc2=sil?B:XC.head;
  if(x===3)[-1,1].forEach(function(k){poly(hg,[[c[0]+k*w*.12,c[1]-h*.42],[c[0]+k*w*.46,c[1]-h*.72],[c[0]+k*w*.5,c[1]-h*.18]],hc2,D,lw);});
  el('path',{d:'M'+P2(c[0]-w*.5,c[1]-h*.08)+' C'+P2(c[0]-w*.52,c[1]-h*.68)+' '+P2(c[0]+w*.52,c[1]-h*.68)+' '+P2(c[0]+w*.5,c[1]-h*.08)+' C'+P2(c[0]+w*.49,c[1]+h*.24)+' '+P2(c[0]+w*.2,c[1]+h*.5)+' '+P2(c[0],c[1]+h*.5)+' C'+P2(c[0]-w*.2,c[1]+h*.5)+' '+P2(c[0]-w*.49,c[1]+h*.24)+' '+P2(c[0]-w*.5,c[1]-h*.08)+'Z',fill:hc2,stroke:D,'stroke-width':lw},hg);
  if(x===1){var bx=c[0]-w*.44,by=c[1]-h*.34;if(!windy)el('path',{d:'M'+P2(bx,by)+' q'+P2(-w*.34,h*.2)+' '+P2(-w*.16,h*.62)+' q'+P2(w*.22,-h*.2)+' '+P2(w*.24,-h*.52)+'Z',fill:hcol,stroke:D,'stroke-width':lw*.8},hg);
    var pk=sil?B:'#f08bb4';poly(hg,[[bx,by],[bx-w*.24,by-h*.17],[bx-w*.26,by+h*.08]],pk,D,lw*.7);poly(hg,[[bx,by],[bx+w*.12,by-h*.24],[bx+w*.26,by-h*.08]],pk,D,lw*.7);}
  if(x===2)el('path',{d:'M'+P2(c[0]-w*.56,c[1]-h*.2)+' C'+P2(c[0]-w*.72,c[1]-h*.62)+' '+P2(c[0]+w*.2,c[1]-h*.78)+' '+P2(c[0]+w*.52,c[1]-h*.28)+' Q'+P2(c[0],c[1]-h*.42)+' '+P2(c[0]-w*.56,c[1]-h*.2)+'Z',fill:sil?B:'#26306b',stroke:D,'stroke-width':lw,'stroke-linejoin':'round'},hg);
  if(!sil&&o.light){var hk=HAIR[o.who]||'#777';if(o.who==='haru')[-1,1].forEach(function(k){el('circle',{cx:c[0]+k*w*.38,cy:c[1]-h*.5,r:w*.17,fill:hk,stroke:D,'stroke-width':lw*.8},hg);});el('path',{d:'M'+P2(c[0]-w*.52,c[1]+h*.06)+' C'+P2(c[0]-w*.58,c[1]-h*.7)+' '+P2(c[0]+w*.58,c[1]-h*.7)+' '+P2(c[0]+w*.52,c[1]+h*.06)+' Q'+P2(c[0]+w*.36,c[1]-h*.2)+' '+P2(c[0]+lk*2,c[1]-h*.18)+' Q'+P2(c[0]-w*.36,c[1]-h*.2)+' '+P2(c[0]-w*.52,c[1]+h*.06)+'Z',fill:hk,stroke:D,'stroke-width':lw*.8,'stroke-linejoin':'round'},hg);if(o.who==='haru')el('path',{d:'M'+P2(c[0]-w*.06+lk*2,c[1]-h*.5)+' L'+P2(c[0]+w*.08+lk*2,c[1]-h*.5)+' L'+P2(c[0]+w*.05+lk*2,c[1]-h*.18)+' L'+P2(c[0]-w*.03+lk*2,c[1]-h*.18)+'Z',fill:'#26306b'},hg);if(o.who==='moa')el('path',{d:'M'+P2(c[0]+w*.5,c[1]-h*.16)+' l'+P2(w*.16,-h*.12)+' l0 '+f2(h*.22)+'Z',fill:'#fff',stroke:D,'stroke-width':lw*.7},hg);}
  if(!sil){XF=o.light?'#2b3140':'#ffffff';xface(hg,c,w,h,o.face||'calm',lk);
    if(x===2)[-1,1].forEach(function(k){el('circle',{cx:c[0]+k*w*.21+lk,cy:c[1]+h*.05,r:w*.17,fill:'none',stroke:'#2fd0bd','stroke-width':Math.max(1.2,H*.04)},hg);});
    if(x===3){var a1=at(p.ch,sx,-.1,.1),a2=at(p.ch,sx,.1,.1);[a1,a2].forEach(function(a){el('circle',{cx:a[0],cy:a[1],r:H*.075,fill:'#f4c542',stroke:D,'stroke-width':lw*.7},g);});}}
  return p;}
/* 흰 눈 둘과 작은 입만으로 감정을 보인다 */
function xface(g,c,w,h,k,dx){var f=FACE[k]||FACE.calm,W=XF,lw=Math.max(1.3,h*.05);[-1,1].forEach(function(q){var x=c[0]+q*w*.21+dx,y=c[1]+h*.05;
    if(k==='joy'||k==='fun')pth(g,'M'+P2(x-w*.09,y+h*.03)+' Q'+P2(x,y-h*.1)+' '+P2(x+w*.09,y+h*.03),{stroke:W,w:lw*1.3});
    else el('ellipse',{cx:x,cy:y,rx:w*(k==='surprise'?.095:.075),ry:h*(k==='surprise'?.12:.095),fill:W,transform:'rotate('+(q*f[0]*14)+' '+x+' '+y+')'},g);
    if(k!=='calm'&&k!=='joy'&&k!=='surprise')ln(g,x-w*.11,y-h*.16-q*f[0]*h*.04,x+w*.11,y-h*.16+q*f[0]*h*.04,{stroke:W,w:lw});});
  if(k==='calm')return;var my=c[1]+h*.29,mw=w*.13;if(f[2])el('ellipse',{cx:c[0]+dx,cy:my,rx:mw,ry:h*.07*Math.max(.7,f[2]),fill:W},g);else pth(g,'M'+P2(c[0]+dx-mw,my-f[1]*h*.03)+' Q'+P2(c[0]+dx,my+f[1]*h*.06)+' '+P2(c[0]+dx+mw,my-f[1]*h*.03),{stroke:W,w:lw});}
/* 어두운 몸 위에서도 보이도록 흰 테를 두른 안내선 */
function lineThru(s,a,b,ext,col,w){var g=Math.atan2(b[1]-a[1],b[0]-a[0]),c=Math.cos(g)*ext,n=Math.sin(g)*ext;ln(s,a[0]-c,a[1]-n,b[0]+c,b[1]+n,{stroke:'#fff',w:(w||4)+3.4,op:.95});ln(s,a[0]-c,a[1]-n,b[0]+c,b[1]+n,{stroke:col,w:w||4,op:1});}
function comMark(s,p,gy,ok){var c=p.com,q=ok?C.green:C.red;ln(s,c[0],c[1],c[0],gy,{stroke:'#fff',w:5.6});ln(s,c[0],c[1],c[0],gy,{stroke:q,w:2.8,dash:'6 4'});el('circle',{cx:c[0],cy:c[1],r:6.5,fill:'#fff',stroke:q,'stroke-width':3},s);}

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
  return '<b>Width of X2\'s visible torso '+f2(W,0)+'cm</b> (small picture above) · until he is pushed back and falls <b>'+f2(a,0)+'°</b> · height of center of gravity '+f2(hh,0)+'cm<br>'+verdict(ok1,ok1?'The spot to be hit is narrow.':'The chest is wide open. Turn the body more.')+' '+verdict(ok2,ok2?'There is room to brace even if pushed.':'Even a slight push knocks him over backward. Spread the feet and bend the knees.');});};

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
  return 'Distance the back hand must travel to in front of the face <b>'+f2(A,0)+'cm</b> (blue)'+(v.go?'':' · Distance X2\'s fist must travel to reach the face <b>'+f2(B,0)+'cm</b> (red)')+'<br>'+verdict(hit,hit?(v.go?'The fist reaches the hand before the face.':'The back hand is already beside the chin.'):(v.go?'The space in front of the face is empty. X2 stopped his fist a hand\'s width away.':'The face has nothing in front of it. Try raising the back hand.'))+' '+verdict(f>=.4,f>=.4?'The front hand is extended, so you can measure the distance to X2.':'If the front hand is pulled back too, there is nothing to measure.');});};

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
  var g=k==='grab',lo=g?55:85,hi=g?85:100,ok=r>=lo&&r<=hi+.5,nm={kick:'Leg',punch:'Arm',grab:'Arm'}[k];
  return 'Distance to the target '+f2(d/H*CM,0)+'cm ÷ full length '+nm+' '+f2(Lp/H*CM,0)+'cm = <b>'+f2(r,0)+'%</b><br>'+verdict(ok,r>100.5?'Doesn\'t reach. It falls short by the red dotted line.':ok?(g?'Both hands reach with the elbow bent. There is room left to pull back.':(k==='kick'?'The leg':'The arm')+' reaches at nearly full extension.'):(r<lo?(k==='kick'?'Too close, so the knee folds.':g?'Too close to the body, so there is no room to use the hand.':'Too close, so the elbow folds.'):'The arm is fully extended, so there is no strength left to pull back.'));});};

/* ---------- 2장 1단계: 발 → 허리 → 주먹 ---------- */
P.p2_1=function(h){panelOf(h,440,300,function(s,v){var H=36,D=hold(s,H),px=140+(v.leg?12:0),lean_=(v.leg?8:0)+(v.hip?10:0),T=[px+Math.sin(rad(lean_))*74+(v.hip?.42:.66)*H+97,106];floorOf(s,440);
  x2At(D,T[0]+58,{open:{la:180}});
  var rk=[94,GY-(v.leg?14:7)],p=D('sia',{dir:1,px:px,py:v.leg?180:176,lean:(v.leg?8:0)+(v.hip?10:0),sw:v.hip?.42:.66,sh:v.hip?-6:0,ff:[196,GY-7],rf:rk,fh:v.arm?T:null,back:['ll']});
  var f=p[p.F+'l'],b=p[p.R+'l'],a=p[p.F+'a'],pts=[b[2],b[1],p.pel,p.ch,a[0],a[1],md(a[2],a[3],.6)],on=[v.leg,v.leg,v.hip,v.hip,v.arm,v.arm];
  for(var i=0;i<6;i++){ln(s,pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],{stroke:'#fff',w:7});ln(s,pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],{stroke:on[i]?C.orange:'#b9c3cf',w:4,dash:on[i]?null:'3 6'});}
  if(v.m){if(v.leg){mus(s,p,p.R+'l',1,.1,.55,.1,0);}if(v.hip)musT(s,p,md(p.pel,p.ch,.15),md(p.pel,p.ch,.7),.15);if(v.arm)mus(s,p,p.F+'a',0,.2,.95,.09,0);}
  var M=v.lv==='pro'?[38.46,37.42,24.12]:[16.51,45.5,37.99],t=(v.leg?M[0]:0)+(v.hip?M[1]:0)+(v.arm?M[2]:0),all=v.leg&&v.hip&&v.arm;
  return 'Leg '+f2(M[0],1)+'% + body '+f2(M[1],1)+'% + arm '+f2(M[2],1)+'% in the middle <b>share of the part turned on '+f2(t,1)+'%</b><br>'+verdict(all,all?'The orange line does not break from the back foot to the fist.':!v.arm?'The arm is not extended, so the fist does not reach the palm.':(!v.leg&&!v.hip?'Only the arm is extended. It reaches, but looks like a fake strike.':'The orange line breaks in the middle. Look for the gray dotted line.'));});};

/* ---------- 2장 2단계: 비틀면 기운다 ---------- */
P.p2_2=function(h){panelOf(h,440,300,function(s,v){var H=34,D=hold(s,H),px=150,pel=[px+8,172],ft=[px-2,GY-7],hip=[pel[0]+.4*H,pel[1]],L=3.4*H*v.x/100*.99,T=pol(hip,L,112),E_=pol(hip,3.4*H*.99,112);floorOf(s,440);
  x2At(D,E_[0]+60);
  var p=D('sia',{dir:1,px:pel[0],py:pel[1],lean:-v.lean,head:v.lean*.45,hp:0,sw:.56,ff:T,rf:ft}),fx=(p.com[0]-(ft[0]+H*.12))/H*CM,ok=Math.abs(fx)<=4;
  if(v.m){musT(s,p,md(p.pel,p.ch,.15),md(p.pel,p.ch,.7),.15);mus(s,p,p.R+'l',0,-.02,.3,.13,-.08);}
  comMark(s,p,GY,ok);
  return 'The line dropped from the center of gravity falls in the middle of the planted feet, at <b>'+(Math.abs(fx)<1?'almost 0 cm':f2(Math.abs(fx),0)+'cm '+(fx>0?'toward X2':'to the back'))+'</b><br>'+verdict(ok,ok?'The line falls close to the middle of the feet. It looks like she could stand on one foot.':fx>0?'The weight of the extended leg pulls her forward. Try leaning the upper body further.':'She leans so far that she falls backward. Try standing up a little more.');});};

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
  return 'Strength to push him over '+f2(F*k,0)+' × '+f2(hh,2)+'m = <b>'+f2(push,0)+'</b> · bracing strength '+f2(W,0)+' × '+f2(b,2)+'m = <b>'+f2(keep,0)+'</b><br>'+verdict(ok,m==='slip'?'There is no body where the fist passed. The force received is zero.':ok?(m==='parry'?'The push was sideways, so little force remains on the body.':'The stance is wide, so it braces.'):'He blocked, but is pushed back. Try planting the back foot farther away.');});};

/* ---------- 3장 1단계: 이어지는 동작에서 한 장면 뽑기 ---------- */
var K31=[[0,0,3,30,2],[25,-10,-8,13,0],[60,14,14,97,2],[72,14,13,95,2],[100,0,3,30,2]];
function at31(t){for(var i=0;i<4;i++){var a=K31[i],b=K31[i+1];if(t<=b[0]){var u=(t-a[0])/(b[0]-a[0]);u=i===1?u*u:u*u*(3-2*u);return a.map(function(z,j){return lerp(z,b[j],u);});}}return K31[4];}
function fist31(t){var k=at31(t);return 118+k[1]+Math.sin(rad(k[2]))*74+.55*36+k[3];}
P.p3_1=function(h){panelOf(h,440,330,function(s,v){var H=36,D=hold(s,H),t=v.t,k=at31(t),px=118+k[1],tip=fist31(60);floorOf(s,440);
  x2At(D,tip+58,{open:{la:180}});var p=D('moa',{dir:1,px:px,py:177,lean:k[2],sw:.55,ff:[118+58,GY-7],rf:[118-46,GY-(t>25&&t<80?13:7)],fh:[px+Math.sin(rad(k[2]))*74+.55*36+k[3],177-Math.cos(rad(k[2]))*74+k[4]]});
  if(v.m){if(t<32){musT(s,p,md(p.pel,p.ch,.15),md(p.pel,p.ch,.7),.15);}else{mus(s,p,p.F+'a',0,.2,.95,.09,0);mus(s,p,p.R+'l',1,.1,.55,.1,0);}}
  var sp=function(z){return Math.abs(fist31(Math.min(100,z+1))-fist31(Math.max(0,z-1)));},mx=0,i;for(i=0;i<=100;i++)mx=Math.max(mx,sp(i));
  var d='';for(i=0;i<=100;i+=2)d+=(i?' L':'M')+P2(20+i*4,326-sp(i)/mx*28);pth(s,d,{stroke:C.teal,w:2.4});ln(s,20+t*4,296,20+t*4,327,{stroke:C.orange,w:2.4});el('circle',{cx:20+t*4,cy:326-sp(t)/mx*28,r:5,fill:C.orange,stroke:'#fff','stroke-width':1.5},s);
  var r=sp(t)/mx*100,n=t<12?'Guard stance':t<21?'Winding up the fist':t<31?'The moment the force is fully gathered':t<57?'The fist flying through':t<74?'The moment it reaches its full extension and lands':'Pulling back',ok=(t>=21&&t<31)||(t>=57&&t<74);
  return 'Now at <b>'+n+'</b> · the fist\'s speed as a share of its fastest <b>'+f2(r,0)+'%</b> (green curve below)<br>'+verdict(ok,ok?'The fist has almost stopped, so the pose reads clearly.':(r>45?'It\'s in the middle of a fast motion. If you draw only this scene, it\'s unclear where the fist is going.':'It\'s not yet clear what is about to happen. Move the frames back and forth further.'));});};

/* ---------- 3장 2단계: 힘을 모으는 장면 ---------- */
P.p3_2=function(h){panelOf(h,440,300,function(s,v){var H=36,D=hold(s,H),w=v.w/100,px=132-w*16;floorOf(s,440);
  x2At(D,356);var p=D('moa',{dir:1,px:px,py:176+w*5,lean:3-w*13,sw:.56+w*.14,ff:[184,GY-7],rf:[92-w*18,GY-7],fa:[22-w*102,150+w*98],face:w>.55?'anger':'calm',hf:-6-w*22,rh:[px+Math.sin(rad(3-w*13))*74+14,100]});
  if(v.m&&w>.25){musT(s,p,md(p.pel,p.ch,.15),md(p.pel,p.ch,.7),.15);mus(s,p,p.F+'a',0,-.1,.35,.13,0);mus(s,p,p.R+'l',0,.15,.85,.13,0);}
  var f=md(p[p.F+'a'][2],p[p.F+'a'][3],.6),d=Math.max(0,300-f[0])/H*CM/100,E0=200*d,b=200*.5;arrow(s,[f[0]+10,f[1]-(w>.5?12:0)],[292,100],C.red,2.6);
  var ok=v.w>=70;
  return 'Distance the fist will push through <b>'+f2(d,2)+'m</b> · 200 × '+f2(d,2)+' = strength carried <b>'+f2(E0,0)+'</b><br>'+verdict(ok,ok?'The whole body arches like a bow, so you can see a big fist is coming.':v.w>=30?'The gathering of force is visible, but it still looks light.':'Only the fist is raised. It\'s impossible to tell what will happen next.');});};

/* ---------- 3장 3단계: 실린 주먹과 헛손질 ---------- */
P.p3_3=function(h){panelOf(h,440,300,function(s,v){var H=34,D=hold(s,H),px=92,x2=px+v.d/CM*H,T=[x2-53,112],lean=6,py=180,bxf=function(l){return px+(l-6)*1.8;},sx=function(l){return bxf(l)+Math.sin(rad(l))*70+.5*H+92;};floorOf(s,440);while(lean<36&&sx(lean)<T[0])lean+=1;
  var hit=sx(lean)>=T[0]-1;if(!hit)lean=44;x2At(D,x2,hit?{}:{lean:-10,fh:[x2-46,138],rh:[x2-24,140]});var bx=bxf(lean),sh=[bx+Math.sin(rad(lean))*70+.5*H,py-Math.cos(rad(lean))*70],ff=px+v.s/CM*H;
  var p=D('moa',{dir:1,px:bx,py:py,lean:lean,head:-lean*.4,sw:.5,ff:[ff,GY-7],rf:[Math.max(px-44,bx-86),GY-7-(lean>14?(lean-14)*.7:0)-(hit?0:16)],fh:hit?T:[sh[0]+92,sh[1]+8],rh:hit?null:[sh[0]-52,sh[1]-34],face:hit?'anger':'surprise',hf:-12-lean*.8});
  var toe=ff+H*.45,g=(toe-p.com[0])/H*CM,ok=hit&&g>=6;comMark(s,p,GY,g>=6);
  if(v.m){mus(s,p,p.F+'l',0,.15,.85,.13,.05);mus(s,p,p.R+'l',1,.1,.55,.1,0);}
  return 'Angle the upper body leans <b>'+lean+'°</b> · the center-of-gravity line is <b>'+f2(Math.abs(g),0)+'cm '+(g>=0?'inside':'outside')+'</b><br>'+verdict(ok,ok?'The body landed on top of the front foot. It is a heavy punch.':!hit?'A miss. The body pours forward after the fist.':'It landed, but the body pours forward. Plant the front foot more firmly, or stand closer.');});};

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
  return 'At the point hit, the pelvis moves back <b>'+f2(pl,0)+'cm</b>, and the head '+(hd>=0?'forward':'backward')+' <b>'+f2(Math.abs(hd),0)+'cm</b><br>'+verdict(ok,ok?(belly?'The back curls round with the point hit at its center. This is a body hit in the belly.':'The shoulder is pushed first and the upper body arches back. This is a body hit in the shoulder.'):(v.k>=25?'It moved a little, but still looks like a mere brush.':'It touched, but the body stays the same. It\'s a picture of a fake strike.'));});};

/* ---------- 4장 2단계: 밀려난 거리 ---------- */
P.p4_2=function(h){panelOf(h,440,300,function(s,v){var H=34,D=hold(s,H),mu={mat:.8,wood:.4,sand:.6}[v.g],vel=v.j/55,d=vel*vel/(2*mu*9.8),dp=Math.min(d/CM*100*H,112),hx=176-dp;floorOf(s,440);
  var hip=[318,170],F=[230,118],L=3.4*H*.99,sole=[hip[0]-Math.sqrt(L*L-Math.pow(hip[1]-F[1],2)),F[1]];
  D('x2',{dir:-1,px:332,py:170,lean:20,sw:.5,head:-8,ff:[sole[0]+4,sole[1]],rf:[340,GY-7]});
  var bk=Math.min(24,d*38),p=D('haru',{dir:1,px:hx,py:178+Math.min(6,d*8),lean:-bk,sw:.5,ff:[hx+34+bk*.6,GY-7],rf:[hx+4+bk*.6,GY-7],gy_:-4,rh:[hx-Math.sin(rad(bk))*70+38,104],face:d>.3?'surprise':'calm',hf:10+bk*1.6});
  if(d>.03){[0,1].forEach(function(i){var a=p[['ll','rl'][i]][2][0];ln(s,a+10,GY-1-i*2,a+10+dp,GY-1-i*2,{stroke:C.orange,w:3.4});});if(v.g!=='mat')for(var i=0;i<6;i++)el('circle',{cx:hx+30+i*dp/7,cy:GY-8-(i*7)%16,r:2+i%3,fill:'#c9b79a',opacity:.8},s);}
  if(v.m){mus(s,p,p.F+'l',0,.15,.85,.13,.05);mus(s,p,p.R+'l',0,.15,.85,.13,.05);}
  var cm=d*100,ok=cm>=12;
  return 'Speed at the moment of block '+f2(v.j,0)+' ÷ 55 = <b>'+f2(vel,1)+'</b> · slide distance <b>'+f2(cm,0)+'cm</b> (orange mark)<br>'+verdict(ok,ok?(cm>50?'It reads as a very strong attack. The longer the mark, the more force it suggests.':'It was blocked, but the sliding mark shows the force.'):'Almost in place. Either a light attack or a very good block.');});};

/* ---------- 4장 3단계: 머리카락은 늦게 따라온다 ---------- */
function hair43(L){var g=9.8,dt=.005,th=0,w=0,A=[],t,x,k=2*Math.PI/.3;for(var i=0;i<=240;i++){t=i*dt;var a=(t>.1&&t<.4)?.5/.3*k*Math.sin(k*(t-.1)):0;x=t<.1?0:t>.4?.5:.5*((t-.1)/.3-Math.sin(k*(t-.1))/(2*Math.PI));A.push([x,th]);for(var j=0;j<2;j++){w+=(-g/L*Math.sin(th)-a/L*Math.cos(th)-1.2*w)*dt/2;th+=w*dt/2;}}return A;}
P.p4_3=function(h){panelOf(h,440,300,function(s,v){var H=36,D=hold(s,H),A=hair43(v.l/100),i=Math.round(v.t*2.4),x=A[i][0],an=A[i][1]*180/Math.PI,px=70+x/CM*100*H,u=x/.5,hit=[70+80+Math.sin(rad(12))*74+.45*H+97,110];floorOf(s,440);
  var aft=Math.max(0,Math.min(1,(v.t-34)/24));x2At(D,hit[0]+34+aft*12,{lean:-4+aft*16,face:aft>.3?'surprise':'calm',head:-aft*10});
  var tx=px+Math.sin(rad(4+u*8))*74+.45*H;D('haru',{dir:1,px:px,py:178,lean:4+u*8,hl:v.l/CM,sw:.45,ff:[px+30+u*26,GY-7],rf:[px-34-u*8,GY-7-(u>.1&&u<.9?5:0)],fh:[tx+30+u*67,104+u*6],hf:clamp(an,-88,88)});
  /* 긴 머리카락의 길이를 다시 그린다 */
  var mv=i>0&&i<240?(A[i+1][0]-A[i-1][0])/.01:0,ok=Math.abs(an)>=16;
  return 'Speed of the body <b>'+f2(mv,1)+'m/s</b> · angle of the hair <b>'+f2(Math.abs(an),0)+'° '+(Math.abs(an)<2?'':an<0?'to the back':'forward')+'</b><br>'+verdict(ok,ok?(an<0?(mv>.3?'The body moves first and the hair is left behind. This is the moment of lunging in.':'The body has stopped, but the hair is still back. This is the moment of just touching.'):'The hair swings forward late. This is the moment right after contact.'):(v.t<12?'It has not moved yet.':'The hair is nearly straight. If you draw only this scene, it looks like a frozen picture.'));});};

/* ===================== 남녀의 체형 견주기 (build/body_shape.py가 만든 윤곽) ===================== */
var BODY={"f": {"g": "<g><path d=\"M-23.7,80.8C-25.4,80.8 -29.1,82.1 -30.8,84.2C-32.5,86.3 -33.3,89.5 -33.9,93.3C-34.4,97.1 -34.0,101.0 -34.3,107.0C-34.7,113.0 -35.4,122.9 -36.1,129.3C-36.9,135.7 -38.3,139.4 -38.7,145.4C-39.2,151.4 -38.5,160.3 -38.9,165.5C-39.2,170.8 -41.1,173.3 -41.0,176.9C-40.9,180.4 -39.5,185.3 -38.3,187.0C-37.1,188.6 -35.1,188.5 -34.0,186.8C-33.0,185.2 -32.3,180.6 -32.0,177.1C-31.7,173.7 -32.9,171.2 -32.3,166.2C-31.7,161.1 -29.1,152.6 -28.2,146.6C-27.2,140.7 -27.4,136.9 -26.5,130.5C-25.6,124.1 -23.6,114.2 -22.8,108.2C-22.0,102.2 -21.6,97.9 -21.5,94.6C-21.3,91.4 -21.9,90.2 -21.8,88.4C-21.7,86.6 -20.4,85.2 -20.7,83.9C-21.0,82.6 -22.0,80.7 -23.7,80.8Z\" fill=\"FILL\" stroke=\"LINE\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/><path d=\"M-17.8,146.4C-21.5,148.6 -24.1,155.8 -25.4,161.3C-26.7,166.8 -26.1,172.8 -25.5,179.6C-24.9,186.4 -22.9,195.6 -21.9,201.9C-20.9,208.3 -19.7,212.4 -19.4,217.7C-19.2,223.0 -20.8,227.0 -20.4,233.8C-20.1,240.7 -18.0,251.9 -17.5,258.7C-17.1,265.5 -17.6,270.7 -17.8,274.6C-18.1,278.6 -20.8,281.0 -19.2,282.5C-17.6,284.0 -9.9,284.8 -8.0,283.5C-6.1,282.3 -7.9,279.2 -7.9,275.1C-7.8,270.9 -8.1,265.6 -7.5,258.8C-7.0,252.0 -4.9,240.9 -4.3,234.1C-3.8,227.3 -4.6,223.5 -4.1,218.0C-3.6,212.6 -2.2,208.1 -1.3,201.6C-0.5,195.1 0.3,185.8 0.7,179.3C1.2,172.9 1.8,168.1 1.2,162.9C0.6,157.7 0.2,150.8 -3.0,148.1C-6.2,145.3 -14.1,144.2 -17.8,146.4Z\" fill=\"FILL\" stroke=\"LINE\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/><path d=\"M20.7,83.9C20.4,85.2 21.7,86.6 21.8,88.4C21.9,90.2 21.3,91.4 21.5,94.6C21.6,97.9 22.0,102.2 22.8,108.2C23.6,114.2 25.6,124.1 26.5,130.5C27.4,136.9 27.2,140.7 28.2,146.6C29.1,152.6 31.7,161.1 32.3,166.2C32.9,171.2 31.7,173.7 32.0,177.1C32.3,180.6 33.0,185.2 34.0,186.8C35.1,188.5 37.1,188.6 38.3,187.0C39.5,185.3 40.9,180.4 41.0,176.9C41.1,173.3 39.2,170.8 38.9,165.5C38.5,160.3 39.2,151.4 38.7,145.4C38.3,139.4 36.9,135.7 36.1,129.3C35.4,122.9 34.7,113.0 34.3,107.0C34.0,101.0 34.4,97.1 33.9,93.3C33.3,89.5 32.5,86.3 30.8,84.2C29.1,82.1 25.4,80.8 23.7,80.8C22.0,80.7 21.0,82.6 20.7,83.9Z\" fill=\"FILL\" stroke=\"LINE\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/><path d=\"M3.0,148.1C-0.2,150.8 -0.6,157.7 -1.2,162.9C-1.8,168.1 -1.2,172.9 -0.7,179.3C-0.3,185.8 0.5,195.1 1.3,201.6C2.2,208.1 3.6,212.6 4.1,218.0C4.6,223.5 3.8,227.3 4.3,234.1C4.9,240.9 7.0,252.0 7.5,258.8C8.1,265.6 7.8,270.9 7.9,275.1C7.9,279.2 6.1,282.3 8.0,283.5C9.9,284.8 17.6,284.0 19.2,282.5C20.8,281.0 18.1,278.6 17.8,274.6C17.6,270.7 17.1,265.5 17.5,258.7C18.0,251.9 20.1,240.7 20.4,233.8C20.8,227.0 19.2,223.0 19.4,217.7C19.7,212.4 20.9,208.3 21.9,201.9C22.9,195.6 24.9,186.4 25.5,179.6C26.1,172.8 26.7,166.8 25.4,161.3C24.1,155.8 21.5,148.6 17.8,146.4C14.1,144.2 6.2,145.3 3.0,148.1Z\" fill=\"FILL\" stroke=\"LINE\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/><path d=\"M4.7,60.5C6.9,61.8 7.4,65.8 7.9,68.0C8.4,70.2 7.5,71.9 7.9,73.7C8.3,75.4 8.0,77.2 10.2,78.4C12.4,79.5 18.3,79.7 21.2,80.6C24.1,81.5 26.8,81.4 27.4,83.6C28.0,85.8 25.7,90.6 24.8,94.0C23.8,97.4 22.4,100.8 21.7,103.9C21.1,107.0 21.3,109.1 20.9,112.6C20.5,116.1 19.0,121.0 19.3,125.0C19.6,128.9 21.9,132.0 22.8,136.1C23.7,140.2 24.4,145.4 24.9,149.7C25.4,154.1 25.7,158.2 25.8,162.1C25.8,166.0 28.9,171.3 25.0,173.3C21.1,175.3 6.6,173.9 2.1,174.0C-2.4,174.1 2.4,174.1 -2.1,174.0C-6.6,173.9 -21.1,175.3 -25.0,173.3C-28.9,171.3 -25.8,166.0 -25.8,162.1C-25.7,158.2 -25.4,154.1 -24.9,149.7C-24.4,145.4 -23.7,140.2 -22.8,136.1C-21.9,132.0 -19.6,128.9 -19.3,125.0C-19.0,121.0 -20.5,116.1 -20.9,112.6C-21.3,109.1 -21.1,107.0 -21.7,103.9C-22.4,100.8 -23.8,97.4 -24.8,94.0C-25.7,90.6 -28.0,85.8 -27.4,83.6C-26.8,81.4 -24.1,81.5 -21.2,80.6C-18.3,79.7 -12.4,79.5 -10.2,78.4C-8.0,77.2 -8.3,75.4 -7.9,73.7C-7.5,71.9 -8.4,70.2 -7.9,68.0C-7.4,65.8 -6.9,61.8 -4.7,60.5C-2.6,59.3 2.6,59.3 4.7,60.5Z\" fill=\"FILL\" stroke=\"LINE\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/><circle cx=\"0\" cy=\"37.0\" r=\"6.1\" fill=\"FILL\" stroke=\"LINE\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"55.1\" rx=\"11.2\" ry=\"16.4\" fill=\"FILL\" stroke=\"LINE\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/></g>", "y": {"sh": 95.22479999999999, "wa": 136.1052, "hi": 162.12}}, "s": {"g": "<g><path d=\"M-16.5,81.3C-17.9,81.5 -21.2,82.8 -22.6,84.9C-24.1,86.9 -24.6,89.8 -25.1,93.5C-25.7,97.3 -25.3,101.2 -25.8,107.2C-26.2,113.2 -27.1,123.1 -27.9,129.5C-28.6,135.9 -29.8,139.6 -30.4,145.6C-30.9,151.6 -30.7,160.4 -31.1,165.6C-31.6,170.8 -32.8,173.3 -32.9,176.9C-33.0,180.5 -32.5,185.3 -31.6,187.0C-30.7,188.6 -28.2,188.5 -27.4,186.8C-26.5,185.2 -26.8,180.5 -26.7,177.1C-26.6,173.6 -27.2,171.2 -26.6,166.1C-26.0,161.0 -24.0,152.4 -23.1,146.4C-22.3,140.5 -22.2,136.7 -21.4,130.3C-20.5,123.9 -18.8,114.0 -18.0,108.0C-17.3,102.0 -17.1,97.8 -16.8,94.4C-16.6,91.1 -17.0,89.6 -16.6,87.7C-16.2,85.9 -14.5,84.5 -14.5,83.4C-14.5,82.3 -15.2,81.0 -16.5,81.3Z\" fill=\"FILL\" stroke=\"LINE\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/><path d=\"M-14.5,146.6C-17.4,148.9 -19.7,156.0 -20.7,161.5C-21.8,167.0 -21.4,172.8 -20.9,179.6C-20.4,186.3 -18.7,195.5 -17.9,201.9C-17.1,208.2 -16.3,212.4 -16.2,217.7C-16.0,223.1 -17.3,227.0 -17.1,233.9C-16.9,240.7 -15.2,251.9 -14.8,258.7C-14.5,265.5 -14.9,270.7 -15.1,274.7C-15.4,278.7 -17.5,281.3 -16.2,282.8C-14.8,284.2 -8.6,284.6 -7.1,283.3C-5.6,282.0 -7.2,279.1 -7.2,275.0C-7.2,270.9 -7.4,265.6 -6.9,258.8C-6.4,252.0 -4.8,240.9 -4.3,234.1C-3.9,227.3 -4.4,223.4 -4.0,218.0C-3.7,212.6 -2.6,208.1 -2.0,201.6C-1.4,195.2 -0.9,185.8 -0.5,179.3C-0.2,172.9 0.3,168.0 -0.1,162.8C-0.5,157.5 -0.6,150.6 -3.0,147.9C-5.4,145.2 -11.5,144.3 -14.5,146.6Z\" fill=\"FILL\" stroke=\"LINE\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/><path d=\"M14.5,83.4C14.5,84.5 16.2,85.9 16.6,87.7C17.0,89.6 16.6,91.1 16.8,94.4C17.1,97.8 17.3,102.0 18.0,108.0C18.8,114.0 20.5,123.9 21.4,130.3C22.2,136.7 22.3,140.5 23.1,146.4C24.0,152.4 26.0,161.0 26.6,166.1C27.2,171.2 26.6,173.6 26.7,177.1C26.8,180.5 26.5,185.2 27.4,186.8C28.2,188.5 30.7,188.6 31.6,187.0C32.5,185.3 33.0,180.5 32.9,176.9C32.8,173.3 31.6,170.8 31.1,165.6C30.7,160.4 30.9,151.6 30.4,145.6C29.8,139.6 28.6,135.9 27.9,129.5C27.1,123.1 26.2,113.2 25.8,107.2C25.3,101.2 25.7,97.3 25.1,93.5C24.6,89.8 24.1,86.9 22.6,84.9C21.2,82.8 17.9,81.5 16.5,81.3C15.2,81.0 14.5,82.3 14.5,83.4Z\" fill=\"FILL\" stroke=\"LINE\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/><path d=\"M3.0,147.9C0.6,150.6 0.5,157.5 0.1,162.8C-0.3,168.0 0.2,172.9 0.5,179.3C0.9,185.8 1.4,195.2 2.0,201.6C2.6,208.1 3.7,212.6 4.0,218.0C4.4,223.4 3.9,227.3 4.3,234.1C4.8,240.9 6.4,252.0 6.9,258.8C7.4,265.6 7.2,270.9 7.2,275.0C7.2,279.1 5.6,282.0 7.1,283.3C8.6,284.6 14.8,284.2 16.2,282.8C17.5,281.3 15.4,278.7 15.1,274.7C14.9,270.7 14.5,265.5 14.8,258.7C15.2,251.9 16.9,240.7 17.1,233.9C17.3,227.0 16.0,223.1 16.2,217.7C16.3,212.4 17.1,208.2 17.9,201.9C18.7,195.5 20.4,186.3 20.9,179.6C21.4,172.8 21.8,167.0 20.7,161.5C19.7,156.0 17.4,148.9 14.5,146.6C11.5,144.3 5.4,145.2 3.0,147.9Z\" fill=\"FILL\" stroke=\"LINE\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/><path d=\"M3.6,60.5C5.1,61.8 5.5,65.8 5.9,68.0C6.3,70.2 5.7,71.9 5.9,73.7C6.2,75.4 5.8,77.2 7.4,78.4C9.1,79.5 13.9,79.7 15.8,80.6C17.6,81.5 18.6,81.4 18.6,83.6C18.7,85.8 16.2,90.6 16.0,94.0C15.9,97.4 17.5,100.8 17.6,103.9C17.8,107.0 17.2,109.1 16.9,112.6C16.6,116.1 15.7,121.0 15.8,125.0C15.9,128.9 16.7,132.0 17.5,136.1C18.2,140.2 19.7,145.4 20.3,149.7C20.9,154.1 21.0,158.2 21.1,162.1C21.1,166.0 23.6,171.3 20.4,173.3C17.3,175.3 5.9,173.9 2.1,174.0C-1.6,174.1 1.6,174.1 -2.1,174.0C-5.9,173.9 -17.3,175.3 -20.4,173.3C-23.6,171.3 -21.1,166.0 -21.1,162.1C-21.0,158.2 -20.9,154.1 -20.3,149.7C-19.7,145.4 -18.2,140.2 -17.5,136.1C-16.7,132.0 -15.9,128.9 -15.8,125.0C-15.7,121.0 -16.6,116.1 -16.9,112.6C-17.2,109.1 -17.8,107.0 -17.6,103.9C-17.5,100.8 -15.9,97.4 -16.0,94.0C-16.2,90.6 -18.7,85.8 -18.6,83.6C-18.6,81.4 -17.6,81.5 -15.8,80.6C-13.9,79.7 -9.1,79.5 -7.4,78.4C-5.8,77.2 -6.2,75.4 -5.9,73.7C-5.7,71.9 -6.3,70.2 -5.9,68.0C-5.5,65.8 -5.1,61.8 -3.6,60.5C-2.0,59.3 2.0,59.3 3.6,60.5Z\" fill=\"FILL\" stroke=\"LINE\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/><circle cx=\"0\" cy=\"37.0\" r=\"6.1\" fill=\"FILL\" stroke=\"LINE\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"55.1\" rx=\"12.6\" ry=\"16.4\" fill=\"FILL\" stroke=\"LINE\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/></g>", "y": {"sh": 95.22479999999999, "wa": 136.1052, "hi": 162.12}}, "m": {"g": "<g><path d=\"M-26.8,64.1C-28.9,64.1 -33.0,65.5 -34.9,67.8C-36.8,70.1 -37.8,73.7 -38.4,77.9C-39.1,82.0 -38.5,86.2 -38.8,92.7C-39.1,99.1 -39.6,109.8 -40.3,116.7C-40.9,123.6 -42.3,127.6 -42.7,134.1C-43.0,140.6 -41.9,150.2 -42.3,155.9C-42.6,161.5 -45.0,164.3 -44.7,168.1C-44.5,172.0 -42.2,177.3 -40.9,179.1C-39.5,180.9 -37.9,180.7 -36.6,178.9C-35.4,177.2 -33.8,172.2 -33.4,168.4C-32.9,164.7 -34.7,162.1 -34.0,156.6C-33.4,151.2 -30.5,142.0 -29.4,135.6C-28.3,129.2 -28.5,125.1 -27.5,118.2C-26.6,111.3 -24.5,100.6 -23.6,94.1C-22.7,87.6 -22.2,83.0 -22.1,79.5C-22.0,76.0 -22.8,74.9 -22.9,73.0C-23.0,71.1 -22.0,69.6 -22.7,68.1C-23.4,66.6 -24.8,64.2 -26.8,64.1Z\" fill=\"FILL\" stroke=\"LINE\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/><path d=\"M-17.2,135.4C-20.9,137.8 -23.5,145.5 -24.8,151.5C-26.1,157.4 -25.5,163.8 -24.9,171.1C-24.3,178.4 -22.2,188.3 -21.3,195.2C-20.4,202.1 -19.5,206.5 -19.4,212.3C-19.3,218.0 -20.8,222.3 -20.4,229.7C-20.1,237.0 -17.8,249.2 -17.3,256.5C-16.8,263.9 -17.4,269.4 -17.6,273.7C-17.8,278.0 -20.3,280.7 -18.6,282.3C-16.9,283.9 -9.3,284.6 -7.4,283.3C-5.4,281.9 -7.0,278.6 -6.9,274.2C-6.7,269.7 -7.2,264.0 -6.6,256.6C-5.9,249.3 -3.7,237.3 -3.1,230.0C-2.5,222.6 -3.3,218.5 -2.9,212.6C-2.5,206.8 -1.5,201.9 -0.7,194.9C-0.0,187.9 0.9,177.8 1.3,170.8C1.8,163.8 2.5,158.6 1.8,153.0C1.2,147.4 0.8,139.9 -2.4,137.0C-5.6,134.0 -13.5,133.0 -17.2,135.4Z\" fill=\"FILL\" stroke=\"LINE\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/><path d=\"M22.7,68.1C22.0,69.6 23.0,71.1 22.9,73.0C22.8,74.9 22.0,76.0 22.1,79.5C22.2,83.0 22.7,87.6 23.6,94.1C24.5,100.6 26.6,111.3 27.5,118.2C28.5,125.1 28.3,129.2 29.4,135.6C30.5,142.0 33.4,151.2 34.0,156.6C34.7,162.1 32.9,164.7 33.4,168.4C33.8,172.2 35.4,177.2 36.6,178.9C37.9,180.7 39.5,180.9 40.9,179.1C42.2,177.3 44.5,172.0 44.7,168.1C45.0,164.3 42.6,161.5 42.3,155.9C41.9,150.2 43.0,140.6 42.7,134.1C42.3,127.6 40.9,123.6 40.3,116.7C39.6,109.8 39.1,99.1 38.8,92.7C38.5,86.2 39.1,82.0 38.4,77.9C37.8,73.7 36.8,70.1 34.9,67.8C33.0,65.5 28.9,64.1 26.8,64.1C24.8,64.2 23.4,66.6 22.7,68.1Z\" fill=\"FILL\" stroke=\"LINE\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/><path d=\"M2.4,137.0C-0.8,139.9 -1.2,147.4 -1.8,153.0C-2.5,158.6 -1.8,163.8 -1.3,170.8C-0.9,177.8 0.0,187.9 0.7,194.9C1.5,201.9 2.5,206.8 2.9,212.6C3.3,218.5 2.5,222.6 3.1,230.0C3.7,237.3 5.9,249.3 6.6,256.6C7.2,264.0 6.7,269.7 6.9,274.2C7.0,278.6 5.4,281.9 7.4,283.3C9.3,284.6 16.9,283.9 18.6,282.3C20.3,280.7 17.8,278.0 17.6,273.7C17.4,269.4 16.8,263.9 17.3,256.5C17.8,249.2 20.1,237.0 20.4,229.7C20.8,222.3 19.3,218.0 19.4,212.3C19.5,206.5 20.4,202.1 21.3,195.2C22.2,188.3 24.3,178.4 24.9,171.1C25.5,163.8 26.1,157.4 24.8,151.5C23.5,145.5 20.9,137.8 17.2,135.4C13.5,133.0 5.6,134.0 2.4,137.0Z\" fill=\"FILL\" stroke=\"LINE\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/><path d=\"M6.0,42.6C8.7,43.9 9.4,48.2 10.0,50.6C10.7,52.9 9.0,54.9 10.0,56.7C11.1,58.6 14.1,60.6 16.4,61.8C18.7,63.1 21.4,63.3 24.0,64.2C26.6,65.2 31.0,65.0 31.9,67.4C32.8,69.8 30.1,75.0 29.3,78.7C28.6,82.3 27.9,86.0 27.4,89.4C26.8,92.7 26.9,94.9 26.3,98.7C25.6,102.5 23.7,107.9 23.4,112.1C23.2,116.3 24.6,119.7 24.8,124.2C24.9,128.6 24.2,134.2 24.3,138.9C24.3,143.5 25.1,148.0 25.2,152.2C25.2,156.5 28.2,162.1 24.4,164.3C20.6,166.4 6.5,164.9 2.1,165.1C-2.3,165.2 2.3,165.2 -2.1,165.1C-6.5,164.9 -20.6,166.4 -24.4,164.3C-28.2,162.1 -25.2,156.5 -25.2,152.2C-25.1,148.0 -24.3,143.5 -24.3,138.9C-24.2,134.2 -24.9,128.6 -24.8,124.2C-24.6,119.7 -23.2,116.3 -23.4,112.1C-23.7,107.9 -25.6,102.5 -26.3,98.7C-26.9,94.9 -26.8,92.7 -27.4,89.4C-27.9,86.0 -28.6,82.3 -29.3,78.7C-30.1,75.0 -32.8,69.8 -31.9,67.4C-31.0,65.0 -26.6,65.2 -24.0,64.2C-21.4,63.3 -18.7,63.1 -16.4,61.8C-14.1,60.6 -11.1,58.6 -10.0,56.7C-9.0,54.9 -10.7,52.9 -10.0,50.6C-9.4,48.2 -8.7,43.9 -6.0,42.6C-3.3,41.2 3.3,41.2 6.0,42.6Z\" fill=\"FILL\" stroke=\"LINE\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"36.7\" rx=\"11.9\" ry=\"17.7\" fill=\"FILL\" stroke=\"LINE\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/></g>", "y": {"sh": 80.00959999999998, "wa": 124.15040000000002, "hi": 152.24}}};
P.mf=function(h){panelOf(h,440,318,function(s,v){var wrong=v.b==='same',own=v.b==='own',ov=v.ov,K=1.52;
  function raw(k,fill,sw){return BODY[k].g.replace(/^<g>|<\/g>$/g,'').replace(/ stroke="LINE" stroke-width="[^"]*"/g,sw?' stroke="'+fill+'" stroke-width="'+sw+'"':'').replace(/FILL/g,fill);}
  function one(k,cx,fill,line,sc){var g=el('g',{transform:'translate('+cx+' '+BASE+') scale('+sc*Z+') translate(0 -286)'},s);g.innerHTML=(line===fill?'':raw(k,line,2.2))+raw(k,fill,0);return g;}
  var Z=1.72,BASE=512,kf=wrong?'m':own?'s':'f',fs=ov&&!wrong?176/163:1,a=v.c?'#2b3038':'#dfe5f2',al=v.c?a:'#4a5368',b=v.c?'#2b3038':'#46527f',bl=v.c?b:'#1a2040',xf=ov?220:112,xm=ov?220:326;
  if(ov){one('m',xm,'#46527f','#46527f',1);one(kf,xf,'#f08a3c','#f08a3c',fs);var cp=el('clipPath',{id:'mfclip',transform:'translate('+xf+' '+BASE+') scale('+fs*Z+') translate(0 -286)'},s);cp.innerHTML=raw(kf,'#000',0);var gg=el('g',{'clip-path':'url(#mfclip)'},s);gg.innerHTML='<g transform="translate('+xm+' '+BASE+') scale('+Z+') translate(0 -286)">'+raw('m','#dcdfe5',0)+'</g>';}
  else{one(kf,xf,a,al,fs);one('m',xm,b,bl,1);}
  var N={s:{sh:33.5,wa:23,hi:29.2},f:{sh:45,wa:30,hi:35.4},m:{sh:51,wa:32.6,hi:34.6}};
  if(v.w)[[kf,xf,fs],['m',xm,1]].forEach(function(q,i){if(ov&&i)return;['sh','wa','hi'].forEach(function(z){var y=BASE-(286-BODY[q[0]].y[z])*q[2]*Z,w=N[q[0]][z]*K*Z*q[2]/2;ln(s,q[1]-w,y,q[1]+w,y,{stroke:'#fff',w:6});ln(s,q[1]-w,y,q[1]+w,y,{stroke:BC.guide,w:3});});});
  lab(s,ov?80:xf,18,ov?wrong||own?'Orange: Sia only':'Orange: women only':wrong||own?'Sia\'s position':'Women\'s average',{size:14});lab(s,ov?362:xm,18,ov?wrong||own?'Navy: X2 only':'Navy: men only':wrong||own?'X2':'Men\'s average',{size:14});
  var r=function(k){return 'Shoulder '+f2(N[k].sh,1)+' · waist '+f2(N[k].wa,1)+' · hip '+f2(N[k].hi,1)+'cm → shoulders are <b>'+f2(N[k].sh/N[k].hi,2)+'times the hips</b>';};
  return (wrong?'Sia\'s position: ':own?'Sia: ':'Women\'s average: ')+r(kf)+'<br>'+(wrong||own?'X2: ':'Men\'s average: ')+r('m')+'<br>'+verdict(own,wrong?(v.c||ov?'Remove the color and it\'s the same person. It\'s the same body with only the paint changed.':'They look different, but that may be the color. Try removing the color.'):own?(v.c?'Even without color, you can see who it is. It\'s distinct, and it still looks like Sia.':ov?'Overlaid at the same height. Sia\'s shoulders come inside X2\'s, and the navy sits on the shoulders and arms.':'This is the width measured from Sia\'s own sheet. Remove the color to check.'):(v.c?'Men and women can be told apart. But are these broad shoulders Sia\'s?':ov?'Overlaid at the same height. The men have broader shoulders and the women have broader hips. But this isn\'t Sia\'s body.':'Men and women can be told apart, but this is an average body. It is not Sia. Pick the third picture.'));});};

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
  return 'Distance between the two hands <b>'+f2(g,0)+'cm</b> · fingers '+(v.c?'Curled':'Spread')+'<br>'+verdict(ok,!v.c?'The hand floats off the arm. It\'s not holding it; it\'s a hand resting beside it.':g<18?'Both hands are bunched in one place. The arm spins like a top and slips out.':'Gripping two separate points, near the wrist and near the elbow, keeps the arm from slipping out.');});};
/* 5-2 앞뒤 차례 */
P.p5_2=function(h){panelOf(h,440,300,function(s,v){var H=37,D=hold(s,H),pl=v.g?'#d7dbe4':null;floorB(s);
  var q=D('x2',{dir:-1,px:262,py:172,lean:-16,sw:.7,ff:[214,GY-7],rf:[330,GY-7],fh:[118,112],rh:[330,140]}),p=D('sia',{dir:-1,px:206,py:196,lean:-20,sw:.5,ff:[140,GY-7],rf:[250,GY-7],fh:[134,104],rh:[158,112],hf:26});
  if(v.g)s.setAttribute('style','filter:grayscale(1)');else s.removeAttribute('style');
  if(v.o==='arm')limbOver(s,q,q.F+'a',true,v.r);
  if(v.o==='arm'){limbOver(s,p,p.F+'a',false,v.r);}
  var ok=v.o==='arm'&&v.r;
  return 'From the front: <b>'+(v.o==='arm'?'Sia\'s hand → X2\'s arm → Sia\'s shoulder → X2\'s body':'Sia\'s body → X2\'s arm and body')+'</b><br>'+verdict(ok,v.o!=='arm'?'X2\'s arm has disappeared behind Sia. He isn\'t thrown; he just stands in front.':v.r?'Each overlapping spot has a white outline, so you can see whose arm is whose right away.':'The order is right, but the overlapping lines are stuck together. Turn on the white outline.');});};
/* 5-3 합친 무게중심 */
P.p5_3=function(h){panelOf(h,440,300,function(s,v){var H=34,D=hold(s,H),px=214,gap=v.g/CM*H/2,sh=v.x/CM*H;floorB(s);
  var lean=v.l,ch=[px+Math.sin(rad(lean))*70,192-Math.cos(rad(lean))*70],cx=md([px,192],ch,.62)[0]+sh,cy=md([px,192],ch,.62)[1]-30;
  var q=fighter(s,{who:'x2',H:H,x:cx-36,y:cy+4,lean:84,curve:.22,head:14,sw:.42,hw:.3,ll:[-70,-58],rl:[-62,-84],la:[24,10],ra:[14,30],look:1.6,face:'surprise',back:['la']});
  var p=D('sia',{dir:1,px:px,py:192,lean:lean,sw:.56,ff:[px+gap,GY-7],rf:[px-gap,GY-7],fh:[cx+46,cy+34],rh:[cx-20,cy+16],hf:-10});
  var m=(55*p.com[0]+70*q.com[0])/125,y=(55*p.com[1]+70*q.com[1])/125,l=px-gap-H*.2,r=px+gap+H*.4,ok=m>l&&m<r,mg=Math.min(m-l,r-m)/H*CM;
  [[p.com,'#7f8aa0'],[q.com,'#26306b']].forEach(function(z){el('circle',{cx:z[0][0],cy:z[0][1],r:5,fill:z[1],stroke:'#fff','stroke-width':2},s);});
  ln(s,m,y,m,GY,{stroke:ok?C.green:C.red,w:3,dash:'6 5'});el('circle',{cx:m,cy:y,r:9,fill:C.orange,stroke:'#fff','stroke-width':3},s);ln(s,l,GY+5,r,GY+5,{stroke:C.teal,w:5});
  if(v.m){mus(s,p,p.F+'l',0,.15,.85,.13,0);mus(s,p,p.R+'l',0,.15,.85,.13,0);}
  return 'Orange dot is the combined center of gravity (Sia 55 kg, X2 70 kg) · room left before it passes the outside of the foot <b>'+(ok?f2(mg,0)+'cm':'None')+'</b><br>'+verdict(ok&&mg>=8,ok?(mg>=8?'The weight of both people falls between Sia\'s two feet. She can hold.':'It\'s borderline. Spread the feet wider or move X2 toward the middle.'):'The weight has gone outside the feet. They both fall over.');});};

/* 6-1 쥐는 손 */
P.p6_1=function(h){panelOf(h,440,300,function(s,v){var L=v.w==='x2'?19.5:17.5,d=v.d,k=15,R=d/2*k,cx=220,cy=150,c=v.w==='x2'?XD:XL,reach=L*.95,per=Math.PI*d,r=reach/per,th=Math.min(reach/(d/2+.8),2*Math.PI*1.25),w=1.5*k;
  /* 손바닥은 오른쪽, 손가락은 위로 돌아 감는다 */
  var P0=function(a,rr){return [cx+Math.cos(a)*rr,cy-Math.sin(a)*rr];};
  el('rect',{x:cx+R-2,y:cy-26,width:120,height:58,rx:26,fill:c.body,stroke:c.dark,'stroke-width':2.4},s);
  var fin='',n=40,e=th*.72,i,q;for(i=0;i<=n;i++){q=P0(-.15+e*i/n,R+w/2+ (i/n>1?0:0));fin+=(i?' L':'M')+P2(q[0],q[1]);}
  var tm='',e2=th*.4;for(i=0;i<=n;i++){q=P0(.15-e2*i/n,R+w/2+(e+e2>2*Math.PI?w*.9*Math.min(1,i/n*2):0));tm+=(i?' L':'M')+P2(q[0],q[1]);}
  [[tm,1.15],[fin,1]].forEach(function(z){el('path',{d:z[0],fill:'none',stroke:c.dark,'stroke-width':w*z[1]+4.5,'stroke-linecap':'round'},s);el('path',{d:z[0],fill:'none',stroke:c.body,'stroke-width':w*z[1],'stroke-linecap':'round'},s);});
  el('circle',{cx:cx,cy:cy,r:R,fill:'#d79a4c',stroke:'#6b4a20','stroke-width':2.6},s);[.7,.4].forEach(function(z){el('circle',{cx:cx,cy:cy,r:R*z,fill:'none',stroke:'#b57a33','stroke-width':1.3},s);});
  lab(s,cx,28,'Hand seen from the cut face of the staff',{size:14});
  var ok=r>=.75&&r<=1.35;
  return 'Staff circumference 3.14 × '+f2(d,1)+' = <b>'+f2(per,1)+'cm</b> · length of the gripping hand '+f2(reach,1)+'cm → <b>'+f2(r*100,0)+'%</b> wrapped<br>'+verdict(ok,r>1.35?'The staff is so thin that the fingers overlap and leave extra. It looks like a hand holding a pencil.':r>=1?'The thumb overlaps the fingers. It\'s a tight grip.':r>=.75?'The thumb falls just short of the fingers. It\'s a natural grip on a thick staff.':'The hand wraps only halfway. It\'s too thick to swing hard. Have them grip it with both hands, or shorten the staff.');});};
/* 6-2 무게는 허리에 */
P.p6_2=function(h){panelOf(h,440,300,function(s,v){var H=36,D=hold(s,H),px0=158,hb=v.b/CM*H,px=px0-hb,kg=v.w,ff=[px0+42,GY-7],rf=[px0-52,GY-7],lean=6+v.b*.35;floorB(s);
  var ch=[px+Math.sin(rad(lean))*74,192-Math.cos(rad(lean))*74],hd=[ch[0]+72,ch[1]+44],tip=[hd[0]+72,hd[1]+34],rr=8+Math.sqrt(kg)*8;
  var p=D('moa',{dir:1,px:px,py:192-Math.max(0,6-v.b*.2),lean:lean,sw:.46,ff:ff,rf:rf,fh:hd,rh:[hd[0]-20,hd[1]-9],hf:-16,face:kg>5?'anger':'calm'});
  stick(s,[hd[0]-26,hd[1]-12],tip,5);var g=el('g',{transform:'translate('+tip[0]+' '+tip[1]+') rotate(25)'},s);el('rect',{x:-rr*.7,y:-rr,width:rr*1.4,height:rr*2,rx:5,fill:'#c98a3e',stroke:'#6b4a20','stroke-width':2.4},g);[-.55,.55].forEach(function(z){el('line',{x1:-rr*.7,x2:rr*.7,y1:rr*z,y2:rr*z,stroke:'#7a5428','stroke-width':4},g);});
  var m=(55*p.com[0]+kg*tip[0])/(55+kg),l=rf[0]-H*.2,r=ff[0]+H*.4,mid=(l+r)/2,off=(m-mid)/H*CM,ok=Math.abs(off)<=7;
  ln(s,m,p.com[1],m,GY,{stroke:ok?C.green:C.red,w:3,dash:'6 5'});el('circle',{cx:m,cy:p.com[1],r:8,fill:C.orange,stroke:'#fff','stroke-width':3},s);ln(s,l,GY+5,r,GY+5,{stroke:C.teal,w:5});
  if(v.m){musT(s,p,md(p.pel,p.ch,.1),md(p.pel,p.ch,.75),.13);mus(s,p,p.F+'a',1,.05,.6,.08,0);}
  return 'Moa 55 kg + weapon '+f2(kg,1)+'kg · the combined center of gravity is <b>'+(Math.abs(off)<1?'almost 0':f2(Math.abs(off),0)+'cm '+(off>0?'in front':'behind'))+'</b><br>'+verdict(ok,ok?(kg>=5?'The weapon looks heavy, so the waist is pulled back by that much.':'With a light weapon, the waist barely needs to pull back.'):off>0?'She\'s pulled forward by the weapon. Pull the waist back further.':'The waist is pulled back too much. This pose is excessive for this weight.');});};
/* 6-3 긴 무기 */
P.p6_3=function(h){panelOf(h,440,300,function(s,v){var H=36,D=hold(s,H),a=v.a;floorB(s);
  D('moa',{dir:1,px:70,py:178,lean:-14,sw:.5,ff:[104,GY-7],rf:[30,GY-7]});
  var o={dir:-1,px:326,py:182,lean:-16,sw:.72,ff:[270,GY-7],rf:[388,GY-7],fh:[216,112]},p0=fpts({H:H,x:326,y:182,lean:-16,sw:.72,hw:.34,sh:0,hp:0,head:0,la:[0,0],ra:[0,0],ll:[0,0],rl:[0,0]}),sh=p0.sL,f=[216,112],arm=dega(sh,f),dv=arm+a,u=[Math.sin(rad(dv)),Math.cos(rad(dv))],tip=[f[0]+u[0]*92,f[1]+u[1]*92],bk=[f[0]-u[0]*112,f[1]-u[1]*112];
  o.rh=[f[0]-u[0]*96,f[1]-u[1]*96];var q=D('x2',o);stick(s,bk,tip,5);el('circle',{cx:tip[0],cy:tip[1],r:11,fill:'#f2e6d6',stroke:'#8a7a63','stroke-width':2},s);limbOver(s,q,q.F+'a',true,false);
  ln(s,sh[0],sh[1],f[0]+(f[0]-sh[0]),f[1]+(f[1]-sh[1]),{stroke:C.orange,w:2.4,dash:'5 5'});
  if(v.m){mus(s,q,q.R+'l',0,.15,.85,.13,0);}
  var k=Math.cos(rad(a))*100,ok=Math.abs(a)<=10;
  return 'Angle between the arm and the staff <b>'+f2(Math.abs(a),0)+'°</b> · force carried forward <b>'+f2(k,0)+'%</b><br>'+verdict(ok,ok?'The back foot, shoulder, arm, and staff line up in one line.':Math.abs(a)>=25?'The staff floats apart from the arm. It\'s a picture of holding it, not thrusting with it.':'It\'s slightly off. Align it with the orange dotted line.');});};

/* 7-1 지나간 길 */
function arm71(t){return lerp(212,78,t);}
P.p7_1=function(h){panelOf(h,440,300,function(s,v){var H=36,D=hold(s,H),t=v.t/100,S0=[150,106],R=112,at=function(u){return pol(S0,R,arm71(u));};floorB(s);
  var q=D('x2',{dir:-1,px:322,py:176,ff:[282,GY-7],rf:[364,GY-7],fh:[257,96],rh:[271,140]});stick(s,[250,52],[275,176],5);
  var a=arm71(t),n=26,l=v.l/100,i,pt=[],t0=Math.max(0,t-l);
  if(v.f==='path'){for(i=0;i<n;i++){var u0=lerp(t0,t,i/n),u1=lerp(t0,t,(i+1)/n),A=at(u0),B=at(u1);ln(s,A[0],A[1],B[0],B[1],{stroke:'#58b4e8',w:1+13*(i/n),op:.75});}}
  else{[[-20,-60],[14,-74],[46,-66],[-50,-30]].forEach(function(z){var e=at(t);ln(s,e[0]+z[0],e[1]+z[1],e[0]+z[0]*1.9-10,e[1]+z[1]*1.8,{stroke:'#58b4e8',w:4});});}
  var e=at(t),hand=pol(S0,R-42,a);D('haru',{dir:1,px:126,py:180,lean:lerp(-6,12,t),sw:.44,ff:[166,GY-7],rf:[76,GY-7],fh:hand,hf:lerp(20,-40,t)});stick(s,pol(S0,R-40,a),e,6);
  var arc=(t-t0)*134*Math.PI/180*R/H*CM,ok=v.f==='path'&&arc>=25;
  return 'Path covered by the afterimage <b>'+f2(v.f==='path'?arc:0,0)+'cm</b> · '+(v.f==='path'?'Follows the path the blade passed':'Straight lines unrelated to the path')+'<br>'+verdict(ok,v.f!=='path'?'Many lines, but it\'s impossible to tell where they came from or where they went.':arc<25?'The afterimage is short, so it looks almost stopped. Advance the motion further or lengthen the afterimage.':'A line that starts thin and ends thick shows the path of the blade\'s tip.');});};
/* 7-2 불꽃 */
P.p7_2=function(h){panelOf(h,440,300,function(s,v){var H=36,D=hold(s,H),K=[214,108],c=[K[0]+v.o/CM*H,K[1]-v.o*.5/CM*H];floorB(s);
  D('haru',{dir:1,px:98,py:178,lean:10,sw:.44,ff:[142,GY-7],rf:[50,GY-7],fh:[178,108],hf:-30});stick(s,[176,109],K,6);
  D('x2',{dir:-1,px:338,py:178,lean:-6,ff:[296,GY-7],rf:[384,GY-7],fh:[272,120],rh:[330,136]});stick(s,[346,142],[226,109],5);el('circle',{cx:224,cy:108,r:9,fill:'#f2e6d6',stroke:'#8a7a63','stroke-width':2},s);
  var r=rng(7),i;for(i=0;i<v.n;i++){var a=r()*360,d0=10+r()*8,L=(14+r()*44)*(v.n/60+.6),p0=pol(c,d0,a),p1=pol(c,d0+L,a);ln(s,p0[0],p0[1],p1[0],p1[1],{stroke:i%3?'#f08a3c':'#ffc34d',w:1.4+r()*2.2});}
  el('circle',{cx:c[0],cy:c[1],r:9,fill:'#fff3c4',stroke:'#ffb53d','stroke-width':3},s);
  var ok=Math.abs(v.o)<=4&&v.n>=20;
  return 'Between the center of the spark and the point of contact <b>'+f2(Math.abs(v.o)*1.12,0)+'cm</b> · spark '+v.n+'lines<br>'+verdict(ok,Math.abs(v.o)>4?'The sparks burst apart from where it touched. It looks like firecrackers went off behind.':v.n<20?'The place is right, but there are few sparks, so it looks like a light brush.':'Sparks spread from the point of contact. The eye goes straight there.');});};
/* 7-3 몸에 비치는 빛 */
P.p7_3=function(h){panelOf(h,440,300,function(s,v){var H=36,D=hold(s,H),K=[lerp(150,290,v.x/100),108];el('rect',{x:0,y:0,width:440,height:300,fill:'#1d2740',rx:8},s);ln(s,8,GY,432,GY,{stroke:'#4c5a7a',w:2});
  var A=D('haru',{dir:1,px:88,py:178,lean:10,sw:.44,ff:[132,GY-7],rf:[40,GY-7],fh:[168,108],hf:-30}),B=D('x2',{dir:-1,px:352,py:178,lean:-6,ff:[310,GY-7],rf:[398,GY-7],fh:[284,120],rh:[344,136]});
  function lit(p){var S1=[];['la','ra','ll','rl'].forEach(function(k){S1.push([p[k][0],p[k][1],k[1]==='l'?.15:.09],[p[k][1],p[k][2],k[1]==='l'?.1:.07]);});S1.push([p.pel,p.ch,.3]);S1.push([[p.hd[0],p.hd[1]+H*.3],[p.hd[0],p.hd[1]-H*.3],.3]);
    S1.forEach(function(z){var m=md(z[0],z[1],.5),d=dist(m,K),t=dega(z[0],z[1])+90,n=pol([0,0],1,t),sd=(K[0]-m[0])*n[0]+(K[1]-m[1])*n[1]>0?1:-1,al=Math.min(.95,Math.pow(82/d,2)*(v.on?1:0));if(al<.04)return;var o=H*z[2]*sd,q=function(a){return [a[0]+n[0]*o,a[1]+n[1]*o];};el('path',{d:sleeve([q(z[0]),q(m),q(z[1])],[H*.03,H*.07+H*z[2]*.18,H*.03]),fill:'#ff9b3d',opacity:al},s);});}
  lit(A);lit(B);el('circle',{cx:K[0],cy:K[1],r:26,fill:'#ff9b3d',opacity:.25},s);el('circle',{cx:K[0],cy:K[1],r:10,fill:'#fff3c4'},s);
  var da=dist(A.ch,K)/H*CM,db=dist(B.ch,K)/H*CM,ra=Math.pow(db/da,2);
  return 'to Haru '+f2(da,0)+'cm, to X2 '+f2(db,0)+'cm → '+(ra>=1?'Haru is':'X2 is')+' <b>'+f2(ra>=1?ra:1/ra,1)+'×</b> brighter<br>'+verdict(v.on,v.on?'Only the side facing the sparks is bright. If you move the sparks, the bright side changes too.':'The sparks are bright, but the body is unchanged. It looks like a spark picture pasted on separately.');});};

/* 8-1 먼지와 바람 */
P.p8_1=function(h){panelOf(h,440,300,function(s,v){var H=36,D=hold(s,H),r=rng(3),i,sum=0,w=v.w/100;floorB(s);
  for(i=0;i<46;i++){var x=150+r()*270,y=GY-6-Math.pow(r(),1.6)*150*(.35+w*.65),a=(r()-.5)*2*v.s,L=6+w*26*(.5+r()*.5),dx=Math.cos(rad(a))*L,dy=-Math.sin(rad(a))*L-L*.18;sum+=Math.cos(rad(a));ln(s,x,y,x+dx,y+dy,{stroke:i%5?'#c9b79a':'#8f7a52',w:i%5?2:3.4});}
  D('sia',{dir:1,px:92,py:180,lean:-16,sw:.5,ff:[204,262],rf:[62,GY-7],hf:20+w*62,hl:2.6});
  D('x2',{dir:-1,px:332,py:150,lean:10,ff:[286,214],rf:[352,222],fh:[270,104],rh:[388,96],face:'surprise'});
  var k=sum/46*100,ok=k>=85&&v.w>=30;
  return 'Degree to which the directions converge <b>'+f2(k,0)+'%</b> (100 if all in one direction)<br>'+verdict(ok,k<85?'The dust flies every which way, so you can\'t see where the force went.':v.w<30?'The direction is right, but the wind is weak, so it reads as a light brush of a kick.':'Dust and hair flow with the direction the foot went. The direction of the kick shows in the background too.');});};
/* 8-2 갈라진 바닥 */
P.p8_2=function(h){panelOf(h,440,300,function(s,v){var H=36,D=hold(s,H),X=300+v.o/CM*H,Y=GY-10,r=rng(11),i,j;el('path',{d:'M8 236 L432 236 L432 296 L8 296Z',fill:'#eef1f5'},s);[250,268].forEach(function(y){ln(s,8,y,432,y,{stroke:'#d5dbe3',w:1.4});});
  var W0=v.t/100;for(i=0;i<16;i++){var a=i/16*360+r()*14,p0=[X,Y],R=0,N=5,len=(52+r()*46);for(j=0;j<N;j++){var R1=R+len/N,q=[X+Math.sin(rad(a+(r()-.5)*26))*R1,Y+Math.cos(rad(a+(r()-.5)*26))*R1*.3];ln(s,p0[0],p0[1],clamp(q[0],4,436),q[1],{stroke:'#4b5563',w:lerp(2.6,Math.max(.6,5.2*(1-j/N)),W0)});p0=[clamp(q[0],4,436),q[1]];R=R1;}}
  [.45,.8].forEach(function(z){el('ellipse',{cx:X,cy:Y,rx:74*z,ry:22*z,fill:'none',stroke:'#4b5563','stroke-width':lerp(2.4,3.4-z*2.6,W0)},s);});
  D('sia',{dir:1,px:88,py:184,lean:-12,ff:[128,GY-7],rf:[44,GY-7],fh:[126,86],hf:-40});
  D('x2',{dir:-1,px:300,py:222,lean:-26,sw:.66,ff:[256,GY-7],rf:[346,GY-7],fh:[262,GY-12],rh:[352,170],kn:1});
  var ok=Math.abs(v.o)<=10&&v.t>=60;
  return 'Between the center of the mark and X2 <b>'+f2(Math.abs(v.o),0)+'cm</b> · difference in thickness '+v.t+'%<br>'+verdict(ok,Math.abs(v.o)>10?'It looks as if something fell somewhere other than X2.':v.t<60?'The place is right, but the even thickness makes it look like a floor pattern.':'Thick in the middle and thinner farther out. X2\'s weight has been left on the floor.');});};
/* 8-3 카메라 높이 */
P.p8_3=function(h){panelOf(h,440,300,function(s,v){var c=v.c,D0=v.d*100,k=226/176/(D0/250),hz=GY-c*k;
  var cp=el('clipPath',{id:'cp83'},s);el('rect',{x:6,y:6,width:428,height:288,rx:6},cp);var g=el('g',{'clip-path':'url(#cp83)'},s);
  el('rect',{x:6,y:6,width:428,height:288,fill:'#f3f8fd'},g);el('rect',{x:6,y:hz,width:428,height:300,fill:'#e9e2d3'},g);
  var H2=176*k/7.1,H1=163*k/7.1;
  fighter(g,{who:'x2',H:H2,x:306,y:GY-3.42*H2,lean:0,sw:.92,hw:.38,ll:[-14,-10],rl:[14,10],la:[-24,-10],ra:[24,10],look:-1,face:'calm'});
  fighter(g,{who:'sia',light:true,H:H1,x:120,y:GY-3.3*H1,lean:4,sw:.6,hw:.36,ll:[-20,-10],rl:[18,14],la:[-14,130],ra:[30,130],look:1.4,face:'calm',side:1});
  ln(s,8,hz,432,hz,{stroke:C.orange,w:2.6,dash:'8 5'});lab(s,214,Math.max(22,hz-8),'Horizon',{size:14});
  var df=Math.hypot(D0,c),dh=Math.hypot(D0,176-c),ok=c<=45;
  return 'Camera height '+c+'cm = the horizon passes through <b>'+c+'cm height</b><br>From the camera to X2\'s feet '+f2(df,0)+'cm, to his head '+f2(dh,0)+'cm<br>'+verdict(ok,ok?'The horizon sits below the knees, so X2 stands tall against the sky.':c<=110?'A camera at about waist height. It feels like a normal face-to-face.':'An eye-level camera. X2\'s head is near the horizon, so he doesn\'t look big.');});};

/* 9-1 앞뒤 크기 */
P.p9_1=function(h){panelOf(h,440,300,function(s,v){var hz=100,a=v.a,b=v.b,T=[['moa',a,118,1,163],['x2',b,322,-1,176]];ln(s,8,hz,432,hz,{stroke:'#d5dbe3',w:2});if(a<b)T.reverse();
  T.forEach(function(t){var H=t[4]/7.1/22.9*46/t[1],y=hz+110/22.9*46/t[1]*.98,q={who:t[0],light:t[0]!=='x2',H:H,x:t[2],y:y-3.05*H,lean:t[3]*4,sw:.62,hw:.36,look:t[3]*1.6,face:'calm',hf:-8,hl:2.3,side:t[3]};if(t[3]>0){q.ll=[-34,-22];q.rl=[36,8];q.la=[10,150];q.ra=[74,96];}else{q.rl=[34,22];q.ll=[-36,-8];q.ra=[-10,-150];q.la=[-74,-96];}fighter(s,q);});
  var r=(1/a*163)/(1/b*176),ok=r>=1.5||r<=1/1.5;
  return 'to Moa '+f2(a,1)+'m, to X2 '+f2(b,1)+'m → in the picture Moa\'s height is <b>'+f2(r,1)+'times X2\'s</b><br>'+verdict(ok,ok?(r>1?'Moa looms large. Moa is the protagonist of this scene.':'X2 looms large. This is a scene where Moa is pressed.'):'The two are about the same size, so it\'s unclear who is ahead.');});};
/* 9-2 덩치 대비 */
P.p9_2=function(h){panelOf(h,440,300,function(s,v){var H=36,D=hold(s,H),k=v.k/100,w=v.w/100;floorB(s);
  var p=D('haru',{dir:1,px:120-k*6,py:168+k*42,lean:4+k*20,sw:.56,ff:[142+k*26,GY-7],rf:[100-k*34,GY-7]}),q=D('x2',{dir:-1,px:316,py:166+w*8,lean:-2,sw:.62+w*.34,ff:[300-w*36,GY-7],rf:[334+w*42,GY-7],fh:[282-w*16,104-w*4],rh:[330+w*26,108]});
  var ha=(GY-(p.hd[1]-H*.55))/H*CM,hb=(GY-(q.hd[1]-H*.7))/H*CM,d=hb-ha,wa=(p[p.F+'l'][2][0]-p[p.R+'l'][2][0])/H*CM,wb=Math.abs(q[q.R+'l'][2][0]-q[q.F+'l'][2][0])/H*CM,ok=d>=22&&wb>=55;
  ln(s,24,GY-ha/CM*H,200,GY-ha/CM*H,{stroke:C.orange,w:2.4,dash:'6 5'});ln(s,236,GY-hb/CM*H,424,GY-hb/CM*H,{stroke:C.blue,w:2.4,dash:'6 5'});
  return 'Difference in head height <b>'+f2(d,0)+'cm</b> · Haru\'s foot width '+f2(wa,0)+'cm, X2 <b>'+f2(wb,0)+'cm</b><br>'+verdict(ok,ok?'Haru looks like a low spring and X2 like a wide wall. Each makes the other stand out.':d<22?'Their heights are close, so the difference in build blurs. Try lowering Haru.':'X2 stands narrowly. Spread his feet and shoulders wider.');});};
/* 9-3 앞줄과 뒷줄 */
P.p9_3=function(h){panelOf(h,440,300,function(s,v){var z=v.z/100,op=1-v.f/100,H=34*z,by=lerp(214,GY-7,z);floorB(s);
  function duo(L,R,x,x2){var g=el('g',{opacity:op},s);[[L,x,1],[R,x2,-1]].forEach(function(t){var dk=t[0][0]==='x',q={who:t[0],light:!dk,H:H,x:t[1],y:by-3.05*H,lean:t[2]*6,sw:.5,hw:.34,look:t[2]*1.5,face:'calm',hf:-6*t[2],hl:2,side:t[2]};if(t[2]>0){q.ll=[-28,-20];q.rl=[30,8];q.la=[20,140];q.ra=[40,140];}else{q.rl=[28,20];q.ll=[-30,-8];q.ra=[-20,-140];q.la=[-40,-140];}fighter(g,q);});}
  duo('sia','x1',46,46+58*Math.max(.8,z));duo('moa','teacher',394-58*Math.max(.8,z),394);
  var D=hold(s,40);D('haru',{dir:1,px:176,py:158,lean:12,sw:.44,ff:[214,222],rf:[126,272],fh:[248,92],hf:-48,face:'anger'});D('x2',{dir:-1,px:300,py:174,lean:8,ff:[262,GY-7],rf:[346,GY-7],fh:[258,92],rh:[280,84]});
  var ok=v.z<=70&&v.f>=30;
  return 'Size of the back row relative to the front row <b>'+f2(z*34/40*100,0)+'%</b> · line darkness <b>'+f2(op*100,0)+'%</b><br>'+verdict(ok,ok?'All six are visible, yet the eye goes to Haru first.':v.z>70?'They\'re all about the same size, so all six come into view at once. Make the back row smaller.':'The size has shrunk, but the back row is still dark and catches the eye. Make it fainter.');});};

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
  lab(s,36,290,'Women',{size:14});lab(s,244,290,'Men',{size:14});
  var same=v.b==='same',ok=!same&&pr>=5.5&&pr<=8.5;
  return (same?'The two people\'s side profiles are the same.':'The woman\'s chest sits <b>'+f2(pr,1)+'cm</b> in front of the rib just below (as a share of head height '+f2(pr/22.5*100,0)+'%)')+'<br>'+verdict(ok,same?'Only the color differs and the side profiles are identical. This is a problem that came from the side-view picture.':ok?'Even with the color removed, women and men are still told apart right away.':pr<5.5?'It still looks flat and could be confused with a man\'s side profile. Push it a little further forward.':'It\'s a real size, but for the family in this chapter it\'s too big. We set it at 6–8 cm.');});};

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
  lab(s,110,22,'Position from above',{size:13});el('path',{d:'M'+P2(8,cy)+' A102,102 0 0 0 '+P2(212,cy)+' Z',fill:'#dff3e4'},s);ln(s,6,cy,214,cy,{stroke:C.red,w:2.6,dash:'8 6'});
  [[cx-44,'Moa',XL.body,XL.dark],[cx+44,'X2',XD.body,XD.dark]].forEach(function(z){el('circle',{cx:z[0],cy:cy,r:13,fill:z[2],stroke:z[3],'stroke-width':2.4},s);lab(s,z[0],cy-20,z[1],{size:12.5});});
  function cam(an,col,t){var x=cx+Math.sin(rad(an))*R,y=cy+Math.cos(rad(an))*R;ln(s,x,y,cx,cy,{stroke:col,w:1.6,dash:'3 5',op:.7});el('circle',{cx:x,cy:y,r:13,fill:col,stroke:'#fff','stroke-width':2.4},s);lab(s,x,y+5,t,{size:13,fill:'#fff'});}
  cam(0,C.blue,'1');cam(Math.abs(a)<9?9:a,C.orange,'2');lab(s,110,284,'If it\'s on the green side, left and right are kept',{size:12,fill:C.green});
  lab(s,332,22,'First scene · Camera 1',{size:12.5,fill:C.blue});duoPose(frame(s,232,30,200,125,'-110 -70 660 412'),'far');
  lab(s,332,180,'Second scene · Camera 2',{size:12.5,fill:C.orange});var g=frame(s,232,188,200,125,'-110 -70 660 412'),A=Math.abs(a),face=A>78&&A<102;
  ln(g,-300,GY,800,GY,{stroke:'#b9c3cf',w:2.4});
  /* 카메라에 가까운 사람을 나중에 크게 그린다. a>0이면 X2 쪽에서 본다 */
  var L=[['moa',-1],['x2',1]].map(function(z){var de=1/(1-z[1]*n*.34);return {w:z[0],x:220+z[1]*c*120,k:de,d:c>=0?-z[1]:z[1]};}).sort(function(p,q){return p.k-q.k;});
  L.forEach(function(z){var q=el('g',{transform:'translate('+z.x.toFixed(1)+' '+GY+') scale('+(z.k*.92).toFixed(3)+')'},g),D=hold(q,36);D(z.w,{dir:z.d,px:0,py:-110,lean:4,ff:[z.d*44,-7],rf:[-z.d*42,-7]});});
  var ok=A<=78;return 'Camera 2 is moved <b>'+f2(A,0)+'°</b> from Camera 1<br>'+verdict(ok,ok?'Moa still looks from left to right. The two scenes connect.':face?'On the line connecting the two people. One person blocks the other, so left and right disappear.':'The line has been crossed. Moa looks from right to left, so it reads as if they swapped places.');});};
/* 10-2 끊기지 않는 동작 */
P.p10_2=function(h){panelOf(h,440,250,function(s,v){var t=v.t/100;lab(s,110,22,'First scene · the moment of contact',{size:13});duoPose(frame(s,6,32,208,170,'10 20 420 343'),'hit',0);
  lab(s,330,22,'Second scene · '+f2(t,2)+'seconds later',{size:13,fill:C.orange});var g=frame(s,226,32,208,170,'10 20 420 343'),x0=342,x1=342+slideAt(t)/CM*100*36;duoPose(g,'hit',t);if(t>0)ln(g,x0,GY+9,x1,GY+9,{stroke:C.orange,w:6});
  ln(s,20,226,420,226,{stroke:'#c9d3df',w:6});ln(s,20+400*.1/2,226,20+400*.5/2,226,{stroke:C.green,w:6});el('circle',{cx:20+200*t,cy:226,r:7,fill:C.orange,stroke:'#fff','stroke-width':2},s);
  var ok=t>=.1&&t<=.5;return 'Distance X2 was pushed <b>'+f2(slideAt(t)*100,0)+'cm</b> (orange line)<br>'+verdict(ok,t<.1?'The two scenes are nearly the same. One picture is enough.':ok?'The body and hair are still moving. The eye moves on to the next scene on its own.':'The push has already ended. The stretch in between looks cut off.');});};
/* 10-3 눈길이 부르는 장면 */
P.p10_3=function(h){panelOf(h,440,250,function(s,v){var ey=[112,96],a=v.e;lab(s,108,22,'First scene · Moa\'s gaze',{size:13});lab(s,332,22,'Second scene · what Moa saw',{size:13,fill:C.orange});
  var g=frame(s,6,32,204,200,'96 20 102 100');D0(g);function D0(q){hold(q,36)('moa',{dir:1,px:130,py:172,lean:3,ff:[172,GY-7],rf:[90,GY-7],rh:[150,118],fh:[190,116],face:'anger',look:1.6});}
  var g2=frame(s,226,32,208,200,'0 0 208 200'),ty=30+v.y*1.4,q=el('g',{transform:'translate('+(110-282*1.15).toFixed(1)+' '+(ty-138*1.15).toFixed(1)+') scale(1.15)'},g2);x2At(hold(q,36),300,{fh:[262,70],rh:[272,84]});
  el('circle',{cx:336,cy:32+ty,r:13,fill:'none',stroke:C.orange,'stroke-width':4},s);
  var x1=336,y1=ey[1]+(x1-ey[0])*Math.tan(rad(a)),m=Math.abs(y1-(32+ty))/200*100,ok=m<=12;arrow(s,ey,[x1,clamp(y1,8,244)],ok?C.green:C.red,3);
  return 'The gap between where the gaze lands and the place to show (orange circle) is <b>'+f2(m,0)+'%</b><br>'+verdict(ok,ok?'Where the gaze leads, there is X2\'s empty side. Even without a caption, the next attack can be guessed.':'The reader\'s eye lands on the empty space. Move the gaze or the position of the next scene.');});};
/* 11장 진단 */
P.p11_1=function(h){var ANS={a:'far',b:'legs',c:'split',d:'body',e:'arm'},WHY={a:'There is a gap between the tip of the fist and X2. Set the distance first.',b:'Both legs are brought together and the knees straight. If pushed, he falls right over.',c:'The fist goes right, while the hips and feet go left. The force doesn\'t connect.',d:'The fist touched, but X2 is standing straight. There is no body that was hit.',e:'The back hand floats above the head. Move it beside the chin.'};
  panelOf(h,440,300,function(s,v){var H=36,D=hold(s,H),k=v.k,f=v.f,far=k==='a'&&!f,x=far?350:300;floorOf(s,440);
    var o={dir:1,px:140,py:177,lean:12,sw:.45,ff:[186,GY-7],rf:[88,GY-13],fh:[244,108],face:'anger',hf:-24};
    if(!f){if(k==='b')Object.assign(o,{px:166,py:158,lean:0,ff:[170,GY-7],rf:[158,GY-7]});if(k==='c')Object.assign(o,{px:112,lean:20,ff:[60,GY-7],rf:[150,GY-7],kn:-1});if(k==='e')Object.assign(o,{rh:[112,34]});}
    var hit=!(k==='d'&&!f);D('x2',{dir:-1,px:x,py:hit?178:159,lean:hit&&!far?-14:-2,ff:[x-(hit?46:8),GY-7],rf:[x+(hit?44:8),GY-7],fh:k==='d'&&!f?null:[x-52,104],rh:k==='d'&&!f?[x+14,170]:[x-46,116],open:null,face:hit&&!far?'surprise':'calm'});D('moa',o);
    if(f)return verdict(true,'This is the corrected picture. Compare to see what changed.');
    if(v.q==='no')return 'Pick the one spot that is wrong. Each picture has exactly one wrong spot.';
    var ok=v.q===ANS[k];return verdict(ok,ok?WHY[k]:'That spot is fine. Check again in this order: distance, feet, force carried through, the body that receives it, and the leftover arms.');});};

/* ===================== 12장 실전 연습장 ===================== */
var STAMP={};
function host(id,who,e,t){var b=document.getElementById('host-'+id);if(!b)return;var NM={teacher:'Drawing Teacher',haru:'Haru',sia:'Sia',moa:'Moa',x2:'X2',fruitfly:'Fruit Fly',jupanbot:'AbaBot',doctor:'Doctor',x1:'X1',x3:'X3'};
  b.innerHTML=t.map?t.map(function(z){return row(z[0],z[1],z[2]);}).join(''):row(who,e,t);function row(w,x,y){return '<div class="line"><img src="assets/chars/'+w+'_'+x+'.webp" alt="" width="96" height="96"><div class="bub"><b>'+NM[w]+'</b>'+y+'</div></div>';}}
function stamp(k){STAMP[k]=1;var n=Object.keys(STAMP).length,c=document.querySelector('[data-stamp="'+k+'"]');if(c){c.classList.add('got');c.querySelector('small').textContent='Pass';}
  var r=document.getElementById('stamp-n');if(r)r.textContent=n;if(n===4){var w=document.getElementById('finale');if(w)w.hidden=false;host('end','teacher','e19',[['teacher','e19','All four passed! Ah, the pencil broke again… that\'s from joy.'],['x2','e16','I also got the satisfaction of being hit four times.'],['jupanbot','e24','My predicted score was zero. I\'ll do the calculation again.']]);}else host('end','teacher','e13','Stamp '+n+'of 4. Collect four and the final scene opens.');}
/* 부스 1: 순간 고르기 */
P.pr_a=function(h){var MI=[['A scene where a big fist looks about to come out',function(t){return t>=21&&t<=31;},'Find the spot where it stops with the fist pulled back.'],['The fastest scene, good for drawing afterimage lines',function(t){return sp(t)/mx>=.7;},'Look near the top of the green curve.'],['The scene where force is fully delivered on contact',function(t){return t>=57&&t<=74;},'The fist touches X2\'s arm, and this is where the curve sits on the floor.']],i=0,last=null,btn=ctl(h).querySelector('button');
  function sp(z){return Math.abs(fist31(Math.min(100,z+1))-fist31(Math.max(0,z-1)));}var mx=0;for(var j=0;j<=100;j++)mx=Math.max(mx,sp(j));
  panelOf(h,440,330,function(s,v){var H=36,D=hold(s,H),t=v.t,k=at31(t),px=118+k[1],tip=fist31(60),d='';floorOf(s,440);x2At(D,tip+58,{fh:[tip+8,102],rh:[tip+12,114]});
    D('moa',{dir:1,px:px,py:177,lean:k[2],sw:.55,ff:[176,GY-7],rf:[72,GY-(t>25&&t<80?13:7)],fh:[px+Math.sin(rad(k[2]))*74+.55*36+k[3],177-Math.cos(rad(k[2]))*74+k[4]],face:t>20&&t<76?'anger':'calm'});
    for(var q=0;q<=100;q+=2)d+=(q?' L':'M')+P2(20+q*4,326-sp(q)/mx*28);pth(s,d,{stroke:C.teal,w:2.4});ln(s,20+t*4,296,20+t*4,327,{stroke:C.orange,w:2.4});
    return i>2?'You\'ve picked all three scenes. You may move the slider again.':'Spell '+(i+1)+' / 3 — <b>'+MI[i][0]+'</b>'+(last?'<br>'+last:'');});
  btn.addEventListener('click',function(){if(i>2)return;var t=V(h).t,ok=MI[i][1](t);if(ok){i++;last=verdict(true,'Click! That\'s the exact moment.');if(i>2){host('a','','',[['moa','e19','I like all three pictures! Did my fist really look this cool?'],['x2','e16','I\'d say I was hit all three times.']]);stamp('a');}else host('a','moa',i===1?'e10':'e16',i===1?'You found the pulled-back scene! Next is the fastest scene.':'You found the fast scene too! The last is the scene where it hit hardest.');}
    else{last=verdict(false,'This moment doesn\'t match the spell.');host('a','moa',t<21?'e09':'e20','Hmm, this isn\'t the scene. '+MI[i][2]);}ctl(h).querySelector('input').dispatchEvent(new Event('input'));});};
/* 부스 2: 전투 문장 공방 */
var WS=[['Who is there?',[['Haru vs X2','Writing only the name',0,'Names mean nothing to the AI. X2 even got drawn as letters!','vs_text'],['an adult woman with pink hair in two buns, and an adult man in a beret and round teal glasses','Describing hair and clothes',1,'You wrote so that it\'s visible who is who.'],['a girl and a big man','A girl and a big man',0,'If you write \'girl\', a child may come out. Haru is an adult!']]],
 ['What are they doing?',[['her body is pulled back like a drawn bow','Comparing it to a drawn bow',0,'Hey! A real bow came out! A metaphor turns into a drawing.','vs_bow'],['she attacks him powerfully','Attacking vigorously',0,'There\'s no way of attacking. The AI just picks any motion it likes.'],['she throws a straight right punch, rear heel lifted, front knee bent','Writing the fist and the foot',1,'Both hand and foot are included. Good!']]],
 ['Where does it land?',[['her fist touches the center of his crossed forearms','Writing the place of contact',1,'The point of contact is set. No more pretend strikes!'],['with incredible impact','With a huge impact',0,'The impact doesn\'t show. Write where it lands, and it shows.'],['she flies toward him','Flying toward him',0,'It flies and then just stops. You didn\'t write where it lands.','b3_3_b']]],
 ['The body that was hit',[['he stands there','He stays standing there',0,'He got hit but just stands there! A wall?','b4_1_b'],['he is defeated','Writing that he lost',0,'Winning and losing is the story. We have to draw the body.'],['he leans back and his feet slide half a step, two short skid marks on the floor','Writing the tilt and the feet',1,'Even the slide marks! Ah, these bracing calves…']]],
 ['The camera',[['epic dynamic angle','Dramatic angle',0,'The feet may get cut off. Let\'s write where and how much is visible.'],['side view, both people full body, all four feet visible on the floor','Full body from the side',1,'If all four feet are visible, the distance and the bracing show.'],['cinematic','Like a movie',0,'Even in movies, a person decides where the camera goes.']]]];
P.pr_b=function(h){var pick=[],r=out(h),btns;h.innerHTML=WS.map(function(w,i){return '<fieldset class="ws"><legend>'+(i+1)+'. '+w[0]+'</legend>'+w[1].map(function(o,j){return '<button type="button" class="btn" data-i="'+i+'" data-j="'+j+'" aria-pressed="false">'+o[1]+'</button>';}).join('')+'</fieldset>';}).join('');
  btns=h.querySelectorAll('button');function show(){var n=0,t=WS.map(function(w,i){if(pick[i]==null)return '…';n+=w[1][pick[i]][2];return w[1][pick[i]][0];});r.innerHTML='<b>Matching sentence '+n+' / 5</b><div class="promptbox"><pre>'+t.join(',\n')+'.</pre></div>';if(n===5){host('b','','',[['teacher','e19','Perfect! Paste it just like this. Bring one more pencil!'],['haru','e10','So five lines was all it took!']]);stamp('b');}}
  btns.forEach(function(b){b.addEventListener('click',function(){var i=+b.dataset.i,j=+b.dataset.j,o=WS[i][1][j];pick[i]=j;h.querySelectorAll('[data-i="'+i+'"]').forEach(function(x){x.classList.remove('on','ok','no');x.setAttribute('aria-pressed','false');});b.classList.add('on',o[2]?'ok':'no');b.setAttribute('aria-pressed','true');b.parentNode.appendChild(document.getElementById('host-b'));
    host('b','teacher',o[2]?'e10':o[4]?'e24':'e20',o[3]+(o[4]?'<img class="proof" src="assets/img/'+o[4]+'.webp" alt="Actual picture that came out wrong because of that sentence"><small>This is the picture that actually came out.</small>':''));show();});});show();};
/* 부스 3: 네 장면 잇기 */
var CUT=[['hit','near',1,'Two people facing each other from afar | Two people standing side by side and resting | Moa with her fist pulled back, close | X2 pushed back, far'],['far','far',0,'Camera from the right at the moment of contact | Two people standing side by side and resting | Moa with her fist pulled back, close | X2 pushed'],['calm','far',0,'Camera from the right at the moment of contact | Two people facing each other from afar | Moa with her fist pulled back, close | X2 pushed back'],['wind','near',0,'Camera from the right at the moment of contact | Two people facing each other from afar | Two people standing side by side and resting | X2 pushed back'],['aft','far',0,'Camera from the right at the moment of contact | Two people facing each other from afar | Two people standing side by side and resting | Moa with her fist pulled back'],['wind','near',1,'Camera from the right at the moment of contact | Two people facing each other from afar | Two people standing side by side and resting | Moa with her fist pulled back'],['hit','mid',0,'Two people facing each other from afar | Two people standing side by side and resting | Moa with her fist pulled back, close | X2 pushed back, far'],['hit','far',0,'Two people facing each other from afar | Two people standing side by side and resting | Moa with her fist pulled back, close | X2 pushed back, far']];
P.pr_c=function(h){var pk=[],VB={far:'-130 -100 700 477',mid:'20 30 400 272',near:'30 40 230 157'},r=out(h),btn=ctl(h).querySelector('button'),N=['Gathering force | Contact | After','Start | Contact | After','Start | Gathering force | After','Start | Gathering force | Contact'];
  h.innerHTML='<div class="cutrow" data-r="slot"></div><p class="hint">Pick four pictures in order from below. Click a picture at the top to remove it.</p><div class="cutrow" data-r="pool"></div>';var S=h.querySelector('[data-r=slot]'),B=h.querySelector('[data-r=pool]');
  function thumb(b,c){var s=el('svg',{viewBox:'0 0 150 102','aria-hidden':'true'},b),v=c[0]==='hit'&&c[1]==='near'?'120 40 230 157':VB[c[1]];if(c[2]){var z=v.split(' ');v=[440-(+z[0])-(+z[2]),z[1],z[2],z[3]].join(' ');}duoPose(frame(s,1,1,148,100,v,c[2]),c[0]==='aft'?'hit':c[0],c[0]==='aft'?.4:0);}
  function card(p,i,f){var b=document.createElement('button');b.type='button';b.className='cut';b.setAttribute('aria-label',CUT[i][3]);b.dataset.c=i;thumb(b,CUT[i]);b.addEventListener('click',f);p.appendChild(b);return b;}
  function draw(){S.innerHTML='';for(var i=0;i<4;i++)(function(i){if(pk[i]!=null)card(S,pk[i],function(){pk.splice(i,1);draw();});else{var d=document.createElement('div');d.className='cut empty';d.textContent=(i+1)+' '+N[i];S.appendChild(d);}})(i);
    B.querySelectorAll('button').forEach(function(b){b.disabled=pk.indexOf(+b.dataset.c)>=0;});}
  CUT.forEach(function(c,i){card(B,i,function(){if(pk.length<4){pk.push(i);draw();}});});draw();r.textContent='After picking four out of the eight, press Play to connect them.';
  btn.addEventListener('click',function(){if(pk.length<4){host('c','sia','e13','…You can only play it once all four slots are filled.');return;}
    var c=pk.map(function(i){return CUT[i];}),o=['far','wind','hit','aft'],A=c.every(function(z,i){return z[0]===o[i];}),Bk=c.every(function(z){return !z[2];}),Cc=c.every(function(z,i){return !i||z[1]!==c[i-1][1];});
    r.innerHTML=[[A,A?'It has the start, gathering force, contact, and after all in place.':'The order doesn\'t connect. Place the start, gathering force, contact, and after one at a time.'],[Bk,Bk?'Moa is always on the left.':'There is a scene where Moa moves over to the right.'],[Cc,Cc?'Neighboring scenes differ in size.':'Scenes of the same size follow each other. It looks as if she jumped in place.']].map(function(z){return verdict(z[0],z[1]);}).join('<br>');
    if(A&&Bk&&Cc){host('c','','',[['sia','e16','…It connected. I can almost hear the sound.'],['jupanbot','e04','None of the four scenes is a striking scene, yet it reads as a striking story!']]);stamp('c');}
    else host('c','sia',Bk?'e09':'e04',!Bk?'…To me it looks like Moa suddenly switched places.':!A?'…Contact happens before the fist is pulled back, or a scene is missing.':'…Scenes of the same size are side by side. Alternate between close and far.');});};
/* 부스 4: 진단 데스크 */
var DG=[['cam_hammer_high','Moa swinging a hammer, seen from above',[[20,60,28,73],[31,78,41,96],[38,47,47,69]],'Three feet. One more is hidden in the shadow behind.','Count the feet.'],['b5_3_a','Sia with X2 slung over her waist',[[48,4,59,33]],'X2\'s upper arm turns to a bright arm from the elbow. The two people\'s arms have merged.','Follow X2\'s arm from the shoulder to the hand.'],['vs_text','Haru and X2 facing each other',[[65,14,72,24],[79,13,86,22],[66,41,74,51]],'The letters X2 have become a drawing. That\'s because the name was written in the request text.','Something that should not be in the picture is there.'],['vs_arm','Sia and X2 facing each other',[[63,23,78,46]],'One of X2\'s arms is a bright color.','Compare the body colors of the two people.'],['cam_punch_back','The back of Haru as she throws a fist',[[39,2,52,17]],'There are three hair buns. Haru has only two.','Compare Haru\'s sheet and her hair.'],['b3_3_b','Moa charging at X2',[[57,5,72,45],[3,68,20,97]],'The fist hasn\'t reached, and both feet are off the floor. There is nothing to put her weight on.','Look at the tip of the fist and the tips of the feet.']];
P.pr_d=function(h){var i=0,miss=0,got=0,done=false,r=out(h),btn=ctl(h).querySelectorAll('button');h.innerHTML='<div class="dgbox"><img alt="" width="1200" height="675"><div class="pins"></div></div>';var im=h.querySelector('img'),pn=h.querySelector('.pins');
  function load(){var d=DG[i];im.src='assets/img/'+d[0]+'.webp';im.alt=d[1]+' — there is one wrong spot';pn.innerHTML='';miss=0;done=false;btn[1].disabled=true;r.innerHTML='Patient '+(i+1)+' / '+DG.length+' — '+d[1]+'. Press the wrong spot in the picture.';}
  function pin(x,y,ok){var p=document.createElement('span');p.className='pin '+(ok?'ok':'no');p.style.left=x+'%';p.style.top=y+'%';p.textContent=ok?'✔':'✘';pn.appendChild(p);}
  function end(own){var d=DG[i],b=d[2][d[2].length-1];done=true;if(own)got++;else d[2].forEach(function(z){pin((z[0]+z[2])/2,(z[1]+z[3])/2,true);});btn[1].disabled=false;btn[1].textContent=i===DG.length-1?'See result':'Next patient →';r.innerHTML=verdict(own,d[3]);host('d',own?'fruitfly':'jupanbot',own?'e01':'e15',own?'You found it. Suspicion is always helpful.':'You looked at the answer. I first stamped it "No problems"…');}
  im.parentNode.addEventListener('click',function(e){if(done||i>=DG.length)return;var q=im.getBoundingClientRect(),x=(e.clientX-q.left)/q.width*100,y=(e.clientY-q.top)/q.height*100,ok=DG[i][2].some(function(b){return x>=b[0]-1&&x<=b[2]+1&&y>=b[1]-1&&y<=b[3]+1;});pin(x,y,ok);
    if(ok)end(true);else{miss++;r.innerHTML=verdict(false,'That spot is fine. '+miss+'This was attempt number');host('d',miss>1?'fruitfly':'jupanbot',miss>1?'e07':'e01',miss>1?'Hint: '+DG[i][4]:'No problems! Passing this one! …Aren\'t you?');}});
  btn[0].addEventListener('click',function(){if(!done&&i<DG.length)end(false);});
  btn[1].addEventListener('click',function(){if(!done)return;if(i<DG.length-1){i++;load();host('d','fruitfly','e10','Next patient. Check distance, the feet, whose arm it is, and the count.');return;}
    var ok=got>=4;r.innerHTML=verdict(ok,'Of the six, '+got+'diagnosed on their own.'+(ok?'':' patients pass from here.'));btn[1].disabled=true;if(ok){host('d','','',[['fruitfly','e19','Excellent. You don\'t need me anymore.'],['jupanbot','e14','Then where should I use my stamp?']]);stamp('d');}else{host('d','fruitfly','e20','Let\'s be a little more suspicious. Shall we look at the patients again from the first?');btn[1].disabled=false;btn[1].textContent='Start over from the beginning';i=-1;got=0;}});load();};

/* ===================== 퀴즈·지식 색인·꾸러미 ===================== */
function quiz(q){var ans=+q.getAttribute('data-ans');var fb=q.querySelector('.fb');var OK=q.querySelector('.qok'),NO=q.querySelector('.qno');q.querySelectorAll('.opts button').forEach(function(b,i){b.addEventListener('click',function(){q.querySelectorAll('.opts button').forEach(function(x){x.classList.remove('ok','no');});b.classList.add(i===ans?'ok':'no');fb.innerHTML=i===ans?'⭕ '+OK.innerHTML:'❌ '+NO.innerHTML;});});}
function kg(){var raw=document.getElementById('kg-raw');var mount=document.getElementById('kg-mount');if(!raw||!mount)return;var K=JSON.parse(raw.textContent);var LG=(document.documentElement.lang||'ko').slice(0,2);function tx(o){return o[LG]||o.en||o.ko;}
  mount.innerHTML='<input class="kg-search" type="search"><div class="kg-list"></div>';var list=mount.querySelector('.kg-list'),inp=mount.querySelector('input');inp.placeholder='Find the concept (e.g., distance, Guard stance, side)';inp.setAttribute('aria-label','Search the knowledge index');
  var TY={Concept:'Concept',Method:'Method',Analogy:'Analogy',Application:'Use',OpenQuestion:'Open questions'};var pre=document.body.getAttribute('data-root')||'';
  function render(){var qv=inp.value.trim().toLowerCase();list.innerHTML=K.nodes.filter(function(n){return !qv||(n.label.ko+' '+n.label.en+' '+tx(n.label)+' '+tx(n.definition)).toLowerCase().indexOf(qv)>=0;}).map(function(n){
    var nb=K.edges.filter(function(e){return e.s===n.id||e.o===n.id;}).map(function(e){var o=e.s===n.id?e.o:e.s;var m=K.nodes.filter(function(x){return x.id===o;})[0];return m?tx(m.label):'';}).filter(Boolean);
    return '<div class="kg-item"><span class="t">'+(TY[n.type]||n.type)+'</span><b>'+tx(n.label)+'</b><span class="muted">'+(tx(n.label)===n.label.en?'':n.label.en)+'</span><div>'+tx(n.definition)+'</div>'+(nb.length?'<div class="muted" style="font-size:12.5px">Neighbors: '+nb.join(', ')+'</div>':'')+'<a href="'+pre+n.page+n.anchor+'">See the explanation →</a></div>';}).join('');}
  inp.addEventListener('input',render);render();var ex=document.getElementById('export-mount');if(!ex)return;
  ex.innerHTML='<div class="exp-btns"><button class="btn" data-x="json">kg.json</button><button class="btn" data-x="ld">JSON-LD</button><button class="btn" data-x="ttl">Turtle (Protégé)</button><button class="btn" data-x="csv">CSV (Neo4j·Gephi)</button><button class="btn" data-x="bib">BibTeX</button><button class="btn" data-x="ris">RIS</button></div>';
  function dl(name,text,type){var b=new Blob([text],{type:type||'text/plain'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);}
  var base=K.page;var refs=JSON.parse((document.getElementById('refs-csl')||{textContent:'[]'}).textContent);
  ex.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){var x=b.getAttribute('data-x');
    if(x==='json')dl(base+'.kg.json',JSON.stringify(K,null,2),'application/json');
    if(x==='ld')dl(base+'.jsonld',document.getElementById('kg-ld').textContent,'application/ld+json');
    if(x==='ttl'){var t='@prefix lab: <urn:lab:> .\n@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .\n@prefix skos: <http://www.w3.org/2004/02/skos/core#> .\n\n';K.nodes.forEach(function(n){t+='<urn:'+n.id+'> a lab:'+n.type+' ;\n  skos:prefLabel "'+n.label.ko+'"@ko , "'+n.label.en+'"@en ;\n  rdfs:comment "'+n.definition.ko.replace(/"/g,'\\"')+'"@ko .\n\n';});K.edges.forEach(function(e){t+='<urn:'+e.s+'> lab:'+e.p+' <urn:'+e.o+'> .\n';});dl(base+'.ttl',t,'text/turtle');}
    if(x==='csv'){var c='id,type,label_ko,label_en,anchor\n'+K.nodes.map(function(n){return [n.id,n.type,n.label.ko,n.label.en,n.page+n.anchor].map(function(v){return '"'+String(v).replace(/"/g,'""')+'"';}).join(',');}).join('\n');c+='\n\nsource,relation,target\n'+K.edges.map(function(e){return [e.s,e.p,e.o].join(',');}).join('\n');dl(base+'.csv',c,'text/csv');}
    if(x==='bib')dl(base+'.bib',refs.map(function(r){return '@misc{'+r.id+',\n  title = {'+r.title+'},\n  author = {'+r.author+'},\n  note = {'+(r.note||'')+'},\n  year = {'+r.year+'}\n}';}).join('\n\n'));
    if(x==='ris')dl(base+'.ris',refs.map(function(r){return 'TY  - GEN\nTI  - '+r.title+'\nAU  - '+r.author+'\nPY  - '+r.year+'\nN1  - '+(r.note||'')+'\nER  - ';}).join('\n'));});});}

function boot(){document.querySelectorAll('[data-panel]').forEach(function(h){var k=h.getAttribute('data-panel');if(P[k]){try{P[k](h);}catch(e){h.textContent='Could not load the experiment.';if(window.console)console.warn(k,e);}}});
  document.querySelectorAll('.quiz').forEach(quiz);kg();
  var pr=document.getElementById('prog');if(pr)window.addEventListener('scroll',function(){var d=document.documentElement;pr.style.width=(100*d.scrollTop/Math.max(1,d.scrollHeight-d.clientHeight))+'%';},{passive:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

/* ===================== 휴대폰에서 실험 읽기 쉽게 (글자 단을 그림 아래로 내리고, 조절 막대에 지금 값을 적는다) ===================== */
(function(){
function box(e){try{var b=e.getBBox();return b.width||b.height?b:null;}catch(x){return null;}}
function fit(s){
  if(s.__fit)return;var vb=(s.getAttribute('viewBox')||'').split(/\s+/).map(Number),W=vb[2],H=vb[3],w=s.getBoundingClientRect().width;if(!W||!w)return;s.__fit=1;
  var T=[].slice.call(s.querySelectorAll('text'));if(!T.length||w/W>0.8)return;
  var K=[].slice.call(s.children).map(function(e){return {e:e,b:box(e),t:e.tagName.toLowerCase()};}).filter(function(k){return k.b;});
  var xs=K.filter(function(k){return k.t==='text'&&k.b.x>=W*0.45;}).map(function(k){return k.b.x;}).sort(function(a,b){return a-b;});
  var pair=xs.filter(function(x,i){return xs.some(function(y,j){return i!==j&&Math.abs(x-y)<4;});});
  if(pair.length>=2){
    var S=xs.filter(function(x){return x>=pair[0]-14;})[0]-3,right=0,col=[];
    K.forEach(function(k){if(k.b.x>=S)col.push(k);else if(!(k.b.height<4||k.b.x+k.b.width>W*0.93&&k.b.width>W*0.8))right=Math.max(right,k.b.x+k.b.width);});
    var N=Math.max(S-6,Math.min(right+8,S+6)),x1=0,y0=1e9,y1=0;col.forEach(function(k){x1=Math.max(x1,k.b.x+k.b.width);y0=Math.min(y0,k.b.y);y1=Math.max(y1,k.b.y+k.b.height);});
    if(N<W*0.86&&col.length){
      var z=Math.min(1.7,(N-24)/(x1-S)),g=document.createElementNS('http://www.w3.org/2000/svg','g');
      z=Math.min(z,Math.max(1,13.5*N/w/12.5));
      g.setAttribute('transform','translate('+(14-S*z)+','+(H+12-y0*z)+') scale('+z+')');col.forEach(function(k){g.appendChild(k.e);});var bg=document.createElementNS('http://www.w3.org/2000/svg','rect');bg.setAttribute('x',0);bg.setAttribute('y',H);bg.setAttribute('width',N);bg.setAttribute('height',24+(y1-y0)*z);bg.setAttribute('fill','#fbfcfd');s.appendChild(bg);s.appendChild(g);
      s.setAttribute('viewBox','0 0 '+N+' '+(H+24+(y1-y0)*z));w=s.getBoundingClientRect().width;W=N;
    }
  }
  /* 그림 안에 남은 글자가 작으면 키운다 */
  T.forEach(function(t){var m=t.getScreenCTM();if(!m)return;var f=parseFloat(getComputedStyle(t).fontSize)*m.a;if(f<11&&f>0){var k=Math.min(1.7,11.5/f),b=box(t),o=parseFloat(t.getAttribute('font-size')||13);t.setAttribute('font-size',o*k);
    var c=box(t),v=s.viewBox.baseVal;if(b&&c&&t.parentNode===s){var over=c.x+c.width-(v.width-4);if(over>0)t.setAttribute('x',(+t.getAttribute('x')||0)-over);if(c.x<2&&over<=0)t.setAttribute('x',(+t.getAttribute('x')||0)+2-c.x);}}});
}
function scan(r){[].forEach.call(r.querySelectorAll('svg'),fit);}
function vals(p){[].forEach.call(p.querySelectorAll('input[type=range]'),function(i){
  if(i.__v)return;i.__v=1;var o=document.createElement('output');o.className='rv';i.insertAdjacentElement('afterend',o);
  function up(){var v=String(i.value);if(o.textContent!==v)o.textContent=v.replace('-','−');}up();i.addEventListener('input',up);p.addEventListener('click',function(){setTimeout(up,0);});p.addEventListener('change',function(){setTimeout(up,0);});});}
function go(){var P=document.querySelectorAll('.panel');[].forEach.call(P,function(p){vals(p);scan(p);
  new MutationObserver(function(){scan(p);}).observe(p,{childList:true,subtree:true});});
  document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.tabs'))setTimeout(function(){[].forEach.call(P,scan);},0);});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(go,0);});else setTimeout(go,0);
})();

