// Made by tools/build.py from _src/bar.js and the lists in _src/.
// The slim bar at the top of a page on one of our sites. One line on the page loads it:
//   <script src="https://2600.retroverse.studio/bar.js" defer></script>
// It knows the game or tool from the page's address. Without scripts, or offline, there is no bar.
// Pages that allow no outside scripts carry the same links in their own HTML: see "The slim bar" in the README.
(function () {
  if (window.top !== window || document.getElementById('rv2600-bar')) return;
  var HUB = 'https://2600.retroverse.studio/', GAMES = [["https://last-spur.retroverse.studio/",["Adventures"]],["https://dot-and-dash.retroverse.studio/?game=open#play",["Adventures"]],["https://deep-six.retroverse.studio/",["Adventures","Arcade"]],["https://wake-diver.retroverse.studio/",["Adventures"]],["https://long-haul.retroverse.studio/",["Adventures"]],["https://last-lamp-down.retroverse.studio/",["Adventures"]],["https://phosphor-deep.retroverse.studio/",["Adventures"]],["https://please-go-on.retroverse.studio/",["Adventures"]],["https://many-worlds.retroverse.studio/",["Adventures"]],["https://stellasevolution.retroverse.studio/",["Puzzles"]],["https://still-life.retroverse.studio/",["Puzzles","Game of Life"]],["https://b3s23.retroverse.studio/",["Game of Life"]],["https://agar.retroverse.studio/",["Game of Life"]],["https://hands-on-ai.retroverse.studio/",["Hands-on labs"]],["https://hands-on-security.retroverse.studio/",["Hands-on labs"]],["https://hands-on-algorithms.retroverse.studio/",["Hands-on labs"]],["https://hands-on-ca.retroverse.studio/",["Game of Life","Hands-on labs"]],["https://dot-and-dash.retroverse.studio/#play",["Arcade"]],["https://points-and-crossings.retroverse.studio/#play",["Arcade"]],["https://pick-and-mix.retroverse.studio/",["Arcade"]],["https://heystella.retroverse.studio/play/",["Arcade"]],["https://numeron-2600.retroverse.studio/",["Fortune Machines"]],["https://astron-2600.retroverse.studio/",["Fortune Machines"]],["https://arcanon-2600.retroverse.studio/",["Fortune Machines"]],["https://hexon-2600.retroverse.studio/",["Fortune Machines"]],["https://esperon-2600.retroverse.studio/",["Fortune Machines"]],["https://sablon-2600.retroverse.studio/",["Fortune Machines"]],["https://bioron-2600.retroverse.studio/",["Fortune Machines"]],["https://runon-2600.retroverse.studio/",["Fortune Machines"]],["https://bestion-2600.retroverse.studio/",["Fortune Machines"]],["https://title-cart.retroverse.studio/",["Your own cartridge"]],["https://twenty-seven-fields.retroverse.studio/combat-patcher.html",["Arcade","Your own cartridge"]],["https://mind-the-walls.retroverse.studio/patcher.html",["Arcade","Your own cartridge"]],["https://keepers.retroverse.studio/arcade/",["Build and manage","Keepers"]],["https://keepers.retroverse.studio/junction/",["Build and manage","Keepers"]],["https://keepers.retroverse.studio/paddock/",["Build and manage","Keepers"]],["https://keepers.retroverse.studio/roadside/",["Build and manage","Keepers"]],["https://keepers.retroverse.studio/island/",["Build and manage","Keepers"]],["https://keepers.retroverse.studio/airfield/",["Build and manage","Keepers"]],["https://lot-and-block.retroverse.studio/",["Build and manage"]],["https://stake-and-claim.retroverse.studio/",["Build and manage"]],["https://county-seat.retroverse.studio/",["Build and manage"]],["https://collateral.retroverse.studio/",["Build and manage"]],["https://twenty-seven-fields.retroverse.studio/#world",["Adventures"],1],["https://mind-the-walls.retroverse.studio/#world",["Adventures"],1],["https://cut-and-fill.retroverse.studio/play-tide.html",["Build and manage","Puzzles"],1],["https://mawkin.retroverse.studio/",["Adventures"],1],["https://sparrow-2600.retroverse.studio/",["Build and manage","Puzzles"],1]], OTHERS = [["https://switchbox-radio.retroverse.studio/",["listen"]],["https://picture-house.retroverse.studio/",["listen"]],["https://two-voices.retroverse.studio/",["listen"]],["https://third-voice.retroverse.studio/",["listen"]],["https://title-cart.retroverse.studio/",["change"]],["https://mind-the-walls.retroverse.studio/patcher.html",["change"]],["https://twenty-seven-fields.retroverse.studio/combat-patcher.html",["change"]],["https://hack-kit.retroverse.studio/",["change"]],["https://picture-cart.retroverse.studio/",["make"]],["https://film-to-atari.retroverse.studio/",["make"]],["https://song-to-atari.retroverse.studio/",["make"]],["https://binary-to-atari.retroverse.studio/",["make"]],["https://cartwright.retroverse.studio/app/",["make"]],["https://heystella.retroverse.studio/play/",["make"]],["https://cartographer.retroverse.studio/",["make"]],["https://2600-goggles.retroverse.studio/",["make"]],["https://trailerwright.retroverse.studio/",["make"]]];
  // Front pages that stand for a series or a tool, not for a game.
  var FRONTS = { 'fortune.retroverse.studio/': 'Fortune Machines', 'hands-on-labs.retroverse.studio/': 'Hands-on labs', 'heystella.retroverse.studio/': 'make' };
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
    return !g[2] && here.indexOf(g) < 0 && (g[1][0] in { listen: 1, make: 1, change: 1 } ? new URL(g[0]).hostname !== name : true) && g[1].some(function (k) { return kinds.indexOf(k) >= 0; });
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
