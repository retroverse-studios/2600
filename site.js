// The front page's search and its picks, and the order and filters of the games page. The cards come from data.js.
// With scripts off, every card still shows, in the order of _src/games.json.
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var store = { get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} } };
  // One seed for a visit, so going back shows the same order.
  var seed = +store.get('seed') || newSeed();
  function newSeed() { var s = 1 + Math.floor(Math.random() * 1e9); store.set('seed', s); return s; }
  function shuffled(list, s) {
    var a = list.slice(), i, j, t;
    for (i = a.length - 1; i > 0; i--) {
      s = (s * 1664525 + 1013904223) >>> 0; j = Math.floor(s / 4294967296 * (i + 1));
      t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function norm(t) { return (' ' + t + ' ').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' '); }
  function hit(item, q) {
    var text = item._t || (item._t = norm(item.name + ' ' + item.line + ' ' + (item.tags || '') + ' ' + (item.cats || []).join(' ')));
    return norm(q).split(' ').filter(Boolean).every(function (w) { return text.indexOf(' ' + w + (/^[0-9]+$/.test(w) ? ' ' : '')) !== -1; });
  }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function card(g, where) {
    var a = el('a', 'game' + (g.status === 'soon' ? ' soon' : '')), img;
    a.href = g.href;
    if (g.img) { img = el('img'); img.src = g.img; img.alt = ''; img.loading = 'lazy'; img.width = 640; img.height = 424; a.append(img); }
    a.append(el('span', 'game-name', g.name), el('span', 'game-line', g.line));
    if (where) a.append(el('span', 'badge', where));
    return a;
  }
  var G = window.RV_GAMES, O = window.RV_OTHERS, CATS = window.RV_CATS;

  // Front page
  if ($('find')) {
    document.querySelectorAll('[data-pool]').forEach(function (box, n) {
      var pool = window.RV_POOLS[box.dataset.pool];
      shuffled(pool, seed + n * 7919).slice(0, 4).forEach(function (src, i) { box.children[i].src = src; });
    });
    var round = 0, last = [];
    var deal = function () {
      var four = [], used = {};
      shuffled(G, seed + 31 + round * 104729).forEach(function (g) {
        if (four.length < 4 && (g.status === 'now' || g.featured) && !used[g.cats[0]] && last.indexOf(g) === -1) { used[g.cats[0]] = 1; four.push(g); }
      });
      last = four; round++;
      $('picks').replaceChildren.apply($('picks'), four.map(function (g) {
        var a = el('a', 'pick'), img = el('img'); a.href = g.href; img.src = g.img; img.alt = '';
        a.append(img, el('span', 'pick-name', g.name), el('span', 'pick-line', g.line.split(/(?<=[.!?]) /)[0])); return a;
      }));
    };
    deal(); $('picks-more').hidden = false; $('picks-more').addEventListener('click', deal);
    var q = $('q'), search = function () {
      var on = q.value.trim();
      $('found').hidden = !on; $('front').hidden = !!on;
      if (!on) return;
      var hits = G.filter(function (g) { return hit(g, on); }).map(function (g) { return card(g, 'Game'); })
        .concat(O.filter(function (o) { return hit(o, on); }).map(function (o) { return card(o, o.kind); }));
      $('found-n').textContent = hits.length ? hits.length + ' found' : 'Nothing found. Try fewer words.';
      $('found-grid').replaceChildren.apply($('found-grid'), hits);
    };
    q.addEventListener('input', search); $('find').addEventListener('submit', function (e) { e.preventDefault(); }); $('find').hidden = false; search();
  }

  // Games page
  if ($('shelf')) {
    var st = { order: 'shuffled', cat: '', f: {} };
    new URLSearchParams(location.hash.slice(1)).forEach(function (v, k) { if (k === 'order' || k === 'cat') st[k] = v; });
    if (['shuffled', 'az', 'cat'].indexOf(st.order) < 0) st.order = 'shuffled';
    if (CATS.indexOf(st.cat) < 0) st.cat = '';
    var cats = $('cats');
    [''].concat(CATS).forEach(function (c) {
      var b = el('button', 'chip', c || 'All'); b.type = 'button'; b.dataset.cat = c;
      b.append(el('small', '', String(c ? G.filter(function (g) { return g.cats.indexOf(c) >= 0; }).length : G.length)));
      b.addEventListener('click', function () { st.cat = c; draw(); keep(); }); cats.append(b);
    });
    document.querySelectorAll('[data-order]').forEach(function (b) {
      b.addEventListener('click', function () { if (b.dataset.order === 'shuffled' && st.order === 'shuffled') seed = newSeed(); st.order = b.dataset.order; draw(); keep(); });
    });
    document.querySelectorAll('[data-f]').forEach(function (b) {
      b.addEventListener('click', function () { var k = b.dataset.f; st.f[k] = !st.f[k]; draw(); });
    });
    $('gq').addEventListener('input', draw); $('gfind').addEventListener('submit', function (e) { e.preventDefault(); });
    $('surprise').addEventListener('click', function () { var p = G.filter(function (g) { return g.status !== 'soon' && g.cats.indexOf('Your own cartridge') < 0; }); location.href = p[Math.floor(Math.random() * p.length)].href; });
    function late(list) { return list.filter(function (g) { return g.status !== 'soon'; }).concat(list.filter(function (g) { return g.status === 'soon'; })); }
    function az(list) { return list.slice().sort(function (a, b) { return a.name.replace(/^The /, '').localeCompare(b.name.replace(/^The /, '')); }); }
    function keep() {
      var h = new URLSearchParams(); if (st.order !== 'shuffled') h.set('order', st.order); if (st.cat) h.set('cat', st.cat);
      try { history.replaceState(null, '', h.toString() ? '#' + h : location.pathname + location.search); } catch (e) {}
    }
    function draw() {
      document.querySelectorAll('[data-order]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.order === st.order); });
      cats.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.cat === st.cat); });
      document.querySelectorAll('[data-f]').forEach(function (b) { b.setAttribute('aria-pressed', !!st.f[b.dataset.f]); });
      var on = $('gq').value.trim();
      var list = G.filter(function (g) {
        return (!st.cat || g.cats.indexOf(st.cat) >= 0) && (!on || hit(g, on)) && (!st.f.two || g.players.split(' ').indexOf('2') >= 0)
          && (!st.f.manual || g.extras.indexOf('manual') >= 0) && (!st.f.print || g.extras.indexOf('print') >= 0) && (!st.f.tabletop || g.extras.indexOf('tabletop') >= 0) && (!st.f.report || g.extras.indexOf('report') >= 0) && (!st.f.done || g.status === 'now');
      });
      $('n').textContent = list.length ? (list.length === G.length ? '' : list.length + ' of ' + G.length + ' games') : 'No game matches. Try fewer words or filters.';
      var out = [];
      if (st.order === 'cat') (st.cat ? [st.cat] : CATS).forEach(function (c) {
        var some = list.filter(function (g) { return g.cats.indexOf(c) >= 0; }); if (!some.length) return;
        var grid = el('div', 'games'); grid.append.apply(grid, late(az(some)).map(function (g) { return card(g); }));
        out.push(el('h2', 'group-h', c), grid);
      });
      else { var one = el('div', 'games'); one.append.apply(one, (st.order === 'az' ? az(list) : late(shuffled(G, seed).filter(function (g) { return list.indexOf(g) >= 0; }))).map(function (g) { return card(g); })); out.push(one); }
      $('shelf').replaceChildren.apply($('shelf'), out);
    }
    draw(); $('gfind').hidden = false;
    var spot = /^#[\w-]+$/.test(location.hash) && $(location.hash.slice(1)); if (spot) spot.scrollIntoView();
  }
})();
