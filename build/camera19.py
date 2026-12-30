# -*- coding: utf-8 -*-
"""촬영편 camera.html — 동작 여덟, 카메라 일곱, 장면 잇기"""
import json
from parts19 import *
from meta19 import *
from content19 import T
from cam19 import A, CAM, P as WHO
KO = {"punch": ("뒷발에서 주먹 끝까지 한 줄", "어깨세모근, 위팔세갈래근, 허벅지 앞"), "sidekick": ("디딘 발에서 찬 발까지 T자", "엉덩이 바깥, 허벅지 앞, 옆구리"), "hammer": ("뒤로 뺀 허리와 앞으로 나간 망치", "넓은등근, 아래팔, 엉덩이"), "hook": ("비튼 몸통을 따라 가로로 도는 주먹", "큰가슴근, 어깨, 옆구리"), "upper": ("발꿈치에서 주먹까지 솟는 세로선", "종아리, 엉덩이, 위팔두갈래근"), "knee": ("당기는 두 손과 올라오는 무릎이 만나는 점", "엉덩관절 앞, 허벅지 앞, 배"), "guard": ("엇갈린 두 팔과 멀리 디딘 뒷발", "아래팔, 어깨, 허벅지 앞"), "flying": ("뒤로 남은 두 팔과 앞으로 뻗은 발", "허벅지 앞, 엉덩이, 배")}
def cn(a, c): return {"part": a[4][0] + " 확대", "face": "표정 확대"}.get(c[0], c[1])
def build_camera(write, kg, footer, AUTHOR):
    D = dict(have=[k for k in JOBS if k.startswith("cam_") and has_img(k)], cam=[dict(k=c[0], n=c[1], why=c[2], en=c[4], pos=c[5]) for c in CAM],
             act=[dict(k=a[0], w=WHO[a[1]][0], n=a[2], part=a[4][0], face=a[5][0], line=KO[a[0]][0], mus=KO[a[0]][1], en=a[3]) for a in A], pr={k: JOBS[k]["prompt"] for k in JOBS if k.startswith("cam_")})
    opt = "".join(f'<option value="{i}">{E(WHO[a[1]][0])} · {E(a[2])}</option>' for i, a in enumerate(A))
    camopt = lambda s: "".join(f'<option value="{i}"{" selected" if i == s else ""}>{E({"part": "주먹·발 확대", "face": "표정 확대"}.get(c[0], c[1]))}</option>' for i, c in enumerate(CAM))
    rows = "".join(f'<tr><th>{E({"part": "주먹·발 확대", "face": "표정 확대"}.get(c[0], c[1]))}</th><td>{E(c[2])}</td><td><code>{E(c[4])}</code></td></tr>' for c in CAM)
    acts = "".join(f'<tr><td>{i}</td><th>{E(WHO[a[1]][0])}</th><td>{E(a[2])}</td><td>{E(KO[a[0]][0])}</td><td>{E(a[4][0])}</td><td>{E(a[5][0])}</td></tr>' for i, a in enumerate(A, 1))
    n = len(D["have"])
    s = head(f"{SERIES} 촬영편 — 한 동작, 일곱 대의 카메라", "여덟 가지 동작을 일곱 카메라로 찍고, 네 장을 골라 한 장면으로 잇습니다.", "og_index.jpg", "camera.html")
    s += nav([("#cams", "카메라"), ("#acts", "동작"), ("#set", "촬영장"), ("#cut", "장면 잇기"), ("08_background.html#s3", "카메라 높이"), ("index.html", "목차")])
    s += f"""<header class="hero"><div class="wrap"><span class="kicker">촬영편 · 한 사람씩 · 동작 여덟 가지</span><h1>한 동작, 일곱 대의 카메라</h1><p class="lead">같은 주먹도 발밑에서 찍으면 무섭고, 눈만 크게 찍으면 이야기가 됩니다. 자세는 멈춰 두고 카메라만 옮깁니다.</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section><div class="wrap">{three("한 사람의 동작 하나를 일곱 곳에서 찍고, 주먹과 표정은 크게 확대합니다.", "좋은 자세를 옆에서만 보여 주면 네 장을 이어도 같은 그림 네 장입니다.", "만화의 한 쪽, 짧은 영상의 장면 나누기, AI 그림에서 카메라만 바꿀 때 씁니다.", ABBR)}
{talk(T("작화|이번엔 상대 없이 한 명씩! 멈춰 있어 봐, 내가 돌아다닐 테니까.\\n하루:e14|이 자세로요? 다리가 떨려요!\\n주판|제일 멋진 각도 하나만 정해 주십시오. 전부 그걸로 찍겠습니다!\\n초파리|하나만 쓰면 이야기가 안 됩니다. 발, 주먹, 눈. 어디를 보여 줄지 골라야 합니다.\\n작화:e16|게다가 뒤에서 찍으면 등이 나와! 등이!"))}</div></section>
<section class="room" id="cams"><div class="wrap"><h2>카메라 일곱 대</h2><div class="tbl"><table><thead><tr><th>카메라</th><th>보는 사람이 느끼는 것</th><th>적는 문장</th></tr></thead><tbody>{rows}</tbody></table></div>
<p>각도의 원리는 <a href="{PREV_SITE}part2/01_camera.html">18편 카메라 장</a>과 <a href="08_background.html#s3">8장 3단계</a>에서 다룹니다. 여기서는 같은 순간을 옮겨 찍는 데 집중합니다.</p></div></section>
<section class="room" id="acts"><div class="wrap"><h2>동작 여덟 가지</h2><div class="tbl"><table><thead><tr><th></th><th>인물</th><th>동작</th><th>힘의 길</th><th>확대할 곳</th><th>표정</th></tr></thead><tbody>{acts}</tbody></table></div></div></section>
<section class="room" id="set"><div class="wrap"><h2>촬영장 — 카메라를 골라 보기</h2>
<div class="panel" id="cset" data-d="{E(json.dumps(D, ensure_ascii=False))}"><div class="ph"><b>실험 촬-1</b><small>동작을 고르고 카메라 단추를 눌러 보세요</small></div>
<div class="ctrl"><label>동작 <select id="ca">{opt}</select></label></div><div class="tabs" id="cb"></div>
<div id="cv"></div><svg id="cm" viewBox="0 0 440 150" role="img" aria-label="카메라의 자리. 왼쪽은 위에서 본 그림, 오른쪽은 옆에서 본 그림"></svg><div class="readout" id="cr" aria-live="polite"></div>
<div class="promptbox"><b>이 그림을 만드는 프롬프트</b><details><summary>프롬프트 펼치기</summary><pre id="cp"></pre></details><button type="button" class="btn copy">복사하기</button></div></div>
<p class="hint">만든 그림 {n}장 / 56장. 아직 없는 그림은 '그림 준비 중'으로 보이고, 카메라의 자리와 프롬프트는 지금도 볼 수 있습니다.</p>
<div class="box"><h4>만드는 차례</h4><ol><li>'옆에서 전신'을 먼저 만듭니다. 이 그림이 기준입니다.</li><li>기준 그림을 맨 앞에 붙이고 <b>"같은 순간, 카메라만 옮긴다"</b>고 적습니다.</li><li>새 그림에서 앞에 나온 손과 발이 기준과 같은 쪽인지 확인합니다. 앞에서 보면 왼쪽과 오른쪽이 뒤바뀌어 보이기 때문에 자주 틀립니다.</li></ol></div></div></section>
<section class="room" id="cut"><div class="wrap"><h2>장면 잇기 — 네 장을 골라 이야기로</h2>{talk(T("모아:e15|네 장이면 이길 수 있어요?\\n초파리|멀리서 한 번, 가까이서 한 번. 크기를 섞으면 됩니다.\\n주판|표정 확대 네 장이면 감동 네 배!\\n작화|그건 증명사진이야, 주판봇."))}
<div class="panel" id="ccut"><div class="ph"><b>실험 촬-2</b><small>네 장면의 카메라를 골라 보세요 · 아래에서 바로 점검합니다</small></div>
<div class="ctrl"><label>동작 <select id="cc">{opt}</select></label>{"".join(f'<label>{i+1}번 장면 <select class="cs">{camopt(0)}</select></label>' for i in range(4))}</div><div class="four" id="cs4"></div><div class="readout" id="csr" aria-live="polite"></div>
<div class="tabs"><button type="button" class="btn" data-set="0,6,5,1">예시 1 · 자리 → 표정 → 확대 → 올려다보기</button><button type="button" class="btn" data-set="5,0,6,3">예시 2 · 확대 → 자리 → 표정 → 정면</button></div></div>
<ol class="solve"><li>첫 장이나 둘째 장에는 온몸이 나오는 그림을 둡니다. 어디서 무엇을 하는지 알아야 확대가 뜻을 가집니다.</li><li>이웃한 두 장은 카메라나 담는 범위를 크게 바꿉니다. 조금만 다르면 실수로 튄 것처럼 보입니다.</li><li>주먹이나 표정의 확대는 한두 장이면 충분합니다.</li></ol>
<div class="limit"><b>주의할 점</b> — 점검 규칙은 처음 연습할 때 쓰는 길잡이입니다. 일부러 같은 각도를 되풀이해 긴장을 쌓는 장면도 있습니다.</div>
{quiz("하루의 주먹을 네 장으로 잇습니다. 세 장이 모두 주먹 확대입니다. 무엇을 바꾸면 좋을까요?", ["주먹을 더 크게 그린다", "한 장을 온몸, 한 장을 표정으로 바꾼다", "네 장째도 주먹 확대로 한다"], 1, "어디서 때리는지와 무엇을 느끼는지가 빠져 있습니다.", "실험에서 예시 1을 눌러 보세요.")}</div></section>"""
    js = """<script>(function(){var q=function(i){return document.getElementById(i);},D=JSON.parse(q('cset').dataset.d),c=0;
function nm(a,k){return k.k==='part'?a.part+' 확대':k.k==='face'?'표정 확대 ('+a.face+')':k.n;}
function pic(a,k){var id='cam_'+a.k+'_'+k.k,f=document.createElement('figure');f.className='art';if(D.have.indexOf(id)>=0){var i=new Image();i.src='assets/img/'+id+'.webp';i.alt=a.w+'의 '+a.n+' — '+nm(a,k);i.width=1200;i.height=675;f.appendChild(i);}else{var d=document.createElement('div');d.className='ph-art';d.style.setProperty('--ar','16/9');d.innerHTML='<b>그림 준비 중</b>';var s=document.createElement('span');s.textContent=a.w+' · '+nm(a,k);d.appendChild(s);f.appendChild(d);}var t=document.createElement('figcaption');t.textContent=nm(a,k);f.appendChild(t);return f;}
function svg(p,g){var N='http://www.w3.org/2000/svg',s=q('cm');s.innerHTML='';function e(t,a,x){var n=document.createElementNS(N,t);for(var k in a)n.setAttribute(k,a[k]);if(x)n.textContent=x;s.appendChild(n);}
var az=p[0]*Math.PI/180,el=p[1]*Math.PI/180,r=22+p[2]*8,cx=110,cy=72;e('text',{x:10,y:18,'font-size':13,fill:'#3a3f47','font-weight':700},'위에서 본 자리');e('ellipse',{cx:cx,cy:cy,rx:9,ry:15,fill:'#dfe5f2',stroke:'#4a5368','stroke-width':2});e('path',{d:'M'+(cx+12)+' '+cy+' h22 m-7 -5 l7 5 l-7 5',stroke:'#4a5368','stroke-width':2.4,fill:'none'});
var rr=r*Math.cos(el),x=cx+Math.cos(az)*Math.max(rr,26),y=cy+Math.sin(az)*Math.max(rr,26);e('line',{x1:x,y1:y,x2:cx,y2:cy,stroke:'#e8731a','stroke-width':2,'stroke-dasharray':'5 4'});e('circle',{cx:x,cy:y,r:8,fill:'#e8731a',stroke:'#fff','stroke-width':2.4});
var bx=300,gy=132;e('text',{x:230,y:18,'font-size':13,fill:'#3a3f47','font-weight':700},'옆에서 본 높이');e('line',{x1:228,y1:gy,x2:432,y2:gy,stroke:'#b9c3cf','stroke-width':2});e('circle',{cx:bx,cy:gy-72,r:9,fill:'#fff1e6',stroke:'#4a5368','stroke-width':2});e('path',{d:'M'+(bx-9)+' '+(gy-60)+' h18 l-3 30 l3 30 h-6 l-3 -26 l-3 26 h-6 l3 -30Z',fill:'#dfe5f2',stroke:'#4a5368','stroke-width':2});var tx=bx,ty=gy-(g==='face'?72:46),yy=ty-Math.sin(el)*70,xx=bx+Math.max(30,Math.cos(el)*(26+p[2]*15));if(p[1]<0)yy=gy-6;e('line',{x1:xx,y1:yy,x2:tx,y2:ty,stroke:'#e8731a','stroke-width':2,'stroke-dasharray':'5 4'});e('circle',{cx:xx,cy:Math.max(26,yy),r:8,fill:'#e8731a',stroke:'#fff','stroke-width':2.4});}
function go(){var a=D.act[+q('ca').value],k=D.cam[c],b=q('cb');b.innerHTML='';D.cam.forEach(function(z,i){var t=document.createElement('button');t.type='button';t.className='btn pt';t.setAttribute('aria-pressed',i===c);t.textContent=z.k==='part'?a.part+' 확대':z.k==='face'?'표정 확대':z.n;t.onclick=function(){c=i;go();};b.appendChild(t);});q('cv').innerHTML='';q('cv').appendChild(pic(a,k));svg(k.pos,k.k);q('cr').innerHTML='<b></b><br><span></span>';q('cr').firstChild.textContent=k.why;q('cr').lastChild.textContent='힘의 길: '+a.line+' · 일하는 근육: '+a.mus;q('cp').textContent=D.pr['cam_'+a.k+'_'+k.k];}
q('ca').onchange=go;go();
var S=[].slice.call(document.querySelectorAll('.cs'));function cut(){var a=D.act[+q('cc').value],v=S.map(function(s){return +s.value;}),b=q('cs4');b.innerHTML='';v.forEach(function(i){b.appendChild(pic(a,D.cam[i]));});var W=function(i){return i<=2;},Z=function(i){return i>=5;},m=[];if(!v.slice(0,2).some(W))m.push('앞의 두 장에 온몸이 나오는 그림이 없습니다. 어디서 무엇을 하는지 알기 어렵습니다.');for(var i=1;i<4;i++)if(v[i]===v[i-1])m.push(i+'번과 '+(i+1)+'번이 같은 카메라입니다. 하나를 바꿔 보세요.');var z=v.filter(Z).length;if(!z)m.push('확대가 한 장도 없습니다. 주먹이나 표정을 하나 넣어 보세요.');if(z>2)m.push('확대가 '+z+'장입니다. 한두 장으로 줄여 보세요.');var ok=!m.length;q('csr').innerHTML='<span style="font-weight:700;color:'+(ok?'#1a7f4b':'#c0392b')+'">'+(ok?'✔ 멀고 가까운 장면이 섞여 이야기가 이어집니다.':m.map(function(x){return '⚠ '+x;}).join('<br>'))+'</span>';}
S.concat(q('cc')).forEach(function(s){s.onchange=cut;});document.querySelectorAll('[data-set]').forEach(function(b){b.onclick=function(){b.dataset.set.split(',').forEach(function(x,i){S[i].value=x;});cut();};});cut();})();</script>"""
    write("camera.html", s + kg("camera", ["08_background.html"]) + footer().replace("</body>", js + "</body>"))
