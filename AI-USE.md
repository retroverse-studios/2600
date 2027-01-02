# How AI was used to make RetroVerse 2600

Some people in the Atari 2600 scene would rather not use or support work made with AI. This page is here so they can decide with the facts in front of them.

## Where the project is

This repo holds the site at <https://2600.retroverse.studio/>: a front page, and pages for the games, things to watch and listen to, patchers, tools, books and [trailers](https://2600.retroverse.studio/trailers.html). They list the studio's games and tools and link to each one. There is no game and no ROM here. Each game and tool has its own repo and its own account of how it was made.

## What generative AI models did

- Wrote the pages, including the words on every card, the scripts for the search and the shuffle, the bar that the games' own pages load, and the program that builds them, [`tools/build.py`](tools/build.py).
- Wrote the page of trailers, [`trailers.html`](trailers.html). A small program in [Trailerwright](https://github.com/retroverse-studios/trailerwright) makes it.
- Made the trailers. The gameplay in them is recorded from the cartridges, played by programs. The narration, paintings, music and voice were made with generative AI models. [How the trailers are made](https://trailerwright.retroverse.studio/making-trailers.html).
- Wrote the README.
- Made the hero painting. It came from a generative image model run on my own machine. The prompt and the settings are in the [README](README.md#the-hero-painting), which also says where the painting does not match the prompt.

More than one model was used.

The screenshots in `img/` are frames copied from each project, and the book covers in `img/books/` are the first pages of the books. Those projects were made with AI help too, and each one says so in its own repo.

## What I did

I brainstormed the ideas with the models, talked the designs through, tried different versions and made the decisions. Splitting one long page into a front page and a page for each category was my idea, and I chose the design from a mock-up. I am a long-time watcher of the scene, not a 2600 expert.

## What AI did not make

The front page has a section called "The wider 2600 community". Everything in it was made by other people and none of it is ours: the AtariAge forums and their programming pages, 8bitworkshop, Random Terrain's batari Basic pages, and the tools [Stella](https://stella-emu.github.io/), [Gopher2600](https://github.com/JetSetIlly/Gopher2600) and [dasm](https://github.com/dasm-assembler/dasm). They are the experts, and the page sends readers to them.

The site uses no outside scripts and no outside fonts.

## How the work is checked

- `tools/build.py check` finds a page that is out of date, a missing picture, and a link inside the site that goes nowhere.
- A change can be tried by opening `index.html` in a browser before it is pushed.
- The status line on each tool card is written by hand, so it can fall behind the tool. If you find a mistake, please [open an issue](https://github.com/retroverse-studios/2600/issues) or send a pull request.

## The project history

Most commits carry a co-author line that names the model which helped. Two do not, so the git history does not mark every change an AI model wrote. Treat the whole of RetroVerse 2600 as made with AI help.
