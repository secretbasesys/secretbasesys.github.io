# 리버 캐처: 블러프 & MDF (RIVER CATCHER) v1.1.0

뉴욕 맨해튼 심야 재즈 펜트하우스 「리버 미드나잇」의 **변형 기믹 0% 정통 노리밋 텍사스 홀덤(NLH) 리버 블러프 캐칭 훈련 게임**.

- 라이브: https://secretbasesys.github.io/river-catcher/
- 단일 파일 백업: `downloads/river-catcher.html` (같은 바이트가 `work/arcade-hub/river-catcher/index.html`·`work/river-catcher/index.html`)
- 저장 키: `rc_save_v1` (localStorage, v1.0.0 구세이브 호환)

## v1.1.0 변경

- **6-MAX 액션바 라벨 교정**: 폴드 버튼 부제는 항상 `이번 판 포기`, 필요 승률은 콜 버튼 부제 `N BB · 필요 승률 X%`로 이동.
- **리버 캐치 피드백 상대 대표 핸드 오픈**: 정답 공개 시 상대 뒷카드 2장이 `rotateY` 플립으로 앞면 공개 + 옆에 `예시 핸드 · 밸류/블러프` 라벨(콜 정답 → 잡아내는 블러프 샘플, 폴드 정답 → 지는 밸류 샘플).
- **보드 가족 14 → 24종**: 플러시 완성(하트 3장)·커넥티드·브로드웨이·로우 커넥티드 oc·A하이 거트샷·Q 커넥티드·KK 오버페어 oc·3벳 팟 다이아 fd·미스 스페이드·미스 클럽 fd+sd 등 10가족 추가. 한 세션 20핸드 = **서로 다른 보드 20장(중복 0)**.
- **블로커 랩 10 → 24문항**: 24가족 = 24보드 전부 다르게, 사이징 half 7 · pot 9 · over 7 · allin 1 혼합.
- **🔁 오답만 1탭 복기**: 리버 캐치 20핸드 / 오늘의 리버 스팟 종료 화면에서 틀린 핸드만 모아 다시 푸는 원탭 복기. 복기는 `reviewSessions/reviewHands/reviewCorrect/reviewPerfect`로 분리 집계(본 세션 최고점·만점·스트릭 오염 없음).
- **업적 24 → 32종**: `catch_streak15` · `lab_streak10` · `lab_perfect24`(블로커 랩 완벽) · `review_first` · `review_fix_all` · `review_10` · `table_rivercall3` · `table_call_assist`.
- **실전 6-MAX 리버 채점**: 리버 베팅 직면 시 콜/폴드를 필요 승률과 함께 기록 — 리버 콜 결정/블러프캐치 성공·실패/평균 필요 승률/보조 ON 콜 승리, 리버 폴드/옳은 폴드/블러프 놓침. 통계 화면 「실전 리버 채점 — 필요 승률 대비」와 세션 정산에 반영.
- **토스트 비겹침 강화**: 4px 스캔으로 빈 띠를 찾고, 시트·레이즈 패널 열고 닫을 때도 토스트를 다시 배치.

## 핵심

| 항목 | 내용 |
|---|---|
| 리버 수식 | `potOdds = bet/(pot+2·bet)` · `mdf = pot/(pot+bet)` · `alpha = bet/(pot+bet)` · `bluffShare = bet/(pot+2·bet)` · `callEV = [B·(pot+bet) + T·pot/2 − V·bet] / (V+B+T)` |
| 블로커 엔진 | 보드 5장만 뺀 **47장** 기준 콤보 수 − 히어로 홀카드까지 뺀 **45장** 기준 콤보 수 = 내 카드가 지운 밸류/블러프 콤보 수 |
| 블러프 클래스 | `fd`(미스 플러시 드로우) · `sd`(홀카드 두 장을 쓰는 5장 스트레이트까지 한 랭크) · `oc`(미스 오버카드) · `air` — preflopScore 순 상위 `bt`개 |
| 밸류 | 족보 `cat ≥ vc` 이면서 히어로를 이기는 콤보(preflopScore ≥ vPreMin) |

## 모드 4종

