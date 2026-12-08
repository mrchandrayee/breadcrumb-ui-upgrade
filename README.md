# Breadcrumb UI Upgrade

Responsive HTML/CSS/JavaScript recreation of the supplied 10.03-second vertical video.

## Screen content recreated
- Main heading: **BREADCRUMB UI UPGRADE**
- Subtitle: `HTML | CSS`
- Basic Breadcrumb UI:
  - Dashboard / Users / User Details
  - White rounded breadcrumb strip with subtle shadow.
- Premium Breadcrumb UI:
  - Dashboard, Users and User Details.
  - Home, users and profile icons.
  - Chevron separators.
  - Purple gradient active User Details item.
- HTML and CSS source preview panels.
- Footer: **FOLLOW FOR MORE INSPIRATION**

## Working interactions
- Click any breadcrumb item to make it the current page.
- `aria-current="page"` updates for accessibility.
- Premium active item receives the purple gradient style.
- Current location feedback appears under each breadcrumb.
- Responsive mobile and desktop layout.
- Keyboard-accessible links and reduced-motion support.

## Run locally
No dependencies or build step required.

```bash
python3 -m http.server 8000
```
Open http://localhost:8000.

## Structure
```text
breadcrumb-ui-upgrade/
├── index.html
├── css/styles.css
├── js/app.js
└── README.md
```

## Source fidelity
The recording shows the breadcrumb labels, basic and premium breadcrumb bars, HTML/CSS preview panels and footer. The tiny code preview is not fully legible line-by-line; the project reconstructs the visible layout and intended breadcrumb behavior rather than claiming byte-for-byte extraction of the original code. Breadcrumb destinations are demo anchors and do not connect to a real application router.
