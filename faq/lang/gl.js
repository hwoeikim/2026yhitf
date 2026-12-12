/* 2026 YHITF EN "Getting Here" page — ENG / 日本語 / 中文 switch (12/12).
   Translates the venue map legend (A–O), parking list and the transit block.
   Text that does not match exactly stays in English. Shares the language choice
   with the FAQ page (localStorage yhitf_faq_lang, or ?lang=ja|zh|en).
   Remove the <script> line in the widget to turn off. */
(function () {
  if (window.__yhGl) return; window.__yhGl = 1;

  // plain text  -> [ja, zh]
  var TX = {
    'Event Venue Map': ['会場マップ', '场地地图'],
    'Venue': ['会場', '场地'],
    'Parking': ['駐車場', '停车场'],
    'Event venue': ['会場', '会场'],
    'Start / Finish': ['スタート／フィニッシュ', '起点／终点'],
    'Medical Booth': ['救護所', '医疗站'],
    'Main Stage': ['メインステージ', '主舞台'],
    'Souvenir Distribution': ['記念品配布', '纪念品发放处'],
    'Restrooms': ['トイレ', '洗手间'],
    'Event Headquarters': ['運営本部', '运营总部'],
    'Road Race On-site Registration': ['ランニング 現地受付（ゼッケン）', '路跑 现场领取处（号码布）'],
    'Trail Run On-site Registration': ['トレイル 現地受付（ゼッケン）', '越野 现场领取处（号码布）'],
    'Water Zone': ['給水ゾーン', '饮水区'],
    'Race Photo Zone': ['記録フォトゾーン', '成绩拍照区'],
    'Baggage Storage': ['荷物預かり所', '行李寄存处'],
    "Men's Changing Room": ['男性更衣室', '男更衣室'],
    'Dining & Rest Area': ['飲食・休憩スペース', '餐饮休息区'],
    "Women's Changing Room": ['女性更衣室', '女更衣室'],
    'Recycling Area': ['分別ごみ置き場', '垃圾分类回收处'],
    'Paid': ['有料', '收费'],
    'Hanam Sports Complex Parking': ['Hanam Sports Complex 駐車場', 'Hanam Sports Complex 停车场'],
    'Union Park Public Parking': ['Union Park 公営駐車場', 'Union Park 公共停车场'],
    'About 38 min on foot / 40+ min by bus / about 4 min by taxi (paid)':
      ['徒歩約38分／バス40分以上／タクシー約4分（有料）', '步行约38分钟／公交40分钟以上／出租车约4分钟（收费）'],
    'About 33 min on foot / about 7 min by taxi (paid)':
      ['徒歩約33分／タクシー約7分（有料）', '步行约33分钟／出租车约7分钟（收费）'],
    'About 45 min on foot / about 40 min by bus / about 2 min by taxi (rates vary by time and discounts)':
      ['徒歩約45分／バス約40分／タクシー約2分（料金は利用時間・割引条件により異なります）', '步行约45分钟／公交约40分钟／出租车约2分钟（费用因使用时间和优惠条件而异）'],
    'Open map ↗': ['地図を開く ↗', '打开地图 ↗'],
    'Getting Here': ['アクセス', '交通指南'],
    'Public transit': ['公共交通機関', '公共交通'],
    'By car': ['お車で', '自驾'],
    'Copy': ['コピー', '复制'],
    'Public transit is recommended on race day.': ['大会当日は公共交通機関のご利用をおすすめします。', '比赛当天建议乘坐公共交通。'],
    'Search for the destination below in your navigation app.': ['ナビで下記の目的地を検索してください。', '请在导航中搜索以下目的地。'],
    'Destination': ['目的地', '目的地'],
    'Road closures': ['交通規制', '交通管制'],
    'Some roads near the venue may be congested due to course control. Details will be posted in Notices.':
      ['コース規制のため、会場周辺の一部の道路が混雑する場合があります。詳細はお知らせでご案内します。', '因赛道管制，会场周边部分道路可能拥堵，详情将在公告中通知。'],
    'Traffic around the venue may be heavy on race day. Please leave early.':
      ['大会当日は会場周辺が混雑する場合があります。時間に余裕を持ってお越しください。', '比赛当天会场周边可能拥堵，请提早出发。'],
    'Parking lots inside Misa Regatta Park are paid parking.': ['Misa Regatta Park内の駐車場は有料です。', 'Misa Regatta Park 园内停车场为收费停车场。'],
    'Parking areas': ['駐車できる場所', '可停车区域'],
    'Misa Regatta Park P1·P6·P8 · Hanam Sports Complex · Union Park public parking (paid) · Misa Riverside Skypolis Knowledge Industry Center (varies by hours of use and discount conditions)':
      ['Misa Regatta Park P1・P6・P8／Hanam Sports Complex／Union Park 公営駐車場（有料）／Misa Riverside Skypolis 知識産業センター（利用時間・割引条件により異なります）',
       'Misa Regatta Park P1、P6、P8／Hanam Sports Complex／Union Park 公共停车场（收费）／Misa Riverside Skypolis 知识产业中心（因使用时间和优惠条件而异）'],
    'Congestion': ['混雑', '拥堵'],
    "Heavy parking congestion is expected on race day. See the 'Parking' tab of the venue map above and the Notices for locations and travel times.":
      ['大会当日は駐車場の混雑が予想されます。場所と所要時間は、上の会場マップの「駐車場」タブとお知らせをご確認ください。', '预计比赛当天停车拥堵。停车场位置和所需时间请查看上方场地地图的“停车场”标签及公告。'],
    'Please use public transit where possible.': ['できるだけ公共交通機関をご利用ください。', '请尽量乘坐公共交通。']
  };

  // element innerHTML (dt/dd with markup) -> [ja, zh]
  var LN = '<span class="ln">5</span>';
  var HT = [
    ['Subway ' + LN + ' Hanam Pungsan Stn.', '地下鉄 ' + LN + ' Hanam Pungsan駅（하남풍산역）', '地铁 ' + LN + ' Hanam Pungsan站（하남풍산역）'],
    ['Exit 2, about a 15-minute walk to the park management building', '2番出口から徒歩約15分（公園管理棟）', '2号出口步行约15分钟（至公园管理楼）'],
    ['Subway ' + LN + ' Misa Stn.', '地下鉄 ' + LN + ' Misa駅（미사역）', '地铁 ' + LN + ' Misa站（미사역）'],
    ['Exit 2, village bus No. 10 (about 5 min) to Narul Library, then about a 5-minute walk<br>※ Walking directly from Misa Stn. takes about 30 minutes.',
     '2番出口から10番マウルバス（約5分）→ Narul図書館（나룰도서관）で下車、徒歩約5分<br>※ Misa駅から直接歩くと約30分かかります。',
     '2号出口乘坐10路社区巴士（约5分钟）→ 在 Narul 图书馆（나룰도서관）下车，步行约5分钟<br>※ 从 Misa站直接步行约需30分钟。'],
    ['Bus No. 112-5', 'バス 112-5番', '公交 112-5路'],
    ['Via Cheonho Intersection, Gangdong Stn., Gildong Intersection and Misa Stn. Get off at the park rear gate.',
     'Cheonho交差点・Gangdong駅・Gildong交差点・Misa駅を経由。公園後門（경정공원 후문）で下車。',
     '途经 Cheonho路口、Gangdong站、Gildong路口、Misa站，在公园后门（경정공원 후문）下车。'],
    ['Bus from Cheonho Stn.', 'Cheonho駅からバス', '从 Cheonho站乘公交'],
    ['Exit 6, bus No. 1-4 to the regatta rear gate', '6番出口から1-4番バス、競艇場後門（경정장 후문）で下車', '6号出口乘坐1-4路公交，在赛艇场后门（경정장 후문）下车']
  ];

  var norm = function (s) { return (s || '').replace(/\s+/g, ' ').replace(/[’]/g, "'").replace(/&amp;/g, '&').trim(); };
  var TXn = {}; Object.keys(TX).forEach(function (k) { TXn[norm(k)] = TX[k]; });
  var HTn = {}; HT.forEach(function (r) { HTn[norm(r[0])] = r; });

  var lang = 'en', busy = false;
  var scopes = function () {
    return [].slice.call(document.querySelectorAll('.yv-root, #yh-tr'));
  };

  function applyAll() {
    if (busy) return; busy = true;
    var k = lang === 'ja' ? 0 : 1;
    scopes().forEach(function (root) {
      // markup elements first
      [].forEach.call(root.querySelectorAll('dt, dd'), function (el) {
        if (el._en === undefined) { var r = HTn[norm(el.innerHTML)]; if (!r) return; el._en = el.innerHTML; el._row = r; }
        var want = lang === 'en' ? el._en : el._row[k + 1];
        if (el.innerHTML !== want) el.innerHTML = want;
      });
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false), n, list = [];
      while ((n = w.nextNode())) list.push(n);
      list.forEach(function (t) {
        if (t._en === undefined) { var row = TXn[norm(t.nodeValue)]; if (!row) return; t._en = t.nodeValue; t._row = row; }
        var lead = t._en.match(/^\s*/)[0], tail = t._en.match(/\s*$/)[0];
        var want = lang === 'en' ? t._en : lead + t._row[k] + tail;
        if (t.nodeValue !== want) t.nodeValue = want;
      });
    });
    busy = false;
  }

  var st = document.createElement('style');
  st.textContent =
    '.yh-gl{display:flex;flex-wrap:wrap;gap:8px;align-items:center;width:min(1200px,calc(100% - 32px));margin:24px auto 0;font-family:Pretendard,"Pretendard Variable",-apple-system,sans-serif}' +
    '.yh-gl button{height:40px;padding:0 18px;border:1px solid #E8EAF0;border-radius:999px;background:#fff;color:#151515;font:inherit;font-size:15px;font-weight:700;cursor:pointer}' +
    '.yh-gl button[aria-pressed="true"]{background:#002ACF;border-color:#002ACF;color:#fff}';
  document.head.appendChild(st);

  function mount() {
    var first = document.querySelector('.yv-root') || document.getElementById('yh-tr');
    if (!first) return false;
    var bar = document.createElement('div');
    bar.className = 'yh-gl'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Language');
    bar.innerHTML = '<button type="button" data-l="en" lang="en">ENG</button><button type="button" data-l="ja" lang="ja">日本語</button><button type="button" data-l="zh" lang="zh-Hans">中文</button>';
    first.parentNode.insertBefore(bar, first);
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-l]'); if (b) setLang(b.getAttribute('data-l'));
    });
    window.__yhGlBar = bar;
    return true;
  }

  function setLang(l) {
    lang = (l === 'ja' || l === 'zh') ? l : 'en';
    if (window.__yhGlBar) [].forEach.call(window.__yhGlBar.querySelectorAll('button'), function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-l') === lang ? 'true' : 'false');
    });
    applyAll();
    try { localStorage.setItem('yhitf_faq_lang', lang); } catch (e) {}
  }

  var start = 'en';
  try {
    var m = location.search.match(/[?&]lang=(ja|zh|en)/);
    start = m ? m[1] : (localStorage.getItem('yhitf_faq_lang') || 'en');
  } catch (e) {}

  var tries = 0;
  (function boot() {
    if (!document.querySelector('.yv-root .yv-list li') && tries++ < 40) return setTimeout(boot, 250);
    if (!mount()) return;
    setLang(start);
    var mo = new MutationObserver(function () { if (!busy && lang !== 'en') applyAll(); });
    scopes().forEach(function (r) { mo.observe(r, { childList: true, subtree: true, characterData: true }); });
  })();
})();
