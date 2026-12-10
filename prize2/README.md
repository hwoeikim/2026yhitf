# prize2 — 경품 추첨 영역 (토·일 탭, 1~5등 카드)

- 실제로 쓰는 파일: `goods-assets` 브랜치의 `prize2/pz.js` (jsDelivr `@goods-assets`)
- 사이트 위젯에는 아래 두 줄만 있음 (KR `data-lang="ko"`, EN `data-lang="en"`)
  ```
  <div class="yh-pz-mount" data-lang="ko"></div>
  <script src="https://cdn.jsdelivr.net/gh/hwoeikim/2026yhitf@goods-assets/prize2/pz.js"></script>
  ```
- 들어간 곳: KR 메인·/rewards, EN 메인·/rewards
- 경품 사진이 오면: 이미지를 goods-assets `prize2/`에 올리고 pz.js 데이터에 `img:` 추가 → push →
  `https://purge.jsdelivr.net/gh/hwoeikim/2026yhitf@goods-assets/prize2/pz.js` 열기. 디자인 모드 수정 필요 없음
- `widget_kr.html`은 시안용 미리보기
