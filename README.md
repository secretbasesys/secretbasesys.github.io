# 픽셀 아케이드 (Pixel Arcade)

지금까지 만든 게임들을 한눈에 모아 골라 플레이하는 허브 페이지입니다.

- 라이브: <https://secretbasesys.github.io/>
- 구성: `index.html` + `styles.css` + `app.js` + `games.json` + `thumbs/`
- 게임 8종: 크라운 앤 헥스 · 스파크 스쿼드 · 스펠 다이스 · 성채의 설계자 · 백팩 포지 택틱스 · 다이스 체인 RPG · 타이니 픽셀 로그 · 슬라임 서바이버

## 게임 추가하기

`games.json`의 `games` 배열 맨 앞에 항목을 하나 추가하고, 같은 slug 이름의 썸네일(16:9, `thumbs/{slug}.webp`)을 넣으면 카드가 자동으로 늘어납니다.

```json
{
  "slug": "new-game",
  "title": "새 게임",
  "en": "New Game",
  "version": "v1.0.0",
  "date": "2026-12-04",
  "genre": "tactic",
  "desc": "한 줄 설명.",
  "tags": ["태그1", "태그2"],
  "url": "https://secretbasesys.github.io/new-game/",
  "thumb": "thumbs/new-game.webp",
  "accent": "#6fd3ff"
}
```

`genre`는 `tactic`(전술/퍼즐) · `dice`(덱/주사위) · `board`(디펜스/보드) · `action`(액션/로그라이크) 중 하나입니다.

## 로컬 실행

`games.json`을 `fetch`로 읽으므로 파일을 직접 열지 말고 간단한 서버로 확인하세요.

```bash
python3 -m http.server 8000
```
