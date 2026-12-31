**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 구조 먼저 그리기 연구실 19 · 격투·전투 편

핵심 질문: **"왜 이 그림은 때리는 척하는 것처럼 보일까?"**

18편이 한 사람의 자세를 다뤘다면, 19편은 부딪치는 두 사람과 단체전을 다룹니다.

또 하나의 주제는 **남녀의 근육**입니다. 같은 동작에서 어느 근육이 일하는지, 여성과 남성의 몸에서 어떻게 보이는지 견줍니다.

- 페이지: [목차](https://adminmrobo.github.io/drawing_lab_19/) · 1장 거리(`01_distance.html`) · 2장 공격의 길(`02_attack_line.html`) · 3장 순간(`03_moment.html`) · 4장 맞은 몸(`04_reaction.html`) · 5장 잡기(`05_grab.html`) · 6장 무기(`06_weapon.html`) · 7장 맞부딪힘(`07_clash.html`) · 8장 배경의 힘(`08_background.html`) · 9장 여럿(`09_team.html`) · 10장 네 장면(`10_four_cuts.html`) · 11장 실패 실험실(`11_failure_lab.html`) · 12장 실전 연습장(`12_practice.html`) · 특별편 근육의 정도 0~100(`muscle.html`) · 촬영편 한 동작 일곱 카메라(`camera.html`) · 동영상편(`video.html`, 영상은 `assets/video`).
- 빌드와 점검: `python3 build/build.py` → `python3 build/check_numbers.py` → 로컬 서버(8765)를 켜고 `python3 build/check_pages.py` → `python3 build/check_booths.py`(연습장 판정)
- 페르소나 검토: [docs/persona_review.md](docs/persona_review.md)
- 그림 요청문 첫 묶음 30장(X2 시트 1, 남녀 근육 비교 2, 던지기 1, 화풍 비교 1, 표지 13, 1·2장 본문과 비교 12): [docs/gpt_jobs/jobs_01.jsonl](docs/gpt_jobs/jobs_01.jsonl)
- 둘째 묶음 30장(부위 확대 5, 근육의 정도 0~100 열네 장, 3·4장 본문 8, 무기 시트 1, 표지 고치기 2): [docs/gpt_jobs/jobs_02.jsonl](docs/gpt_jobs/jobs_02.jsonl)
- 셋째 묶음 30장(체형 기준 시트 4, 나란히 3, 뒷모습 근육 0~100 열 장, 같은 숫자 다른 몸 2, 부위 확대 3, 이야기 장면 2, 4·5장 본문 6): [docs/gpt_jobs/jobs_03.jsonl](docs/gpt_jobs/jobs_03.jsonl)
- 넷째 묶음 30장(시아 구하기: 원인 가리기 4, 고친 체형과 근육 0~100, 식구마다 다른 체형, 이야기 장면 3): [docs/gpt_jobs/jobs_04.jsonl](docs/gpt_jobs/jobs_04.jsonl)
- 다섯째 묶음 30장(이야기 장면 다시, 5~9장 본문): [docs/gpt_jobs/jobs_05.jsonl](docs/gpt_jobs/jobs_05.jsonl)
- 여섯째 묶음 30장(근육과 부드러움. 모델은 여성 식구 전원, 짧은 탱크톱과 반바지): [docs/gpt_jobs/jobs_06.jsonl](docs/gpt_jobs/jobs_06.jsonl)
- 동영상 작업 요청문(젠스파크·구글 플로우): [docs/video_jobs](docs/video_jobs) · 02번 24개(네 장면 5개 포함) [docs/video_jobs_02](docs/video_jobs_02) · 02번 결과 22개 검수 [docs/video_check_02.md](docs/video_check_02.md)
- 그림 검수: [01번](docs/img_check_01.md) · [02번](docs/img_check_02.md) · [03번](docs/img_check_03.md) · [04번](docs/img_check_04.md)
- 참고 도서: 羽山淳一, 『アニメーターズ・スケッチ 動きのある人物スケッチ集 筋肉キャラクター編』, 玄光社, 2018. 원리만 참고했으며 책의 그림과 문장은 싣지 않습니다.

글 · 안상선 ((주)M-Robo 대표) · 캐릭터 저작권자 안상선
- 일곱째·여덟째 묶음 각 30장(촬영편 동작 8 × 카메라 7, 옆모습 다시, 5장 메치기 다시): [07](docs/gpt_jobs/jobs_07.jsonl) · [08](docs/gpt_jobs/jobs_08.jsonl)
- 열한째 묶음 30장(10장 네 장면, 11장 실패와 고침, 12장 연습장 장면, 채색 완성 그림, 하루의 뛰어 차기 다시): [docs/gpt_jobs/jobs_11.jsonl](docs/gpt_jobs/jobs_11.jsonl)
- 열두째 묶음 10장(10장 그림 다시. 모아의 머리를 하나로): [docs/gpt_jobs/jobs_12.jsonl](docs/gpt_jobs/jobs_12.jsonl) · 검수 [docs/img_check_12.md](docs/img_check_12.md) · 11번 검수: [docs/img_check_11.md](docs/img_check_11.md)
- 구조 분해: [`structure.html`](structure.html) — 완성 그림 6장에서 두 사람의 뼈대와 닿은 곳을 짚는다. 첫 화면의 움직이는 메뉴도 함께 만든다(`build/structure_page.py`, 자료 `build/structure_data.py`, 구조도 `assets/structure/`)
- 열셋째 묶음 12장(구조 분해 다시 만들기, 문장만 / 구조도까지): [docs/gpt_jobs/jobs_13.jsonl](docs/gpt_jobs/jobs_13.jsonl) · 검수 [docs/img_check_13.md](docs/img_check_13.md)
- 인형으로 직접 돌려 보기: 1·2·3·4·6·8장 끝에 그 장의 자세를 한 일곱 인형을 두고 [캐릭터 엔진](https://adminmrobo.github.io/drawing_lab_engine_part01/)의 같은 장면으로 연결합니다. 자료 `build/dolls.json`, 그림 `assets/dolls/`, 넣는 코드 `build/add_dolls.py`

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_19/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_19/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_19/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_19/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_19/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_19/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_19/index.vi.html) |
<!-- /i18n:langtable -->

---

<a id="en"></a>

# Structure First Drawing Lab 19 · Fighting and Combat

Core question: **"Why does this picture look like a pretend strike?"**

Ch. 18 dealt with the pose of one person; Ch. 19 deals with two people clashing and group matches.

The other theme is **muscle levels of men and women**. We compare which muscles work in the same motion and how they look on women's and men's bodies.

- Pages: [Index](https://adminmrobo.github.io/drawing_lab_19/index.en.html) · Ch. 1 Distance (`01_distance.html`) · Ch. 2 Path of Attack (`02_attack_line.html`) · Ch. 3 Moment (`03_moment.html`) · Ch. 4 The Body That Was Hit (`04_reaction.html`) · Ch. 5 Grab (`05_grab.html`) · Ch. 6 Weapons (`06_weapon.html`) · Ch. 7 Clash (`07_clash.html`) · Ch. 8 Power of the Background (`08_background.html`) · Ch. 9 Group (`09_team.html`) · Ch. 10 Four Scenes (`10_four_cuts.html`) · Ch. 11 Failure Lab (`11_failure_lab.html`) · Ch. 12 Practice Lab (`12_practice.html`) · Special Chapter muscle level 0–100 (`muscle.html`) · Camera Chapter one motion, seven cameras (`camera.html`) · Video Chapter (`video.html`, videos in `assets/video`).
- Build and checks: `python3 build/build.py` → `python3 build/check_numbers.py` → start the local server (8765) and run `python3 build/check_pages.py` → `python3 build/check_booths.py` (practice lab judging)
- Persona review: [docs/persona_review.md](docs/persona_review.md)
- First batch of 30 image request texts (X2 sheet 1, men and women muscle comparison 2, throw 1, style comparison 1, covers 13, Ch. 1–2 body and comparison 12): [docs/gpt_jobs/jobs_01.jsonl](docs/gpt_jobs/jobs_01.jsonl)
- Second batch of 30 (close-ups of body parts 5, muscle level 0–100 fourteen pictures, Ch. 3–4 body 8, weapon sheet 1, cover fixes 2): [docs/gpt_jobs/jobs_02.jsonl](docs/gpt_jobs/jobs_02.jsonl)
- Third batch of 30 (body-type reference sheets 4, side by side 3, back-view muscle level 0–100 ten pictures, same number different body 2, body-part close-ups 3, story scenes 2, Ch. 4–5 body 6): [docs/gpt_jobs/jobs_03.jsonl](docs/gpt_jobs/jobs_03.jsonl)
- Fourth batch of 30 (Getting Sia back: finding the cause 4, corrected body types and muscle level 0–100, a different body type for each family member, story scenes 3): [docs/gpt_jobs/jobs_04.jsonl](docs/gpt_jobs/jobs_04.jsonl)
- Fifth batch of 30 (story scenes redone, body of Ch. 5–9): [docs/gpt_jobs/jobs_05.jsonl](docs/gpt_jobs/jobs_05.jsonl)
- Sixth batch of 30 (muscle and softness. All models are women in our family, in short tank tops and shorts): [docs/gpt_jobs/jobs_06.jsonl](docs/gpt_jobs/jobs_06.jsonl)
- Video request texts (Genspark and Google Flow): [docs/video_jobs](docs/video_jobs) · Batch 02, 24 items (including 5 for the four scenes) [docs/video_jobs_02](docs/video_jobs_02) · Batch 02 results, 22 items checked [docs/video_check_02.md](docs/video_check_02.md)
- Image checks: [Batch 01](docs/img_check_01.md) · [Batch 02](docs/img_check_02.md) · [Batch 03](docs/img_check_03.md) · [Batch 04](docs/img_check_04.md)
- Reference book: 羽山淳一, 『アニメーターズ・スケッチ 動きのある人物スケッチ集 筋肉キャラクター編』, 玄光社, 2018. Only the principles were referenced; the book's pictures and sentences are not included.

Written by Ahn Sangsun (CEO, M-Robo Inc.) · Character copyright holder: Ahn Sangsun
- Batches 7 and 8, 30 each (Camera Chapter: 8 motions × 7 cameras, side profile again, Ch. 5 throw again): [07](docs/gpt_jobs/jobs_07.jsonl) · [08](docs/gpt_jobs/jobs_08.jsonl)
- Batch 11 of 30 (Ch. 10 four scenes, Ch. 11 failures and fixes, Ch. 12 practice-lab scenes, colored finished pictures, Haru's jumping kick redone): [docs/gpt_jobs/jobs_11.jsonl](docs/gpt_jobs/jobs_11.jsonl)
- Batch 12 of 10 (Ch. 10 pictures redone; Moa's hair as one): [docs/gpt_jobs/jobs_12.jsonl](docs/gpt_jobs/jobs_12.jsonl) · Check [docs/img_check_12.md](docs/img_check_12.md) · Ch. 11 check: [docs/img_check_11.md](docs/img_check_11.md)
- Structure breakdown: [`structure.html`](structure.en.html) — traces the skeletons and points of contact of two people in six finished pictures. A moving menu on the first screen is also made (`build/structure_page.py`, data `build/structure_data.py`, structure guides `assets/structure/`)
- Batch 13 of 12 (structure breakdown redone, sentence only / with structure guide): [docs/gpt_jobs/jobs_13.jsonl](docs/gpt_jobs/jobs_13.jsonl) · Check [docs/img_check_13.md](docs/img_check_13.md)
- Turn the dolls yourself: at the end of pictures 1, 2, 3, 4, 6, and 8, seven dolls posing that picture's pose are placed and linked to the same scene in the [Character Engine](https://adminmrobo.github.io/drawing_lab_engine_part01/). Data `build/dolls.json`, pictures `assets/dolls/`, insertion code `build/add_dolls.py`

## Language

This series is available in the Korean original and six foreign-language editions.

- To choose a language, pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto-switch: On your first visit to a Korean page, if your browser language is a supported language, you are moved to that language edition. Opening a translated address keeps you there.
- Add `?lang=en` to the end of an address to open that language directly.
- Language edition files are named `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [View now](https://adminmrobo.github.io/drawing_lab_19/index.html) |
| English | `index.en.html` | [View now](https://adminmrobo.github.io/drawing_lab_19/index.en.html) |
| 中文 | `index.zh.html` | [View now](https://adminmrobo.github.io/drawing_lab_19/index.zh.html) |
| 日本語 | `index.ja.html` | [View now](https://adminmrobo.github.io/drawing_lab_19/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View now](https://adminmrobo.github.io/drawing_lab_19/index.uz.html) |
| Русский | `index.ru.html` | [View now](https://adminmrobo.github.io/drawing_lab_19/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View now](https://adminmrobo.github.io/drawing_lab_19/index.vi.html) |
<!-- /i18n:langtable -->

---

<a id="zh"></a>

# 先画结构 研究室 19 · 格斗与战斗篇

核心问题：**"为什么这幅画看起来像是在假装打？"**

第18篇讨论的是一个人的姿势，第19篇讨论相互碰撞的两个人与团体战。

另一个主题是**男女的肌肉**。比较同一动作中哪块肌肉在工作，以及在男女身体上分别如何呈现。

- 页面：[目录](https://adminmrobo.github.io/drawing_lab_19/index.zh.html) · 第1章 距离(`01_distance.html`) · 第2章 攻击路线(`02_attack_line.html`) · 第3章 瞬间(`03_moment.html`) · 第4章 被击中的身体(`04_reaction.html`) · 第5章 抓投(`05_grab.html`) · 第6章 武器(`06_weapon.html`) · 第7章 交锋(`07_clash.html`) · 第8章 背景之力(`08_background.html`) · 第9章 多人(`09_team.html`) · 第10章 四个场景(`10_four_cuts.html`) · 第11章 失败实验室(`11_failure_lab.html`) · 第12章 实战练习场(`12_practice.html`) · 特别篇 肌肉程度0~100(`muscle.html`) · 拍摄篇 一个动作七台相机(`camera.html`) · 视频篇(`video.html`，视频在 `assets/video`)。
- 构建与检查：`python3 build/build.py` → `python3 build/check_numbers.py` → 启动本地服务器(8765)后运行 `python3 build/check_pages.py` → `python3 build/check_booths.py`（练习场判定）
- 审阅：[docs/persona_review.md](docs/persona_review.md)
- 图片请求文第一批30张（X2设定表1、男女肌肉对比2、投掷1、画风对比1、封面13、第1·2章正文对比12）：[docs/gpt_jobs/jobs_01.jsonl](docs/gpt_jobs/jobs_01.jsonl)
- 第二批30张（部位放大5、肌肉程度0~100十四张、第3·4章正文8、武器设定表1、封面修改2）：[docs/gpt_jobs/jobs_02.jsonl](docs/gpt_jobs/jobs_02.jsonl)
- 第三批30张（体型基准设定表4、并排3、背影肌肉0~100十张、同一数字不同身体2、部位放大3、故事场景2、第4·5章正文6）：[docs/gpt_jobs/jobs_03.jsonl](docs/gpt_jobs/jobs_03.jsonl)
- 第四批30张（救西娅：找出原因4、修改后的体型与肌肉0~100、各家人不同的体型、故事场景3）：[docs/gpt_jobs/jobs_04.jsonl](docs/gpt_jobs/jobs_04.jsonl)
- 第五批30张（故事场景重做，第5~9章正文）：[docs/gpt_jobs/jobs_05.jsonl](docs/gpt_jobs/jobs_05.jsonl)
- 第六批30张（肌肉与柔和。模特为女性家人全员，短款运动背心和短裤）：[docs/gpt_jobs/jobs_06.jsonl](docs/gpt_jobs/jobs_06.jsonl)
- 视频作业请求文（Genspark·Google Flow）：[docs/video_jobs](docs/video_jobs) · 第02批24个（含四场景5个）[docs/video_jobs_02](docs/video_jobs_02) · 第02批结果22个检查 [docs/video_check_02.md](docs/video_check_02.md)
- 图片检查：[第01批](docs/img_check_01.md) · [第02批](docs/img_check_02.md) · [第03批](docs/img_check_03.md) · [第04批](docs/img_check_04.md)
- 参考书：羽山淳一，『アニメーターズ・スケッチ 動きのある人物スケッチ集 筋肉キャラクター編』，玄光社，2018。只参考了原理，未收录书中的图和文字。

文 · Ahn Sangsun（M-Robo 公司 CEO） · 角色著作权人 Ahn Sangsun
- 第七、第八批各30张（拍摄篇动作8 × 相机7，侧面重做，第5章 抓投重做）：[07](docs/gpt_jobs/jobs_07.jsonl) · [08](docs/gpt_jobs/jobs_08.jsonl)
- 第十一批30张（10章四场景、11章失败与修正、12章练习场场景、上色完成图、Haru跳跃踢重做）：[docs/gpt_jobs/jobs_11.jsonl](docs/gpt_jobs/jobs_11.jsonl)
- 第十二批10张（重做10章画面。把茉雅的发髻合为一个）：[docs/gpt_jobs/jobs_12.jsonl](docs/gpt_jobs/jobs_12.jsonl) · 检查 [docs/img_check_12.md](docs/img_check_12.md) · 第11批检查：[docs/img_check_11.md](docs/img_check_11.md)
- 结构分解：[`structure.html`](structure.zh.html) —— 从完成图6张中标出两人的骨架和接触处。首页的可动菜单也一并制作（`build/structure_page.py`，资料 `build/structure_data.py`，结构图 `assets/structure/`）
- 第十三批12张（重做结构分解，仅文字 / 到结构图）：[docs/gpt_jobs/jobs_13.jsonl](docs/gpt_jobs/jobs_13.jsonl) · 检查 [docs/img_check_13.md](docs/img_check_13.md)
- 亲手转动人偶：在第1·2·3·4·6·8章末尾放置该章姿势的七个人偶，并与[角色引擎](https://adminmrobo.github.io/drawing_lab_engine_part01/)的同一场景相连。资料 `build/dolls.json`，图 `assets/dolls/`，嵌入代码 `build/add_dolls.py`

## 语言

本系列可以阅读韩文原版以及6个外文版。

- 选择方法：在页面最上方菜单的🌐语言选择框，或右下角的🌐横幅中进行选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩文页面时，若浏览器语言为支持的语言，就会切换到该语言版本。若通过译本地址进入，则直接打开。
- 在地址末尾加上`?lang=en`这样的参数，即可直接以该语言打开。
- 语言版文件名的格式为`名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_19/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_19/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_19/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_19/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_19/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_19/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_19/index.vi.html) |
<!-- /i18n:langtable -->

---

<a id="ja"></a>

# 構造からまず描く 研究室 19 · 格闘・戦闘編

核心の質問：**「なぜこの絵は殴るふりをしているように見えるのか？」**

18編が一人の姿勢を扱ったのに対し、19編はぶつかり合う二人と団体戦を扱います。

もう一つの主題は**男女の筋肉**です。同じ動作でどの筋肉が働くのか、女性と男性の体でどう見えるかを比べます。

- ページ：[目次](https://adminmrobo.github.io/drawing_lab_19/index.ja.html) · 1章 距離(`01_distance.html`) · 2章 攻撃の道(`02_attack_line.html`) · 3章 瞬間(`03_moment.html`) · 4章 打たれた体(`04_reaction.html`) · 5章 つかみ技(`05_grab.html`) · 6章 武器(`06_weapon.html`) · 7章 激突(`07_clash.html`) · 8章 背景の力(`08_background.html`) · 9章 複数(`09_team.html`) · 10章 四場面(`10_four_cuts.html`) · 11章 失敗実験室(`11_failure_lab.html`) · 12章 実践演習場(`12_practice.html`) · 特別編 筋肉の度合い 0~100(`muscle.html`) · 撮影編 一つの動作を七台のカメラで(`camera.html`) · 動画編(`video.html`、映像は`assets/video`)。
- ビルドと点検：`python3 build/build.py` → `python3 build/check_numbers.py` → ローカルサーバー（8765）を起動して `python3 build/check_pages.py` → `python3 build/check_booths.py`（演習場の判定）
- ペルソナ検討：[docs/persona_review.md](docs/persona_review.md)
- 絵の依頼文 最初のまとめ30枚（X2シート1、男女の筋肉比較2、投げ1、画風比較1、表紙13、1・2章本文との比較12）：[docs/gpt_jobs/jobs_01.jsonl](docs/gpt_jobs/jobs_01.jsonl)
- 二つ目のまとめ30枚（部位の拡大5、筋肉の度合い0〜100の14枚、3・4章本文8、武器シート1、表紙の修正2）：[docs/gpt_jobs/jobs_02.jsonl](docs/gpt_jobs/jobs_02.jsonl)
- 三つ目のまとめ30枚（体型の基準シート4、並べ3、後ろ姿の筋肉0〜100の10枚、同じ数字で違う体2、部位の拡大3、物語の場面2、4・5章本文6）：[docs/gpt_jobs/jobs_03.jsonl](docs/gpt_jobs/jobs_03.jsonl)
- 四つ目のまとめ30枚（シアを救う：原因を探る4、直した体型と筋肉0〜100、仲間ごとに違う体型、物語の場面3）：[docs/gpt_jobs/jobs_04.jsonl](docs/gpt_jobs/jobs_04.jsonl)
- 五つ目のまとめ30枚（物語の場面をやり直し、5〜9章本文）：[docs/gpt_jobs/jobs_05.jsonl](docs/gpt_jobs/jobs_05.jsonl)
- 六つ目のまとめ30枚（筋肉と柔らかさ。モデルは女性の仲間全員、短いタンクトップと短パン）：[docs/gpt_jobs/jobs_06.jsonl](docs/gpt_jobs/jobs_06.jsonl)
- 動画作業の依頼文（Genspark・Googleフロー）：[docs/video_jobs](docs/video_jobs) · 02番 24個（四場面の5個を含む）[docs/video_jobs_02](docs/video_jobs_02) · 02番の結果22個の検収 [docs/video_check_02.md](docs/video_check_02.md)
- 絵の検収：[01番](docs/img_check_01.md) · [02番](docs/img_check_02.md) · [03番](docs/img_check_03.md) · [04番](docs/img_check_04.md)
- 参考図書：羽山淳一、『アニメーターズ・スケッチ 動きのある人物スケッチ集 筋肉キャラクター編』、玄光社、2018。原理だけを参考にしており、本の絵と文章は載せていません。

文 · Ahn Sangsun（株式会社M-Robo 代表） · キャラクター著作権者 Ahn Sangsun
- 七つ目・八つ目のまとめ各30枚（撮影編の動作8 × カメラ7、横顔のやり直し、5章の投げのやり直し）：[07](docs/gpt_jobs/jobs_07.jsonl) · [08](docs/gpt_jobs/jobs_08.jsonl)
- 十一個目のまとめ30枚（10章の四場面、11章の失敗と直し、12章の演習場の場面、彩色完成画、ハルの跳び蹴りのやり直し）：[docs/gpt_jobs/jobs_11.jsonl](docs/gpt_jobs/jobs_11.jsonl)
- 十二個目のまとめ10枚（10章の絵をやり直し。モアの髪を一つに）：[docs/gpt_jobs/jobs_12.jsonl](docs/gpt_jobs/jobs_12.jsonl) · 検収 [docs/img_check_12.md](docs/img_check_12.md) · 11番の検収：[docs/img_check_11.md](docs/img_check_11.md)
- 構造分解：[`structure.html`](structure.ja.html) — 完成した絵6枚から二人の骨組みと触れた所を示します。最初の画面の動くメニューも一緒に作ります（`build/structure_page.py`、資料 `build/structure_data.py`、構造図 `assets/structure/`）
- 十三個目のまとめ12枚（構造分解のやり直し、文章だけ／構造図まで）：[docs/gpt_jobs/jobs_13.jsonl](docs/gpt_jobs/jobs_13.jsonl) · 検収 [docs/img_check_13.md](docs/img_check_13.md)
- 人形を自分で回してみる：1・2・3・4・6・8章の終わりに、その章の姿勢をとった七体の人形を置き、[キャラクターエンジン](https://adminmrobo.github.io/drawing_lab_engine_part01/)の同じ場面とつなげます。資料 `build/dolls.json`、絵 `assets/dolls/`、組み込みコード `build/add_dolls.py`

## 言語

このシリーズは、韓国語の原本と外国語版6種で見ることができます。

- 選び方: 画面最上部のメニューにある🌐言語選択ボックス、または右下の🌐バナーから選べます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語のページに初めて入ると、ブラウザの言語が対応言語であれば、その言語版へ移動します。翻訳版のアドレスで入った場合は、そのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語で直接開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 直接見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_19/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_19/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_19/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_19/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_19/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_19/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_19/index.vi.html) |
<!-- /i18n:langtable -->

---

<a id="uz"></a>

# Avval tuzilmani chizing — Laboratoriya 19 · Jang va kurash

Asosiy savol: **"Nega bu rasm urayotganga oʻxshatib turgandek koʻrinadi?"**

18-qism bir kishining holatiga bagʻishlangan boʻlsa, 19-qism toʻqnashayotgan ikki kishi va jamoaviy bellashuvni qamraydi.

Yana bir mavzu — **erkak va ayol mushaklari**. Bir xil harakatda qaysi mushak ishlashi va ayol hamda erkak tanasida qanday koʻrinishini solishtiramiz.

- Sahifalar: [Mundarija](https://adminmrobo.github.io/drawing_lab_19/index.uz.html) · 1-bob Masofa (`01_distance.html`) · 2-bob Hujum yoʻli (`02_attack_line.html`) · 3-bob Lahza (`03_moment.html`) · 4-bob Zarba yegan tana (`04_reaction.html`) · 5-bob Ushlash (`05_grab.html`) · 6-bob Qurol (`06_weapon.html`) · 7-bob Toʻqnashuv (`07_clash.html`) · 8-bob Fon kuchi (`08_background.html`) · 9-bob Koʻpchilik (`09_team.html`) · 10-bob Toʻrt sahna (`10_four_cuts.html`) · 11-bob Xatolar laboratoriyasi (`11_failure_lab.html`) · 12-bob Amaliyot xonasi (`12_practice.html`) · Maxsus bob Mushak darajasi 0~100 (`muscle.html`) · Suratga olish bobi Bitta harakat, yettita kamera (`camera.html`) · Video bobi (`video.html`, videolar `assets/video` da).
- Yigʻish va tekshirish: `python3 build/build.py` → `python3 build/check_numbers.py` → lokal serverni (8765) yoqib `python3 build/check_pages.py` → `python3 build/check_booths.py` (amaliyot xonasini tekshirish)
- Persona tekshiruvi: [docs/persona_review.md](docs/persona_review.md)
- Rasm soʻrov matnlarining birinchi toʻplami, 30 ta (X2 varagʻi 1, erkak va ayol mushaklari taqqosi 2, uloqtirish 1, uslub taqqosi 1, muqova 13, 1·2-bob matni va taqqoslar 12): [docs/gpt_jobs/jobs_01.jsonl](docs/gpt_jobs/jobs_01.jsonl)
- Ikkinchi toʻplam, 30 ta (qismlarni yaqinlashtirish 5, mushak darajasi 0~100 oʻn toʻrtta, 3·4-bob matni 8, qurol varagʻi 1, muqovani tuzatish 2): [docs/gpt_jobs/jobs_02.jsonl](docs/gpt_jobs/jobs_02.jsonl)
- Uchinchi toʻplam, 30 ta (gavda asos varagʻi 4, yonma-yon 3, orqa koʻrinish mushak 0~100 oʻnta, bir xil son — har xil tana 2, qismlarni yaqinlashtirish 3, hikoya sahnasi 2, 4·5-bob matni 6): [docs/gpt_jobs/jobs_03.jsonl](docs/gpt_jobs/jobs_03.jsonl)
- Toʻrtinchi toʻplam, 30 ta (Siyani qutqarish: sababni ajratish 4, tuzatilgan gavda va mushak 0~100, har oila aʼzosiga har xil gavda, hikoya sahnasi 3): [docs/gpt_jobs/jobs_04.jsonl](docs/gpt_jobs/jobs_04.jsonl)
- Beshinchi toʻplam, 30 ta (hikoya sahnalari qayta, 5~9-bob matni): [docs/gpt_jobs/jobs_05.jsonl](docs/gpt_jobs/jobs_05.jsonl)
- Oltinchi toʻplam, 30 ta (mushak va yumshoqlik. Modellar barcha ayol oila aʼzolari, kalta mayka va shortik): [docs/gpt_jobs/jobs_06.jsonl](docs/gpt_jobs/jobs_06.jsonl)
- Video ishlari soʻrov matnlari (Genspark, Google Flow): [docs/video_jobs](docs/video_jobs) · 02-toʻplam 24 ta (toʻrt sahna 5 tasi bilan) [docs/video_jobs_02](docs/video_jobs_02) · 02-toʻplamning 22 ta natijasi tekshiruvi [docs/video_check_02.md](docs/video_check_02.md)
- Rasm tekshiruvi: [01](docs/img_check_01.md) · [02](docs/img_check_02.md) · [03](docs/img_check_03.md) · [04](docs/img_check_04.md)
- Maʼlumot uchun kitob: 羽山淳一, 『アニメーターズ・スケッチ 動きのある人物スケッチ集 筋肉キャラクター編』, 玄光社, 2018. Faqat tamoyillaridan foydalanilgan, kitobdagi rasm va matnlar kiritilmagan.

Muallif · Ahn Sangsun (M-Robo kompaniyasi rahbari) · personajlar mualliflik huquqi egasi Ahn Sangsun
- Yettinchi va sakkizinchi toʻplam, har biri 30 ta (Suratga olish bobi: 8 harakat × 7 kamera, yon koʻrinish qayta, 5-bob uloqtirish qayta): [07](docs/gpt_jobs/jobs_07.jsonl) · [08](docs/gpt_jobs/jobs_08.jsonl)
- Oʻn birinchi toʻplam, 30 ta (10-bob toʻrt sahna, 11-bob xato va tuzatish, 12-bob amaliyot xonasi sahnalari, rangli tayyor rasmlar, Haruning sakrab tepishi qayta): [docs/gpt_jobs/jobs_11.jsonl](docs/gpt_jobs/jobs_11.jsonl)
- Oʻn ikkinchi toʻplam, 10 ta (10-bob rasmlari qayta. Moaning soch turmagi bir xil qilindi): [docs/gpt_jobs/jobs_12.jsonl](docs/gpt_jobs/jobs_12.jsonl) · tekshiruv [docs/img_check_12.md](docs/img_check_12.md) · 11-toʻplam tekshiruvi: [docs/img_check_11.md](docs/img_check_11.md)
- Tuzilmani ajratish: [`structure.html`](structure.uz.html) — 6 ta tayyor rasmda ikki kishining skeleti va tekkan joylari belgilanadi. Birinchi ekrandagi harakatlanuvchi menyu ham birga yaratiladi (`build/structure_page.py`, maʼlumot `build/structure_data.py`, tuzilma chizmalari `assets/structure/`)
- Oʻn uchinchi toʻplam, 12 ta (tuzilmani ajratishdan qayta yaratish: faqat gap / tuzilma chizmasi bilan): [docs/gpt_jobs/jobs_13.jsonl](docs/gpt_jobs/jobs_13.jsonl) · tekshiruv [docs/img_check_13.md](docs/img_check_13.md)
- Qoʻgʻirchoqni oʻzingiz aylantiring: 1, 2, 3, 4, 6, 8-boblar oxirida shu bob holatini olgan yettita qoʻgʻirchoq qoʻyilgan va [Personaj dvigateli](https://adminmrobo.github.io/drawing_lab_engine_part01/)dagi xuddi shu sahnaga ulanadi. Maʼlumot `build/dolls.json`, rasmlar `assets/dolls/`, qoʻshadigan kod `build/add_dolls.py`

## Til

Bu turkumni koreyscha asl nusxada va 6 ta xorijiy tildagi nusxada koʻrish mumkin.

- Tanlash usuli: ekranning eng yuqorisidagi menyuda joylashgan 🌐 til tanlash oynasidan yoki pastki oʻng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreyscha sahifaga birinchi marta kirganingizda, brauzer tili qoʻllab-quvvatlanadigan tillardan biri boʻlsa, oʻsha tildagi nusxaga oʻtiladi. Tarjima nusxasining manzili orqali kirsangiz, u shundayligicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, sahifa darhol oʻsha tilda ochiladi.
- Til nusxalarining fayllari `nom.til-kodi.html` koʻrinishida boʻladi.

<!-- i18n:langtable -->
| Til | Fayl nomi | Koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Koʻrish](https://adminmrobo.github.io/drawing_lab_19/index.html) |
| English | `index.en.html` | [Koʻrish](https://adminmrobo.github.io/drawing_lab_19/index.en.html) |
| 中文 | `index.zh.html` | [Koʻrish](https://adminmrobo.github.io/drawing_lab_19/index.zh.html) |
| 日本語 | `index.ja.html` | [Koʻrish](https://adminmrobo.github.io/drawing_lab_19/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Koʻrish](https://adminmrobo.github.io/drawing_lab_19/index.uz.html) |
| Русский | `index.ru.html` | [Koʻrish](https://adminmrobo.github.io/drawing_lab_19/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Koʻrish](https://adminmrobo.github.io/drawing_lab_19/index.vi.html) |
<!-- /i18n:langtable -->

---

<a id="ru"></a>

# Сначала рисуем структуру · Лаборатория 19 · Бой и сражение

Главный вопрос: **«Почему кажется, что на этом рисунке бьют понарошку?»**

Если выпуск 18 был о позе одного человека, то выпуск 19 — о двух сталкивающихся и о командном бое.

Ещё одна тема — **мускулатура мужчин и женщин**. Сравниваем, какие мышцы работают в одном и том же движении и как это выглядит на женском и мужском теле.

- Страницы: [Оглавление](https://adminmrobo.github.io/drawing_lab_19/index.ru.html) · глава 1 «Дистанция» (`01_distance.html`) · глава 2 «Путь удара» (`02_attack_line.html`) · глава 3 «Момент» (`03_moment.html`) · глава 4 «Тело после удара» (`04_reaction.html`) · глава 5 «Захват» (`05_grab.html`) · глава 6 «Оружие» (`06_weapon.html`) · глава 7 «Столкновение» (`07_clash.html`) · глава 8 «Сила фона» (`08_background.html`) · глава 9 «Много бойцов» (`09_team.html`) · глава 10 «Четыре кадра» (`10_four_cuts.html`) · глава 11 «Лаборатория ошибок» (`11_failure_lab.html`) · глава 12 «Тренировочный полигон» (`12_practice.html`) · спецглава «Степень мускулатуры 0–100» (`muscle.html`) · глава о съёмке «Одно движение, семь камер» (`camera.html`) · глава о видео (`video.html`, видео в `assets/video`).
- Сборка и проверка: `python3 build/build.py` → `python3 build/check_numbers.py` → запустить локальный сервер (8765) и `python3 build/check_pages.py` → `python3 build/check_booths.py` (проверка заданий полигона)
- Проверка персонами: [docs/persona_review.md](docs/persona_review.md)
- Первая партия запросов на рисунки, 30 шт. (лист X2 — 1, сравнение мускулатуры мужчин и женщин — 2, бросок — 1, сравнение стилей — 1, обложки — 13, основной текст и сравнения глав 1 и 2 — 12): [docs/gpt_jobs/jobs_01.jsonl](docs/gpt_jobs/jobs_01.jsonl)
- Вторая партия, 30 шт. (части тела крупно — 5, степень мускулатуры 0–100 — четырнадцать, основной текст глав 3 и 4 — 8, лист оружия — 1, исправление обложек — 2): [docs/gpt_jobs/jobs_02.jsonl](docs/gpt_jobs/jobs_02.jsonl)
- Третья партия, 30 шт. (опорные листы телосложения — 4, рядом — 3, мускулатура со спины 0–100 — десять, одно число на разных телах — 2, части крупно — 3, сюжетные сцены — 2, основной текст глав 4 и 5 — 6): [docs/gpt_jobs/jobs_03.jsonl](docs/gpt_jobs/jobs_03.jsonl)
- Четвёртая партия, 30 шт. (спасаем Сию: поиск причины — 4, исправленное телосложение и мускулатура 0–100, своё телосложение у каждого персонажа, сюжетные сцены — 3): [docs/gpt_jobs/jobs_04.jsonl](docs/gpt_jobs/jobs_04.jsonl)
- Пятая партия, 30 шт. (сюжетные сцены заново, основной текст глав 5–9): [docs/gpt_jobs/jobs_05.jsonl](docs/gpt_jobs/jobs_05.jsonl)
- Шестая партия, 30 шт. (мышцы и мягкость. Позируют все девушки компании, короткие топы и шорты): [docs/gpt_jobs/jobs_06.jsonl](docs/gpt_jobs/jobs_06.jsonl)
- Тексты запросов для видео (Genspark, Google Flow): [docs/video_jobs](docs/video_jobs) · партия 02, 24 шт. (включая 5 с четырьмя кадрами) [docs/video_jobs_02](docs/video_jobs_02) · проверка 22 результатов партии 02 [docs/video_check_02.md](docs/video_check_02.md)
- Проверка рисунков: [№ 01](docs/img_check_01.md) · [№ 02](docs/img_check_02.md) · [№ 03](docs/img_check_03.md) · [№ 04](docs/img_check_04.md)
- Справочная литература: 羽山淳一, 『アニメーターズ・スケッチ 動きのある人物スケッチ集 筋肉キャラクター編』, 玄光社, 2018. Использованы только принципы, рисунки и тексты книги не публикуются.

Текст · Ahn Sangsun (генеральный директор M-Robo) · правообладатель персонажей Ahn Sangsun
- Седьмая и восьмая партии по 30 шт. (глава о съёмке: 8 движений × 7 камер, виды сбоку заново, бросок из главы 5 заново): [07](docs/gpt_jobs/jobs_07.jsonl) · [08](docs/gpt_jobs/jobs_08.jsonl)
- Одиннадцатая партия, 30 шт. (четыре кадра главы 10, ошибки и исправления главы 11, сцены полигона главы 12, законченные цветные рисунки, удар Хару в прыжке заново): [docs/gpt_jobs/jobs_11.jsonl](docs/gpt_jobs/jobs_11.jsonl)
- Двенадцатая партия, 10 шт. (рисунки главы 10 заново. Одна причёска у Моа): [docs/gpt_jobs/jobs_12.jsonl](docs/gpt_jobs/jobs_12.jsonl) · проверка [docs/img_check_12.md](docs/img_check_12.md) · проверка партии 11: [docs/img_check_11.md](docs/img_check_11.md)
- Разбор структуры: [`structure.html`](structure.ru.html) — на 6 готовых рисунках отмечаются скелеты двоих и точки касания. Заодно создаётся анимированное меню первого экрана (`build/structure_page.py`, данные `build/structure_data.py`, схемы структуры `assets/structure/`)
- Тринадцатая партия, 12 шт. (переделки для разбора структуры: только текст / вместе со схемой структуры): [docs/gpt_jobs/jobs_13.jsonl](docs/gpt_jobs/jobs_13.jsonl) · проверка [docs/img_check_13.md](docs/img_check_13.md)
- Поверните кукол сами: в конце глав 1, 2, 3, 4, 6 и 8 стоят семь кукол в позе из этой главы со ссылкой на ту же сцену в [«Движке персонажей»](https://adminmrobo.github.io/drawing_lab_engine_part01/). Данные `build/dolls.json`, картинки `assets/dolls/`, код вставки `build/add_dolls.py`

## Языки

Эту серию можно читать на корейском языке оригинала и в 6 переводных версиях.

- Как выбрать: в списке выбора языка 🌐 в меню в самом верху экрана или на баннере 🌐 справа внизу. Выбранный язык запоминается в браузере.
- Автоматическое переключение: если вы впервые открываете корейскую страницу и язык браузера поддерживается, вы перейдёте на версию на этом языке. Если открыть адрес переводной версии, она откроется как есть.
- Если добавить в конец адреса, например, `?lang=en`, страница сразу откроется на этом языке.
- Файлы языковых версий имеют вид `имя.код_языка.html`.

<!-- i18n:langtable -->
| Языки | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_19/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_19/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_19/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_19/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_19/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_19/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_19/index.vi.html) |
<!-- /i18n:langtable -->

---

<a id="vi"></a>

# Vẽ cấu trúc trước · Phòng thí nghiệm 19 · Đối kháng và chiến đấu

Câu hỏi cốt lõi: **"Vì sao bức tranh này trông như giả vờ đấm?"**

Nếu Tập 18 bàn về tư thế của một người thì Tập 19 bàn về hai người va chạm và trận đấu đồng đội.

Một chủ đề nữa là **cơ bắp nam và nữ**. Ta so xem trong cùng một động tác, cơ nào làm việc và nó hiện ra thế nào trên cơ thể nữ và nam.

- Các trang: [Mục lục](https://adminmrobo.github.io/drawing_lab_19/index.vi.html) · Chương 1 Khoảng cách(`01_distance.html`) · Chương 2 Đường tấn công(`02_attack_line.html`) · Chương 3 Khoảnh khắc(`03_moment.html`) · Chương 4 Cơ thể trúng đòn(`04_reaction.html`) · Chương 5 Tóm bắt(`05_grab.html`) · Chương 6 Vũ khí(`06_weapon.html`) · Chương 7 Va chạm(`07_clash.html`) · Chương 8 Sức mạnh của nền(`08_background.html`) · Chương 9 Nhiều người(`09_team.html`) · Chương 10 Bốn cảnh(`10_four_cuts.html`) · Chương 11 Phòng thí nghiệm lỗi(`11_failure_lab.html`) · Chương 12 Bãi luyện thực hành(`12_practice.html`) · Chương đặc biệt mức độ cơ bắp 0~100(`muscle.html`) · Chương quay phim một động tác bảy máy quay(`camera.html`) · Chương video(`video.html`, video nằm ở `assets/video`).
- Dựng và kiểm tra: `python3 build/build.py` → `python3 build/check_numbers.py` → bật máy chủ cục bộ (8765) rồi chạy `python3 build/check_pages.py` → `python3 build/check_booths.py` (chấm bãi luyện)
- Đánh giá theo chân dung người dùng: [docs/persona_review.md](docs/persona_review.md)
- Đợt câu yêu cầu tranh đầu tiên 30 tấm (bảng X2 1, so sánh cơ nam nữ 2, quật ném 1, so phong cách 1, bìa 13, nội dung và so sánh Chương 1·2 12): [docs/gpt_jobs/jobs_01.jsonl](docs/gpt_jobs/jobs_01.jsonl)
- Đợt thứ hai 30 tấm (phóng to bộ phận 5, mức độ cơ bắp 0~100 mười bốn tấm, nội dung Chương 3·4 8, bảng vũ khí 1, sửa bìa 2): [docs/gpt_jobs/jobs_02.jsonl](docs/gpt_jobs/jobs_02.jsonl)
- Đợt thứ ba 30 tấm (bảng chuẩn vóc dáng 4, đứng cạnh nhau 3, cơ nhìn từ sau 0~100 mười tấm, cùng số khác cơ thể 2, phóng to bộ phận 3, cảnh truyện 2, nội dung Chương 4·5 6): [docs/gpt_jobs/jobs_03.jsonl](docs/gpt_jobs/jobs_03.jsonl)
- Đợt thứ tư 30 tấm (cứu Sia: tách nguyên nhân 4, vóc dáng đã sửa và cơ 0~100, vóc dáng riêng cho từng thành viên, cảnh truyện 3): [docs/gpt_jobs/jobs_04.jsonl](docs/gpt_jobs/jobs_04.jsonl)
- Đợt thứ năm 30 tấm (làm lại cảnh truyện, nội dung Chương 5~9): [docs/gpt_jobs/jobs_05.jsonl](docs/gpt_jobs/jobs_05.jsonl)
- Đợt thứ sáu 30 tấm (cơ bắp và sự mềm mại. Mẫu là toàn bộ thành viên nữ, áo ba lỗ ngắn và quần short): [docs/gpt_jobs/jobs_06.jsonl](docs/gpt_jobs/jobs_06.jsonl)
- Câu yêu cầu làm video (Genspark, Google Flow): [docs/video_jobs](docs/video_jobs) · số 02 gồm 24 mục (có 5 mục bốn cảnh) [docs/video_jobs_02](docs/video_jobs_02) · kiểm duyệt 22 kết quả số 02 [docs/video_check_02.md](docs/video_check_02.md)
- Kiểm duyệt tranh: [số 01](docs/img_check_01.md) · [số 02](docs/img_check_02.md) · [số 03](docs/img_check_03.md) · [số 04](docs/img_check_04.md)
- Sách tham khảo: 羽山淳一, 『アニメーターズ・スケッチ 動きのある人物スケッチ集 筋肉キャラクター編』, 玄光社, 2018. Chỉ tham khảo nguyên lý, không đăng tranh và câu chữ của sách.

Bài viết · Ahn Sangsun (Giám đốc điều hành M-Robo) · Chủ bản quyền nhân vật: Ahn Sangsun
- Đợt thứ bảy và thứ tám mỗi đợt 30 tấm (Chương quay phim 8 động tác × 7 máy quay, làm lại hình nghiêng, làm lại cảnh quật ở Chương 5): [07](docs/gpt_jobs/jobs_07.jsonl) · [08](docs/gpt_jobs/jobs_08.jsonl)
- Đợt thứ mười một 30 tấm (bốn cảnh Chương 10, lỗi và sửa Chương 11, cảnh bãi luyện Chương 12, tranh tô màu hoàn chỉnh, làm lại cú đá bay của Haru): [docs/gpt_jobs/jobs_11.jsonl](docs/gpt_jobs/jobs_11.jsonl)
- Đợt thứ mười hai 10 tấm (làm lại tranh Chương 10. Thống nhất kiểu tóc của Moa): [docs/gpt_jobs/jobs_12.jsonl](docs/gpt_jobs/jobs_12.jsonl) · kiểm duyệt [docs/img_check_12.md](docs/img_check_12.md) · kiểm duyệt số 11: [docs/img_check_11.md](docs/img_check_11.md)
- Phân tích cấu trúc: [`structure.html`](structure.vi.html) — chỉ ra khung xương và điểm chạm của hai người trên 6 tranh hoàn chỉnh. Trình đơn chuyển động ở màn hình đầu cũng được tạo cùng (`build/structure_page.py`, dữ liệu `build/structure_data.py`, sơ đồ cấu trúc `assets/structure/`)
- Đợt thứ mười ba 12 tấm (làm lại phân tích cấu trúc, chỉ câu / cả sơ đồ cấu trúc): [docs/gpt_jobs/jobs_13.jsonl](docs/gpt_jobs/jobs_13.jsonl) · kiểm duyệt [docs/img_check_13.md](docs/img_check_13.md)
- Tự xoay búp bê: ở cuối Chương 1·2·3·4·6·8 đặt bảy búp bê tạo đúng tư thế của chương đó và liên kết đến cảnh tương tự trong [Bộ máy nhân vật](https://adminmrobo.github.io/drawing_lab_engine_part01/). Dữ liệu `build/dolls.json`, hình `assets/dolls/`, mã chèn `build/add_dolls.py`

## Ngôn ngữ

Loạt bài này có thể xem bằng bản gốc tiếng Hàn và 6 bản ngoại ngữ.

- Cách chọn: chọn trong hộp chọn ngôn ngữ 🌐 ở menu trên cùng màn hình hoặc ở biểu ngữ 🌐 góc dưới bên phải. Trình duyệt sẽ ghi nhớ ngôn ngữ đã chọn.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ của trình duyệt được hỗ trợ thì bạn sẽ được chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ của bản dịch thì trang được mở nguyên như vậy.
- Thêm vào cuối địa chỉ, ví dụ `?lang=en`, để mở ngay bằng ngôn ngữ đó.
- Tệp của các bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_19/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_19/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_19/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_19/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_19/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_19/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_19/index.vi.html) |
<!-- /i18n:langtable -->
