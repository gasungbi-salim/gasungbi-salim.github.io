(function () {
  "use strict";

  var data = window.PAGE_DATA;
  var listEl = document.getElementById("list");
  var emptyEl = document.getElementById("empty");
  var countEl = document.getElementById("count");
  var searchEl = document.getElementById("q");
  var formEl = document.getElementById("search-form");
  var clearEl = document.getElementById("clear");
  var channelSection = document.getElementById("channel-section");
  var channelEl = document.getElementById("channels");

  var ICONS = {
    youtube:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="3.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10.2 9.2v5.6l5-2.8-5-2.8z" fill="currentColor"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor"/></svg>',
    threads:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.1" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M15.1 11.8V8.4a6.2 6.2 0 1 0 .4 8.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M15.2 8.2c1 .7 1.7 1.8 1.8 3.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    link:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13.2a4.6 4.6 0 0 0 6.6.1l1.5-1.5a4.6 4.6 0 0 0-6.5-6.5L10.2 6.7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M14 10.8a4.6 4.6 0 0 0-6.6-.1L5.9 12.2a4.6 4.6 0 0 0 6.5 6.5l1.4-1.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  };

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function safeUrl(url) {
    var value = String(url == null ? "" : url).trim();
    if (value === "#") return "#";
    try {
      var parsed = new URL(value);
      if (parsed.protocol === "http:" || parsed.protocol === "https:") return value;
    } catch (error) {
      return "#";
    }
    return "#";
  }

  function safeImg(src) {
    var value = String(src == null ? "" : src).trim();
    if (!value || value.indexOf("..") !== -1 || /[\u0000-\u001f"'<>\\]/.test(value)) return "";
    if (/^assets\/[^?#]+\.(png|jpe?g|gif|webp|svg)$/i.test(value)) return value;
    try {
      var parsed = new URL(value);
      if (parsed.protocol === "https:") return value;
    } catch (error) {
      return "";
    }
    return "";
  }

  function normalize(items) {
    var seen = Object.create(null);
    var out = [];
    (items || []).forEach(function (item) {
      var n = Number(item && item.n);
      if (!item || !Number.isInteger(n) || n < 1 || n > 9999 || seen[n]) return;
      if (!String(item.name || "").trim()) return;
      seen[n] = true;
      out.push({
        n: n,
        name: String(item.name).trim(),
        note: String(item.note || "").trim(),
        url: safeUrl(item.url),
        image: safeImg(item.image),
        blog: String(item.type || "").trim().toLowerCase() === "blog",
      });
    });
    out.sort(function (a, b) { return b.n - a.n; });
    return out;
  }

  function fold(value) {
    return String(value || "").toLowerCase().replace(/\s+/g, "");
  }

  function matches(item, raw) {
    var query = String(raw || "").trim().toLowerCase();
    if (!query) return true;
    var exact = query.match(/^(\d+)\s*번$/);
    if (exact) return item.n === Number(exact[1]);
    if (/^\d+$/.test(query)) return String(item.n) === query || fold(item.name).indexOf(query) !== -1;
    return fold(item.name).indexOf(fold(query)) !== -1;
  }

  function currentNumber() {
    var match = /^#(\d+)$/.exec(location.hash || "");
    return match ? Number(match[1]) : null;
  }

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  var products = data ? normalize(data.products) : [];

  function paint() {
    var query = searchEl.value;
    var current = currentNumber();
    var shown = products.filter(function (item) { return matches(item, query); });

    listEl.replaceChildren();
    shown.forEach(function (item) {
      var li = el("li");
      var link = document.createElement("a");
      var digits = String(item.n).length;
      var badge = el("span", "num", String(item.n));
      var text = el("span", "text");
      var arrow = el("span", "arrow", "›");

      link.className = "card" + (item.n === current ? " is-current" : "");
      link.id = String(item.n);
      link.href = item.url;
      link.target = "_blank";
      link.rel = item.blog ? "noopener" : "sponsored noopener";
      if (item.blog) link.classList.add("is-blog");
      if (item.n === current) link.setAttribute("aria-current", "true");

      badge.dataset.digits = String(Math.min(digits, 4));

      var media = el("span", item.image ? "media" : "media is-empty");
      if (item.image) {
        var img = document.createElement("img");
        img.className = "thumb";
        img.src = item.image;
        img.alt = "";
        img.width = 88;
        img.height = 88;
        img.loading = "lazy";
        img.decoding = "async";
        img.addEventListener("error", function () {
          img.remove();
          media.classList.add("is-empty");
        });
        media.appendChild(img);
      }
      media.appendChild(badge);
      link.appendChild(media);

      text.appendChild(el("span", "title", item.name));
      if (item.note) text.appendChild(el("span", "note", item.note));
      link.appendChild(text);

      arrow.setAttribute("aria-hidden", "true");
      link.appendChild(arrow);
      li.appendChild(link);
      listEl.appendChild(li);
    });

    emptyEl.hidden = shown.length !== 0;
    countEl.textContent = shown.length + "개";
    clearEl.hidden = query.trim() === "";
  }

  function revealCurrent(shouldScroll) {
    var n = currentNumber();
    if (n == null) return;
    var target = document.getElementById(String(n));
    if (!target && searchEl.value.trim()) {
      searchEl.value = "";
      paint();
      target = document.getElementById(String(n));
    }
    if (!target || !shouldScroll) return;
    target.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "center",
    });
  }

  function renderChannels() {
    var channels = data && Array.isArray(data.channels) ? data.channels : [];
    var visible = [];

    channels.forEach(function (item) {
      var name = String((item && item.name) || "").trim();
      if (!name) return;
      visible.push({
        id: String((item && item.id) || "").trim().toLowerCase(),
        name: name,
        note: String((item && item.note) || "").trim(),
        url: safeUrl(item && item.url),
      });
    });

    channelSection.hidden = visible.length === 0;
    channelEl.replaceChildren();

    visible.forEach(function (item) {
      var li = el("li");
      var link = document.createElement("a");
      var icon = el("span", "icon");
      var text = el("span", "text");
      var arrow = el("span", "arrow", "›");

      link.className = "card";
      link.href = item.url;
      if (item.url !== "#") {
        link.target = "_blank";
        link.rel = "noopener";
      }

      icon.innerHTML = ICONS[item.id] || ICONS.link;
      link.appendChild(icon);
      text.appendChild(el("span", "title", item.name));
      if (item.note) text.appendChild(el("span", "note", item.note));
      link.appendChild(text);
      arrow.setAttribute("aria-hidden", "true");
      link.appendChild(arrow);
      li.appendChild(link);
      channelEl.appendChild(li);
    });
  }

  if (!data) {
    emptyEl.hidden = false;
    emptyEl.textContent = "data.js를 찾지 못했습니다.";
    countEl.textContent = "0개";
    channelSection.hidden = true;
    return;
  }

  formEl.addEventListener("submit", function (event) {
    event.preventDefault();
  });

  searchEl.addEventListener("input", function () {
    paint();
  });

  clearEl.addEventListener("click", function () {
    searchEl.value = "";
    paint();
    searchEl.focus();
  });

  window.addEventListener("hashchange", function () {
    var n = currentNumber();
    if (n != null && searchEl.value.trim() && !products.some(function (item) {
      return item.n === n && matches(item, searchEl.value);
    })) {
      searchEl.value = "";
    }
    paint();
    revealCurrent(true);
  });

  renderChannels();
  paint();
  revealCurrent(true);
})();
