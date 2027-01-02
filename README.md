# RetroVerse 2600

The site for everything RetroVerse Studios makes for the Atari 2600: the games,
which play in a browser, things to watch, listen to and read, and the tools for
making your own.

Live at <https://2600.retroverse.studio/>.

## The pages

| Page | What it holds |
| --- | --- |
| `index.html` | Six cards, one for each part of the site, then four games to start with, a note from the author and the wider 2600 community. Its search looks through everything |
| `games.html` | Every game, shuffled on each visit, with pills for A to Z, by category, and one category at a time. The reports by QR code are at the foot |
| `listen.html` | Switchbox Radio, the All-Day Picture House, Two Voices, Third Voice and the trailers |
| `change.html` | Patchers: Title Cart, Robots, Tanks and Hack Kit |
| `make.html` | Cartwright, Hey Stella, the Atari lab kit, Cartographer and the converters |
| `books.html` | The web book, the course, Cartridge Worlds, beginner's books, strategy guides and hint books |
| `trailers.html` | Every trailer. Made by [Trailerwright](https://github.com/retroverse-studios/trailerwright) |

Switchbox, the sixth card, goes straight to its own site. Until 2 January 2027 all of this was one page. Links to places on it, such as `#games` and `#tools`, are sent on to the new pages.

## The tools

| Tool | What it is for | Repository |
| --- | --- | --- |
| Cartwright | Make a game without writing code, or with batari Basic or assembly | [retroverse-studios/cartwright](https://github.com/retroverse-studios/cartwright) |
| Hey Stella | Play by voice through the joystick port | [retroverse-studios/hey-stella](https://github.com/retroverse-studios/hey-stella) |
| Atari lab kit | Build a cartridge of rooms in 6502 assembly | [retroverse-studios/atari-lab-kit](https://github.com/retroverse-studios/atari-lab-kit) |
| Cartographer | Play a cartridge by itself, to test it and find a way through | [retroverse-studios/cartographer](https://github.com/retroverse-studios/cartographer) |

Each game and tool lives in its own repository. This one holds only the page.

## Change it

The pages are built from lists. Change the list, build, check, commit and push:

    python3 tools/build.py
    python3 tools/build.py check

GitHub Pages serves the top of the repo. To try it first, open `index.html` in a browser.

| File | What |
| --- | --- |
| `_src/games.json` | The games, one line each |
| `_src/more.json` | The other cards: watch and listen, patchers, converters, coming soon |
| `_src/books.json` | The books. `shelf` is `beginner`, `played`, `guide` or `hint`. Covers are in `img/books/`, 520 pixels high |
| `_src/search.json` | Things the search should find that have no card in a list |
| `_src/pages/` | The words of each page, with slots such as `{{cards games}}` that the build fills |
| `_src/nav.html`, `_src/footer.html` | The menu and the footer. After a change to the menu, run `python3 tools/gallery.py` in Trailerwright too |
| `_src/bar.js`, `_src/bar.json`, `_src/bar-plain.html` | The slim bar for our other sites |
| `site.js`, `styles.css` | The search, the shuffle and filters, and the look. No outside fonts or scripts |

The build writes the pages in the table at the top, `data.js`, `bar.js` and `sitemap.xml`. Do not edit those by hand.

### A new game

Add a line to `_src/games.json`, with a picture in `img/`: a frame from the game itself,
640 by 424, not box art.

| Field | Holds |
| --- | --- |
| `cats` | One or more of Adventures, Arcade, Build and manage, Puzzles, Game of Life, Hands-on labs, Fortune Machines, Keepers, Your own cartridge. The first is its main one |
| `status` | `now`, `early`, or `soon` for a game with no finished cartridge. Those get a dashed card and always come last |
| `players` | `1`, `1 2` and so on |
| `extras` | Any of `manual print tabletop report`. `report` means the cartridge draws a QR code that opens a report |
| `tags` | Words a person might type that the card does not say: theme, kind of game, cartridge format. A size in K goes in only where it is the idea of the game or says what a tool takes or makes |
| `genre` | For Switchbox's shelves: one or more of `adventure open-world strategy building management arcade puzzle life lab` |
| `featured` | `true` lets an early game into the four to start with, which are otherwise `now` games. Never two with the same main category |

[Switchbox](https://github.com/retroverse-studios/switchbox) fills its shelves from the cards on `games.html`, so run `npm run games` there as well.
A series that tells one story, like The Deep Six, gets one card. A series whose games stand alone, like Keepers, gets a card for each.

With scripts off, every card shows in the order of the list, and the search is hidden.

## The slim bar

`bar.js` puts a thin bar at the top of a page on one of our other sites, with links to this site, to all the games, and to another game or tool of the same kind. One line on the page loads it:

    <script src="https://2600.retroverse.studio/bar.js" defer></script>

It knows the game or tool from the page's address, so the line is the same everywhere. It does not print, and a page opened offline goes without it. `_src/bar.json` lists the sites it should know that have no card in the other lists, such as the Cartridge Worlds.

Some pages allow no outside scripts, because people open their own files there: Picture Cart, Song to Atari, Binary to Atari, Title Cart, and the Tanks and Robots patchers. Cartwright's page is left without one too, because Cartwright keeps people's AI keys in the browser. They carry the bar as plain HTML, from `_src/bar-plain.html`. Its last link goes to `make.html` or `change.html`.

## The hero painting

Made with a generative image model run on the author's own machine: limn,
through SwarmUI, with the SDXL model `juggernautXL_v9`, at 1344x768, seed 88.
The style line and the method are the ones in Wake Diver's `art/README.md`.

    STYLE="1981 vintage video game box art, epic airbrushed painting, rich saturated gouache and airbrush, 1980s pulp adventure illustration, no text"
    NEG="text, letters, numbers, words, typography, logo, watermark, signature, frame, border, photo, 3d render, anime, cartoon, blurry, room, indoors, carpet"
    limn -m juggernautXL_v9 -s 1344x768 --seed 88 --negative "$NEG" -o art/hero.png "$STYLE, a colossal old wood cabinet television set standing like a monument on a vast plain at dusk on the right of the picture, its huge glowing screen a window onto a bright blue ocean with a yellow submarine, light from the screen pouring out across the ground in bands of yellow orange green and blue, a tiny lone figure with a joystick standing before it seen from behind, enormous starry sky, distant mesas, the left side of the picture dark open sky, immense scale, dramatic light"

The painting does not match the prompt: the screen shows a figure on a green
plain, and there is no submarine. `img/hero.jpg` is the same picture saved
as a JPEG. `img/book.jpg` is the book's cover and `img/worlds.jpg` is the
Cartridge Worlds map, both made smaller.

## How this is made

The site, and the games and tools it lists, were made with generative AI models under Michael Borck's direction. He brainstormed the ideas with the models, talked the designs through, tried different versions and made the decisions. The models wrote the code, the text and the pictures. [`AI-USE.md`](AI-USE.md) has the full account.

## Licence

MIT. See [LICENSE](LICENSE). The screenshots belong to their projects.

Atari and Atari 2600 are trademarks of their owner. This is a hobby project
with no connection to Atari.
