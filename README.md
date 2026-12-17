# SPEAKY WORLD — 4메뉴 통합 배포판

## 메인 메뉴
1. 홈
2. 말하기 연습 (기존 1~12단원, 마이크, 만점 보상)
3. 피워드빌리지 (PDF 기준 800개 단어, 10개 카페)
4. 피키카페 꾸미기 (학습 포인트 구매, 레어 아이템 보관함)

## 주요 수정
- 로딩 화면의 피키를 캐릭터 시트에 맞춘 투명 배경 3D 걷기 이미지로 변경하고 CSS 보행 애니메이션 적용.
- 피키카페는 `word-village/cafe.html`로 통합. 기존 별도 레스토랑 메뉴와 800단어 중복 메뉴 제거.
- 카페의 일반 아이템은 구매 후에만 배치 가능. 포인트는 말하기/단어 학습의 두 저장소에서 차감.
- 레어 아이템은 말하기 100점 보상이나 워드빌리지 친밀도 보상으로 해금된 것만 배치 가능.
- 기존 무료 기본 배치 장식은 제거하고, 기존 배치 데이터도 구매·획득 여부에 따라 필터링.
- 피키 아바타를 소품보다 크게, 앞쪽 레이어에 배치하고 그림자와 흰 테두리 강조.
- 카페에서 키보드 방향키/WASD 및 모바일 방향 패드 사용 가능.

## GitHub Pages 배포
1. 기존 저장소를 `Code > Download ZIP`으로 백업.
2. 이 ZIP을 **압축 해제**하고 안의 전체 파일/폴더를 저장소 루트에 복사.
3. 파일이 100개를 넘으므로 GitHub Desktop 권장: Clone Repository → Show in Explorer → 전체 복사 → Commit to main → Push origin.
4. Settings → Pages → Deploy from a branch → main → /(root) 확인.
5. Actions에서 배포 성공을 확인한 후 `https://sunam9898.github.io/ENGLISH-ADVENTURE/` 방문.
6. 배포 전에 저장소 루트의 옛 `cafe.html`, `words.js`, `theme.css`, `items.js` 등 중복된 구버전 파일은 정리. 최신 파일은 `word-village/`에 위치.

## 확인할 사항
- 브라우저 음성 인식은 HTTPS, 마이크 권한, Chrome/Edge 지원 여부에 영향을 받음. 실제 장치에서 확인 필요.
- 포인트와 아이템 기록은 브라우저 localStorage에 저장되며, 도메인/기기를 바꾸면 자동 동기화되지 않음.
- 100점은 음성 인식 문장 일치율이지 음소 단위 발음 정확도는 아님.


## 2026-12 레어 보상 및 이미지 수정
- 만점 축하 캐릭터: `assets/piki_celebrate.png` (기존 캐릭터 시트 스타일 3D 피키), 오류 시 `piki_3d_100_jump.png`로 대체.
- 말하기 만점 최초 달성 문장마다 15P, **레어 아이템 12% 확률 추첨**, 확정 지급 없음. 같은 문장 재시도는 중복 보상 없음.
- `assets/rare_speaking_01.png` ~ `10.png` 및 `word-village/assets/레어_01.png` ~ `10.png`: 각각 배경 분리된 개별 레어 가구 이미지.
- GitHub Desktop에서 전체 폴더를 복사한 뒤 Commit → Push 하세요. 이미지 파일도 반드시 함께 업로드하세요.
- 음성 인식은 HTTPS의 Chrome/Edge와 마이크 권한이 필요합니다. 실물 마이크 테스트는 별도로 필요합니다.
