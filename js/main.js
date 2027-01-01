(() => {
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const icons = {
    sun: '<svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z"/></svg>',
    substack: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 3h18v2.7H3zM3 8.1h18v2.7H3zM3 13.2h18V22l-9-5-9 5z"/></svg>',
  };

  // ── Header + footer (shared across pages) ─────────────────
  const pages = [["index", "About"], ["projects", "Projects"], ["articles", "Articles"], ["side-quests", "Side Quests"]];
  const here = location.pathname.split("/").pop().replace(/\.html$/, "") || "index";
  const resumeBtn = `<a class="btn btn-solid" href="${esc(SITE.resume)}" download>Resume ↓</a>`;

  document.querySelector(".site-header").innerHTML = `
    <div class="wrap">
      <a class="logo" href="index.html">${esc(SITE.name)} <span>· ${esc(SITE.role)}</span></a>
      <nav class="nav" aria-label="Main">
        ${pages.map(([p, label]) => `<a href="${p}.html"${p === here ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
      </nav>
      <div class="actions">
        <button class="icon-btn" id="theme" aria-label="Toggle light and dark mode">${icons.sun}${icons.moon}</button>
        ${resumeBtn}
      </div>
    </div>`;

  const social = (k, label) => `<a href="${esc(SITE.links[k])}" target="_blank" rel="noopener" aria-label="${label}">${icons[k]}</a>`;
  document.querySelector(".site-footer").innerHTML = `
    <div class="wrap">
      <div class="mono">
        <span>© ${new Date().getFullYear()} ${esc(SITE.name)}</span>
        <p class="made">Handmade with 🫀, 🧠 and <svg class="claude-mark" viewBox="0 0 20 11" role="img" aria-label="Claude" shape-rendering="crispEdges"><path fill="#d27a5a" d="M2 0h16v4h2v2h-2v2H2V6H0V4h2zM3 8h2v3H3zM7 8h2v3H7zM11 8h2v3h-2zM15 8h2v3h-2z" /><path fill="#1c1b1a" d="M5 2h2v2H5zM13 2h2v2h-2z" /></svg></p>
      </div>
      <div class="socials">${social("linkedin", "LinkedIn")}${social("github", "GitHub")}${social("substack", "Substack")}</div>
    </div>`;

  document.querySelectorAll("[data-resume]").forEach((a) => (a.href = SITE.resume));
  document.querySelectorAll("[data-link]").forEach((a) => (a.href = SITE.links[a.dataset.link]));

  // ── Theme toggle ──────────────────────────────────────────
  document.getElementById("theme").addEventListener("click", () => {
    const t = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = t;
    try { localStorage.setItem("theme", t); } catch {}
  });

  // ── Cards ─────────────────────────────────────────────────
  // Muted card palettes: [top, bottom, glow tint, gradient angle, glow x-position].
  const palettes = [
    ["#6f9690", "#132321", "#b8a07a", "160deg", "0%"],   // teal + sand glow
    ["#7a9278", "#141d16", "#8a9fb0", "195deg", "100%"], // forest + dusty blue
    ["#ad7d66", "#24150f", "#c4a07a", "150deg", "30%"],  // terracotta + ochre
    ["#8f7088", "#1d131b", "#7d8fa8", "210deg", "85%"],  // plum + slate
    ["#73859c", "#121923", "#9a8aa8", "175deg", "10%"],  // ocean + lilac
    ["#a8966a", "#211c10", "#a0786a", "140deg", "60%"],  // mustard + clay
  ];
  // Little logo-like shapes for the top corner, one per card in rotation.
  const shapes = [
    '<circle cx="10" cy="14" r="10"/><path d="M22 4a10 10 0 0 1 0 20z"/><path d="M33 4a10 10 0 0 1 0 20z"/>',
    '<circle cx="10" cy="14" r="10"/><circle cx="24" cy="14" r="10" opacity=".55"/>',
    '<path d="M0 24A20 20 0 0 1 20 4v20z"/><circle cx="32" cy="14" r="10"/>',
    '<rect y="4" width="20" height="20" rx="5"/><circle cx="32" cy="14" r="10" opacity=".55"/>',
  ];
  const sources = {
    projects: { items: PROJECTS, linkLabel: "View on GitHub" },
    articles: { items: ARTICLES, linkLabel: "Read on Substack" },
    quests: { items: SIDE_QUESTS, linkLabel: "Learn more" },
  };
  // One <p> per sentence, so long text breathes.
  const paras = (d) => d.split(/(?<=[.!?])\s+/).map((t) => `<p>${esc(t)}</p>`).join("");
  const body = (d) => (Array.isArray(d)
    ? `<div class="cols">${d.map(([h, t]) => `<div><span class="mono sec-h">${esc(h)}</span>${paras(t)}</div>`).join("")}</div>`
    : paras(d));
  const card = (it, i, { linkLabel }) => `
    <article class="card reveal" tabindex="0" aria-label="${esc(it.title)}. Press Enter to open." style="--d:${i % 3};${["--c1", "--c2", "--c3", "--a", "--gx"].map((k, n) => `${k}:${palettes[i % 6][n]}`).join(";")}">
      <div class="card-inner">
        <div class="face front">
          <div class="card-top"><svg class="shape" viewBox="0 0 44 28" aria-hidden="true">${shapes[i % 4]}</svg><span class="tag">${esc(it.category || it.date)}</span></div>
          <span class="mono idx">${String(i + 1).padStart(2, "0")}</span>
          <h3>${esc(it.title)}</h3>
          ${it.blurb ? `<p class="blurb">${esc(it.blurb)}</p>` : ""}
          ${it.quote ? `<div class="pull"><blockquote>${esc(it.quote)}</blockquote>${it.facts ? `<span class="mono facts">${esc(it.facts)}</span>` : ""}</div>` : ""}
          <div class="card-foot"><span class="peek mono">${esc((it.stack || it.tags || []).slice(0, 3).join(" · "))}</span><span class="flip-icon" aria-hidden="true">↻</span></div>
        </div>
        <div class="face back">
          <span class="mono">${String(i + 1).padStart(2, "0")} / ${esc((it.category || it.date).split("\n")[0])}</span>
          <h4>${esc(it.title)}</h4>
          <div class="desc" data-lenis-prevent>${body(it.desc)}</div>
          ${it.role
            ? `<div class="back-foot mono"><span>${esc(it.role)}</span>${it.link ? `<a href="${esc(it.link)}" target="_blank" rel="noopener">${linkLabel} ↗</a>` : ""}</div>`
            : `<ul class="chips">${(it.stack || it.tags || []).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
          ${it.link ? `<a class="card-link" href="${esc(it.link)}" target="_blank" rel="noopener">${esc(it.linkLabel || linkLabel)} <span>→</span></a>` : ""}`}
        </div>
      </div>
    </article>`;

  document.querySelectorAll("[data-cards]").forEach((grid) => {
    const src = sources[grid.dataset.cards];
    const items = grid.dataset.limit ? src.items.slice(0, +grid.dataset.limit) : src.items;
    grid.innerHTML = items.map((it, i) => card(it, i, src)).join("");
  });

  // Projects page: screenshot cards for projects marked featured, then a one-line row per project.
  const feat = document.querySelector("[data-featured]");
  if (feat) {
    // The title link stretches over the whole card or row (CSS); the GitHub icon sits above it.
    const main = (p) => `<a class="main-link" href="${esc(p.live || p.link)}" target="_blank" rel="noopener">${esc(p.title)}</a>`;
    const repo = (p) => `<a class="repo" href="${esc(p.link)}" target="_blank" rel="noopener" aria-label="${esc(p.title)} on GitHub" title="View on GitHub">${icons.github}</a>`;
    feat.innerHTML = PROJECTS.filter((p) => p.featured && p.img && p.link).map((p, i) => `
      <article class="feat reveal" style="--d:${i}">
        <img src="${esc(p.img)}" alt="Screenshot of ${esc(p.title)}" loading="lazy" />
        <span class="mono">${esc(p.category)}</span>
        <h3>${main(p)}</h3>
        <p>${esc(p.desc)}</p>
        <div class="stack"><span class="mono">${esc(p.stack.slice(0, 3).join(" · "))} <span aria-hidden="true">↗</span></span>${repo(p)}</div>
      </article>`).join("");
    const soon = (p) => p.category === "Coming Soon";
    const rank = (p) => (p.featured ? 2 : soon(p) ? 1 : 0); // featured ones are already shown above, so list them last
    const row = (p, i) => {
      const cells = `<span class="mono">${String(i + 1).padStart(2, "0")}</span><span class="name">${p.link ? main(p) : esc(p.title)}</span><span class="mono tags">${esc(p.category)}</span>${p.link ? repo(p) : "<span></span>"}<span aria-hidden="true">${p.link ? "↗" : ""}</span>`;
      return `<li${soon(p) ? ' class="soon"' : ""}><div>${cells}</div></li>`;
    };
    document.querySelector("[data-index]").innerHTML = [...new Set(PROJECTS.map((p) => p.group))].map((g, i) => {
      const items = PROJECTS.filter((p) => p.group === g).sort((a, b) => rank(a) - rank(b));
      return `<details class="group"${i ? "" : " open"}><summary><span class="name">${esc(g)}</span><span class="mono">${items.length}</span></summary><ol class="index">${items.map(row).join("")}</ol></details>`;
    }).join("");
  }

  // Hover flips the card (CSS); click / tap / Enter opens it in a roomier dialog.
  const modal = document.body.appendChild(Object.assign(document.createElement("div"), { className: "modal", hidden: true }));
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.dataset.lenisPrevent = "";
  let opener;
  const closeModal = () => { modal.hidden = true; opener?.focus(); };
  const openCard = (c) => {
    const grid = c.parentElement, src = sources[grid.dataset.cards], i = [...grid.children].indexOf(c), it = src.items[i];
    const label = String(it.category || it.date).split("\n")[0];
    opener = c;
    modal.style.cssText = c.style.cssText; // reuse the card's colours
    modal.innerHTML = `
      <div class="modal-panel">
        <button class="modal-x" aria-label="Close">×</button>
        <span class="mono">${String(i + 1).padStart(2, "0")} / ${esc(label)}</span>
        <h3>${esc(it.title)}</h3>
        ${body(it.desc)}
        <ul class="chips">${(it.stack || it.tags || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        ${it.link ? `<a class="card-link" href="${esc(it.link)}" target="_blank" rel="noopener">${esc(it.linkLabel || src.linkLabel)} <span>→</span></a>` : ""}
      </div>`;
    modal.hidden = false;
    modal.querySelector(".modal-x").focus();
  };
  modal.addEventListener("click", (e) => { if (e.target === modal || e.target.closest(".modal-x")) closeModal(); });
  document.addEventListener("click", (e) => {
    const c = e.target.closest(".card");
    if (c && !e.target.closest("a")) openCard(c);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
    else if ((e.key === "Enter" || e.key === " ") && e.target.classList?.contains("card")) { e.preventDefault(); openCard(e.target); }
  });

  // ── Reveal on scroll ──────────────────────────────────────
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // ── Skills: pinned panel, words scrubbed continuously by scroll ──
  const skills = document.querySelector(".skills");
  if (skills) {
    const list = skills.querySelector(".skill-list");
    const items = [...list.children];
    let mids = [];
    const measure = () => (mids = items.map((li) => li.offsetTop + li.offsetHeight / 2));
    measure();
    addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    (function scrub() {
      requestAnimationFrame(scrub);
      const r = skills.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
      const f = p * (items.length - 1); // fractional index of the word in focus
      const i = Math.max(0, Math.min(Math.floor(f), items.length - 2));
      const y = mids[i] + ((mids[i + 1] ?? mids[i]) - mids[i]) * (f - i);
      list.style.transform = `translate3d(0, ${-y}px, 0)`;
      items.forEach((li, j) => {
        const d = Math.abs(f - j);
        li.style.opacity = Math.max(0.06, 1 - d * 0.5);
        li.style.filter = d < 0.05 ? "none" : `blur(${Math.min(d * 3.5, 9)}px)`;
      });
    })();
  }

  // ── Custom cursor: ball + comet trail; ball grows into a glowing orb over links/cards ──
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const sizes = reduce ? [] : [12, 10.5, 9, 7.5, 6, 4.5], alphas = [0.85, 0.7, 0.55, 0.4, 0.28, 0.16];
    const cur = Object.assign(document.createElement("div"), {
      className: "cursor is-out",
      innerHTML:
        `<div class="cursor-body">${sizes.map((s, i) => `<i style="width:${s}px;height:${s}px;margin:${-s / 2}px;opacity:${alphas[i]}"></i>`).join("")}</div>` +
        `<b class="ball"></b>`,
    });
    document.body.append(cur);
    root.classList.add("has-cursor");
    const ball = cur.querySelector(".ball");
    let mx = -99, my = -99, bx = mx, by = my;
    const dots = [...cur.querySelectorAll("i")].map((el) => ({ el, x: bx, y: by }));
    addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; cur.classList.remove("is-out"); });
    document.addEventListener("mouseleave", () => cur.classList.add("is-out"));
    // Click hop: the ball jumps up, then lands in shrinking bounces, squashing at each landing.
    const hops = [[46, 0.44], [14, 0.24], [4, 0.13]]; // [height px, seconds] per bounce
    const hopAt = (t) => {
      for (const [h, d] of hops) {
        if (t < d) {
          const u = t / d, nearGround = Math.min(t, d - t);
          return [-4 * h * u * (1 - u), Math.max(0, 1 - nearGround / 0.05) * (h / 46)]; // [y offset, squash 0..1]
        }
        t -= d;
      }
      return null;
    };
    let hopT = -1, last = performance.now(); // hopT: seconds since click, -1 when idle
    addEventListener("mousedown", () => {
      if (!reduce && !cur.classList.contains("is-link") && !cur.classList.contains("is-card")) hopT = 0;
    });
    (function loop(now = performance.now()) {
      requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const vx = (mx - bx) * 0.25, vy = (my - by) * 0.25;
      bx += vx; by += vy;
      let hy = 0, q = 0;
      if (hopT >= 0) {
        const h = hopAt((hopT += dt));
        if (h) [hy, q] = h; else hopT = -1;
      }
      let px = bx, py = by + hy; // follow-the-leader: each dot chases the one ahead
      dots.forEach((d) => {
        d.x += (px - d.x) * 0.42; d.y += (py - d.y) * 0.42;
        d.el.style.transform = `translate3d(${d.x}px, ${d.y}px, 0)`;
        px = d.x; py = d.y;
      });
      const s = reduce ? 0 : Math.min(Math.hypot(vx, vy) * 0.02, 0.4); // caps at 1.4 × 0.7
      ball.style.transform = hopT >= 0
        ? `translate3d(${bx}px, ${by + hy}px, 0) scale(${1 + 0.35 * q}, ${1 - 0.3 * q})`
        : `translate3d(${bx}px, ${by}px, 0) rotate(${Math.atan2(vy, vx)}rad) scale(${1 + s}, ${1 - s * 0.75})`;
    })();
    document.addEventListener("mouseover", (e) => {
      const link = e.target.closest("a, button");
      cur.classList.toggle("is-link", !!link);
      cur.classList.toggle("is-card", !link && !!e.target.closest(".card"));
    });
    // Spotlight that follows the mouse across a card's back face.
    document.addEventListener("mousemove", (e) => {
      const c = e.target.closest?.(".card");
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", `${e.clientX - r.left}px`);
      c.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  }

  // ── Click sound: light, short Windows XP-style tick, synthesized (no audio file) ──
  let ac;
  document.addEventListener("click", (e) => {
    try {
      ac ||= new AudioContext();
      const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
      o.type = "triangle";
      o.frequency.setValueAtTime(1800, t);
      o.frequency.exponentialRampToValueAtTime(900, t + 0.02);
      g.gain.setValueAtTime(0.07, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.025);
      o.connect(g).connect(ac.destination);
      o.start(t); o.stop(t + 0.03);
    } catch {}
    // Tabs navigate away, which would cut the sound off: hold the navigation for 80ms.
    const a = e.target.closest(".nav a");
    if (a && !a.hasAttribute("aria-current") && e.button === 0 && !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) {
      e.preventDefault();
      setTimeout(() => (location.href = a.href), 80);
    }
  });

  if (reduce) return;

  // ── Scroll-scrubbed effects: --p while entering, --out while leaving, word-by-word text ──
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const scrubs = [...document.querySelectorAll("[data-scrub]")];
  const wordEls = [...document.querySelectorAll("[data-words]")].map((el) => {
    el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span>${esc(w)}</span>`).join(" ");
    return [el, [...el.children]];
  });
  if (scrubs.length || wordEls.length) (function scrubLoop() {
    requestAnimationFrame(scrubLoop);
    const h = innerHeight;
    scrubs.forEach((el) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--p", clamp((h - r.top) / (h * 0.5)).toFixed(3));
      el.style.setProperty("--out", clamp(-r.top / r.height).toFixed(3));
    });
    wordEls.forEach(([el, spans]) => {
      const r = el.getBoundingClientRect();
      const lit = clamp((h * 0.85 - r.top) / (h * 0.55)) * spans.length;
      spans.forEach((s, i) => (s.style.opacity = Math.max(0.15, Math.min(1, lit - i))));
    });
  })();

  // ── Smooth scroll ─────────────────────────────────────────
  if (window.Lenis) {
    const lenis = new Lenis({ lerp: 0.08 });
    requestAnimationFrame(function raf(t) { lenis.raf(t); requestAnimationFrame(raf); });
  }

})();
