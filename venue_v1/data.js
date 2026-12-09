/* YHITF 행사장 배치도 데이터 v1 (2026-12-09)
   시설 위치는 행사장 배치도 현수막(12/9 매니저 전달, 최종 전)을 OSM 지도에 맞춰 읽은 값. 오차 약 10m.
   배치가 바뀌면 여기 c(경도, 위도)만 고치면 된다. 같은 번호가 여러 곳이면 c를 여러 개. */
window.YV_DATA = {
  view: { center: [127.2147, 37.5526], zoom: 17.2, bearing: 50 },
  items: [
    { n: 1, ko: '출발/도착 아치', en: 'Start / Finish', c: [[127.21576, 37.552975]] },
    { n: 2, ko: '의료부스', en: 'Medical Booth', c: [[127.215864, 37.55277]] },
    { n: 3, ko: '메인 공연존', en: 'Main Stage', c: [[127.215637, 37.552611]] },
    { n: 4, ko: '기념품 배부처', en: 'Souvenir Distribution', c: [[127.215026, 37.552207]] },
    { n: 5, ko: '화장실', en: 'Restrooms', c: [[127.213734, 37.552601], [127.215358, 37.551947]] },
    { n: 6, ko: '운영본부', en: 'Event Headquarters', c: [[127.214206, 37.552091]] },
    { n: 7, ko: '로드 현장 배부', en: 'Road Race On-site Registration', c: [[127.214125, 37.552207]] },
    { n: 8, ko: '트레일 현장 배부', en: 'Trail Run On-site Registration', c: [[127.214369, 37.55201]] },
    { n: 9, ko: '워터존', en: 'Water Zone', c: [[127.214886, 37.552109]] },
    { n: 10, ko: '기록포토존', en: 'Race Photo Zone', c: [[127.214762, 37.552022]] },
    { n: 11, ko: '물품보관소', en: 'Baggage Storage', c: [[127.213151, 37.553362]] },
    { n: 12, ko: '탈의실(남)', en: "Men's Changing Room", c: [[127.213368, 37.553383]] },
    { n: 13, ko: '탈의실(여)', en: "Women's Changing Room", c: [[127.213475, 37.553458]] },
    { n: 14, ko: '식사 및 휴게공간', en: 'Dining & Rest Area', c: [[127.21401, 37.552756]] }
  ]
};
