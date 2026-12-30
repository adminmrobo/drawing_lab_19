"""07·08번 꾸러미 + 촬영편 페이지가 함께 쓰는 자료"""
PEN="Art style: clean graphite pencil drawing on white paper, an animator's finished key drawing: confident outlines that press hard where force is applied and fade at the ends, sparse directional hatching; black and gray graphite only except the accent colors named below; no construction lines, no arrows, no labels."
W="light-gray sleeveless training top and dark-gray short training shorts, barefoot, plain sportswear without logos"
P={
"haru":("하루","Haru, an adult woman in her twenties: long hair drawn light, EXACTLY TWO round buns on top of the head, one small ahoge, ONE navy streak only in the center of the bangs (accent color), big blue eyes",["refs/haru_shorts_sheet.png"],"f"),
"sia":("시아","Sia, an adult woman in her twenties: long straight jet-black hair, calm gray eyes, small silver drop earrings",["refs/sia_shorts_sheet.png"],"f"),
"moa":("모아","Moa, an adult woman in her twenties: long wavy light hair, EXACTLY ONE clearly visible white ribbon over her LEFT ear, round amber eyes",["refs/moa_shorts_sheet.png"],"f"),
"teacher":("작화선생","the Drawing Teacher, an adult woman in her late twenties: chin-length dark navy bob, gray eyes, mature face, a yellow pencil tucked behind her LEFT ear (accent color), no glasses",["refs/teacher_shorts_sheet.png"],"f"),
"x1":("X1","X1, an adult woman in her twenties drawn as a solid dark navy-black figure (dense graphite, muscle planes shown with light pencil), two white oval eyes, tiny smile, high side ponytail and a big hot-pink ribbon on top of the head (accent color)",["refs/team_b.png"],"f"),
"x2":("X2","X2, an adult man in his twenties drawn as a solid dark navy-black figure (dense graphite, muscle planes shown with light pencil), dark beret, round glowing teal glasses and teal wristbands (accent color)",["refs/x2_shape_front.png"],"m")}
OUT={"f":"Body outline: slender adult female build exactly as in the sheet. In side view the bust projects clearly, about 9 to 12 cm in front of the ribs just below it (close to half of the head height), softly rounded under the top; directly below it the front line turns in to the ribs and a slim waist, and the back line curves in at the waist and out at the hips, one flowing S-curve. Natural adult proportions, but never flat.",
"m":"Body outline: adult male build. In side view a deep, high rib cage with a flat firm chest, thickest near the armpit; an almost straight front line down to a thick waist; narrow flat hips; broad shoulders and thick arms."}
# 키, 인물, 이름, 자세, 확대할 곳(이름, 문장), 표정(이름, 문장), 일하는 근육
A=[
("punch","haru","곧은 주먹","a straight punch: rear foot pushing the floor, hips turned, the right arm fully extended forward, the left fist guarding the cheek, long lunge",("주먹","the extended fist: knuckles, thumb folded outside, tendons of the wrist and forearm"),("신난 기합","a bright open-mouthed battle shout, sparkling eyes, eyebrows up"),"shoulder, triceps and front thigh"),
("sidekick","sia","옆차기","a high side kick: standing on the left leg, the right leg fully extended to the side at chest height, foot flexed, upper body leaning the other way, fists close to the chest",("발","the kicking foot: flexed sole edge and heel, ankle, Achilles tendon and calf"),("고요한 집중","a calm, concentrated look, lips closed, eyes fixed on the target"),"outer hip, front thigh and side waist"),
("hammer","moa","망치 휘두르기","swinging one big blunt wooden practice hammer with both hands: hips pushed back, knees deeply bent, both arms stretched, the hammer head at the front low end of the swing",("자루를 쥔 두 손","both hands wrapped around the thick round handle: finger joints, stretched tendons, tense forearms"),("이를 악문 웃음","clenched teeth in a determined grin, one eye narrowed, a drop of sweat"),"upper back, forearms and hips"),
("hook","x2","크게 휘두르는 주먹","a wide hook punch: feet planted wide, the trunk twisted, the right elbow bent at shoulder height, the fist sweeping across, the left fist at the chin",("주먹","the hooking fist from the thumb side: folded fingers, thick wrist with the teal wristband, bulging forearm"),("말 없는 압박","head lowered, the round glasses glowing, mouth a straight line"),"chest, shoulder and side waist"),
("upper","teacher","올려치기","an uppercut: rising from deeply bent knees onto the toes, the right fist driving straight up in front of the face, the left fist pulled to the hip",("치솟는 주먹","the rising fist seen from below the wrist: knuckles, inner forearm muscles, thumb"),("신이 난 작화선생","wild artistic excitement, wide shining eyes, a huge grin, the pencil behind the ear"),"calves, buttocks, shoulder and biceps"),
("knee","x1","무릎 올려 차기","a rising knee strike: standing on the toes of the left foot, the right knee driven up to waist height, both hands pulling down as if holding an opponent, trunk slightly leaning back",("치켜든 무릎","the raised knee: kneecap, front thigh muscles bunched above it, pulled-back heel"),("씩씩한 얼굴","white oval eyes narrowed into a brave look, small open mouth, ribbon and ponytail flying"),"hip flexors, front thigh and belly"),
("guard","sia","두 팔로 막기","a braced block: both forearms crossed in front of the face, chin tucked, wide staggered stance, rear leg pushing, hair blown backward by the force",("엇갈린 두 팔","the two crossed forearms and fists: tensed muscles, wrist tendons, the crossing point"),("버티는 눈","only the eyes and brows visible above the crossed forearms, teeth gritted, eyes unshaken"),"forearms, shoulders and front thighs"),
("flying","haru","뛰어 차기","a flying kick in mid-air: the right leg fully extended forward, the left leg folded under the body, both arms thrown back for balance, hair and top hem trailing behind, clear empty space and a small shadow on the floor below",("뻗은 발","the extended foot in front: sole, toes pulled back, ankle and shin"),("날아가는 표정","fearless joy, mouth open, bangs blown up, eyes on the target"),"front thigh, buttocks and belly")]
CAM=[
("base","옆에서 전신","기준이 되는 그림. 자세와 힘의 길이 가장 잘 보인다","full body from head to toe in pure side view, facing right, camera at chest height, about 5 meters away, no perspective exaggeration","camera at chest height, pure side view, full body",(90,0,5)),
("low","발밑에서 올려다보기","크고 강해 보인다","camera almost on the floor in front of the person, tilted up: the near foot or leg is large, the head smaller and higher, the horizon at ankle height, only empty white sky behind; full body still inside the frame","camera on the floor looking up, horizon at ankle height",(35,-30,3)),
("high","머리 위에서 내려다보기","발의 자리와 몸의 비틀림이 보인다","camera high above and in front, looking steeply down: head and shoulders large, legs foreshortened, both feet and the shadow on the floor clearly visible; full body inside the frame","camera high above looking steeply down, floor and shadow visible",(40,55,4)),
("front","정면 코앞","보는 사람이 상대가 된다","camera directly in front of the person and very close, wide-angle lens: the striking part (fist, foot, knee, crossed arms or hammer head) comes straight at the viewer and is the largest thing in the frame, face and body behind it, strong foreshortening","camera directly in front, wide-angle, the striking part comes at the viewer",(0,0,1.5)),
("back","뒤에서 비스듬히","등과 다리의 근육이 보이고 앞에 무엇이 있는지 궁금해진다","three-quarter back view from behind the person's shoulder, camera at shoulder-blade height: the working back, shoulder and leg muscles are clear, the face is turned away or only a cheek is seen; from head to calves","three-quarter back view from behind the shoulder",(150,5,3)),
("part","","힘이 끝나는 곳을 크게 본다","EXTREME CLOSE-UP that fills three quarters of the frame","extreme close-up filling the frame",(60,0,.5)),
("face","","무엇을 느끼는지 전한다","CLOSE-UP of the face, from the top of the head to the collarbones, the head filling most of the frame, taken at the same moment of the action","close-up of the face, head to collarbones",(30,0,.8))]
END="The person is an adult in their twenties with an adult face and adult proportions of about 7 heads tall, in ordinary sportswear, shown for an action-drawing lesson for artists. Friendly sparring demonstration, no opponent in the picture, no wounds, no blood, no nudity, not sexual. Not resembling any real person or existing character. Plain white background, only a simple floor shadow. No text, letters, numbers, arrows or logos in the image."
def prompt(a,c):
    k,w,n,pose,part,face,mus=a;ck,cn,why,cam,_,_=c;nm,desc,_,sx=P[w]
    if ck=="base": ref="Attached pictures: (1) this person's character sheet: copy the face, hair, clothes and body shape exactly"+(" (use only the LEFT person, X1; the opposite side characters must not appear)" if w=="x1" else "")+"; (2) pencil style only, do NOT copy its people."
    else: ref="Attached pictures: (1) the SAME moment already drawn from the side: keep the same person, the same frozen pose, clothes, hair and pencil style, but MOVE THE CAMERA; do not repeat its side view; (2) character sheet for the face and clothes only."
    if w=="moa": ref+=" The last attached picture shows the wooden practice hammer; use only the hammer from it."
    if w=="x2" and ck=="base": ref+=" The last attached picture is for his face, beret and glasses."
    cl=cam
    if ck=="part": cl+=f": {part[1]}. Only this part of the body is in sharp focus; the rest is cropped or faint. No face."
    if ck=="face": cl+=f". Expression: {face[1]}. The shoulders show the direction of the action."
    sh="wide 16:9"
    return f"""Illustration, {sh}. EXACTLY ONE PERSON.
CAMERA (most important): {cl}.
{ref}
{PEN}
Person: {desc}. Clothes: {W if w!='x2' else 'slate-gray fitted sleeveless training top, dark-gray knee-length athletic shorts, barefoot, no logos'}.
{OUT[sx] if ck not in ("part","face") else "Same build as in the attached pictures."}
Frozen pose: {pose}.
Muscles to show clearly with hatching: {mus}. Two arms and two legs only, correct hands with five fingers.
{END}"""
def jobs(i):
    o=[]
    for a in A[i*4:i*4+4]:
        w=a[1];sh=P[w][2]
        for c in CAM:
            r=(sh+["refs/style_front.png"]) if c[0]=="base" else [f"out:cam_{a[0]}_base"]+sh
            if w=="moa":r=r+["refs/weapons.png"]
            if w=="x2" and c[0]=="base":r=r+["refs/x2_male.png"]
            cn={"part":a[4][0]+" 확대","face":"표정 확대 — "+a[5][0]}.get(c[0],c[1])
            o.append(dict(key=f"cam_{a[0]}_{c[0]}",size="1536x1024",refs=r,page="촬영편",part=f"{a[2]} · {cn}",alt=f"{P[w][0]}의 {a[2]} — {cn}",prompt=prompt(a,c)))
    return o

