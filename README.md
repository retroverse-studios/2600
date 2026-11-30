# 2600 Workbench

The hub page for RetroVerse Studios' tools for the Atari 2600. It links to
each tool, says how to start with it, and lists the games that play in a
browser.

Live at <https://workbench.retroverse.studio/>.

## The tools

| Tool | What it is for | Repository |
| --- | --- | --- |
| Cartwright | Make a game without writing code, or with batari Basic or assembly | [michael-borck/cartwright](https://github.com/michael-borck/cartwright) |
| Hey Stella | Play by voice through the joystick port | [retroverse-studios/hey-stella](https://github.com/retroverse-studios/hey-stella) |
| Atari lab kit | Build a cartridge of rooms in 6502 assembly | [retroverse-studios/atari-lab-kit](https://github.com/retroverse-studios/atari-lab-kit) |

Each tool lives in its own repository. This one holds only the page.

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

When a tool's status changes, change its "status" line here too. Each line
says what works and what nobody has tried yet.

## Licence

MIT. See [LICENSE](LICENSE). The screenshots belong to their projects.

Atari and Atari 2600 are trademarks of their owner. This is a hobby project
with no connection to Atari.
