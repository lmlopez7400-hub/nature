/* NeuroEvidence — componentes e interacciones sin dependencias. */
(() => {
  "use strict";

  const data = window.NEURO_DATA;
  const root = document.body.dataset.root || "./";
  const path = (target) => `${root}${target}`;

  const header = `
    <a class="skip-link" href="#main">Saltar al contenido principal</a>
    <header class="site-header" data-site-header>
      <div class="container header-inner">
        <a class="brand" href="${path("index.html")}" aria-label="NeuroEvidence, inicio">
          <span class="brand-mark" aria-hidden="true">N</span><span class="brand-name">NeuroEvidence</span>
        </a>
        <button class="header-action menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav">☰ <span>Menú</span></button>
        <nav class="main-nav" id="main-nav" aria-label="Navegación principal">
          <ul class="nav-list">
            <li><a href="${path("index.html#articulos")}">Artículos</a></li>
            <li><a href="${path("comparativa.html")}">Comparativa</a></li>
            <li><a href="${path("conceptos.html")}">Conceptos</a></li>
            <li><a href="${path("metodologia.html")}">Métodos</a></li>
            <li><a href="${path("resultados.html")}">Resultados</a></li>
            <li><a href="${path("bibliografia.html")}">Bibliografía</a></li>
          </ul>
        </nav>
        <button class="header-action search-open" type="button" aria-haspopup="dialog">⌕ <span>Buscar</span></button>
      </div>
    </header>`;

  const footer = `
    <footer class="site-footer">
      <div class="container footer-grid">
        <section><h2>NeuroEvidence</h2><p class="small">Síntesis editorial de tres artículos científicos. No ofrece consejo médico ni sustituye la lectura crítica de las fuentes.</p></section>
        <section><h3>Explorar</h3><ul><li><a href="${path("comparativa.html")}">Análisis comparativo</a></li><li><a href="${path("cronologia.html")}">Cronología</a></li><li><a href="${path("conclusiones.html")}">Conclusiones</a></li></ul></section>
        <section><h3>Fuentes</h3><p class="small">Contenido científico limitado a los tres PDF locales. Visualizaciones y código originales.</p><a href="${path("bibliografia.html")}">Ver trazabilidad</a></section>
      </div>
    </footer>
    <button class="back-to-top" type="button" aria-label="Volver arriba">↑</button>`;

  const search = `
    <dialog class="search-dialog" aria-labelledby="search-title">
      <div class="search-head">
        <label id="search-title" class="visually-hidden" for="site-search">Buscar en NeuroEvidence</label>
        <input id="site-search" type="search" placeholder="DDC, cromatina, proteostasis…" autocomplete="off">
        <button class="dialog-close" type="button" aria-label="Cerrar búsqueda">×</button>
      </div>
      <p class="search-empty" data-search-status>Escribe al menos dos caracteres.</p>
      <ul class="search-results" data-search-results></ul>
    </dialog>`;

  document.querySelector("[data-header-slot]")?.insertAdjacentHTML("afterend", header);
  document.querySelector("[data-footer-slot]")?.insertAdjacentHTML("beforebegin", footer);
  document.body.insertAdjacentHTML("beforeend", search);

  // Las páginas de artículo comparten un único renderizador alimentado por data.js.
  const articleKey = document.body.dataset.article;
  if (articleKey && data.articles[articleKey]) renderArticle(data.articles[articleKey]);

  function renderArticle(article) {
    const hero = document.querySelector("[data-article-hero]");
    const toc = document.querySelector("[data-article-toc]");
    const body = document.querySelector("[data-article-body]");
    document.title = `${article.shortTitle} | NeuroEvidence`;

    hero.innerHTML = `<div class="container">
      <p class="breadcrumbs"><a href="${path("index.html")}">Inicio</a> / Artículos / ${article.id}</p>
      <p class="eyebrow"><span class="source-tag" data-source="${article.id}">${article.id}</span> Lectura crítica</p>
      <h1>${article.title}</h1>
      <p class="lead">${article.translated}</p>
      <div class="article-meta"><span>${article.citation}</span><span>DOI ${article.doi}</span><span>${article.date}</span></div>
    </div>`;

    toc.innerHTML = `<strong>En esta página</strong><ul>${article.sections.map(s => `<li><a href="#${s.id}">${s.label}</a></li>`).join("")}</ul>`;
    body.innerHTML = `<section id="ficha"><p class="eyebrow">En una frase</p><p class="lead">${article.deck}</p><h3>Autores</h3><p class="authors">${article.authors}</p><p class="small"><a href="${path(encodeURI(article.sourceFile))}">Abrir PDF fuente</a> · ${article.sourceFile}</p></section>` +
      article.sections.map(s => `<section id="${s.id}" class="reveal"><h2>${s.label}</h2>${s.html}</section>`).join("");

    const ld = {
      "@context": "https://schema.org", "@type": "ScholarlyArticle",
      headline: article.title, author: article.authors.split("; ").map(name => ({ "@type": "Person", name })),
      datePublished: article.dateISO, identifier: `https://doi.org/${article.doi}`
    };
    const script = document.createElement("script"); script.type = "application/ld+json"; script.text = JSON.stringify(ld); document.head.append(script);
  }

  // Navegación móvil.
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  menuButton?.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("open", !open);
  });

  // Índice de búsqueda construido únicamente con el contenido editorial local.
  const articleEntries = Object.entries(data.articles).map(([key, article]) => ({
    title: article.shortTitle, description: article.deck,
    href: path(`articles/${key === "ddc" ? "ddc-lewy" : key === "proteomics" ? "proteomica-comparada" : "neurogenesis"}.html`),
    text: [article.title, article.translated, article.authors, ...article.sections.map(s => s.label + " " + s.html.replace(/<[^>]+>/g, " "))].join(" ")
  }));
  const pageEntries = data.pages.map(([title, description, href]) => ({ title, description, href: path(href), text: `${title} ${description}` }));
  const conceptEntries = data.concepts.map(c => ({ title: c.term, description: c.text, href: path(`conceptos.html#${slug(c.term)}`), text: `${c.term} ${c.category} ${c.source} ${c.text}` }));
  const searchIndex = [...articleEntries, ...pageEntries, ...conceptEntries];
  const dialog = document.querySelector(".search-dialog");
  const input = document.querySelector("#site-search");
  const results = document.querySelector("[data-search-results]");
  const status = document.querySelector("[data-search-status]");
  document.querySelector(".search-open")?.addEventListener("click", () => { dialog.showModal(); requestAnimationFrame(() => input.focus()); });
  document.querySelector(".dialog-close")?.addEventListener("click", () => dialog.close());
  dialog?.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
  input?.addEventListener("input", () => {
    const q = normalize(input.value.trim());
    results.innerHTML = "";
    if (q.length < 2) { status.hidden = false; status.textContent = "Escribe al menos dos caracteres."; return; }
    const found = searchIndex.filter(item => normalize(item.text).includes(q)).slice(0, 10);
    status.hidden = found.length > 0;
    status.textContent = found.length ? "" : "No se encontraron coincidencias en los tres artículos.";
    results.innerHTML = found.map(item => `<li><a href="${item.href}"><strong>${item.title}</strong><span>${item.description}</span></a></li>`).join("");
  });

  // Filtros accesibles de conceptos.
  document.querySelectorAll("[data-concept-filter]").forEach(button => button.addEventListener("click", () => {
    const value = button.dataset.conceptFilter;
    document.querySelectorAll("[data-concept-filter]").forEach(b => b.setAttribute("aria-pressed", String(b === button)));
    document.querySelectorAll("[data-category]").forEach(card => { card.hidden = value !== "all" && card.dataset.category !== value; });
    const live = document.querySelector("[data-filter-live]");
    if (live) live.textContent = value === "all" ? "Se muestran todos los conceptos" : `Filtro ${value} aplicado`;
  }));

  // Revelado discreto y respetuoso con prefers-reduced-motion.
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("in-view"); observer.unobserve(entry.target); }
    }), { threshold: .08 });
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
  } else document.querySelectorAll(".reveal").forEach(el => el.classList.add("in-view"));

  // Resalta la sección actual en el índice del artículo.
  if (document.querySelector(".toc") && "IntersectionObserver" in window) {
    const links = [...document.querySelectorAll(".toc a")];
    const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => link.removeAttribute("aria-current"));
      document.querySelector(`.toc a[href="#${entry.target.id}"]`)?.setAttribute("aria-current", "true");
    }), { rootMargin: "-25% 0px -65%" });
    document.querySelectorAll(".article-body section[id]").forEach(section => sectionObserver.observe(section));
  }

  const topButton = document.querySelector(".back-to-top");
  addEventListener("scroll", () => topButton?.classList.toggle("visible", scrollY > 700), { passive: true });
  topButton?.addEventListener("click", () => scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));

  function normalize(value) { return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }
  function slug(value) { return normalize(value).replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""); }
})();
