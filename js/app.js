(function () {
  "use strict";

  var SITE = window.SITE || {};
  var PROJECTS = window.PROJECTS || [];

  // Tiny helper to build elements safely (no innerHTML).
  function h(tag, attrs) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === "class") node.className = v;
        else if (k === "text") node.textContent = v;
        else node.setAttribute(k, v);
      });
    }
    function add(c) {
      if (c === null || c === undefined || c === false) return;
      if (Array.isArray(c)) { c.forEach(add); return; }
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    }
    for (var i = 2; i < arguments.length; i++) add(arguments[i]);
    return node;
  }

  function chips(list) {
    return h("div", { class: "chips" }, (list || []).map(function (s) {
      return h("span", { class: "chip", text: s });
    }));
  }

  function pretty(url) {
    return String(url).replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");
  }

  function projectHref(p) {
    return "project.html?p=" + encodeURIComponent(p.slug);
  }

  // ---------- Home: project cards ----------
  function renderProjectList() {
    var box = document.getElementById("project-list");
    if (!box) return;
    PROJECTS.forEach(function (p, i) {
      var href = projectHref(p);
      box.appendChild(
        h("article", { class: "project" + (i % 2 ? " project-flip" : "") },
          h("a", { class: "project-media", href: href, "aria-label": "View case study: " + p.title },
            h("img", { src: p.cover, alt: "", loading: "lazy" })),
          h("div", { class: "project-body" },
            h("p", { class: "kicker", text: p.tagline || p.status }),
            h("h3", null, h("a", { href: href, text: p.title })),
            h("p", { class: "muted", text: p.summary }),
            p.highlights && p.highlights.length && h("ul", { class: "ticks" },
              p.highlights.map(function (t) { return h("li", { text: t }); })),
            h("p", { class: "stack-line", text: (p.stack || []).join(", ") }),
            h("div", { class: "btn-row" },
              h("a", { class: "btn btn-primary", href: href, text: "View case study" }),
              p.liveUrl && h("a", { class: "btn btn-ghost", href: p.liveUrl, target: "_blank", rel: "noopener", text: "Live demo ↗" })
            ),
            p.status && h("p", { class: "fine", text: p.status })
          )
        )
      );
    });
  }

  // ---------- Contact ----------
  function renderContact() {
    var box = document.getElementById("contact-list");
    if (!box) return;
    var c = SITE.contact || {};
    var items = [];
    if (c.email) items.push(["Email", c.email, "mailto:" + c.email, false]);
    if (c.facebook) items.push(["Facebook / Messenger", pretty(c.facebook), c.facebook, true]);
    if (c.phone) items.push(["Mobile / Viber", c.phone, "tel:" + String(c.phone).replace(/[^\d+]/g, ""), false]);
    if (c.github) items.push(["GitHub", pretty(c.github), c.github, true]);

    items.forEach(function (it) {
      box.appendChild(
        h("div", { class: "contact-item" },
          h("div", { class: "k", text: it[0] }),
          h("a", { class: "v", href: it[2], target: it[3] ? "_blank" : null, rel: it[3] ? "noopener" : null, text: it[1] })
        )
      );
    });

    // Reminder shown ONLY while you preview on your own computer.
    var local = location.protocol === "file:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
    if (local && !c.email && !c.facebook && !c.phone) {
      box.appendChild(h("div", { class: "dev-note", text: "Paalala (ikaw lang ang nakakakita nito sa computer mo): ilagay ang email, Facebook at phone number mo sa js/site.js para lumabas dito." }));
    }
  }

  // ---------- Project page ----------
  function renderProjectPage() {
    var box = document.getElementById("project-detail");
    if (!box) return;
    var slug = new URLSearchParams(location.search).get("p");
    var p = PROJECTS.filter(function (x) { return x.slug === slug; })[0] || (!slug && PROJECTS[0]);

    if (!p) {
      document.title = "Project not found — " + (SITE.name || "Portfolio");
      box.appendChild(h("div", { class: "project-hero" },
        h("h1", { text: "Project not found" }),
        h("p", { class: "lead", text: "That project doesn't exist (anymore)." }),
        h("div", { class: "btn-row" }, h("a", { class: "btn btn-primary", href: "index.html#work", text: "See all projects" }))
      ));
      return;
    }

    document.title = p.title + " — " + (SITE.name || "Portfolio");

    var adminShots = (p.screens || []).filter(function (s) { return s.kind !== "phone"; });
    var phoneShots = (p.screens || []).filter(function (s) { return s.kind === "phone"; });

    box.appendChild(h("a", { class: "back", href: "index.html#work", text: "← All projects" }));

    box.appendChild(
      h("div", { class: "project-hero" },
        h("p", { class: "kicker", text: p.status }),
        h("h1", { text: p.title }),
        h("p", { class: "lead", text: p.summary }),
        h("div", { class: "btn-row" },
          p.liveUrl && h("a", { class: "btn btn-primary", href: p.liveUrl, target: "_blank", rel: "noopener", text: "Open the live demo ↗" }),
          h("a", { class: "btn btn-ghost", href: "index.html#contact", text: "Ask about a similar project" })
        )
      )
    );

    box.appendChild(
      h("div", { class: "meta" },
        h("div", null, h("span", { class: "k", text: "Role" }), h("span", { text: p.role })),
        h("div", null, h("span", { class: "k", text: "Year" }), h("span", { text: p.year })),
        h("div", null, h("span", { class: "k", text: "Built with" }), chips(p.stack))
      )
    );

    if (p.video) {
      box.appendChild(
        h("div", { style: "display:flex;flex-direction:column;gap:12px" },
          h("video", { class: "media-frame", controls: "controls", preload: "metadata", playsinline: "playsinline", poster: p.video.poster, src: p.video.src, "aria-label": p.video.caption || p.title }),
          p.video.caption && h("div", { class: "caption", text: p.video.caption })
        )
      );
    } else if (p.cover) {
      box.appendChild(h("img", { class: "media-frame", src: p.cover, alt: p.title }));
    }

    if ((p.forCustomers && p.forCustomers.length) || (p.forOwner && p.forOwner.length)) {
      box.appendChild(
        h("div", { class: "two-col" },
          p.forCustomers && p.forCustomers.length && h("div", { class: "panel" },
            h("h3", { text: p.customersTitle || "For customers" }),
            h("ul", null, p.forCustomers.map(function (t) { return h("li", { text: t }); }))),
          p.forOwner && p.forOwner.length && h("div", { class: "panel" },
            h("h3", { text: p.ownerTitle || "For the owner" }),
            h("ul", null, p.forOwner.map(function (t) { return h("li", { text: t }); })))
        )
      );
    }

    if (adminShots.length || phoneShots.length) {
      box.appendChild(
        h("div", { style: "display:flex;flex-direction:column;gap:24px" },
          h("h2", { class: "h2", text: "Screens" }),
          adminShots.length && h("div", { class: "shots" }, adminShots.map(function (s) {
            return h("figure", null,
              h("img", { src: s.src, alt: s.alt || "", loading: "lazy" }),
              s.caption && h("figcaption", { class: "caption", text: s.caption }));
          })),
          phoneShots.length && h("div", { class: "phones" }, phoneShots.map(function (s) {
            return h("figure", null,
              h("img", { src: s.src, alt: s.alt || "", loading: "lazy" }),
              s.caption && h("figcaption", { class: "caption", text: s.caption }));
          }))
        )
      );
    }

    if (p.note) box.appendChild(h("div", { class: "callout", text: p.note }));

    // Link to the next project, so visitors keep browsing.
    if (PROJECTS.length > 1) {
      var idx = PROJECTS.indexOf(p);
      var next = PROJECTS[(idx + 1) % PROJECTS.length];
      box.appendChild(
        h("a", { class: "next-project", href: projectHref(next) },
          h("span", { class: "k", text: "Next project" }),
          h("span", { class: "t", text: next.title }),
          h("span", { class: "muted", text: next.tagline || next.summary }))
      );
    }

    box.appendChild(
      h("div", { class: "cta-band" },
        h("h2", { class: "h2", text: "Need something like this?" }),
        h("p", { class: "lead", text: "Tell me about your shop and what you'd like to fix." }),
        h("a", { class: "btn btn-primary", href: "index.html#contact", text: "Get in touch" })
      )
    );
  }

  // ---------- Footer year ----------
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // ---------- Header line appears after scrolling ----------
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  renderProjectList();
  renderContact();
  renderProjectPage();
})();
