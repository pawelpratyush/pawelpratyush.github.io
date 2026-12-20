/* Shared header, footer and renderers. All content comes from data.js. */
(function () {
  const PAGES = [
    ["index.html", "About"],
    ["news.html", "News"],
    ["research.html", "Research"],
    ["publications.html", "Publications"],
    ["experience.html", "Experience"]
  ];
  const here = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const NEWS_LABEL = {
    publication: "Publication", talk: "Presentation", award: "Award", grant: "Grant",
    milestone: "Milestone", service: "Service", teaching: "Teaching"
  };
  const TALK_LABEL = { oral: "Oral", poster: "Poster", talk: "Talk" };
  const TALK_CLASS = { oral: "t-oral", poster: "t-poster", talk: "t-talkk" };

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const bold = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  const plain = s => String(s).replace(/\*\*/g, "");
  const fmtDate = d => { const [y, m] = d.split("-"); return m ? `${MONTHS[+m - 1]} ${y}` : y; };
  const isFirst = p => p.authors.trim().startsWith("**");
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  };

  /* ---------- theme ---------- */
  function currentTheme() {
    const t = document.documentElement.getAttribute("data-theme");
    if (t) return t;
    return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function syncThemeIcon(btn) {
    const dark = currentTheme() === "dark";
    btn.innerHTML = `<i class="fa-solid ${dark ? "fa-sun" : "fa-moon"}"></i>`;
    btn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }

  /* ---------- header & footer ---------- */
  // Logo: a letter P drawn as a protein chain, with one residue highlighted.
  const MARK = `<svg class="mark" viewBox="5 0 32 41" aria-hidden="true"><path d="M11 35V6h9a9 9 0 0 1 0 18h-9"/><circle cx="11" cy="35" r="3"/><circle cx="11" cy="24" r="3"/><circle cx="11" cy="15" r="3"/><circle cx="11" cy="6" r="3"/><circle cx="20" cy="6" r="3"/><circle cx="20" cy="24" r="3"/><circle class="hit" cx="29" cy="15" r="5"/></svg>`;
  const first = SITE.name.split(" ").slice(0, -1).join(" "), last = SITE.name.split(" ").pop();

  function header() {
    const links = PAGES.map(([href, label]) =>
      `<li><a href="${href}"${href === here ? ' class="active" aria-current="page"' : ""}>${label}</a></li>`).join("");
    const el = document.createElement("header");
    el.className = "topnav";
    el.innerHTML = `
      <div class="container nav-inner">
        <a class="brand" href="index.html">${MARK}<span>${esc(first)} <b>${esc(last)}</b></span></a>
        <div class="nav-right">
          <nav aria-label="Main"><ul>${links}</ul></nav>
          <button class="theme-toggle" type="button"></button>
          <a class="btn btn-primary nav-cv" href="${SITE.cv}" target="_blank" rel="noopener"><i class="fa-regular fa-file-lines"></i> CV</a>
          <button class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false"><i class="fa-solid fa-bars"></i></button>
        </div>
      </div>`;
    document.body.prepend(el);

    const tbtn = el.querySelector(".theme-toggle");
    syncThemeIcon(tbtn);
    tbtn.addEventListener("click", () => {
      const next = currentTheme() === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      store.set("theme", next);
      syncThemeIcon(tbtn);
    });

    const nbtn = el.querySelector(".nav-toggle");
    nbtn.addEventListener("click", () => {
      const open = el.classList.toggle("open");
      nbtn.setAttribute("aria-expanded", open);
      nbtn.innerHTML = `<i class="fa-solid ${open ? "fa-xmark" : "fa-bars"}"></i>`;
    });
  }

  function socialLinks() {
    return `
      <a href="mailto:${SITE.email}" aria-label="Email" title="Email"><i class="fa-regular fa-envelope"></i></a>
      <a href="${SITE.scholar}" target="_blank" rel="noopener" aria-label="Google Scholar" title="Google Scholar"><i class="ai ai-google-scholar"></i></a>
      <a href="${SITE.orcid}" target="_blank" rel="noopener" aria-label="ORCID" title="ORCID"><i class="ai ai-orcid"></i></a>
      <a href="${SITE.github}" target="_blank" rel="noopener" aria-label="GitHub" title="GitHub"><i class="fa-brands fa-github"></i></a>
      <a href="${SITE.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>`;
  }

  function footer() {
    const el = document.createElement("footer");
    el.className = "footer";
    el.innerHTML = `
      <div class="container footer-inner">
        <div>
          <div class="name">${esc(SITE.name)}</div>
          <small>PhD Candidate · Rochester Institute of Technology · © ${new Date().getFullYear()}</small>
        </div>
        <div class="footer-links">${socialLinks()}</div>
      </div>`;
    document.body.append(el);
  }

  /* ---------- hero portrait + social buttons ---------- */
  function portrait(target) {
    const img = document.createElement("img");
    img.src = SITE.photo;
    img.alt = SITE.name;
    img.addEventListener("error", () => {
      const ph = document.createElement("div");
      ph.className = "avatar-ph";
      ph.setAttribute("role", "img");
      ph.setAttribute("aria-label", SITE.name);
      ph.textContent = SITE.name.split(" ").map(w => w[0]).join("");
      img.replaceWith(ph);
    });
    target.append(img);
  }
  function socialButtons(target) {
    target.innerHTML = socialLinks().replace(/<a /g, '<a class="btn btn-icon" ');
  }

  /* ---------- "See more" bands (About page) ---------- */
  // The last item of a preview list is only a hint that there is more: it is clipped, fades out
  // behind the .see-more link, and is skipped by keyboards and screen readers.
  function fadeLast(target) {
    const last = target.querySelector("li:last-child");
    if (last) { last.classList.add("peek"); last.inert = true; }
  }

  /* ---------- news ---------- */
  function newsItem(n) {
    return `<li class="tl-item" data-type="${n.type}">
      <span class="tl-dot t-${n.type}" style="border-color: var(--c)"></span>
      <div class="tl-meta"><time>${fmtDate(n.date)}</time><span class="tag t-${n.type}">${NEWS_LABEL[n.type] || n.type}</span></div>
      <div class="tl-body">${n.html}</div>
    </li>`;
  }

  function renderNews(target) {
    const limit = +target.dataset.limit || 0;
    if (limit) {
      target.innerHTML = `<ul class="timeline-news">${NEWS.slice(0, limit + 1).map(newsItem).join("")}</ul>`;
      fadeLast(target);
      return;
    }
    const types = Object.keys(NEWS_LABEL).filter(t => NEWS.some(n => n.type === t));
    const chips = [`<button class="chip active" data-f="all">All<span>${NEWS.length}</span></button>`]
      .concat(types.map(t => `<button class="chip" data-f="${t}">${NEWS_LABEL[t]}<span>${NEWS.filter(n => n.type === t).length}</span></button>`))
      .join("");
    const years = [...new Set(NEWS.map(n => n.date.slice(0, 4)))];
    const groups = years.map(y => `
      <section class="year-group">
        <h2 class="year-head">${y}</h2>
        <ul class="timeline-news">${NEWS.filter(n => n.date.startsWith(y)).map(newsItem).join("")}</ul>
      </section>`).join("");
    target.innerHTML = `<div class="chips" role="toolbar" aria-label="Filter news">${chips}</div>${groups}`;

    target.querySelectorAll(".chip").forEach(c => c.addEventListener("click", () => {
      target.querySelectorAll(".chip").forEach(x => x.classList.toggle("active", x === c));
      const f = c.dataset.f;
      target.querySelectorAll(".tl-item").forEach(li => li.hidden = f !== "all" && li.dataset.type !== f);
      target.querySelectorAll(".year-group").forEach(g => g.hidden = !g.querySelector(".tl-item:not([hidden])"));
    }));
  }

  // Figure from the paper, on a white panel at the top of its card. Opens full size.
  function figure(p, caption) {
    const f = p.fig;
    if (!f) return "";
    return `<figure class="pub-fig"><a href="${f.src}" target="_blank" rel="noopener" title="${esc(f.note)}. Click to enlarge."><img src="${f.src}" width="${f.w}" height="${f.h}" alt="${esc(f.alt)}" loading="lazy"></a>${
      caption ? `<figcaption>${esc(f.note)}</figcaption>` : ""}</figure>`;
  }

  /* ---------- selected publications (About page) ---------- */
  function renderFeatured(target) {
    const card = f => {
      const p = PUBLICATIONS.find(x => x.doi === f.doi);
      if (!p) return "";
      const venue = p.venue.split(",")[0].replace(/\s+\d.*$/, "");
      return `<article class="pub">${figure(p)}
        <div class="sel-meta"><span>${esc(venue)} · ${p.year}</span>${isFirst(p) ? '<span class="tag t-first">First author</span>' : ""}</div>
        <h3><a href="https://doi.org/${p.doi}" target="_blank" rel="noopener">${esc(f.name || p.title.split(":")[0])}</a></h3>
        <p>${esc(p.blurb || "")}</p>
      </article>`;
    };
    target.innerHTML = `
      <div class="sel-grid">${FEATURED.slice(0, SELECTED_SHOWN).map(card).join("")}</div>
      <div class="sel-grid peek" inert>${FEATURED.slice(SELECTED_SHOWN, SELECTED_SHOWN + 2).map(card).join("")}</div>`;
  }

  /* ---------- publications ---------- */
  function citation(p) {
    return `${plain(p.authors)} (${p.year}). ${p.title}. ${p.venue}.${p.doi ? " https://doi.org/" + p.doi : ""}`;
  }

  function renderPubs(target) {
    const firstCount = PUBLICATIONS.filter(isFirst).length;
    const chips = `<button class="chip active" data-f="all">All<span>${PUBLICATIONS.length}</span></button>` +
      `<button class="chip" data-f="first">First author<span>${firstCount}</span></button>`;

    const years = [...new Set(PUBLICATIONS.map(p => p.year))].sort((a, b) => b - a);

    const body = years.map(y => `
      <section class="year-group">
        <h2 class="year-head">${y}</h2>
        ${PUBLICATIONS.filter(p => p.year === y).map(p => {
          const link = p.doi ? `https://doi.org/${p.doi}` : (p.pdf || "#");
          const hay = (p.title + " " + plain(p.authors) + " " + p.venue).toLowerCase();
          return `<article class="pub" data-first="${isFirst(p)}" data-hay="${esc(hay)}">${figure(p, true)}
            <div>
              <div class="sel-meta"><span>${esc(p.venue)}, ${p.year}</span>${isFirst(p) ? '<span class="tag t-first">First author</span>' : ""}</div>
              <h3><a href="${link}" target="_blank" rel="noopener">${esc(p.title)}</a></h3>
              <p class="authors">${bold(p.authors)}</p>
              ${p.blurb ? `<p class="blurb">${esc(p.blurb)}</p>` : ""}
              <div class="pub-actions">
                ${p.doi ? `<a class="btn-sm" href="${link}" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> DOI</a>` : ""}
                ${p.pdf ? `<a class="btn-sm" href="${p.pdf}" target="_blank" rel="noopener"><i class="fa-regular fa-file-pdf"></i> PDF</a>` : ""}
                ${p.code ? `<a class="btn-sm" href="${p.code}" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> Code</a>` : ""}
                <button class="btn-sm cite" type="button" data-cite="${esc(citation(p))}"><i class="fa-regular fa-copy"></i> Copy citation</button>
              </div>
            </div>
          </article>`;
        }).join("")}
      </section>`).join("");

    target.innerHTML = `
      <div class="toolbar">
        <div class="chips" role="toolbar" aria-label="Filter publications">${chips}</div>
        <label class="search"><i class="fa-solid fa-magnifying-glass"></i>
          <input type="search" placeholder="Search title, author, venue" aria-label="Search publications"></label>
      </div>
      <p class="result-count" aria-live="polite"></p>
      <div class="pub-body">${body}</div>
      <p class="empty" hidden>No publications match your search.</p>`;

    let filter = "all", query = "";
    const count = target.querySelector(".result-count");
    const apply = () => {
      let shown = 0;
      target.querySelectorAll(".pub").forEach(a => {
        const okF = filter === "all" || (filter === "first" ? a.dataset.first === "true" : a.dataset.type === filter);
        const okQ = !query || a.dataset.hay.includes(query);
        a.hidden = !(okF && okQ);
        if (!a.hidden) shown++;
      });
      target.querySelectorAll(".year-group").forEach(g => g.hidden = !g.querySelector(".pub:not([hidden])"));
      target.querySelector(".empty").hidden = shown > 0;
      count.textContent = `Showing ${shown} of ${PUBLICATIONS.length} publications`;
    };
    target.querySelectorAll(".chip").forEach(c => c.addEventListener("click", () => {
      target.querySelectorAll(".chip").forEach(x => x.classList.toggle("active", x === c));
      filter = c.dataset.f; apply();
    }));
    target.querySelector("input").addEventListener("input", e => { query = e.target.value.trim().toLowerCase(); apply(); });
    target.addEventListener("click", async e => {
      const b = e.target.closest(".cite");
      if (!b) return;
      try {
        await navigator.clipboard.writeText(b.dataset.cite);
        b.innerHTML = '<i class="fa-solid fa-check"></i> Copied';
      } catch (err) {
        window.prompt("Copy this citation:", b.dataset.cite);
      }
      setTimeout(() => { b.innerHTML = '<i class="fa-regular fa-copy"></i> Copy citation'; }, 1800);
    });
    apply();
  }

  /* ---------- talks ---------- */
  function renderTalks(target) {
    target.innerHTML = TALKS.map(t => `
      <article class="talk reveal">
        <div>
          <div class="talk-meta"><span class="tag ${TALK_CLASS[t.kind]}">${TALK_LABEL[t.kind] || t.kind}</span><span class="yr">${t.year}</span></div>
          <h3>${t.url ? `<a href="${esc(t.url)}" target="_blank" rel="noopener">${esc(t.title)}</a>` : esc(t.title)}</h3>
          <p class="by">${bold(t.authors)}</p>
          <p>${esc(t.venue)}</p>
        </div>
      </article>`).join("");
  }

  // About page: the three latest first-author oral presentations, then one more fading out.
  function renderTopTalks(target) {
    const mine = TALKS.filter(isFirst), orals = mine.filter(t => t.kind === "oral").slice(0, 3);
    const where = t => t.venue.startsWith("AMS") ? t.venue.replace(/ \(.*$/, "") : (t.venue.match(/\(([A-Z]+) \d+\)$/) || [, t.venue])[1];
    target.innerHTML = orals.concat(mine.filter(t => !orals.includes(t)).slice(0, 1)).map(t => `
      <li><span class="ic talk-ic"><i class="fa-solid fa-microphone"></i></span><div><b>${esc(t.title)}</b><span>${
        { oral: "Oral presentation", poster: "Poster" }[t.kind] || "Talk"}, ${esc(where(t))} ${t.year}</span></div><span class="yr">${t.year}</span></li>`).join("");
    fadeLast(target);
  }

  /* ---------- task map ---------- */
  // Small drawing of what a single prediction is made for: residues, a whole chain, or a pair.
  function glyph(kind) {
    const chain = (y, phase, on) => Array.from({ length: 11 }, (_, i) => ({
      x: 9 + i * 13, y: y + Math.sin(i * .9 + phase) * 9, on: on(i)
    }));
    const draw = pts => `<polyline points="${pts.map(p => `${p.x},${p.y.toFixed(1)}`).join(" ")}"/>` +
      pts.map(p => `<circle cx="${p.x}" cy="${p.y.toFixed(1)}" r="${p.on ? 6 : 4.2}"${p.on ? ' class="on"' : ""}/>`).join("");
    let body = "";
    if (kind === "residue") body = draw(chain(32, 0, i => i === 3 || i === 8));
    if (kind === "protein") body = draw(chain(32, 0, () => true));
    if (kind === "pair") {
      const a = chain(16, 0, i => i === 4 || i === 6), b = chain(49, 3.1, i => i === 4 || i === 6);
      body = [4, 6].map(i => `<line class="bond" x1="${a[i].x}" y1="${a[i].y.toFixed(1)}" x2="${b[i].x}" y2="${b[i].y.toFixed(1)}"/>`).join("") + draw(a) + draw(b);
    }
    return `<svg class="tm-glyph" viewBox="0 0 148 66" aria-hidden="true">${body}</svg>`;
  }

  function renderTasks(target) {
    const all = TASKS.flatMap(l => l.tasks);
    const n = s => all.filter(t => t.status === s).length;
    const STATE = { done: "Published tool", progress: "In progress", next: "Interested" };
    const links = t => t.links.map(([label, doi]) =>
      `<a href="https://doi.org/${doi}" target="_blank" rel="noopener">${esc(label)}</a>`).join("");
    const tile = t => `<li class="tm-tile ${t.status}">
        <b>${esc(t.name)}</b>
        <span class="tm-sub">${t.links.length ? links(t) : STATE[t.status]}</span>
      </li>`;
    const col = (l, title, test) => {
      const list = l.tasks.filter(test);
      return `<div class="tm-col"><h4>${title}</h4>${list.length
        ? `<ul>${list.map(tile).join("")}</ul>` : `<p class="tm-note">${esc(l.note || "")}</p>`}</div>`;
    };
    target.innerHTML = `
      <div class="tm-legend">${Object.keys(STATE).map(s =>
        `<span><i class="tm-key ${s}"></i>${STATE[s]} <b>${n(s)}</b></span>`).join("")}</div>
      <div class="tm-head" aria-hidden="true"><span></span><span>Covered so far</span><span>Interested next</span></div>
      ${TASKS.map(l => `<section class="tm-lane">
        <div class="tm-level">${glyph(l.glyph)}<h3>${esc(l.level)}</h3><p>${esc(l.unit)}</p></div>
        ${col(l, "Covered so far", t => t.status !== "next")}
        ${col(l, "Interested next", t => t.status === "next")}
      </section>`).join("")}
      <figcaption>Tiles link to the tool's paper, or to the book chapter where I discuss the task.</figcaption>`;
  }

  /* ---------- stats ---------- */
  const STATS = {
    pubs: () => PUBLICATIONS.filter(p => p.type !== "preprint").length,
    first: () => PUBLICATIONS.filter(p => isFirst(p) && p.type !== "preprint").length,
    talks: () => TALKS.length
  };

  /* ---------- page banners ---------- */
  // Decorative drawing on the right of each page title, built from the bead chain in the logo.
  const BANNERS = {
    // attention from one residue to the rest of the sequence
    research() {
      const pts = Array.from({ length: 17 }, (_, i) => ({ x: 22 + i * 23.5, y: 176 + Math.sin(i * .8) * 13 })), f = pts[9];
      const arcs = [[1, .3], [3, .75], [6, .45], [12, .9], [14, .35], [16, .6]].map(([i, w]) => {
        const p = pts[i], top = 168 - Math.abs(p.x - f.x) * .86;
        return `<path class="arc" style="opacity:${w}" stroke-width="${1 + w * 2}" d="M${f.x} ${f.y} C${f.x} ${top} ${p.x} ${top} ${p.x} ${p.y}"/>`;
      }).join("");
      return arcs + `<polyline class="link" points="${pts.map(p => `${p.x},${p.y.toFixed(1)}`).join(" ")}"/>` +
        pts.map((p, i) => `<circle class="${[3, 12, 16].includes(i) ? "bead mid" : "bead"}" cx="${p.x}" cy="${p.y.toFixed(1)}" r="6.5"/>`).join("") +
        `<circle class="halo" cx="${f.x}" cy="${f.y}" r="19"/><circle class="focus" cx="${f.x}" cy="${f.y}" r="10"/>`;
    },
    // a fan of papers
    publications() {
      const lines = (y, ws) => ws.map((w, i) => `<rect class="txt" x="22" y="${y + i * 12}" width="${w}" height="4" rx="2"/>`).join("");
      const sheet = (turn, inner) => `<g transform="translate(212 118) rotate(${turn} 0 90) translate(-66 -92)"><rect class="sheet" width="132" height="176" rx="9"/>${inner}</g>`;
      const beads = [[34, 74], [50, 62], [66, 70], [82, 56], [98, 64]];
      const front = `<rect class="ttl" x="22" y="20" width="72" height="7" rx="3.5"/><rect class="fig" x="22" y="40" width="88" height="50" rx="6"/>` +
        `<polyline class="link" points="${beads.map(b => b.join()).join(" ")}"/>` +
        beads.map((b, i) => `<circle class="${i === 3 ? "focus" : "bead"}" cx="${b[0]}" cy="${b[1]}" r="${i === 3 ? 6 : 4.5}"/>`).join("") + lines(104, [88, 80, 88, 70, 46]);
      return sheet(-19, lines(22, [50])) + sheet(19, lines(22, [50])) + sheet(0, front);
    },
    // updates along a timeline
    news() {
      const rows = [["publication", 112, 70], ["talk", 84, 96], ["grant", 124, 58], ["award", 96, 82]];
      return `<line class="link" x1="92" y1="6" x2="92" y2="214"/>` + rows.map(([type, a, b], i) => {
        const y = 32 + i * 52;
        return `<g style="opacity:${1 - i * .2}"><circle class="dot" style="stroke:var(--c-${type})" cx="92" cy="${y}" r="7.5"/>
          <rect class="sheet" x="120" y="${y - 20}" width="250" height="40" rx="10"/>
          <rect x="136" y="${y - 5}" width="34" height="10" rx="5" style="fill:var(--c-${type});opacity:.75"/>
          <rect class="ttl" x="182" y="${y - 9}" width="${a}" height="6" rx="3"/><rect class="txt" x="182" y="${y + 4}" width="${b}" height="4" rx="2"/></g>`;
      }).join("");
    },
    // the path so far
    experience() {
      const stops = [[62, 172, "2017", "NIT Bhopal"], [208, 122, "2022", "Michigan Tech"], [354, 62, "2024", "RIT"]];
      const at = t => { // smooth curve through the three stops
        const k = t < .5 ? 0 : 1, u = (t - k * .5) * 2, [a, b] = [stops[k], stops[k + 1]];
        return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * (u * u * (3 - 2 * u))];
      };
      const pts = Array.from({ length: 17 }, (_, i) => at(i / 16));
      return `<polyline class="link" points="${pts.map(p => p.map(n => n.toFixed(1)).join()).join(" ")}"/>` +
        pts.map(([x, y], i) => i % 8 ? `<circle class="bead" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5"/>` : "").join("") +
        stops.map(([x, y, year, place], i) => `${i === 2 ? `<circle class="halo" cx="${x}" cy="${y}" r="21"/>` : ""}<circle class="${i === 2 ? "focus" : "bead mid"}" cx="${x}" cy="${y}" r="11"/>
          <text class="yr" x="${x}" y="${y - 30}">${year}</text><text x="${x}" y="${y + 38}">${place}</text>`).join("");
    }
  };
  function banner(target) {
    const art = BANNERS[target.dataset.banner];
    if (!art) return;
    const box = target.querySelector(".container"), text = document.createElement("div");
    text.className = "page-text";
    text.append(...box.childNodes);
    box.append(text);
    box.insertAdjacentHTML("beforeend", `<svg class="page-art" viewBox="0 0 420 220" aria-hidden="true" focusable="false">${art()}</svg>`);
  }

  /* ---------- boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    header();
    footer();
    document.querySelectorAll("[data-banner]").forEach(banner);
    document.querySelectorAll("[data-portrait]").forEach(portrait);
    document.querySelectorAll("[data-social]").forEach(socialButtons);
    document.querySelectorAll("[data-news]").forEach(renderNews);
    document.querySelectorAll("[data-featured]").forEach(renderFeatured);
    document.querySelectorAll("[data-pubs]").forEach(renderPubs);
    document.querySelectorAll("[data-talks]").forEach(renderTalks);
    document.querySelectorAll("[data-top-talks]").forEach(renderTopTalks);
    document.querySelectorAll("[data-tasks]").forEach(renderTasks);
    document.querySelectorAll("[data-stat]").forEach(e => { const f = STATS[e.dataset.stat]; if (f) e.textContent = f(); });
    document.querySelectorAll("[data-cv]").forEach(e => e.setAttribute("href", SITE.cv));
    // The page is drawn by this script, so go to a linked section (page.html#section) once everything is in place.
    // Jump straight there: a smooth scroll can be cut short on a long page. Repeat once fonts and images are in.
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) {
      let moved = false;
      ["wheel", "touchmove", "keydown", "pointerdown"].forEach(ev => addEventListener(ev, () => { moved = true; }, { once: true, passive: true }));
      const go = () => { if (!moved) target.scrollIntoView({ behavior: "instant" }); };
      go();
      addEventListener("load", () => requestAnimationFrame(go));
    }
  });
})();
