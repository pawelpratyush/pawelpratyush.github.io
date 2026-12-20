# Pawel Pratyush — academic portfolio

Plain HTML/CSS/JS. No build step, so it runs directly on GitHub Pages.

## Pages
| File | What it shows |
|---|---|
| `index.html` | About, research interests, latest 7 news items |
| `news.html` | All news grouped by year, with type filters |
| `research.html` | Current directions, task map and collaborations |
| `publications.html` | Publications (grouped by year), conferences and covers |
| `experience.html` | Research, teaching, education, awards, service, skills |

## Updating content
Almost everything lives in **`assets/data.js`**:
- `SITE`: email, links, photo path, CV path
- `NEWS`: add a new object at the top, e.g.
  `{ date: "2027-02", type: "publication", html: "Paper X accepted at <b>Venue</b>." }`
- `PUBLICATIONS` / `TALKS`: wrap your own name in `**…**` to bold it (a paper whose author list starts with your bolded name is tagged "First author" automatically)
- `FEATURED`: the three papers highlighted on the home page, matched by DOI (section currently hidden)

### Jump links
The "On this page" row under each page title is built from every element that has an `id` and `data-jump="Label"`.
Add or remove that attribute to change the links.

### Hidden sections
These are commented out, not deleted. To show one again, delete its `<!-- HIDDEN: …` line and its `END HIDDEN: … -->` line.
- `index.html`: Summary banner, Featured publications
- `research.html`: Selected tools

### Task map
`TASKS` in `data.js` draws the map on the Research page. When you publish a tool for a task, change its `status`
from `"next"` or `"progress"` to `"done"` and put the tool name and DOI in `links`.

### Collaboration logos
The logo grid on the Research page uses the images in `images/logos/institutions/`. To add or remove one, edit the
`<ul class="collab">` list in `research.html`. Sources: PNNL, Michigan Tech and Kansas State from their own websites, the
rest from Wikimedia/Wikipedia. The logos are trademarks of each institution, so check its brand rules before publishing.

### Journal and book covers
The covers at the end of the Publications page are in `images/covers/`. To add or remove one, edit the
`<ul class="covers">` list in `publications.html`. Sources: Springer Nature (BMC Bioinformatics, Scientific Reports, the four books),
MDPI (IJMS), ETRI Journal's Medium page (vol. 41 no. 3) and Wikipedia (the other three, older issues). The covers belong to their publishers.

### Site logo
The header logo (a letter P drawn as a protein chain) is `MARK` in `assets/site.js`; its colors are the
`.mark` rules in `assets/style.css`. The browser-tab icon is the same drawing in `images/favicon.svg`.

### Conference logos
The logos under the covers are in `images/logos/` (square images). To add or remove one, edit the
`<ul class="conf-logos">` list in `publications.html`. Sources: ISMB from iscb.org, JMM 2025 from
jointmathematicsmeetings.org. They belong to their organizers.

The site has light and dark themes. It follows the visitor's system setting, and the moon/sun button in the header switches it.

## Before publishing
1. Your photo is `images/profile.jpg` (square). To change it, replace that file; if it is missing, the page shows your initials.
2. Add your CV as `cv.pdf` in this folder, or change `SITE.cv` to point to a Google Drive link.

## Deploy to GitHub Pages
1. Create a public repo named **`pawelpratyush.github.io`**.
2. Upload the contents of this folder to the root of that repo and commit to `main`.
3. Open Settings → Pages → Source: "Deploy from a branch", `main` / root.
4. The site goes live at https://pawelpratyush.github.io within a minute or two.

To preview locally: `python3 -m http.server` in this folder, then open http://localhost:8000.
