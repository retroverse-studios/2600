# RetroVerse 2600

The hub page for everything RetroVerse Studios makes for the Atari 2600:
the games, which play in a browser, and the workbench, the tools for making
your own.

Live at <https://2600.retroverse.studio/>.

## What the page holds

1. **Games.** One card per game, linking to its own site.
2. **The workbench.** The three tools, each with how to start and an honest
   status line.
3. **How they fit.** The tools meet at the ROM file.
4. **The wider 2600 community.** AtariAge, 8bitworkshop, Stella and others.
   None of them are ours.

## The tools

| Tool | What it is for | Repository |
| --- | --- | --- |
| Cartwright | Make a game without writing code, or with batari Basic or assembly | [michael-borck/cartwright](https://github.com/michael-borck/cartwright) |
| Hey Stella | Play by voice through the joystick port | [retroverse-studios/hey-stella](https://github.com/retroverse-studios/hey-stella) |
| Atari lab kit | Build a cartridge of rooms in 6502 assembly | [retroverse-studios/atari-lab-kit](https://github.com/retroverse-studios/atari-lab-kit) |

Each game and tool lives in its own repository. This one holds only the page.

## Files

| File | What |
| --- | --- |
| `index.html`, `styles.css` | The page. No build step, no scripts, no outside fonts |
| `img/` | Screenshots, copied from each project |
| `favicon.svg` | The tab icon |
| `CNAME` | The domain for GitHub Pages |

## Change it

Edit `index.html` and push to `main`. GitHub Pages serves the repository
root. To try it first, open `index.html` in a browser.

Add a game card only when the game plays in a browser at its own address.
Until then it can sit under Coming soon, as a card with no picture. It links
to the project's page if it has one. Tools that are not built yet go under
Coming soon in the workbench.
Every game card shows a frame from the game itself, not box art, so the
cards match. Crop it to 640 by 424, or the same shape.
When a tool's status changes, change its status line here too.

## Licence

MIT. See [LICENSE](LICENSE). The screenshots belong to their projects.

Atari and Atari 2600 are trademarks of their owner. This is a hobby project
with no connection to Atari.
