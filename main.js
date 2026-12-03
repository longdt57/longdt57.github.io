(function () {
  "use strict";

  const S = window.SITE;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // ---------- language ----------
  const LANG_KEY = "ld-lang";
  function initialLang() {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "en" || q === "vi") return q;
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === "en" || saved === "vi") return saved;
    } catch (_) {}
    return (navigator.language || "").toLowerCase().startsWith("vi") ? "vi" : "en";
  }
  let lang = initialLang();

  const t = (obj) => (obj && typeof obj === "object" && !Array.isArray(obj) ? obj[lang] ?? obj.en : obj);
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), S.ui[lang]);
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- icons ----------
  const ICONS = {
    wand: '<path d="m15 4 1 2 2 1-2 1-1 2-1-2-2-1 2-1zM5 20 16 9l-1-1L4 19zM19 13l.6 1.4L21 15l-1.4.6L19 17l-.6-1.4L17 15l1.4-.6z"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5" transform="translate(0 -1.5)"/>',
    coin: '<circle cx="12" cy="12" r="8.5"/><path d="M14.5 9.2c-.5-.8-1.4-1.2-2.5-1.2-1.4 0-2.5.8-2.5 2s1.1 1.6 2.5 2 2.5.8 2.5 2-1.1 2-2.5 2c-1.1 0-2-.4-2.5-1.2M12 6.5V8m0 8v1.5"/>',
    phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
    share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.9 7.6-3.8M8.2 13.1l7.6 3.8"/>',
    rocket: '<path d="M14 4c3 0 6 3 6 6l-7 7-6-6zM7 11l-3 1 2 3M13 17l-1 3-3-2M15.5 8.5h.01"/><path d="M5 19c0-1.5 1-3 2-3s1.5 1 1.5 1.5S7 19 5 19z"/>',
    bot: '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4m-3 9h.01M15 13h.01M9.5 17h5"/><circle cx="12" cy="3.5" r="1"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V17M8 7.5v.01M12 17v-4a2.5 2.5 0 0 1 5 0v4M12 10.5V17"/>',
    github: '<path d="M9 19c-4 1.3-4-2-6-2.5m12 4.5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.8 2.8 5.8 3.1 5.8 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
    arrow: '<path d="M7 17 17 7M8 7h9v9"/>',
    school: '<path d="m12 4 10 5-10 5L2 9zM6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/>',
    badge: '<circle cx="12" cy="9" r="5.5"/><path d="m8.5 13.5-1.5 7 5-2.5 5 2.5-1.5-7"/>',
    trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v3m-4 3h8l-1-3H9z"/>',
  };
  const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ""}</svg>`;

  // ---------- renderers ----------
  function renderStatic() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => {
      const v = get(el.dataset.i18n);
      if (typeof v === "string") el.textContent = v;
    });
    $$("[data-href]").forEach((el) => (el.href = S.profile[el.dataset.href]));
    $$("#langToggle [data-lang]").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
    $("#langToggle").setAttribute("aria-label", get("langLabel"));
  }

  function renderStats() {
    $("#stats").innerHTML = get("stats")
      .map(
        (s) => `<div class="stat reveal"><span class="stat-value">${esc(s.value)}</span><span class="stat-label">${esc(s.label)}</span></div>`
      )
      .join("");
  }

  function renderProjects() {
    $("#projectList").innerHTML = S.projects
      .map((p) => {
        const links = p.links
          .filter((l) => l.url)
          .map((l) => `<a class="link-arrow" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ${icon("arrow")}</a>`)
          .join("");
        return `
        <article class="card project reveal">
          <div class="card-top">
            <span class="icon-tile">${icon(p.icon)}</span>
            <div>
              <p class="card-meta">${esc(t(p.meta))}</p>
              <h3>${esc(p.name)}</h3>
            </div>
          </div>
          <p class="card-text">${esc(t(p.desc))}</p>
          <ul class="tags">${p.tags.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          <div class="card-links">${links}</div>
        </article>`;
      })
      .join("");
  }

  function renderFocus() {
    $("#focusList").innerHTML = S.focus
      .map(
        (f) => `
        <article class="card focus reveal">
          <span class="icon-tile">${icon(f.icon)}</span>
          <h3>${esc(t(f.title))}</h3>
          <p class="card-text">${esc(t(f.text))}</p>
        </article>`
      )
      .join("");
  }

  function renderTimeline() {
    const ui = S.ui[lang];
    $("#timeline").innerHTML = S.experience
      .map((e) => {
        const resp = t(e.responsibilities) || [];
        const ach = t(e.achievements) || [];
        return `
        <li class="tl-item reveal">
          <div class="tl-when">
            <span class="tl-period">${esc(t(e.period))}</span>
            <span class="tl-place">${esc(t(e.place))}</span>
          </div>
          <div class="tl-body">
            <h3>${esc(e.role)} <span class="at">@ ${esc(e.company)}</span></h3>
            ${e.intro ? `<p class="tl-intro">${esc(t(e.intro))}</p>` : ""}
            ${resp.length ? `${ach.length ? `<h4>${esc(ui.responsibilities)}</h4>` : ""}<ul class="bullets">${resp.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>` : ""}
            ${ach.length ? `<h4>${esc(ui.achievements)}</h4><ul class="bullets bullets-star">${ach.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>` : ""}
            <ul class="tags">${(e.tags || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          </div>
        </li>`;
      })
      .join("");
  }

  function renderSkills() {
    $("#skillsList").innerHTML = S.skills
      .map(
        (g) => `
        <div class="skill-group reveal">
          <h3>${esc(t(g.group))}</h3>
          <ul class="tags tags-lg">${g.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>`
      )
      .join("");
  }

  function renderBackground() {
    const ui = S.ui[lang];
    const ed = S.education;
    const list = (items) =>
      `<ul class="plain-list">${items
        .map((i) => `<li><strong>${esc(t(i.name))}</strong>${i.by ? `<span>${esc(i.by)}</span>` : ""}</li>`)
        .join("")}</ul>`;
    $("#background").innerHTML = `
      <article class="card reveal">
        <span class="icon-tile">${icon("school")}</span>
        <h3>${esc(ui.education)}</h3>
        <ul class="plain-list"><li><strong>${esc(ed.school)}</strong><span>${esc(t(ed.degree))}</span><span class="muted">${esc(t(ed.period))}</span></li></ul>
      </article>
      <article class="card reveal">
        <span class="icon-tile">${icon("badge")}</span>
        <h3>${esc(ui.certifications)}</h3>
        ${list(S.certifications)}
      </article>
      <article class="card reveal">
        <span class="icon-tile">${icon("trophy")}</span>
        <h3>${esc(ui.awards)}</h3>
        ${list(S.awards)}
      </article>`;
  }

  function renderContact() {
    const p = S.profile;
    $("#contactLinks").innerHTML = `
      <a class="btn btn-primary" href="mailto:${esc(p.email)}">${icon("mail")}<span>${esc(get("emailMe"))}</span></a>
      <a class="btn btn-light" href="${esc(p.linkedin)}" target="_blank" rel="noopener">${icon("linkedin")}<span>LinkedIn</span></a>
      <a class="btn btn-light" href="${esc(p.github)}" target="_blank" rel="noopener">${icon("github")}<span>GitHub</span></a>
      <p class="cta-email">${esc(p.email)}</p>`;
  }

  // ---------- reveal on scroll ----------
  let observer;
  function observeReveals() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const els = $$(".reveal:not(.in)");
    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    observer = observer ||
      new IntersectionObserver(
        (entries) =>
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("in");
              observer.unobserve(en.target);
            }
          }),
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
    els.forEach((el) => observer.observe(el));
  }

  function renderAll() {
    renderStatic();
    renderStats();
    renderProjects();
    renderFocus();
    renderTimeline();
    renderSkills();
    renderBackground();
    renderContact();
    observeReveals();
  }

  // ---------- avatar ----------
  function loadAvatar() {
    const img = new Image();
    img.onload = () => {
      const box = $("#avatar");
      const frame = S.profile.avatarFrame || { size: "cover", position: "center" };
      box.innerHTML = "";
      box.style.backgroundImage = `url("${S.profile.avatar}")`;
      box.style.backgroundSize = frame.size;
      box.style.backgroundPosition = frame.position;
      box.classList.add("has-photo");
    };
    img.src = S.profile.avatar;
  }

  // ---------- interactions ----------
  $("#langToggle").addEventListener("click", () => {
    lang = lang === "en" ? "vi" : "en";
    try { localStorage.setItem(LANG_KEY, lang); } catch (_) {}
    renderAll();
  });

  const menuBtn = $("#menuToggle");
  const mobileNav = $("#mobileNav");
  function setMenu(open) {
    menuBtn.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
  }
  menuBtn.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
  mobileNav.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));

  const header = $(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  $("#year").textContent = new Date().getFullYear();
  renderAll();
  loadAvatar();
})();
