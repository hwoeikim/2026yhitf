/* YHITF 행사장 배치도 컴포넌트 v1 (2026-12-09)
   사용: <div class="yv-root" data-lang="ko|en"></div>
   + <script src=".../venue_v1/data.js"></script><script src=".../venue_v1/yv.js"></script>
   지도: MapLibre GL + OpenFreeMap(positron), 코스 위젯(course_v3)과 같은 색. 현수막과 같은 방향(북동쪽이 위)으로 시작 */
(function () {
  var ML_JS = 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js';
  var ML_CSS = 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css';
  var STYLE = 'https://tiles.openfreemap.org/styles/positron';
  var PAL = { bg: '#F5F7F6', green: '#D9F0E1', wood: '#CDEAD7', water: '#CFE3F4', bld: '#E4E7EB', road: '#FFFFFF', cas: '#E2E5E9', label: '#7A808A', halo: '#FFFFFF' };

  var T = {
    ko: { title: '행사장 배치도', sub: '하남 미사경정공원', north: '북쪽 위로', banner: '현수막 방향', note: '※ 현장 상황에 따라 배치가 일부 변경될 수 있습니다.', tip: '항목을 누르면 지도에서 위치를 보여 드려요.', mV: '행사장 시설', mP: '주차장', venue: '행사장', map: '지도에서 보기',
      pnote: '※ 미사경정공원 내 주차장은 유료로 운영됩니다. 행사 당일 주차 혼잡이 예상되므로 원활한 행사 운영을 위해 가급적 대중교통 이용을 권장합니다.<br>※ 주차장 위치는 공원 안내도를 지도에 맞춘 것으로 실제와 조금 다를 수 있습니다.' },
    en: { title: 'Event Venue Map', sub: 'Misa Regatta Park, Hanam', north: 'North up', banner: 'Banner view', note: '※ The layout may change slightly depending on on-site conditions.', tip: 'Tap an item to see it on the map.', mV: 'Venue', mP: 'Parking', venue: 'Event venue', map: 'Open map',
      pnote: '※ Parking lots inside Misa Regatta Park are paid. Heavy congestion is expected on event days, so please use public transportation where possible.<br>※ Parking locations are approximate.' }
  };

  var CSS =
    '.yv-root{--blue:#002ACF;--orange:#FF6D07;--ink:#141518;font-family:Pretendard,"Pretendard Variable",sans-serif;color:var(--ink);letter-spacing:-.02em;-webkit-font-smoothing:antialiased;text-align:left}' +
    '.yv-root *{box-sizing:border-box}' +
    '.yv-root .yv-top{display:flex;align-items:flex-end;justify-content:space-between;gap:12px 20px;flex-wrap:wrap}' +
    '.yv-root h2.yv-t{margin:0;font-size:56px;font-weight:900;color:var(--blue);letter-spacing:-.05em;line-height:1}' +
    '.yv-root .yv-sub{font-size:18px;font-weight:700;color:#4a4f58}' +
    '.yv-root .yv-map{position:relative;margin-top:24px;height:560px;border-radius:20px;overflow:hidden;background:#f4f6f8;isolation:isolate}' +
    '.yv-root .yv-mapc{position:absolute;inset:0}' +
    '.yv-root .yv-rot{position:absolute;left:14px;top:14px;z-index:5;display:flex;gap:4px;background:#fff;border-radius:999px;padding:4px;box-shadow:0 2px 10px rgba(0,0,0,.12)}' +
    '.yv-root .yv-rot button{border:0;background:none;font:inherit;font-size:13px;font-weight:800;color:#7b808a;padding:8px 14px;border-radius:999px;cursor:pointer;line-height:1.2}' +
    '.yv-root .yv-rot button.on{background:var(--blue);color:#fff}' +
    '.yv-root .yv-pin{width:30px;height:30px;border-radius:50%;background:var(--blue);color:#fff;border:2.5px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.28);display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:900;cursor:pointer;transition:transform .15s,background .15s}' +
    '.yv-root .yv-pin.on{background:var(--orange);transform:scale(1.22);z-index:3}' +
    '.yv-root .yv-pop{position:absolute;z-index:6;transform:translate(-50%,calc(-100% - 22px));background:var(--ink);color:#fff;font-size:13px;font-weight:800;padding:7px 12px;border-radius:999px;white-space:nowrap;pointer-events:none;display:none}' +
    '.yv-root .yv-list{list-style:none;margin:28px 0 0;padding:0;display:grid;grid-template-columns:repeat(2,1fr);gap:0 32px;border-top:2px solid var(--ink)}' +
    '.yv-root .yv-list li{display:flex;align-items:center;gap:14px;padding:14px 6px;border-bottom:1px solid #e6e8ec;cursor:pointer;border-radius:10px}' +
    '.yv-root .yv-list li:hover,.yv-root .yv-list li.on{background:#f3f5fa}' +
    '.yv-root .yv-list li i{flex:none;width:30px;height:30px;border-radius:50%;background:var(--blue);color:#fff;font-style:normal;font-size:13px;font-weight:900;display:flex;align-items:center;justify-content:center}' +
    '.yv-root .yv-list li.on i{background:var(--orange)}' +
    '.yv-root .yv-list li b{display:block;font-size:17px;font-weight:800;line-height:1.3}' +
    '.yv-root .yv-list li small{display:block;font-size:12px;font-weight:700;color:var(--orange);letter-spacing:0;margin-top:2px}' +
    '.yv-root .yv-note{margin:18px 0 0;font-size:14px;font-weight:600;color:#7b808a;line-height:1.6}' +
    '.yv-root .maplibregl-ctrl-attrib{font-size:10px}' +
    '.yv-root .yv-mode{display:flex;gap:6px;background:#f1f3f7;border-radius:999px;padding:5px}' +
    '.yv-root .yv-mode button{border:0;background:none;font:inherit;cursor:pointer;padding:11px 22px;border-radius:999px;font-size:16px;font-weight:800;color:#7b808a;line-height:1.2}' +
    '.yv-root .yv-mode button.on{background:var(--blue);color:#fff}' +
    '.yv-root .yv-pk{min-width:32px;height:30px;padding:0 7px;border-radius:8px;background:#fff;color:var(--blue);border:2.5px solid var(--blue);box-shadow:0 2px 6px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:900;cursor:pointer;white-space:nowrap}' +
    '.yv-root .yv-pk.on{background:var(--orange);border-color:var(--orange);color:#fff;transform:scale(1.15)}' +
    '.yv-root .yv-vn{background:var(--orange);color:#fff;font-size:13px;font-weight:900;padding:7px 12px;border-radius:999px;box-shadow:0 2px 6px rgba(0,0,0,.25);white-space:nowrap}' +
    '.yv-root .yv-list.pk{grid-template-columns:1fr}.yv-root .yv-list.pk li i{border-radius:8px;background:#fff;color:var(--blue);border:2px solid var(--blue);width:auto;min-width:34px;padding:0 6px}' +
    '.yv-root .yv-list.pk li.on i{background:var(--orange);border-color:var(--orange);color:#fff}' +
    '.yv-root .yv-list.pk li small{color:#4a4f58;font-size:13px}.yv-root .yv-list.pk li a{color:var(--blue);font-weight:800;margin-left:6px}' +
    '.yv-root [hidden]{display:none!important}' +
    '@media (max-width:760px){' +
    '.yv-root h2.yv-t{font-size:36px}.yv-root .yv-sub{font-size:15px}' +
    '.yv-root .yv-map{height:440px;border-radius:14px;margin-top:16px}' +
    '.yv-root .yv-list{grid-template-columns:1fr}.yv-root .yv-list li{padding:12px 4px}.yv-root .yv-list li b{font-size:16px}' +
    '}';

  function css() {
    if (document.getElementById('yv-css')) return;
    if (!document.querySelector('link[href="' + ML_CSS + '"]')) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = ML_CSS; document.head.appendChild(l); }
    var s = document.createElement('style'); s.id = 'yv-css'; s.textContent = CSS; document.head.appendChild(s);
  }
  function loadML(cb) {
    if (window.maplibregl) return cb();
    var s = document.getElementById('yc-ml') || document.getElementById('yv-ml');
    if (!s) { s = document.createElement('script'); s.id = 'yv-ml'; s.src = ML_JS; document.head.appendChild(s); }
    s.addEventListener('load', cb);
  }
  var styleP = null;
  function getStyle() { if (!styleP) styleP = fetch(STYLE).then(function (r) { return r.json(); }); return styleP; }
  function classify(l) {
    var s = l['source-layer'] || '', id = l.id;
    if (l.type === 'background') return 'bg';
    if (s === 'water' || /water/.test(id)) return l.type === 'fill' ? 'water' : (l.type === 'line' ? 'waterline' : (l.type === 'symbol' ? 'label' : null));
    if (s === 'park' || /park/.test(id)) return l.type === 'fill' ? 'green' : (l.type === 'symbol' ? 'label' : null);
    if (s === 'landcover' && /wood|forest/.test(id)) return 'wood';
    if (s === 'landcover') return 'green';
    if (s === 'landuse') return 'landuse';
    if (s === 'building') return 'bld';
    if (s === 'transportation' && l.type === 'line') return /casing/.test(id) ? 'cas' : 'road';
    if (l.type === 'symbol') return 'label';
    return null;
  }
  function paint(st, lang) {
    st = JSON.parse(JSON.stringify(st));
    st.layers.forEach(function (l) {
      var c = classify(l), p = l.paint = l.paint || {};
      if (c === 'bg') p['background-color'] = PAL.bg;
      else if (c === 'water') p['fill-color'] = PAL.water;
      else if (c === 'waterline') p['line-color'] = PAL.water;
      else if (c === 'green' && l.type === 'fill') { p['fill-color'] = PAL.green; p['fill-opacity'] = 1; }
      else if (c === 'wood' && l.type === 'fill') { p['fill-color'] = PAL.wood; p['fill-opacity'] = 1; }
      else if (c === 'landuse' && l.type === 'fill') p['fill-color'] = PAL.bg;
      else if (c === 'bld' && l.type === 'fill') { p['fill-color'] = PAL.bld; p['fill-outline-color'] = '#D3D7DD'; }
      else if (c === 'road') p['line-color'] = PAL.road;
      else if (c === 'cas') p['line-color'] = PAL.cas;
      if (l.type === 'symbol') {
        p['text-color'] = PAL.label; p['text-halo-color'] = PAL.halo;
        if (l.layout && l.layout['text-field'] && !/shield|ref|number/.test(l.id)) l.layout['text-field'] = ['coalesce', ['get', 'name:' + lang], ['get', 'name']];
      }
    });
    return st;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function mount(root) {
    if (root.__yv) return; root.__yv = 1;
    var lang = root.getAttribute('data-lang') === 'en' ? 'en' : 'ko', tt = T[lang], D = window.YV_DATA;
    var other = lang === 'en' ? 'ko' : 'en';
    root.innerHTML =
      '<div class="yv-top"><div><h2 class="yv-t">' + tt.title + '</h2><div class="yv-sub" style="margin-top:10px">' + tt.sub + '</div></div>' + (D.parking ? '<div class="yv-mode"><button type="button" data-m="v" class="on">' + tt.mV + '</button><button type="button" data-m="p">' + tt.mP + '</button></div>' : '') + '</div>' +
      '<div class="yv-map"><div class="yv-mapc"></div><div class="yv-rot"><button type="button" data-b="1" class="on">' + tt.banner + '</button><button type="button" data-b="0">' + tt.north + '</button></div><div class="yv-pop"></div></div>' +
      '<ul class="yv-list">' + D.items.map(function (it) {
        return '<li data-n="' + it.n + '"><i>' + it.n + '</i><span><b>' + esc(it[lang]) + '</b><small>' + esc(it[other]).toUpperCase() + '</small></span></li>';
      }).join('') + '</ul>' +
      (D.parking ? '<ul class="yv-list pk" hidden>' + D.parking.map(function (q) {
        return '<li data-p="' + q.id + '"><i>' + (q.id.length < 3 && /^P/.test(q.id) ? q.id : 'P') + '</i><span><b>' + esc(q[lang]) + '</b><small>' + esc(q['d_' + lang]) + (q.addr && lang === 'ko' ? ' · ' + esc(q.addr) : '') + (q.link ? '<a href="' + q.link + '" target="_blank" rel="noopener">' + tt.map + ' ↗</a>' : '') + '</small></span></li>';
      }).join('') + '</ul>' : '') +
      '<p class="yv-note yv-nv">' + tt.tip + '<br>' + tt.note + '</p>' +
      (D.parking ? '<p class="yv-note yv-np" hidden>' + tt.pnote + '</p>' : '');
    var $ = function (s) { return root.querySelector(s); }, $$ = function (s) { return [].slice.call(root.querySelectorAll(s)); };
    var map, pins = [], pks = [], vmk = null, pop = $('.yv-pop'), cur = 0, mode = 'v', pcur = '';

    function select(n, fly) {
      cur = n;
      pins.forEach(function (p) { p.el.classList.toggle('on', p.n === n); });
      $$('.yv-list li').forEach(function (li) { li.classList.toggle('on', li.getAttribute('data-n') === String(n)); });
      var it = D.items.filter(function (x) { return x.n === n; })[0];
      if (!it || !map) { pop.style.display = 'none'; return; }
      if (fly) {
        if (it.c.length > 1) { var b = new maplibregl.LngLatBounds(); it.c.forEach(function (c) { b.extend(c); }); map.fitBounds(b, { padding: 90, bearing: map.getBearing(), maxZoom: 18 }); }
        else map.easeTo({ center: it.c[0], zoom: Math.max(map.getZoom(), 17.6) });
      }
      place();
    }
    function place() {
      if (!cur || !map) { pop.style.display = 'none'; return; }
      var it = D.items.filter(function (x) { return x.n === cur; })[0], pt = map.project(it.c[0]);
      pop.textContent = it.n + '. ' + it[lang]; pop.style.left = pt.x + 'px'; pop.style.top = pt.y + 'px'; pop.style.display = 'block';
    }

    function selP(id, fly) {
      pcur = id;
      pks.forEach(function (p) { p.el.classList.toggle('on', p.id === id); });
      $$('.yv-list.pk li').forEach(function (li) { li.classList.toggle('on', li.getAttribute('data-p') === id); });
      var q = (D.parking || []).filter(function (x) { return x.id === id; })[0];
      if (q && q.c && fly && map) map.easeTo({ center: q.c, zoom: Math.max(map.getZoom(), 16) });
      placeP();
    }
    function placeP() {
      var q = (D.parking || []).filter(function (x) { return x.id === pcur; })[0];
      if (mode !== 'p' || !q || !q.c || !map) { if (mode === 'p') pop.style.display = 'none'; return; }
      var pt = map.project(q.c); pop.textContent = q[lang]; pop.style.left = pt.x + 'px'; pop.style.top = pt.y + 'px'; pop.style.display = 'block';
    }
    function fitP() {
      var b = new maplibregl.LngLatBounds(); D.parking.forEach(function (q) { if (q.c) b.extend(q.c); }); b.extend(D.items[0].c[0]);
      map.resize(); map.fitBounds(b, { padding: { top: 60, bottom: 40, left: 40, right: 70 }, bearing: 0, maxZoom: 16, duration: 600 });
    }
    function setMode(m) {
      mode = m; cur = 0; pcur = ''; pop.style.display = 'none';
      $$('.yv-mode button').forEach(function (x) { x.classList.toggle('on', x.getAttribute('data-m') === m); });
      $('.yv-list:not(.pk)').hidden = m === 'p'; var pl = $('.yv-list.pk'); if (pl) pl.hidden = m !== 'p';
      $('.yv-nv').hidden = m === 'p'; var np = $('.yv-np'); if (np) np.hidden = m !== 'p';
      $('.yv-rot').hidden = m === 'p';
      pins.forEach(function (p) { p.el.style.display = m === 'p' ? 'none' : ''; p.el.classList.remove('on'); });
      pks.forEach(function (p) { p.el.style.display = m === 'p' ? '' : 'none'; p.el.classList.remove('on'); });
      if (vmk) vmk.getElement().style.display = m === 'p' ? '' : 'none';
      $$('.yv-list li').forEach(function (li) { li.classList.remove('on'); });
      if (!map) return;
      if (m === 'p') fitP();
      else { $$('.yv-rot button').forEach(function (x) { x.classList.toggle('on', x.getAttribute('data-b') === '1'); }); fitV(); }
    }
    var fitV = function () {};
    $$('.yv-mode button').forEach(function (b) { b.addEventListener('click', function () { setMode(b.getAttribute('data-m')); }); });
    $$('.yv-list.pk li').forEach(function (li) { li.addEventListener('click', function (ev) { if (ev.target.tagName === 'A') return; var id = li.getAttribute('data-p'); selP(pcur === id ? '' : id, pcur !== id); }); });
    $$('.yv-list:not(.pk) li').forEach(function (li) { li.addEventListener('click', function () { var n = li.getAttribute('data-n'); select(cur === n ? 0 : n, cur !== n); if (window.innerWidth <= 760 && cur) $('.yv-map').scrollIntoView({ behavior: 'smooth', block: 'center' }); }); });
    $$('.yv-rot button').forEach(function (b) {
      b.addEventListener('click', function () {
        $$('.yv-rot button').forEach(function (x) { x.classList.toggle('on', x === b); });
        if (map) map.easeTo({ bearing: b.getAttribute('data-b') === '1' ? D.view.bearing : 0 });
      });
    });

    loadML(function () {
      getStyle().then(function (st) {
        map = root.__map = new maplibregl.Map({ container: $('.yv-mapc'), style: paint(st, lang), center: D.view.center, zoom: D.view.zoom, bearing: D.view.bearing, minZoom: 11, maxZoom: 19.5, attributionControl: { compact: true }, cooperativeGestures: window.innerWidth <= 760 });
        map.addControl(new maplibregl.NavigationControl({ showCompass: true }), 'top-right');
        map.addControl(new maplibregl.GeolocateControl({ positionOptions: { enableHighAccuracy: true }, trackUserLocation: true }), 'top-right');
        map.on('load', function () {
          var b = new maplibregl.LngLatBounds();
          D.items.forEach(function (it) {
            it.c.forEach(function (c) {
              b.extend(c);
              var e = document.createElement('div'); e.className = 'yv-pin'; e.textContent = it.n; e.title = it[lang];
              e.addEventListener('click', function (ev) { ev.stopPropagation(); select(cur === it.n ? 0 : it.n, false); });
              pins.push({ n: it.n, el: e, mk: new maplibregl.Marker({ element: e }).setLngLat(c).addTo(map) });
            });
          });
          fitV = function (dur) { map.fitBounds(b, { padding: { top: 70, bottom: 40, left: 40, right: 60 }, bearing: D.view.bearing, maxZoom: 18, duration: dur === 0 ? 0 : 800 }); };
          fitV(0);
          (D.parking || []).forEach(function (q) {
            if (!q.c) return;
            var e = document.createElement('div'); e.className = 'yv-pk'; e.textContent = /^P\d$/.test(q.id) ? q.id : 'P ' + (q['s_' + lang] || ''); e.title = q[lang]; e.style.display = 'none';
            e.addEventListener('click', function (ev) { ev.stopPropagation(); selP(pcur === q.id ? '' : q.id, false); });
            pks.push({ id: q.id, el: e, mk: new maplibregl.Marker({ element: e }).setLngLat(q.c).addTo(map) });
          });
          if (D.parking) { var ve = document.createElement('div'); ve.className = 'yv-vn'; ve.textContent = tt.venue; ve.style.display = 'none'; vmk = new maplibregl.Marker({ element: ve }).setLngLat(D.items[0].c[0]).addTo(map); }
          if (root.getAttribute('data-start') === 'parking') setMode('p');
        });
        map.on('move', function () { if (mode === 'p') placeP(); else place(); });
        map.on('click', function () { if (mode === 'p') selP(''); else select(0); });
      });
    });
  }

  function init() { css(); [].forEach.call(document.querySelectorAll('.yv-root'), mount); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
