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
