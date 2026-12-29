<h1 align="center"><img src="img/banner.png" alt="MHForever site" width="720"></h1>

Source of the website for [MHForever](https://github.com/Mango77x/MHForever), unofficial native ports of the
classic *Monster Hunter* games made by static recompilation, for Windows, Linux and Android.

**The project, the downloads and the issues live in the main repository: https://github.com/Mango77x/MHForever**

This repository only holds the static site (plain HTML, CSS and JavaScript, no build step). Every push to `main`
publishes it with GitHub Pages.

## Working on it

Open `index.html` in a browser. The page text is English in `index.html`; the Spanish and Japanese translations are in `app.js`. English is the default; the page switches to Spanish or Japanese when the browser asks for them, and visitors can change it with the language buttons.
The site holds no game files: original artwork (logo and launcher replica) and one still of the trailer, `img/trailer.jpg`. The trailer itself plays from YouTube, which loads only when a visitor presses play.

Fonts: Sora and Manrope, both under the SIL Open Font License (see `fonts/`).

## License

GPL-3.0-or-later, like the main project (see `LICENSE`).
