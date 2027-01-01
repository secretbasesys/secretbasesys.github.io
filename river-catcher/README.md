# 리버 캐처: 블러프 & MDF (RIVER CATCHER) v1.0.0

뉴욕 맨해튼 심야 재즈 펜트하우스 「리버 미드나잇」의 **변형 기믹 0% 정통 노리밋 텍사스 홀덤(NLH) 리버 블러프 캐칭 훈련 게임**.

- 라이브: https://secretbasesys.github.io/river-catcher/
- 단일 파일 백업: `downloads/river-catcher.html` (같은 바이트가 `work/arcade-hub/river-catcher/index.html`·`work/river-catcher/index.html`)
- 저장 키: `rc_save_v1` (localStorage, 구세이브 호환)

## 핵심

| 항목 | 내용 |
|---|---|
| 리버 수식 | `potOdds = bet/(pot+2·bet)` · `mdf = pot/(pot+bet)` · `alpha = bet/(pot+bet)` · `bluffShare = bet/(pot+2·bet)` · `callEV = [B·(pot+bet) + T·pot/2 − V·bet] / (V+B+T)` |
| 블로커 엔진 | 보드 5장만 뺀 **47장** 기준 콤보 수 − 히어로 홀카드까지 뺀 **45장** 기준 콤보 수 = 내 카드가 지운 밸류/블러프 콤보 수 |
| 블러프 클래스 | `fd`(미스 플러시 드로우) · `sd`(홀카드 두 장을 쓰는 5장 스트레이트까지 한 랭크) · `oc`(미스 오버카드) — preflopScore 순 상위 `bt`개 |
| 밸류 | 족보 `cat ≥ vc` 이면서 히어로를 이기는 콤보(preflopScore ≥ vPreMin) |

## 모드 4종

1. **🎯 리버 캐치 20핸드** — 하프팟·팟·150% 오버벳·올인 각 5개, 난이도 쉬움 6·보통 8·어려움 6. 콜/폴드 선택 → 즉시 정답 · 상대 레인지 공개 · 필요 승률/실제 승률/MDF/Alpha/콜 EV/밸류·블러프 콤보/블로커 차단/한 줄 이유.
2. **🃏 정통 6-MAX 리버 테이블** — 프리플랍→플랍→턴→리버 100BB NLH 30핸드. 포지션·½/¾/팟/오버벳/올인 프리셋·슬라이더·±1BB·2/4색 덱·족보 배지·**리버 베팅 직면 시 MDF/필요 승률/Alpha 보조 토글**·세션 정산·핸드 리플레이어.
3. **🔬 블로커 랩** — 같은 보드·같은 라인·같은 벳에서 두 홀카드 A vs B 중 더 나은 콜 10문항.
4. **⚡ 오늘의 리버 스팟** — 날짜 시드 15핸드 + 7일 스트릭.

## 소스

- `src/poker.js` — 7-카드 족보 판정기·프리플랍 점수·포스트플랍 등급·에쿠티
- `src/math.js` — 리버 수식·블로커 콤보 열거(45/47장)
- `src/data.js` — AI 12인·모드·스팟 가족 14종(변형 32)·업적 24종·도감
- `src/pool.js` — `tools/build_pool.py` 생성: 스팟 풀 231(사이즈·난이도 등급) + 블로커 랩 10문항
- `src/engine.js` — 6-MAX 100BB 테이블 엔진(사이드팟·스플릿·오드칩·리버 보조)
- `src/ai.js` — 6대 아키타입 AI(니트·TAG·LAG·매니악·스테이션·피시)
- `src/drill.js` — 리버 캐치/오늘의 스팟/블로커 랩 세션·채점·업적 연동
- `src/ui.js`, `src/style.css`, `src/page.html`, `src/main.js`, `src/audio.js`

## 빌드

```
python3 tools/build_pool.py     # (선택) 풀·랩 재생성 → src/pool.js
python3 tools/prep_assets.py    # assets_raw/*.png → assets/*.webp
python3 build.py                # → downloads/river-catcher.html + index.html (단일 파일)
```

## 검증

```
LD_LIBRARY_PATH=/workspace/libs python3 tools/xcheck.py    # Python↔JS 교차검증
LD_LIBRARY_PATH=/workspace/libs python3 tools/sim_test.py  # 봇 90세션 2,700핸드
LD_LIBRARY_PATH=/workspace/libs python3 tools/qa.py        # 5해상도 Playwright E2E
LD_LIBRARY_PATH=/workspace/libs python3 tools/live_smoke.py # 라이브 스모크
```

결과(2027-01-02 v1.0.0):

- **xcheck**: 족보 3,600 · 사이드팟 1,100 · 오드칩 400 · 리버 수식 600 · 블로커 열거 370 · 스팟 풀 231 · 랩 10 · 업적 24 임계값 48 · 선택 결정성/쿼터 · 구세이브 호환 — **불일치 0**
- **sim**: 6-MAX 90세션 × 30핸드 = 2,700핸드, 예외 0, 칩 보존 위반 0
- **qa**: 5해상도(320×568, 360×640, 390×844, 844×390, 1280×800) E2E 399/399, 콘솔/페이지 에러 0, 가로 오버플로 0, 토스트 겹침 0
- **live_smoke**: 라이브 HTTP 200 · md5 3자 일치 · 4모드 동작 · 허브 카드/썸네일 확인

## 배포 메모

현재 GitHub 앱 권한에 `createRepository`가 없어(403) 독립 저장소 대신 **아케이드 허브 하위 경로**
(`secretbasesys/secretbasesys.github.io/river-catcher/`)로 배포했다. `work/river-catcher/repo/`에 동일 커밋을 보관한다.
