#!/bin/sh
# 한국어 원본을 다시 만든 뒤 외국어판까지 조립한다. 저장소를 복사한 작업 폴더에서: sh build/i18n_build.sh
# 필요: ./langpack (https://github.com/adminmrobo/ahnboat_lab_langpack 의 langpack 폴더 + docs/i18n 의 config.json, 용어표, tm/<언어>.json → langpack/work/<언어>/tm.json)
set -e
python3 build/build.py
python3 build/i18n_attrs.py camera.html video.html muscle.html
python3 build/js_i18n.py wrap
python3 langpack/langpack.py extract
python3 langpack/langpack.py roundtrip
python3 langpack/langpack.py pending all   # 번역할 문장이 남았으면 여기서 번역·check 뒤 다시 실행
rm -rf dist
python3 langpack/langpack.py merge
python3 build/js_i18n.py unwrap
rm -f dist/_js_*_src*.html _js_*_src.html   # dist/ 의 나머지를 저장소 루트에 덮어쓴다