1. **🎯 리버 캐치 20핸드** — 하프팟·팟·150% 오버벳·올인 각 5개, 난이도 쉬움 6·보통 8·어려움 6, 보드 중복 0. 콜/폴드 선택 → 즉시 정답 · 상대 대표 핸드 플립 공개 · 필요 승률/실제 승률/MDF/Alpha/콜 EV/밸류·블러프 콤보/블로커 차단/한 줄 이유 → 종료 후 🔁 오답만 1탭 복기.
2. **🃏 정통 6-MAX 리버 테이블** — 프리플랍→플랍→턴→리버 100BB NLH 30핸드. 리버 베팅 직면 시 MDF/필요 승률/Alpha 보조 + 실전 리버 채점 기록 · 세션 정산 · 핸드 리플레이어.
3. **🔬 블로커 랩** — 같은 보드·같은 라인·같은 벳에서 두 홀카드 A vs B 중 더 나은 콜 24문항.
4. **⚡ 오늘의 리버 스팟** — 날짜 시드 15핸드(보드 15장 서로 다름) + 7일 스트릭 + 오답 복기.

## 소스

- `src/poker.js` — 7-카드 족보 판정기·프리플랍 점수·포스트플랍 등급·에쿠티
- `src/math.js` — 리버 수식·블로커 콤보 열거(45/47장)·대표 핸드 샘플(valueSample/bluffSample)
- `src/data.js` — AI 12인·모드·스팟 가족 24종(변형)·업적 32종·도감
- `src/pool.js` — `tools/build_pool.py` 생성: 스팟 풀 459(사이즈·난이도 등급) + 블로커 랩 24문항
- `src/engine.js` — 6-MAX 100BB 테이블 엔진(사이드팟·스플릿·오드칩·리버 보조·실전 리버 채점)
- `src/ai.js` — 6대 아키타입 AI(니트·TAG·LAG·매니악·스테이션·피시)
- `src/drill.js` — 리버 캐치/오늘의 스팟/블로커 랩 세션·오답 복기·채점·업적 연동
- `src/ui.js`, `src/style.css`, `src/page.html`, `src/main.js`, `src/audio.js`

## 빌드

```
python3 tools/build_lab.py      # (선택) 24가족 랩 후보 쌍 → tools/_exp/lab_raw.json
python3 tools/build_pool.py     # 풀 459 + 랩 24 → src/pool.js
python3 build.py                # → downloads/river-catcher.html + index.html (단일 파일)
```

## 검증

```
LD_LIBRARY_PATH=/workspace/libs python3 tools/xcheck.py    # Python↔JS 교차검증
LD_LIBRARY_PATH=/workspace/libs python3 tools/sim_test.py  # 봇 90세션 2,700핸드
LD_LIBRARY_PATH=/workspace/libs python3 tools/qa.py        # 5해상도 Playwright E2E
LD_LIBRARY_PATH=/workspace/libs python3 tools/live_smoke.py # 라이브 스모크
```

결과(2027-01-02 v1.1.0):

- **xcheck**: 족보 3,600 · 사이드팟 1,100 · 오드칩 400 · 리버 수식 600 · 블로커 열거 659 · 스팟 풀 459 · 랩 24 · 업적 32 임계값 64 · 선택 결정성/쿼터(보드 중복 0) · 구세이브 호환 · 오답 복기 — **불일치 0**
- **sim**: 6-MAX 90세션 × 30핸드 = 2,700핸드, 예외 0, 칩 보존 위반 0, 실전 리버 채점(콜 결정 57 = 성공 22 + 실패 35, 폴드 21 = 옳은 폴드 21) 일관성 OK
- **qa**: 5해상도(320×568, 360×640, 390×844, 844×390, 1280×800) E2E 509/509, 콘솔/페이지 에러 0, 가로 오버플로 0, 토스트 겹침 0
- **live_smoke**: 라이브 HTTP 200 · md5 일치 · 4모드 동작 · 허브 river-catcher v1.1.0 확인

## 배포 메모

현재 GitHub 앱 권한에 `createRepository`가 없어(403) 독립 저장소 대신 **아케이드 허브 하위 경로**
(`secretbasesys/secretbasesys.github.io/river-catcher/`)로 배포했다. `work/river-catcher/repo/`에 동일 커밋을 보관한다.
허브 `games.json`은 `tools/update_hub.py`로 **river-catcher 항목만** 제자리 갱신한다(다른 게임·배지·순서 불변).
