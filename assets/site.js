/* Shared header, footer and renderers. All content comes from data.js. */
(function () {
  const PAGES = [
    ["index.html", "About"],
    ["news.html", "News"],
    ["research.html", "Research"],
    ["publications.html", "Publications & Conferences"],
    ["experience.html", "Experience"],
    ["awards.html", "Awards & Service"],
    ["contact.html", "Contact"]
  ];
  const here = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const NEWS_LABEL = {
    publication: "Publication", talk: "Presentation", award: "Award", grant: "Grant",
    milestone: "Milestone", service: "Service", teaching: "Teaching", feature: "Featured"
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
      `<li><a href="${href}"${href === here ? ' class="active" aria-current="page"' : ""}>${label.replace(/ &.*/, m => `<span class="nav-long">${esc(m)}</span>`)}</a></li>`).join("");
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
      <a href="${SITE.researchgate}" target="_blank" rel="noopener" aria-label="ResearchGate" title="ResearchGate"><i class="ai ai-researchgate"></i></a>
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

  /* ---------- CV popup: pick short or long, read it there, download it ---------- */
  // Every CV link opens this. Without it (no script, no short CV set, or a cmd/ctrl-click) the link goes to the long CV.
  function cvPopup() {
    const links = document.querySelectorAll('[data-cv], .nav-cv, [data-site-href="cv"]');
    if (!SITE.cvShort || !links.length || !window.HTMLDialogElement) return;
    const file = SITE.name.replace(/\s+/g, "_");
    const CVS = {
      short: { href: SITE.cvShort, name: `${file}_CV_short.pdf`, title: "Short CV", note: "A quick overview" },
      long: { href: SITE.cv, name: `${file}_CV.pdf`, title: "Long CV", note: "All publications, talks and service" }
    };
    // Phone and tablet browsers can't scroll a PDF inside a page, so there the CV opens in their own viewer.
    const inPage = () => navigator.pdfViewerEnabled !== false && matchMedia("(hover: hover) and (pointer: fine) and (min-width: 700px)").matches;
    const box = document.createElement("dialog");
    box.className = "cv-box";
    box.setAttribute("aria-labelledby", "cv-box-title");
    const close = `<button type="button" class="cv-close" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>`;
    box.innerHTML = `
      <div class="cv-pick">
        <div class="cv-box-head"><h2 id="cv-box-title">Which CV would you like?</h2>${close}</div>
        ${Object.entries(CVS).map(([k, c]) => `
        <div class="cv-opt">
          <a class="cv-view" data-view="${k}" href="${esc(c.href)}" target="_blank" rel="noopener"><b>${c.title}</b><small>${c.note}</small></a>
          <a class="cv-dl" href="${esc(c.href)}" download="${esc(c.name)}" aria-label="Download ${c.title}" title="Download"><i class="fa-solid fa-download"></i></a>
        </div>`).join("")}
      </div>
      <div class="cv-read" hidden>
        <div class="cv-box-head">
          <div class="cv-tabs">${Object.entries(CVS).map(([k, c]) => `<button type="button" data-view="${k}">${c.title}</button>`).join("")}</div>
          <div class="cv-acts"><a class="btn btn-primary cv-get"><i class="fa-solid fa-download"></i> Download</a>${close}</div>
        </div>
        <div class="cv-page"></div>
      </div>`;
    document.body.append(box);
    const pick = box.querySelector(".cv-pick"), read = box.querySelector(".cv-read"), page = box.querySelector(".cv-page"), get = box.querySelector(".cv-get");
    const reset = () => { pick.hidden = false; read.hidden = true; box.classList.remove("reading"); page.textContent = ""; };
    const view = k => {
      const c = CVS[k], frame = document.createElement("iframe"); // a new frame each time keeps the Back button clean
      frame.src = c.href + "#toolbar=0&navpanes=0&view=FitH";
      frame.title = c.title;
      page.replaceChildren(frame);
      get.href = c.href;
      get.download = c.name;
      read.querySelectorAll("[data-view]").forEach(b => b.setAttribute("aria-pressed", b.dataset.view === k));
      pick.hidden = true; read.hidden = false; box.classList.add("reading");
    };
    links.forEach(a => {
      a.setAttribute("aria-haspopup", "dialog");
      a.addEventListener("click", e => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        reset();
        box.showModal();
        if (!box.querySelector('[data-view="short"]') && inPage()) view("long"); // nothing to choose between
      });
    });
    // no short CV uploaded yet: offer only the long one
    fetch(SITE.cvShort, { method: "HEAD" }).then(r => {
      if (r.ok) return;
      box.querySelectorAll('[data-view="short"]').forEach(e => (e.closest(".cv-opt") || e).remove());
      box.querySelector("#cv-box-title").textContent = "Curriculum vitae";
      box.querySelector(".cv-pick b").textContent = "View CV";
      box.querySelector(".cv-tabs button").textContent = "Curriculum vitae";
    }).catch(() => {});
    box.addEventListener("close", reset);
    box.addEventListener("click", e => {
      if (e.target === box || e.target.closest(".cv-close")) return box.close();
      const v = e.target.closest("[data-view]");
      if (!v || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (v.tagName === "A" && !inPage()) return; // follow the link to the browser's own viewer
      e.preventDefault();
      view(v.dataset.view);
    });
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

  /* ---------- "On this page" jump bar: highlight the section in view ---------- */
  function jumpBar(bar) {
    const links = [...bar.querySelectorAll('a[href^="#"]')];
    const secs = links.map(a => document.getElementById(a.getAttribute("href").slice(1))).filter(Boolean);
    const update = () => {
      const line = bar.getBoundingClientRect().bottom + 40;
      let cur = secs[0];
      secs.forEach(s => { if (s.getBoundingClientRect().top <= line) cur = s; });
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = secs[secs.length - 1];
      links.forEach(a => {
        const on = cur && a.getAttribute("href") === "#" + cur.id;
        a.classList.toggle("on", on);
        if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
      // on narrow screens the links scroll sideways: keep the current one in view
      const ul = bar.querySelector("ul"), on = bar.querySelector("a.on");
      if (ul && on && ul.scrollWidth > ul.clientWidth && on !== shown) {
        shown = on;
        const r = on.getBoundingClientRect(), u = ul.getBoundingClientRect();
        ul.scrollTo({ left: ul.scrollLeft + r.left - u.left - (u.width - r.width) / 2, behavior: "smooth" });
      }
    };
    let shown = null;
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    update();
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
  // caption = true on the Publications page; the home cards use f.home (a single figure) when given.
  function figure(p, caption) {
    const f = p.fig;
    if (!f) return "";
    const src = !caption && f.home ? f.home : f.src;
    return `<figure class="pub-fig"><a href="${src}" target="_blank" rel="noopener" title="${esc(f.note)}. Click to enlarge."><img src="${src}"${caption || !f.home ? ` width="${f.w}" height="${f.h}"` : ""} alt="${esc(f.alt)}" loading="lazy"></a>${
      caption ? `<figcaption>${f.cap ? `<span class="fig-cap">${esc(f.cap)}</span>` : ""}<span class="fig-credit">${esc(f.note)}</span></figcaption>` : ""}</figure>`;
  }

  /* ---------- selected publications (About page) ---------- */
  function renderFeatured(target) {
    const card = f => {
      const p = PUBLICATIONS.find(x => x.doi === f.doi);
      if (!p) return "";
      const venue = p.venue.split(",")[0].replace(/\s+\d.*$/, "");
      return `<article class="pub">${figure(p)}
        <div class="sel-meta"><span>${esc(venue)} · ${p.year}</span></div>
        <h3><a href="https://doi.org/${p.doi}" target="_blank" rel="noopener">${esc(f.name || p.title.split(":")[0])}</a></h3>
        <p>${esc(p.blurb || "")}</p>
      </article>`;
    };
    target.innerHTML = `
      <div class="sel-grid">${FEATURED.slice(0, SELECTED_SHOWN).map(card).join("")}</div>
      <div class="sel-grid peek" inert>${FEATURED.slice(SELECTED_SHOWN, SELECTED_SHOWN * 2).map(card).join("")}</div>`;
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
              <div class="sel-meta"><span>${esc(p.venue)}, ${p.year}</span><span class="tags">${p.review ? '<span class="tag t-review">Under review</span>' : ""}${isFirst(p) ? '<span class="tag t-first">First author</span>' : ""}</span></div>
              <h3>${link !== "#" ? `<a href="${link}" target="_blank" rel="noopener">${esc(p.title)}</a>` : esc(p.title)}</h3>
              <p class="authors">${bold(p.authors)}</p>
              ${p.blurb ? `<p class="blurb">${esc(p.blurb)}</p>` : ""}
              ${p.key ? `<p class="key"><b>Key contribution</b> ${esc(p.key)}${p.keyRef ? ` (<a href="https://doi.org/${p.keyRef[1]}" target="_blank" rel="noopener">${esc(p.keyRef[0])}</a>).` : ""}</p>` : ""}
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

  // About page: the two latest first-author oral presentations, then one more fading out.
  function renderTopTalks(target) {
    const mine = TALKS.filter(isFirst), orals = mine.filter(t => t.kind === "oral").slice(0, 2);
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

  /* ---------- boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    header();
    footer();
    document.querySelectorAll("[data-portrait]").forEach(portrait);
    document.querySelectorAll("[data-social]").forEach(socialButtons);
    document.querySelectorAll("[data-news]").forEach(renderNews);
    document.querySelectorAll("[data-featured]").forEach(renderFeatured);
    document.querySelectorAll("[data-pubs]").forEach(renderPubs);
    document.querySelectorAll(".jump").forEach(jumpBar);
    // Contact page: fill links and text from SITE so they stay in one place.
    document.querySelectorAll("[data-site-href]").forEach(a => {
      const k = a.dataset.siteHref, v = SITE[k];
      if (v) a.href = k.startsWith("email") ? `mailto:${v}` : k === "phone" ? `tel:${v}` : v;
    });
    document.querySelectorAll("[data-site-text]").forEach(el => { const v = SITE[el.dataset.siteText]; if (v) el.textContent = v; });
    document.querySelectorAll("[data-talks]").forEach(renderTalks);
    document.querySelectorAll("[data-top-talks]").forEach(renderTopTalks);
    document.querySelectorAll("[data-tasks]").forEach(renderTasks);
    document.querySelectorAll("[data-stat]").forEach(e => { const f = STATS[e.dataset.stat]; if (f) e.textContent = f(); });
    document.querySelectorAll("[data-cv]").forEach(e => e.setAttribute("href", SITE.cv));
    cvPopup();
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