SIDE="""SIDE OUTLINE (most important). The two torsos must have DIFFERENT outlines, not the same outline in two colors.
Woman: the bust projects clearly, about 9 to 12 cm in front of the ribs just below it (close to half of her head height), softly rounded under the tank top; directly below the bust the front line turns IN to the ribs and a slim waist, and the back line curves in at the waist and out again at the hips, one flowing S-curve. Natural adult proportions, but never flat.
Man: a deep, high rib cage with a flat, firm chest; the thickest point is higher, near the armpit; from the chest to the waist the front line is almost straight, the waist is thick, and the hips are narrow and flat.
Test: filled with solid black, the two silhouettes must still be told apart."""
END2=END.replace("The person is an adult in their twenties","Both people are adults in their twenties").replace("no opponent in the picture, ","")
def J(k,r,part,alt,p):return dict(key=k,size="1536x1024",refs=r,page="1장·5장",part=part,alt=alt,prompt=p)
D2=P["x2"][1]
X7=[J("side_pair_r",["refs/sia_shorts_sheet.png","refs/x2_shape_front.png","refs/style_front.png"],"1장 네 번째 문제","옆모습의 윤곽이 다른 시아와 X2",f"""Illustration, wide 16:9. Figure study: EXACTLY TWO PEOPLE standing apart, both in PURE SIDE VIEW facing right, full body from head to feet, relaxed upright stance, arms held slightly BACK so that the whole front line from the neck to the thigh is uncovered.
{PEN}
Attached pictures: (1) Sia's character sheet: face, hair and build; (2) X2's body shape and clothes; (3) pencil style only.
LEFT: {P['sia'][1]}, slender; her long hair is tied up in one high bun so that the back line is uncovered. Clothes: {W}.
RIGHT: {D2}. Clothes: slate-gray fitted sleeveless top, dark-gray close-fitting knee-length shorts, barefoot.
{SIDE}
{END2}"""),
J("z_side_r",["refs/sia_shorts_sheet.png","refs/x2_shape_front.png","refs/style_front.png"],"1장 네 번째 문제","옆구리 확대 — 윤곽이 다른 여성과 X2",f"""Close-up anatomy study, wide 16:9, two halves side by side with a clear empty gap.
{PEN}
Attached pictures: (1) Sia: light skin and slim build only; (2) X2's body shape; (3) pencil style only.
Framing: LEFT half, the adult woman Sia; RIGHT half, the adult man X2. Side view of the torso from the armpit to the hip bone, both facing right, the near arm raised forward so the side is uncovered. No faces, no long hair in front of the body.
Clothes for both: a cropped gray athletic tank top that ends just below the ribs, and dark-gray training shorts with the waistband at the waist.
Left: light skin left as white paper, pencil hatching only on the working muscles. Right: solid dark graphite body, muscles shown with light pencil lines; a teal wristband is the only color.
{SIDE}
Muscles to make readable inside these outlines: the external obliques and the finger-shaped serratus muscle over the ribs. Larger volume and clearer grooves on the man, longer and softer transitions on the woman.
{END2}""")]
TH=f"""EXACTLY TWO PEOPLE and EXACTLY FOUR ARMS. List of the arms (most important): 1) Sia's right arm, LIGHT skin from shoulder to fingers, wraps around X2's waist; 2) Sia's left arm, LIGHT skin from shoulder to fingers, holds X2's wrist; 3) X2's right arm, DARK from shoulder to fingers with a teal wristband, is the one held by Sia; 4) X2's left arm, DARK from shoulder to fingers with a teal wristband, hangs down freely. No arm changes from dark to light. Trace every hand back to its own shoulder."""
X8=[J("b5_3_a_r",["refs/sia_shorts_sheet.png","refs/x2_shape_front.png","refs/style_front.png"],"5장 3단계 다시","X2를 허리에 메고 두 발로 버티는 시아 — 팔 네 개가 제자리에 있다",f"""Illustration, wide 16:9. The lifting moment of a hip throw in friendly practice, full body, side view.
{TH}
{PEN}
Attached pictures: (1) Sia's character sheet; (2) X2's body shape, face and clothes; (3) pencil style only.
Person 1: {P['sia'][1]}, slender. Clothes: {W}.
Person 2: {D2}, broad male build. Clothes: slate-gray fitted sleeveless top, dark-gray knee-length shorts, barefoot.
Scene: X2 lies face down across Sia's lower back, his feet just off the floor. Sia stands on both feet spread wider than her shoulders, knees bent, upper body leaning forward, so that the combined weight is above her feet. Leave a thin white rim between the two bodies wherever they overlap.
{OUT['f']}
{END2}"""),
J("b5_3_b_r",["out:b5_3_a_r","refs/sia_shorts_sheet.png","refs/x2_shape_front.png"],"5장 3단계 비교 다시","발을 모은 채 X2를 메어 넘어갈 듯한 시아",f"""Same image as the first attached picture: same art style, people, clothes and background. Change only: Sia's feet are close together, her legs are straight and her upper body is upright, so the two bodies tip and look about to fall over; she looks alarmed. Keep the same framing.
{TH}
{END2}""")]
if __name__=="__main__":
    import json
    for n,L in((7,X7+jobs(0)),(8,X8+jobs(1))):
        assert len(L)==30 and all(len(j["refs"])<=5 for j in L)
        open(f"p{n}/jobs.jsonl","w").write("".join(json.dumps(j,ensure_ascii=False)+"\n" for j in L))
