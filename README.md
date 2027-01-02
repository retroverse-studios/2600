# RetroVerse 2600

The hub page for everything RetroVerse Studios makes for the Atari 2600:
the games, which play in a browser, and the workbench, the tools for making
your own.

Live at <https://2600.retroverse.studio/>.

## What the page holds

The hero carries four featured games in a row at its foot, under "Four to
start with": Last Spur, Wake Diver, County Seat and Lot & Block. To change
the four, edit the `picks` block in `index.html`.

1. **Start here.** Three short cards straight after the hero: the web book
   *Design the Game, Direct the AI*, Cartridge Worlds, and Cartwright.
   Cartwright is also in the workbench, with more detail.
2. **Games.** One card per game, linking to its own site. The cards are in
   groups: adventures, Game of Life games, Hands-on labs, arcade games,
   the Fortune Machines (NUMERON, ASTRON, ARCANON, HEXON, ESPERON, SABLON, BIORON, RUNON and BESTION), bring your own cartridge (Title Cart first, then patches for a ROM the player supplies),
   the six Keepers games, building and strategy games, and a last row for
   the games that are not finished. A series whose games stand alone, like
   Keepers, gets a card for each game, and so do the two Dot & Dash games,
   which share one page. The hacks go by their own names, Tanks and Robots, and
   link straight to their patch pages. Twenty-Seven Fields and Mind the Walls are
   the names of the open worlds those two games inspired.
   A series that tells one story, like The Deep Six, gets one card.
3. **Watch and listen.** Switchbox, Switchbox Radio, the All-Day Picture House, Two Voices and Third Voice: things to sit back with.
4. **The workbench.** The four tools, as cards two by two. Each shows
   a screenshot, a paragraph or two, a status
   line that says what works today, and its buttons. The rest, with the
   steps to start, opens under "More, and how to start". Below them are the
   converters (2600 Goggles, Picture Cart, Binary to Atari, Song to Atari, Film to Atari), then the patcher pages, which are also linked from each game's own page, and Hack Kit.
5. **How they fit.** The tools meet at the ROM file.
6. **Who made these, and how.** A short note from the author.
7. **The wider 2600 community.** AtariAge, 8bitworkshop, Stella and others.
   None of them are ours.

## The tools

| Tool | What it is for | Repository |
| --- | --- | --- |
| Cartwright | Make a game without writing code, or with batari Basic or assembly | [retroverse-studios/cartwright](https://github.com/retroverse-studios/cartwright) |
| Hey Stella | Play by voice through the joystick port | [retroverse-studios/hey-stella](https://github.com/retroverse-studios/hey-stella) |
| Atari lab kit | Build a cartridge of rooms in 6502 assembly | [retroverse-studios/atari-lab-kit](https://github.com/retroverse-studios/atari-lab-kit) |
| Cartographer | Play a cartridge by itself, to test it and find a way through | [retroverse-studios/cartographer](https://github.com/retroverse-studios/cartographer) |

Each game and tool lives in its own repository. This one holds only the page.

## Files

| File | What |
| --- | --- |
| `index.html`, `styles.css` | The page. No build step, no outside fonts, and one short script at the foot of `index.html` for the game finder |
| `trailers.html`, `trailer/`, `img/trailers/` | The page of trailers, its player and its pictures. Made by `python3 tools/gallery.py` in [Trailerwright](https://github.com/retroverse-studios/trailerwright), so change it there. The films play from the games' own sites |
| `img/` | Screenshots, copied from each project, and the hero, book and worlds pictures |
| `art/hero.png` | The hero painting at full size. `img/hero.jpg` is made from it |
| `favicon.svg` | The tab icon |
| `CNAME` | The domain for GitHub Pages |

## Change it

Edit `index.html` and push to `main`. GitHub Pages serves the repository
root. To try it first, open `index.html` in a browser.

Add a game card to a group only when the game plays in a browser at its own
address. Until then it goes in the last row with `class="game soon"`, which
gives it a dashed border. It links to the project's page if it has one. Each
row holds three cards, so a group reads best with three or six. A group of exactly
four takes `class="games games-four"`, which puts them in one row. Tools that are not built yet go under
Coming soon in Make your own.
Every game card shows a frame from the game itself, not box art, so the
cards match. Crop it to 640 by 424, or the same shape.
A game with no cartridge yet has no frame to show: draw its card from the
Python version, say so on the card, and replace it with a real frame when
there is one.
When a tool's status changes, change its status line here too.

## The game finder

Above the cards are a search box and two rows of chips. The first row sorts games by
what someone is after, in the same words as Switchbox: one chip can stand for several
genres. Surprise me opens any game that plays now. The script at the foot
of `index.html` hides the cards that do not match, and a group's heading when
the group is empty. With scripts off the finder is not shown and every card is.

The search reads a card's name, its line of text and its `data-tags`. Each
word typed must start a word on the card. The chips read the other attributes:

| Attribute | Holds |
| --- | --- |
| `data-genre` | One or more of `adventure open-world strategy building management arcade puzzle life lab` |
| `data-players` | `1`, or `1 2` |
| `data-status` | `now`, `early` or `soon` |
| `data-extras` | Any of `manual print tabletop` |
| `data-tags` | Words a person might type that the card's text does not say: theme, kind of game, cartridge format. A size in K goes in only where it is the idea of the game (The Deep Six, Stella's Evolution) or says what a tool takes or makes |

Give a new card all five, from the game's README and its own page, and change
them when the game changes. They are written by hand, so they can fall behind.

## What a visitor sees first

The order of the page is games, Switchbox, making your own, reports, the book, the
community. A few things are done by the script, and the page still works without it:

- **Four to start with** is dealt afresh on each visit, never two from one group. It draws
  on cards with `data-status="now"`, and any card marked `data-featured`. Add
  `data-featured` to an early game that is ready for a first-time visitor. With scripts
  off, the four written in the page show.
- **Long groups fold.** A group of five or more shows three cards, the `now` ones first,
  with a See all button. Searching or choosing a chip looks through every card.
- **Card text** is cut at six lines, four on a phone, so put what matters first.

`sitemap.xml` lists the site's pages for search engines. Add a new page to it.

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

The page, and the games and tools it lists, were made with generative AI models under Michael Borck's direction. He brainstormed the ideas with the models, talked the designs through, tried different versions and made the decisions. The models wrote the code, the text and the pictures. [`AI-USE.md`](AI-USE.md) has the full account.

## Licence

MIT. See [LICENSE](LICENSE). The screenshots belong to their projects.

Atari and Atari 2600 are trademarks of their owner. This is a hobby project
with no connection to Atari.
