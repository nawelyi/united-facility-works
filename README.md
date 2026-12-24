# United Facility Works

[Open the GitHub Pages preview](https://nawelyi.github.io/united-facility-works/)

Static English-language site for United Facility Works LLC in Gonzales, Louisiana. The HTML, styles, scripts, artwork, web-optimized project photography, video and fonts are included. No package installation or build step is required.

## Work on another computer

```sh
git clone https://github.com/nawelyi/united-facility-works.git
cd united-facility-works
python3 -m http.server 8026 --bind 127.0.0.1
```

Open <http://127.0.0.1:8026/> or open `index.html` directly.

- Edit `index.html` for company information, credentials and contact details.
- Edit `app.js` for the service list, gallery, captions, featured images and estimate email.
- Edit `style.css` for the layout, colors and responsive breakpoints.
- Keep the relative paths to `assets/` so the site works under the Pages project URL.

## Deployment

GitHub Pages serves the repository root on `main`. Changes pushed to that branch update the live preview. The preview is public. The robots meta tag in `index.html` requests that search engines leave it out of search results. Remove it on the production domain when ready for indexing.

The estimate form prepares a message for the visitor to review, copy or send through their email app. There is no backend or database. Font licenses are included in `assets/`.
