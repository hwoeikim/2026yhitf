/* YHITF 행사장 배치도 데이터 v2 (2026-12-09 밤, 현수막 수정본: 번호 → A~O, 분리수거장 추가 / 22시 기록포토존 위치 조정)
   시설 위치는 행사장 배치도 현수막(12/9 매니저 전달, 최종 전)을 OSM 지도에 맞춰 읽은 값. 오차 약 10m.
   배치가 바뀌면 여기 c(경도, 위도)만 고치면 된다. 같은 번호가 여러 곳이면 c를 여러 개. */
window.YV_DATA = {
  view: { center: [127.2147, 37.5526], zoom: 17.2, bearing: 50 },
  items: [
    { n: 'A', ko: '출발/도착 아치', en: 'Start / Finish', c: [[127.21576, 37.552975]] },
    { n: 'B', ko: '의료부스', en: 'Medical Booth', c: [[127.215864, 37.55277]] },
    { n: 'C', ko: '메인 공연존', en: 'Main Stage', c: [[127.215637, 37.552611]] },
    { n: 'D', ko: '기념품 배부처', en: 'Souvenir Distribution', c: [[127.215026, 37.552207]] },
    { n: 'E', ko: '화장실', en: 'Restrooms', c: [[127.213734, 37.552601], [127.215358, 37.551947]] },
    { n: 'F', ko: '운영본부', en: 'Event Headquarters', c: [[127.214206, 37.552091]] },
    { n: 'G', ko: '로드 현장 배부', en: 'Road Race On-site Registration', c: [[127.214125, 37.552207]] },
    { n: 'H', ko: '트레일 현장 배부', en: 'Trail Run On-site Registration', c: [[127.214369, 37.55201]] },
    { n: 'I', ko: '워터존', en: 'Water Zone', c: [[127.214886, 37.552109]] },
    { n: 'J', ko: '기록포토존', en: 'Race Photo Zone', c: [[127.214604, 37.552183]] },
    { n: 'K', ko: '물품보관소', en: 'Baggage Storage', c: [[127.213151, 37.553362]] },
    { n: 'L', ko: '탈의실(남)', en: "Men's Changing Room", c: [[127.213368, 37.553383]] },
    { n: 'M', ko: '식사 및 휴게공간', en: 'Dining & Rest Area', c: [[127.21401, 37.552756]] },
    { n: 'N', ko: '탈의실(여)', en: "Women's Changing Room", c: [[127.213475, 37.553458]] },
    { n: 'O', ko: '분리수거장', en: 'Recycling Area', c: [[127.214809, 37.551992], [127.213984, 37.552397]] }
  ],
  /* 주차장 (12/9 협회 공지 요청 문구 그대로). 경정공원 P1·P6·P8 위치는 공원 안내도를 경정장 수면에 맞춰 읽은 값(오차 수십 m).
     c가 없으면 지도 핀 없이 목록에만 나오고 link로 지도 검색을 연다 */
  parking: [
    { id: 'P1', ko: '미사경정공원 P1', en: 'Misa Regatta Park P1', c: [127.206954, 37.559178], d_ko: '유료', d_en: 'Paid' },
    { id: 'P6', ko: '미사경정공원 P6', en: 'Misa Regatta Park P6', c: [127.198699, 37.568825], d_ko: '유료', d_en: 'Paid' },
    { id: 'P8', ko: '미사경정공원 P8', en: 'Misa Regatta Park P8', c: [127.201378, 37.564089], d_ko: '유료', d_en: 'Paid' },
    { id: 'H', s_ko: '하남종합운동장', s_en: 'Sports Complex', ko: '하남종합운동장 주차장', en: 'Hanam Sports Complex Parking', c: [127.194916, 37.566613], d_ko: '도보 약 38분 / 버스 40분 이상 / 택시 약 4분 (유료)', d_en: 'About 38 min on foot / 40+ min by bus / about 4 min by taxi (paid)' },
    { id: 'U', s_ko: '유니온파크', s_en: 'Union Park', ko: '유니온파크 공용주차장', en: 'Union Park Public Parking', c: [127.220704, 37.546427], d_ko: '도보 약 33분 / 택시 약 7분 (유료)', d_en: 'About 33 min on foot / about 7 min by taxi (paid)' },
    { id: 'S', ko: '미사강변 스카이폴리스 지식산업센터', en: 'Misa Riverside Skypolis', addr: '하남시 미사강변한강로 135', link: 'https://map.naver.com/p/search/%EB%AF%B8%EC%82%AC%EA%B0%95%EB%B3%80%20%EC%8A%A4%EC%B9%B4%EC%9D%B4%ED%8F%B4%EB%A6%AC%EC%8A%A4', d_ko: '도보 약 45분 / 버스 약 40분 / 택시 약 2분 (이용 시간 및 할인 조건에 따라 상이)', d_en: 'About 45 min on foot / about 40 min by bus / about 2 min by taxi (rates vary by time and discounts)' }
  ]
};
