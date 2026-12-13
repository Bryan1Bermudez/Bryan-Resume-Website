(function () {
  "use strict";

  var PREVIEW = /[?&]preview(=|&|$)/.test(location.search);
  var root = document.documentElement;

  // ---------- theme (dark by default, light on request)
  try {
    var saved = localStorage.getItem("theme");
    if (saved === "light") root.setAttribute("data-theme", "light");
  } catch (e) {}
  var toggle = document.querySelector(".theme-toggle");
  if (toggle) toggle.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    if (next === "light") root.setAttribute("data-theme", "light"); else root.removeAttribute("data-theme");
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // ---------- sidebar drawer (phones)
  var side = document.getElementById("side");
  var sideToggle = document.querySelector(".side-toggle");
  if (side && sideToggle) {
    sideToggle.addEventListener("click", function () {
      var open = side.classList.toggle("open");
      sideToggle.setAttribute("aria-expanded", String(open));
    });
    side.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { side.classList.remove("open"); sideToggle.setAttribute("aria-expanded", "false"); }
    });
  }

  var y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();

  // ---------- helpers
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function firstSentence(s) {
    if (!s) return "";
    var m = s.match(/^.*?[.!?](\s|$)/);
    var out = (m ? m[0] : s).trim();
    if (out.length > 110) out = out.slice(0, 107).replace(/\s+\S*$/, "") + "…";
    return out;
  }
  function yearOf(period) {
    var m = (period || "").match(/20\d\d/g);
    if (!m) return "";
    return m.length > 1 && m[0] !== m[m.length - 1] ? m[0] + "–" + m[m.length - 1].slice(2) : m[0];
  }
  var EXT = { games: ".gd", embedded: ".ino", systems: ".sh", graphics: ".cpp", ai: ".py", web: ".html", mobile: ".tsx", data: ".ipynb" };

  // ---------- media + cards
  function mediaNode(m) {
    var wrap = el("div", "project-media" + (m.contain ? " contain" : ""));
    wrap.style.setProperty("--media-bg", 'url("' + new URL(m.poster || m.src, document.baseURI).href + '")');
    var node;
    if (m.type === "video") {
      node = document.createElement("video");
      node.src = m.src;
      if (m.poster) node.poster = m.poster;
      node.muted = true; node.loop = true; node.playsInline = true; node.preload = "metadata";
      node.setAttribute("aria-label", m.alt || "");
      wrap.appendChild(el("span", "play", "▶ hover to play"));
      wrap.addEventListener("mouseenter", function () { node.play().catch(function () {}); });
      wrap.addEventListener("mouseleave", function () { node.pause(); });
    } else {
      node = document.createElement("img");
      node.src = m.src; node.alt = m.alt || ""; node.loading = "lazy";
    }
    wrap.appendChild(node);
    wrap.addEventListener("click", function () { openLightbox(m); });
    return wrap;
  }

  function projectCard(p) {
    var card = el("article", "project" + (p.featured ? " featured" : "") + (p.hidden ? " preview-only" : ""));
    card.id = "project-" + p.id;
    card.dataset.category = p.category || "";
    if (p.media) card.appendChild(mediaNode(p.media));
    var body = el("div", "project-body");
    body.appendChild(el("h3", null, p.title));
    if (p.period) body.appendChild(el("div", "period", p.period));
    if (p.tags && p.tags.length) {
      var chips = el("ul", "chips");
      p.tags.forEach(function (t) { chips.appendChild(el("li", null, t)); });
      body.appendChild(chips);
    }
    if (p.summary) body.appendChild(el("p", "summary", p.summary));
    if (p.bullets && p.bullets.length) {
      var ul = el("ul", "bullets");
      p.bullets.forEach(function (b) { ul.appendChild(el("li", null, b)); });
      body.appendChild(ul);
    }
    if (p.links && p.links.length) {
      var links = el("div", "links");
      p.links.forEach(function (l) {
        var a = el("a", null, l.label + " ↗"); a.href = l.href; a.rel = "noopener";
        links.appendChild(a);
      });
      body.appendChild(links);
    }
    card.appendChild(body);
    return card;
  }

  // ---------- language
  var LANG = "en";
  try { LANG = localStorage.getItem("lang") || ((navigator.language || "").slice(0, 2) === "es" ? "es" : "en"); } catch (e) {}
  if (!window.ES) LANG = "en";
  function t(key, fallback) { return (LANG === "es" && window.ES && window.ES.ui[key]) || fallback; }
  function localized(p) {
    if (LANG !== "es" || !window.ES || !window.ES.projects[p.id]) return p;
    var es = window.ES.projects[p.id], q = {};
    for (var k in p) q[k] = p[k];
    ["title", "period", "summary", "bullets"].forEach(function (k) { if (es[k]) q[k] = es[k]; });
    if (es.links && p.links) q.links = p.links.map(function (l, i) { return { label: es.links[i] || l.label, href: l.href }; });
    return q;
  }
  var shown = (window.PROJECTS || []).filter(function (p) { return !p.hidden || PREVIEW; });

  var grid = document.querySelector("[data-projects]");
  var tbody = document.querySelector("[data-table] tbody");
  var tree = document.getElementById("tree");
  var sub = tree && tree.querySelector(".sub");

  function render() {
  var list = shown.map(localized);
  if (grid) { grid.innerHTML = ""; list.forEach(function (p) { grid.appendChild(projectCard(p)); }); }
  if (tbody) { tbody.innerHTML = ""; list.forEach(function (p) {
    var tr = el("tr");
    var k = el("td", "k"); var a = el("a", null, p.id); a.href = "#project-" + p.id; k.appendChild(a); tr.appendChild(k);
    tr.appendChild(el("td", "w", firstSentence(p.summary)));
    tr.appendChild(el("td", "s", (p.tags || []).slice(0, 2).join(" · ")));
    tr.appendChild(el("td", "n", yearOf(p.period)));
    tbody.appendChild(tr);
  }); }
  if (sub) {
    tree.querySelectorAll(".proj").forEach(function (n) { n.parentNode.removeChild(n); });
    var after = sub;
    list.forEach(function (p) {
      var li = el("li", "file proj");
      var a = el("a", null, p.id + (EXT[p.category] || ".md")); a.href = "#project-" + p.id;
      li.appendChild(a);
      after.insertAdjacentElement("afterend", li); after = li;
    });
  }
  }
  render();

  // ---------- static text: remember the English, swap in Spanish
  var i18nNodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  i18nNodes.forEach(function (n) { n.dataset.en = n.innerHTML; });
  function applyLang() {
    document.documentElement.lang = LANG;
    i18nNodes.forEach(function (n) {
      var es = window.ES && window.ES.ui[n.dataset.i18n];
      n.innerHTML = (LANG === "es" && es) ? es : n.dataset.en;
    });
    document.querySelectorAll("[data-lang]").forEach(function (b) { b.classList.toggle("on", b.dataset.lang === LANG); });
    flag = document.querySelector("[data-flag]");
    render();
    wireCards();
    applyFilter(currentCat);
  }
  var langToggle = document.querySelector(".lang-toggle");
  if (langToggle) langToggle.addEventListener("click", function () {
    LANG = LANG === "es" ? "en" : "es";
    try { localStorage.setItem("lang", LANG); } catch (e) {}
    applyLang();
  });

  // ---------- filters
  var filterBar = document.querySelector("[data-filters]");
  var emptyNote = document.querySelector("[data-empty]");
  var flag = document.querySelector("[data-flag]");
  var currentCat = "all";
  function applyFilter(cat) {
    currentCat = cat;
    var count = 0;
    Array.prototype.forEach.call(grid ? grid.children : [], function (c) {
      var hide = cat !== "all" && c.dataset.category !== cat;
      c.classList.toggle("is-hidden", hide);
      if (!hide) count++;
    });
    if (emptyNote) emptyNote.hidden = count > 0;
    var btn = filterBar && filterBar.querySelector('[data-filter="' + cat + '"]');
    if (flag) flag.textContent = btn ? btn.textContent : "--" + cat;
  }
  if (filterBar && grid) {
    filterBar.querySelectorAll("[data-filter]").forEach(function (b) {
      var cat = b.dataset.filter;
      if (cat !== "all" && !grid.querySelector('[data-category="' + cat + '"]')) b.hidden = true;
    });
    filterBar.addEventListener("click", function (e) {
      var b = e.target.closest("[data-filter]");
      if (!b) return;
      filterBar.querySelectorAll("[data-filter]").forEach(function (x) {
        var on = x === b;
        x.classList.toggle("is-active", on);
        x.setAttribute("aria-pressed", String(on));
      });
      applyFilter(b.dataset.filter);
    });
  }
  applyFilter("all");

  // ---------- scroll-spy: highlight the tab and the tree file of the section in view
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab[href^="#"]'));
  var treeLinks = Array.prototype.slice.call(document.querySelectorAll('.tree a[href^="#"]'));
  var sections = tabs.map(function (a) { return document.querySelector(a.getAttribute("href")); }).filter(Boolean);
  function setCurrent(id) {
    tabs.forEach(function (a) { a.classList.toggle("is-current", a.getAttribute("href") === "#" + id); });
    treeLinks.forEach(function (a) {
      var li = a.parentNode;
      var match = a.getAttribute("href") === "#" + id || (id === "projects" && a.getAttribute("href").indexOf("#project-") === 0 && false);
      li.classList.toggle("is-current", match);
    });
  }
  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) setCurrent(en.target.id); });
    }, { rootMargin: "-30% 0px -60% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
    // project cards light up their own file in the tree
    var cardSpy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        treeLinks.forEach(function (a) { a.parentNode.classList.toggle("is-current", a.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
  }
  function wireCards() {
    if (typeof cardSpy === "undefined" || !grid) return;
    Array.prototype.forEach.call(grid.children, function (c) { cardSpy.observe(c); });
  }
  wireCards();

  // ---------- copy email
  document.querySelectorAll("[data-copy]").forEach(function (b) {
    var label = b.textContent;
    b.addEventListener("click", function () {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(b.dataset.copy).then(function () {
        b.textContent = t("copied", "copied ✓");
        setTimeout(function () { b.textContent = label; }, 1600);
      });
    });
  });

  // ---------- lightbox
  var box = document.querySelector(".lightbox");
  var boxBody = box && box.querySelector(".lightbox-body");
  function openLightbox(m) {
    if (!box) return;
    boxBody.innerHTML = "";
    var node;
    if (m.type === "video") {
      node = document.createElement("video");
      node.src = m.src; node.controls = true; node.autoplay = true; node.loop = true; node.muted = true;
    } else {
      node = document.createElement("img"); node.src = m.src; node.alt = m.alt || "";
    }
    boxBody.appendChild(node);
    box.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    if (!box) return;
    box.hidden = true; boxBody.innerHTML = ""; document.body.style.overflow = "";
  }
  if (LANG === "es") applyLang(); else document.querySelectorAll("[data-lang]").forEach(function (b) { b.classList.toggle("on", b.dataset.lang === "en"); });

  if (box) {
    box.addEventListener("click", function (e) { if (e.target === box || e.target.classList.contains("lightbox-close")) closeLightbox(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLightbox(); });
  }
})();
