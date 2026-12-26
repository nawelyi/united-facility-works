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

- Edit `index.html` for company information, service descriptions, project groups, the Google Maps embed, credentials and contact details.
- Edit `app.js` for service controls, gallery behavior, captions, featured images and the estimate email.
- Edit `style.css` for the layout, colors and responsive breakpoints.
- Keep the relative paths to `assets/` so the site works under the Pages project URL.

## Government contracting

[View the government page](https://nawelyi.github.io/united-facility-works/government.html). Edit `government.html` for the contractor profile, trade list, solicitation links and project captions. The three galleries use `government.js`, `government.css` and web copies in `assets/pub-*`. Project values and scopes come from the company. Dates refer to photographs, not completion dates.

The coverage graphic in `assets/service-area.svg` illustrates an approximate 100-mile radius around Baton Rouge using [US county boundaries](https://github.com/plotly/datasets/blob/master/geojson-counties-fips.json). Confirm coverage for each location. Check [SBA size standards](https://data.sba.gov/dataset/small-business-size-standards) when updating NAICS information. Keep the estimate dropdown in the main HTML usable without JavaScript.

## Capability statement

The download is `assets/United-Capability-Statement.pdf`. Keep the company details in the PDF aligned with the site. The editable layout is in `source/statement.html`. Print it to PDF in Chrome using US Letter, no margins, scale 100%, background graphics on, browser headers and footers off. Check the single page before replacing the PDF. The NAICS references describe related work categories. Confirm entity status with SAM.gov for a particular solicitation.

## Deployment

GitHub Pages serves the repository root on `main`. Changes pushed to that branch update the live preview. The preview is public. The robots meta tag in each HTML file requests that search engines leave it out of search results. Remove it on the production domain when ready for indexing.

The estimate form prepares a message for the visitor to review, copy or send through their email app. There is no backend or database. Font licenses are included in `assets/`.
