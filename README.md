## Cyberpunk Portfolio – Arjun Reddy

This is a single-page, cyberpunk-inspired portfolio site for **Arjun Reddy** (Data Scientist & ML Engineer).

### Stack

- **HTML/CSS/JS only** – no build step required, just open `index.html`.
- **Fonts**: Google Fonts (`Orbitron`, `Roboto Mono`).

### Running locally

1. Open `index.html` directly in your browser, or
2. Serve the folder with any static server (for example, using Python):

```bash
cd portfolio
python -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

### Customisation

- **Contact form**: In `index.html`, replace `your-form-id` in the Formspree `action` URL with your own form ID.
- **Projects list**: Edit the `projects` array in `script.js` to add, remove, or reorder projects.
- **Text content**: Hero, About, Skills, Experience, and Contact copy all live in `index.html`.
- **Colors & effects**: Tweak CSS variables at the top of `styles.css` for different neon palettes.

### Deployment

You can host this as a static site on:

- GitHub Pages (`arjun702.github.io`),
- Netlify, Vercel, or any static file host.

