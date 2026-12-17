# Darika Urgazieva · UX portfolio

A one-page portfolio website. It has a hero with a sketch-to-final drag comparison, nine case studies shown as book covers that open in a popup, an About section, and a contact section.

The site is plain HTML, CSS and JavaScript. It uses no libraries, no build step and no outside services, so it runs on GitHub Pages exactly as it is.

## Project structure

```
portfolio/
├── index.html            Page content: nav, hero, work, about, contact, footer, popup
├── css/
│   └── styles.css        All styling, in the same order as index.html
├── js/
│   └── script.js         Project content and all interactions
├── media/
│   ├── images/           Project screens and hero pictures (WebP)
│   ├── icons/            favicon.svg
│   ├── videos/           Empty for now, ready for future videos
│   └── fonts/            Unbounded and Onest web fonts (WOFF2) and their licenses
├── .nojekyll             Tells GitHub Pages to serve the files as they are
└── README.md
```

## Deploy to GitHub Pages

1. Create a new repository on GitHub, for example `portfolio`. If you name it `darikau-create.github.io`, the site will live at `https://darikau-create.github.io/`.
2. Upload everything inside this folder to the root of the repository. Drag the files onto the repository page and click **Commit changes**. Keep the folders as they are, and make sure `index.html` is at the top level, not inside another folder.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose the **main** branch and the **/ (root)** folder, then click **Save**.
5. Wait a minute or two. The address appears at the top of the Pages settings, for example `https://darikau-create.github.io/portfolio/`.

All paths are relative, so the site works at either address.

### Preview on your computer

Opening `index.html` directly in a browser works. For the closest match to GitHub Pages, run a small local server from this folder:

```
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## How to update things

### Text in the hero, About and contact sections

Edit `index.html`. Each section starts and ends with a comment, for example:

```html
<!-- ==================== ABOUT: start ==================== -->
...
<!-- ==================== ABOUT: end ==================== -->
```

### The CV link

The Google Drive link appears twice in `index.html`: once in the navigation (`CV ↗`) and once in About (`View full experience`). Replace both. In Google Drive, set the file's sharing to **Anyone with the link can view**.

### Case studies and book covers

All project content is in the `PROJECTS` list at the top of `js/script.js`. Each field is explained in the comment above the list.

- **Change text:** edit the matching field, such as `desc` for the cover sentence or `problem` for "The problem".
- **Change order:** move a whole `{ ... }` block up or down. The previous and next buttons follow the same order.
- **Add a project:** copy one whole block, paste it where you want it, and give it a new `id`. Then add its screens to `media/images`.
- **Remove a project:** delete its block. Also change "Nine products" in the Selected work intro in `index.html`.
- **Change the cover screen:** set `cover` to the file name of one of the project's `shots`. Tall phone screens are shown at half width on the cover automatically.
- **Colours:** `color` is used for the spine, the popup band and headings, under white text, so it needs at least 4.5:1 contrast with white (WCAG AA). `tint` is a light version of it.

### Images

1. Export the screen from Figma as PNG at 2x.
2. Convert it to WebP at about 90% quality. Squoosh (squoosh.app) does this in the browser.
3. Name it in lowercase with hyphens, for example `nest-mobile-checkout.webp`, and put it in `media/images/`.
4. Add it to the project's `shots` in `js/script.js` with its width and height in pixels and a short alt text that says what the screen shows.

The `w` and `h` values only reserve space while the image loads. If they are slightly off, the image still keeps its true proportions.

### Videos

Put video files in `media/videos/` and add them to `index.html` with a `<video>` tag, for example:

```html
<video src="media/videos/nest-walkthrough.mp4" controls muted playsinline width="1280" height="720"></video>
```

Keep videos short and under about 20 MB. GitHub refuses single files over 100 MB.

### Colours, fonts and spacing

The design tokens are CSS variables in section **2. Design tokens** at the top of `css/styles.css`. Change a value there and it updates across the whole site. Section-specific styles follow in the same order as the page.

### Screen sizes

Responsive rules are in section **12. Responsive layouts** in `css/styles.css`:

- Desktop: wider than 1024 px (default styles)
- Tablet: 1024 px and below
- Mobile: 768 px and below
- Small mobile: 480 px and below

### Interactions

Each feature in `js/script.js` has its own commented function:

| Feature | Function |
| --- | --- |
| Book covers | `renderBooks` |
| Case study popup | `openCase`, `closeCase`, `setupCaseDialog` |
| Screen slider in the popup | `moveSlider`, `setupSliders` |
| Sketch / final drag | `setupCompare` |
| Hero mouse and scroll motion | `setupHeroMotion` |
| "How I work" cards rising in | `setupHowReveal` |

A direct link such as `yoursite/#nest` opens that case study when the page loads. If a visitor's system asks for reduced motion, the animations are turned off.

## Accessibility

- Text colour pairs meet WCAG 2.2 AA contrast.
- Every image has alt text. Cover images are decorative because the book's link already names the project.
- The popup is a native `<dialog>`: Esc closes it, focus stays inside it while it is open, and focus returns to the book afterwards.
- The slider works with the arrow buttons, the left and right arrow keys, and swiping.
- A "Skip to the case studies" link appears for keyboard users.

## Credits

Fonts: Unbounded and Onest, both under the SIL Open Font License 1.1 (license files are in `media/fonts`). Brands, products and data in the prototypes are fictional.
