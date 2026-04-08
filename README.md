# 🌸 JapaWalls

<div align="center">

**A curated anime wallpaper gallery — beautifully presented, free to download.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-japawalls.com-b988e4?style=for-the-badge&logo=firefox&logoColor=white)](https://japawalls.com)
[![License](https://img.shields.io/badge/License-MIT-977dff?style=for-the-badge)](LICENSE)
[![HTML](https://img.shields.io/badge/HTML5-pure-e34c26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS](https://img.shields.io/badge/CSS3-pure-1572b6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-f7df1e?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

![JapaWalls Preview](./assets/images/preview.png)

</div>

---

## What is JapaWalls?

JapaWalls is a **zero-dependency, pure HTML/CSS/JS** anime wallpaper site. Pick your anime, browse wallpapers in a smooth 3D carousel, and download your favorite in one keypress. No frameworks, no bundler, no nonsense.

Currently featuring:

| Anime | Walls |
|---|---|
| Jujutsu Kaisen | ✅ |
| Naruto | ✅ |
| One Piece | ✅ |
| Demon Slayer | ✅ |
| Tokyo Ghoul | ✅ |

---

## Features

- **Animated selection screen** — floating character sprites orbit each anime title on hover
- **3D depth carousel** — center image is full-size, neighbors shrink and dim, giving real spatial depth
- **Drag to navigate** — mouse drag and touch swipe both work, no text selection artifacts
- **Auto-advance** — carousel cycles every 3.5 seconds, pauses on interaction
- **One-key download** — press `Alt + S` to save the active wallpaper to disk
- **No dependencies** — pure HTML, CSS, and vanilla JS. Zero npm, zero build step
- **Custom font** — *The Last Shuriken* display typeface for the selection screen

---

## Project Structure

```
japawalls/
├── index.html                  # Anime selection screen
├── src/
│   ├── css/
│   │   └── style.css           # All styles (global + carousel)
│   └── js/
│       └── jjk-slider.js       # Carousel logic (reusable per anime)
└── assets/
    ├── fonts/
    │   └── The Last Shuriken.otf
    └── images/
        ├── JJK/
        │   ├── wall1.png
        │   ├── wall2.png
        │   └── ...
        ├── Naruto/
        ├── OnePiece/
        ├── DemonSlayer/
        └── TokyoGhoul/
```

---

## Getting Started

No install needed. Just clone and open.

```bash
git clone https://github.com/your-username/japawalls.git
cd japawalls
```

Then open `index.html` in your browser — or serve it locally:

```bash
# Python
python -m http.server 8080

# Node
npx serve .
```

> ⚠️ A local server is needed for font and image paths to resolve correctly. Opening the file directly (`file://`) may cause CORS issues with assets.

---

## Adding a New Anime

**1. Create a wallpaper page** — copy an existing page like `jjk.html` and rename it.

**2. Add your images** to `assets/images/YourAnime/`.

**3. Update the slides array** in your JS file:

```js
const SLIDES = [
  { src: '/assets/images/YourAnime/wall1.jpg', label: '' },
  { src: '/assets/images/YourAnime/wall2.jpg', label: '' },
];
```

**4. Add character sprites** to `style.css` for the hover effect on the selection screen:

```css
.anime-pick--youranime {
  --hover-tl: url('/assets/images/YourAnime/char1.png');
  --hover-tr: url('/assets/images/YourAnime/char2.png');
  --hover-bl: url('/assets/images/YourAnime/char3.png');
  --hover-br: url('/assets/images/YourAnime/char4.png');
}
```

**5. Add the link** to `index.html` inside the `<ul>`:

```html
<li>
  <a href="/youranime.html" class="anime-pick anime-pick--youranime">
    <span class="anime-pick__label">Your Anime</span>
    <!-- hover sprites -->
    <span class="hover-sprite hover-sprite--tl"></span>
    <span class="hover-sprite hover-sprite--tr"></span>
    <span class="hover-sprite hover-sprite--bl"></span>
    <span class="hover-sprite hover-sprite--br"></span>
  </a>
</li>
```

---

## Keyboard Shortcuts

| Key | Action |
|---|---|
| `Alt + S` | Download the active wallpaper |

---

## Carousel Controls

| Input | Action |
|---|---|
| Click `←` `→` buttons | Navigate slides |
| Mouse drag | Swipe through slides |
| Touch swipe | Navigate on mobile |
| Click a dot | Jump to a specific slide |

---

## License

MIT — use it, fork it, build on it. Credit appreciated but not required.

---

## Credits

- Wallpaper images belong to their respective artists and studios
- *The Last Shuriken* font by its respective author
- Built by [@your-username](https://github.com/Imariandle)

---

<div align="center">
  <sub>Made with ❤️ for the anime community</sub>
</div>
