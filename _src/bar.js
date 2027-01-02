// The slim bar at the top of a page on one of our sites. One line on the page loads it:
//   <script src="https://2600.retroverse.studio/bar.js" defer></script>
// It knows the game or tool from the page's address. Without scripts, or offline, there is no bar.
// Pages that allow no outside scripts carry the same links in their own HTML: see "The slim bar" in the README.
(function () {
  if (window.top !== window || document.getElementById('rv2600-bar')) return;
  var HUB = 'https://2600.retroverse.studio/', GAMES = /*GAMES*/[], OTHERS = /*OTHERS*/[];
  // Front pages that stand for a series or a tool, not for a game.
  var FRONTS = { 'fortune.retroverse.studio/': 'Fortune Machines', 'hands-on-labs.retroverse.studio/': 'Hands-on labs', 'heystella.retroverse.studio/': 'make', 'worlds.retroverse.studio/': 'worlds' };
  var name = location.hostname, at = name + location.pathname.replace(/index\.html$/, '');
  function on(list) { return list.filter(function (g) { return new URL(g[0]).hostname === name; }); }
  function find() {
    if (FRONTS[at]) return [[location.href, [FRONTS[at]]]];
    // A game's report is at reports.retroverse.studio/its-name/, and its own page is its-name.retroverse.studio or ends in /its-name/.
    if (name === 'reports.retroverse.studio') {
      var game = location.pathname.split('/')[1];
      return game ? GAMES.filter(function (g) { return g[0].indexOf('/' + game + '.') > 0 || g[0].indexOf('/' + game + '/') > 0; }) : [];
    }
    // A site with several games has a page for each. The front page of such a site stands for all of them.
    var all = on(GAMES), one = all.filter(function (g) { var u = new URL(g[0]); return u.pathname !== '/' && at.indexOf(u.hostname + u.pathname) === 0; });
    return one.length ? one : all.length ? all : on(OTHERS);
  }
  var here = find(), kinds = here.reduce(function (all, g) { return all.concat(g[1]); }, []);
  var like = GAMES.concat(OTHERS).filter(function (g) {
    return !g[2] && here.indexOf(g) < 0 && (g[1][0] in { listen: 1, make: 1, change: 1, worlds: 1 } ? new URL(g[0]).hostname !== name : true) && g[1].some(function (k) { return kinds.indexOf(k) >= 0; });
  });
  var bar = document.createElement('div'), root = bar.attachShadow({ mode: 'open' });
  bar.id = 'rv2600-bar';
  root.innerHTML = '<style>:host{display:block;position:relative;z-index:1}@media print{:host{display:none}}' +
    'nav{box-sizing:border-box;display:flex;align-items:center;gap:18px;height:34px;padding:0 16px;background:#0b0b0e;border-bottom:1px solid #2b2b36;font:13px/1 system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:0;text-transform:none;text-align:left;white-space:nowrap;overflow:hidden}' +
    'a{display:flex;align-items:center;height:100%;color:#b4b3bd;text-decoration:none}a:hover{color:#fff}a:focus-visible{outline:2px solid #fcfc54;outline-offset:-3px}' +
    '.w{font:700 13px/1 ui-monospace,Menlo,Consolas,monospace;color:#fcfc54}.n{margin-left:auto}@media(max-width:380px){nav{gap:12px;padding:0 10px}}</style>' +
    '<nav aria-label="RetroVerse 2600"><a class="w" href="' + HUB + '">RetroVerse 2600</a><a href="' + HUB + 'games.html">All games</a><a class="n" href="' + HUB + 'games.html">Another like this&nbsp;&rarr;</a></nav>';
  var next = root.querySelector('.n');
  if (like.length) next.href = like[Math.floor(Math.random() * like.length)][0]; else next.remove();
  document.body.insertBefore(bar, document.body.firstChild);
  // Some pages float their own menu over the picture at the top. It moves down by the height of the bar.
  document.querySelectorAll('header, nav').forEach(function (e) {
    var c = getComputedStyle(e);
    if (c.position === 'absolute' && c.top === '0px' && (!e.offsetParent || e.offsetParent === document.body)) e.style.top = bar.offsetHeight + 'px';
  });
})();
