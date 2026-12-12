/* 2026 YHITF EN FAQ — 日本語 / 中文 switch for the "Race Day" tab (12/12).
   Only the Race Day tab is translated; other tabs stay English.
   Items are matched by their English question text, so an item that no longer
   matches simply stays in English. Remove the <script> line in the widget to turn off. */
(function () {
  var root = document.getElementById('yhitf-faq');
  if (!root || root.querySelector('.faq-lang')) return;

  var MAP = '<a class="faq-link" href="/gettinghere">';
  var GEAR = '<a class="faq-link" href="/notice/?bmode=view&amp;idx=175092314">';
  var TT = '<a class="faq-link" href="/notice/?bmode=view&amp;idx=176919032">';
  var REG = '<a class="faq-link" href="/my-entry">';
  var PARK = '<a class="faq-link" href="/notice/?bmode=view&amp;idx=176918749">';

  // English question text -> [ja q, ja a, zh q, zh a]
  var Q = [
    ['Where and when can I pick up my bib?',
     'ゼッケンはどこで、いつ受け取れますか？',
     '<p>会場マップのG（ランニング）・H（トレイル）の受付ブースでお受け取りください。</p><p>ランニング（5KM・10KM）：12/11（金）13:00〜18:00・12/12（土）08:00〜09:30・12/13（日）06:30〜09:30</p><p>トレイル（15KM・28KM）：12/11（金）17:00〜20:00・12/12（土）08:00〜09:30（15KM）・12/13（日）06:00〜07:30（28KM）</p><p>身分証明書（パスポート）をお持ちください。</p><p>' + MAP + '会場マップを見る →</a></p>',
     '在哪里、什么时候领取号码布？',
     '<p>请在场地地图上的 G（路跑）、H（越野）领取处领取。</p><p>路跑（5KM・10KM）：12/11（周五）13:00–18:00 · 12/12（周六）08:00–09:30 · 12/13（周日）06:30–09:30</p><p>越野（15KM・28KM）：12/11（周五）17:00–20:00 · 12/12（周六）08:00–09:30（15KM）· 12/13（周日）06:00–07:30（28KM）</p><p>请携带身份证件（护照）。</p><p>' + MAP + '查看场地地图 →</a></p>'],
    ["I'm running 15KM / 28KM. What do I need for bib pick-up?",
     '15KM・28KMに出場します。ゼッケンの受け取りに何が必要ですか？',
     '<p>モバイル受付確認証（ショートメッセージで送信）、身分証明書（パスポート）、必携装備をすべてお持ちください。必携装備チェックと本人確認の後にゼッケンをお渡しします。</p><p>' + GEAR + '必携装備リストを見る →</a></p>',
     '我参加15KM / 28KM，领取号码布需要带什么？',
     '<p>请携带手机报名确认（短信发送）、身份证件（护照）及全部强制装备。完成强制装备检查和身份确认后发放号码布。</p><p>' + GEAR + '查看强制装备清单 →</a></p>'],
    ['Can someone pick up my bib for me?',
     '代理で受け取ってもらえますか？',
     '<p>ランニング（5KM・10KM）：ゼッケンと身分証明書をお持ちいただければ、記念品をお渡しします。</p><p>トレイル（15KM・28KM）：できません。ゼッケンはご本人のみ受け取れます。参加記念品（完走記念品を除く）は代理での受け取りが可能です。</p>',
     '可以请他人代领吗？',
     '<p>路跑（5KM・10KM）：携带号码布和身份证件即可领取纪念品。</p><p>越野（15KM・28KM）：不可以。号码布须本人领取。参赛纪念品（完赛纪念品除外）可由他人代领。</p>'],
    ['What time does my race start?',
     'スタート時刻は何時ですか？',
     '<p>12/12（土）：15KM 10:00 / 10KM 10:15 / 5KM 10:30</p><p>12/13（日）：28KM 08:00 / 10KM 10:00</p><p>トレイルは5分間隔のウェーブスタートです。スタートから30分後（15KM 10:30、28KM 08:30）までにスタートしない場合はDNS（未出走）となります。</p>',
     '几点起跑？',
     '<p>12/12（周六）：15KM 10:00 / 10KM 10:15 / 5KM 10:30</p><p>12/13（周日）：28KM 08:00 / 10KM 10:00</p><p>越野赛以5分钟间隔分批（波次）起跑。起跑后30分钟内（15KM 10:30，28KM 08:30）仍未出发者记为DNS（未起跑）。</p>'],
    ['Where can I see the full event schedule?',
     'イベント全体のスケジュールはどこで見られますか？',
     '<p>お知らせ「[Notice] Race Day Event Timetable」をご覧いただくか、運営本部（F）のQRコードを読み取ってください。</p><p>' + TT + 'タイムテーブルを見る →</a></p>',
     '在哪里查看活动全天日程？',
     '<p>请查看公告“[Notice] Race Day Event Timetable”，或扫描运营总部（F）的二维码。</p><p>' + TT + '查看活动日程 →</a></p>'],
    ['When is the awards ceremony?',
     '表彰式はいつですか？',
     '<p>12/12（土）13:00 表彰式・抽選会</p><p>12/13（日）14:00 表彰式（28KM・10KM）・キャンピングカー抽選会</p>',
     '颁奖典礼是什么时候？',
     '<p>12/12（周六）13:00 颁奖典礼及抽奖</p><p>12/13（周日）14:00 颁奖典礼（28KM・10KM）及房车抽奖</p>'],
    ['Where can I leave my bag?',
     '荷物はどこに預けられますか？',
     '<p>会場マップのKが荷物預かり所です。貴重品は預けないでください。貴重品の紛失・破損について主催者は責任を負いません。</p>',
     '行李寄存在哪里？',
     '<p>行李寄存处为场地地图上的 K。请勿寄存贵重物品，主办方对贵重物品的遗失或损坏不承担责任。</p>'],
    ['Where are the changing rooms?',
     '更衣室はどこですか？',
     '<p>男性：L・女性：N（荷物預かり所の隣）</p>',
     '更衣室在哪里？',
     '<p>男：L · 女：N（行李寄存处旁）</p>'],
    ['Where is the restroom?',
     'トイレはどこですか？',
     '<p>会場マップのE（2か所）です。</p>',
     '洗手间在哪里？',
     '<p>场地地图上的 E（共两处）。</p>'],
    ["I feel unwell / I'm injured. Where is the medical booth?",
     '体調が悪い／けがをしました。救護所はどこですか？',
     '<p>救護所はスタート・ゴールアーチ（A）横のBです。近くのスタッフにもすぐにお知らせください。</p>',
     '身体不适／受伤了，医疗站在哪里？',
     '<p>医疗站为起终点拱门（A）旁的 B。也请立即告知附近的工作人员。</p>'],
    ['Where do I get my souvenirs / finisher medal?',
     '記念品・完走メダルはどこで受け取れますか？',
     '<p>記念品ブースは会場マップのDです。完走メダルと完走ジャケットは完走者のみにお渡しします。</p>',
     '在哪里领取纪念品／完赛奖牌？',
     '<p>纪念品摊位为场地地图上的 D。完赛奖牌和完赛夹克仅发给完赛者。</p>'],
    ['Is there a photo zone / water / food area?',
     'フォトゾーン・給水・飲食スペースはありますか？',
     '<p>記録フォトゾーン：J・給水ゾーン：I・飲食・休憩スペース：M</p>',
     '有拍照区、饮水区、餐饮区吗？',
     '<p>成绩拍照区：J · 饮水区：I · 餐饮休息区：M</p>'],
    ['Where is the information desk?',
     'インフォメーションはどこですか？',
     '<p>運営本部は会場マップのFです。</p>',
     '服务台在哪里？',
     '<p>运营总部为场地地图上的 F。</p>'],
    ['How can I check my registration?',
     '申込内容を確認したいです。',
     '<p>en.yhitf.co.kr の [MY REGISTRATION] で、申込番号と申込時に入力したお名前を入力して確認してください。</p><p>' + REG + 'MY REGISTRATIONへ →</a></p>',
     '如何确认我的报名？',
     '<p>请在 en.yhitf.co.kr 的 [MY REGISTRATION] 输入报名编号和报名时填写的姓名进行确认。</p><p>' + REG + '前往 MY REGISTRATION →</a></p>'],
    ['I lost my bib.',
     'ゼッケンをなくしました。',
     '<p>ゼッケンは紛失・破損した場合も再発行できません。大会当日は必ず着用してください。</p>',
     '我的号码布丢了。',
     '<p>号码布遗失或损坏均不予补发。比赛当天请务必佩戴。</p>'],
    ['Can I exchange my T-shirt size?',
     'Tシャツのサイズを交換できますか？',
     '<p>サイズ交換はできません。申し込んだサイズと違うものを受け取った場合のみ、記念品ブース（D）へお越しください。</p>',
     'T恤可以换尺码吗？',
     '<p>不提供尺码更换。仅当收到的尺码与报名尺码不符时，请到纪念品摊位（D）。</p>'],
    ['Can I cancel, get a refund, or change my category / date?',
     'キャンセル・返金・種目／日程の変更はできますか？',
     '<p>キャンセル、返金、種目・日程の変更、サイズ交換はできません。</p>',
     '可以取消、退款或更改项目／日期吗？',
     '<p>不可取消、退款、更改项目／日期或更换尺码。</p>'],
    ['Where can I park?',
     '駐車場はどこですか？',
     '<p>Misa Regatta Park内の駐車場（P1・P6・P8）は有料です。そのほかの有料駐車場：Hanam Sports Complex、Union Park公営駐車場。大変な混雑が予想されますので、公共交通機関のご利用をおすすめします。</p><p>' + PARK + '駐車場案内を見る →</a></p>',
     '在哪里停车？',
     '<p>Misa Regatta Park 园内停车场（P1、P6、P8）为收费停车场。其他收费停车场：Hanam Sports Complex、Union Park 公共停车场。预计非常拥堵，建议乘坐公共交通。</p><p>' + PARK + '查看停车信息 →</a></p>'],
    ['I lost something.',
     '落とし物をしました。',
     '<p>運営本部（F）にお問い合わせください。大会後に引き取りのない物品は1週間保管した後、警察の遺失物センターへ引き渡します。</p>',
     '我丢了东西。',
     '<p>请到运营总部（F）咨询。赛后无人认领的物品将保管一周，之后移交警察局失物招领中心。</p>'],
    ['What are the time limits?',
     '制限時間は？',
     '<p>5KM：制限時間なし・10KM：2時間・15KM：4時間40分（最終関門14:40、途中関門なし）・28KM：7時間40分（最終関門15:40、関門：CP2 4時間40分・CP3 6時間40分）</p><p>制限時間や関門時間を超えた場合は、スタッフの指示に従って競技を中止していただきます。記録は認められません。</p>',
     '关门时间是多少？',
     '<p>5KM：不限时 · 10KM：2小时 · 15KM：4小时40分（最终关门14:40，无中途关门）· 28KM：7小时40分（最终关门15:40；关门点：CP2 4小时40分 · CP3 6小时40分）</p><p>超过关门时间的参赛者须按工作人员指示停止比赛，成绩不予认可。</p>'],
    ['What are the prizes for the prize draw?',
     '抽選会の賞品は？',
     '<p>各賞1名。</p><p>12/12（土）：1等 空気清浄機・2等 浄水器・3等 Vitapharm PS Brain Care・4〜5等 KEENシューズ</p><p>12/13（日）：1等 キャンピングカー・2等 1人掛けソファ・3〜5等 KEENシューズ</p>',
     '抽奖奖品有哪些？',
     '<p>每个奖项1名。</p><p>12/12（周六）：一等奖 空气净化器 · 二等奖 净水器 · 三等奖 Vitapharm PS Brain Care · 四～五等奖 KEEN 鞋</p><p>12/13（周日）：一等奖 房车 · 二等奖 单人沙发 · 三～五等奖 KEEN 鞋</p>'],
    ['How are 5KM awards decided?',
     '5KMの表彰はどの記録で決まりますか？',
     '<p>5.0KM地点ではなく、5.25KMフィニッシュのネットタイムで表彰します。5.0KMの記録と5.25KMのフィニッシュ記録の両方をお知らせします。</p>',
     '5KM如何评奖？',
     '<p>5KM以5.25KM终点的净计时成绩评奖，而非5.0KM处成绩。将同时提供5.0KM成绩和5.25KM完赛成绩。</p>'],
    ['Are there pacemakers?',
     'ペースメーカーはいますか？',
     '<p>12/12（土）10KM：先導1名＋目標45・50・55・60分 各2名／5KM：先導1名＋目標25・30分 各2名</p><p>12/13（日）10KM：土曜日と同じです。安全パトロールランナーも一緒に走ります。</p>',
     '有配速员吗？',
     '<p>12/12（周六）10KM：领跑1名＋目标45、50、55、60分钟各2名 / 5KM：领跑1名＋目标25、30分钟各2名</p><p>12/13（周日）10KM：与周六相同。安全巡逻跑者也会一同陪跑。</p>']
  ];

  var UI = {
    ja: { cat: '大会当日', note: '※ 日本語は大会当日の案内のみです。その他の情報は ENG をご覧ください。',
          intro: '回答内のA〜Oは、この会場マップの記号です。マップをタップすると地図で場所を確認できます。',
          b1: '[必読] 大会当日のご案内（英語）', b2: '会場マップ・アクセス' },
    zh: { cat: '比赛日', note: '※ 中文仅提供比赛日信息，其他信息请查看 ENG。',
          intro: '答案中的A–O对应此场地地图上的字母。点击地图可在地图上查看位置。',
          b1: '[必读] 比赛日须知（英文）', b2: '场地地图与交通' }
  };

  var norm = function (s) { return (s || '').replace(/\s+/g, ' ').replace(/[’]/g, "'").trim(); };
  var byQ = {};
  Q.forEach(function (r) { byQ[norm(r[0])] = r; });

  var items = [].slice.call(root.querySelectorAll('.faq-item[data-cat="site"]')).map(function (it) {
    var q = it.querySelector('.faq-question-text'), a = it.querySelector('.faq-answer-content');
    if (!q || !a) return null;
    return { q: q, a: a, qEn: q.innerHTML, aEn: a.innerHTML, row: byQ[norm(q.textContent)] };
  }).filter(Boolean);

  var cat = root.querySelector('.faq-cat[data-cat="site"]');
  var catEn = cat ? cat.innerHTML : '';
  var intro = root.querySelector('.faq-intro');
  var note = root.querySelector('.faq-intro-note');
  var noteEn = note ? note.innerHTML : '';
  var btns = root.querySelectorAll('.faq-intro-btn');
  var btnEn = [].map.call(btns, function (b) { return b.innerHTML; });

  var st = document.createElement('style');
  st.textContent =
    '#yhitf-faq .faq-lang{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 20px}' +
    '#yhitf-faq .faq-lang button{height:40px;padding:0 18px;border:1px solid #E8EAF0;border-radius:999px;background:#fff;color:#151515;font:inherit;font-size:15px;font-weight:700;letter-spacing:0;cursor:pointer}' +
    '#yhitf-faq .faq-lang button[aria-pressed="true"]{background:#002ACF;border-color:#002ACF;color:#fff}' +
    '#yhitf-faq .faq-lang-note{flex-basis:100%;margin-top:4px;font-size:14px;line-height:1.5;color:#5d626b}' +
    '#yhitf-faq .faq-lang-note[hidden]{display:none}' +
    '#yhitf-faq.fl-xx .faq-cat:not([data-cat="site"]){display:none!important}';
  document.head.appendChild(st);

  var bar = document.createElement('div');
  bar.className = 'faq-lang';
  bar.setAttribute('role', 'group');
  bar.setAttribute('aria-label', 'Language');
  bar.innerHTML = '<button type="button" data-l="en" lang="en">ENG</button>' +
    '<button type="button" data-l="ja" lang="ja">日本語</button>' +
    '<button type="button" data-l="zh" lang="zh-Hans">中文</button>' +
    '<p class="faq-lang-note" hidden></p>';
  var noteEl = bar.querySelector('.faq-lang-note');
  if (intro) intro.insertBefore(bar, intro.firstChild); else root.insertBefore(bar, root.firstChild);

  var MARK = '<span class="answer-mark" aria-hidden="true">A.</span>';
  function setLang(l) {
    if (l !== 'ja' && l !== 'zh') l = 'en';
    [].forEach.call(bar.querySelectorAll('button'), function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-l') === l ? 'true' : 'false');
    });
    var xx = l !== 'en';
    root.classList.toggle('fl-xx', xx);
    root.setAttribute('lang', xx ? (l === 'zh' ? 'zh-Hans' : 'ja') : 'en');
    items.forEach(function (o) {
      if (xx && o.row) {
        var k = l === 'ja' ? 1 : 3;
        o.q.innerHTML = o.row[k];
        o.a.innerHTML = MARK + o.row[k + 1];
      } else {
        o.q.innerHTML = o.qEn;
        o.a.innerHTML = o.aEn;
      }
    });
    if (cat) cat.innerHTML = xx ? UI[l].cat : catEn;
    if (note) note.innerHTML = xx ? UI[l].intro : noteEn;
    if (btns[0]) btns[0].innerHTML = xx ? UI[l].b1 : btnEn[0];
    if (btns[1]) btns[1].innerHTML = xx ? UI[l].b2 : btnEn[1];
    noteEl.hidden = !xx;
    noteEl.textContent = xx ? UI[l].note : '';
    if (xx && cat && cat.getAttribute('aria-selected') !== 'true') cat.click();
    try { localStorage.setItem('yhitf_faq_lang', l); } catch (e) {}
  }

  bar.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-l]');
    if (b) setLang(b.getAttribute('data-l'));
  });

  var start = 'en';
  try {
    var m = location.search.match(/[?&]lang=(ja|zh|en)/);
    start = m ? m[1] : (localStorage.getItem('yhitf_faq_lang') || 'en');
  } catch (e) {}
  setLang(start);
})();
