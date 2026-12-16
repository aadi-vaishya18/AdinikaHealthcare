/* ==========================================================================
   Adinika Healthcare Diagnostic — Dedicated Organ Tests Page
   ========================================================================== */

(function () {
  "use strict";

  var organs = window.ADINIKA_ORGANS || {};
  var tests = Array.isArray(window.ADINIKA_TESTS) ? window.ADINIKA_TESTS : [];

  var WHATSAPP_NUMBER = "";
  var WHATSAPP_MESSAGE = "Hi Adinika Healthcare, I have a question about diagnostic tests.";
  var waHref = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(WHATSAPP_MESSAGE);
  document.querySelectorAll("[data-whatsapp]").forEach(function (el) {
    el.setAttribute("href", waHref);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  var organIcons = {
    Heart:
      '<svg class="vital-art" viewBox="0 0 96 96" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><linearGradient id="og-heart" gradientUnits="userSpaceOnUse" x1="20" y1="8" x2="76" y2="92"><stop stop-color="#ff8fa3"/><stop offset="1" stop-color="#d4143f"/></linearGradient></defs><path d="M48 85C21 67 11 51 11 37C11 25 20 16 31 16C38 16 44 20 48 26C52 20 58 16 65 16C76 16 85 25 85 37C85 51 75 67 48 85Z" fill="url(#og-heart)"/><path d="M22 50H36L42 38L51 62L57 48H74" stroke="#fff" stroke-width="4"/></svg>',
    Blood:
      '<svg class="vital-art" viewBox="0 0 96 96" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><linearGradient id="og-blood" gradientUnits="userSpaceOnUse" x1="24" y1="8" x2="72" y2="90"><stop stop-color="#ff7b7b"/><stop offset="1" stop-color="#b80f2e"/></linearGradient></defs><path d="M48 9C48 9 21 39 21 59C21 74 33 87 48 87C63 87 75 74 75 59C75 39 48 9 48 9Z" fill="url(#og-blood)"/><circle cx="62" cy="68" r="9" fill="#fff" fill-opacity="0.9"/><path d="M62 63V73M57 68H67" stroke="#d4143f" stroke-width="3.2"/></svg>',
    Diabetes:
      '<svg class="vital-art" viewBox="0 0 96 96" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><linearGradient id="og-sugar" gradientUnits="userSpaceOnUse" x1="24" y1="8" x2="72" y2="88"><stop stop-color="#5ab0ff"/><stop offset="1" stop-color="#1a4aa6"/></linearGradient></defs><rect x="24" y="8" width="48" height="80" rx="16" fill="url(#og-sugar)"/><rect x="32" y="18" width="32" height="28" rx="8" fill="#e6f6ff"/><path d="M36 38L43 30L49 37L55 28L60 33" stroke="#0f9d6e" stroke-width="3"/><circle cx="48" cy="62" r="8" fill="#fff" fill-opacity="0.92"/></svg>',
    Hormones:
      '<svg class="vital-art" viewBox="0 0 96 96" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><linearGradient id="og-thy" gradientUnits="userSpaceOnUse" x1="20" y1="28" x2="76" y2="84"><stop stop-color="#ffc24d"/><stop offset="1" stop-color="#e0680d"/></linearGradient></defs><rect x="39" y="6" width="18" height="84" rx="9" fill="#cfe4ff"/><path d="M43 36C31 26 15 34 14 54C14 68 22 80 33 76C42 73 46 58 43 36Z" fill="url(#og-thy)"/><path d="M53 36C65 26 81 34 82 54C82 68 74 80 63 76C54 73 50 58 53 36Z" fill="url(#og-thy)"/></svg>',
    Organs:
      '<svg class="vital-art" viewBox="0 0 96 96" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><linearGradient id="og-liver" gradientUnits="userSpaceOnUse" x1="10" y1="22" x2="86" y2="76"><stop stop-color="#4fd6a2"/><stop offset="1" stop-color="#0a7a55"/></linearGradient><linearGradient id="og-kid" gradientUnits="userSpaceOnUse" x1="56" y1="52" x2="88" y2="80"><stop stop-color="#46b9d6"/><stop offset="1" stop-color="#0e6b86"/></linearGradient></defs><path d="M10 42C10 30 24 22 44 23C64 24 82 29 85 43C88 57 74 72 56 74C42 76 30 70 23 62C15 56 10 50 10 42Z" fill="url(#og-liver)"/><path d="M66 54C58 51 52 58 56 68C60 78 74 82 82 76C90 70 88 58 80 56C76 60 72 58 66 54Z" fill="url(#og-kid)"/></svg>',
    Vitamins:
      '<svg class="vital-art" viewBox="0 0 96 96" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><linearGradient id="og-va" gradientUnits="userSpaceOnUse" x1="14" y1="30" x2="44" y2="66"><stop stop-color="#5ab0ff"/><stop offset="1" stop-color="#1e56b8"/></linearGradient><linearGradient id="og-vb" gradientUnits="userSpaceOnUse" x1="44" y1="30" x2="74" y2="66"><stop stop-color="#3ddc9f"/><stop offset="1" stop-color="#0a7a55"/></linearGradient></defs><g transform="rotate(-38 44 48)"><path d="M14 48C14 38 22 30 32 30H44V66H32C22 66 14 58 14 48Z" fill="url(#og-va)"/><path d="M44 30H56C66 30 74 38 74 48C74 58 66 66 56 66H44Z" fill="url(#og-vb)"/></g><circle cx="68" cy="70" r="15" fill="#ffc24d"/></svg>'
  };

  function resolveOrganKey(raw) {
    if (!raw) return "Heart";
    var needle = String(raw).trim().toLowerCase();
    var keys = Object.keys(organs);
    for (var i = 0; i < keys.length; i += 1) {
      if (keys[i].toLowerCase() === needle) return keys[i];
    }
    return "Heart";
  }

  var params = new URLSearchParams(window.location.search);
  var activeOrgan = resolveOrganKey(params.get("organ"));

  var crumbEl = document.getElementById("organ-crumb");
  var eyebrowEl = document.getElementById("organ-eyebrow");
  var titleEl = document.getElementById("organ-title");
  var descEl = document.getElementById("organ-desc");
  var prepEl = document.getElementById("organ-prep");
  var tatEl = document.getElementById("organ-tat");
  var countEl = document.getElementById("organ-count");
  var iconEl = document.getElementById("organ-hero-icon");
  var labelEl = document.getElementById("organ-hero-label");
  var gridEl = document.getElementById("organ-tests-grid");
  var filterInput = document.getElementById("organ-filter-q");
  var filterClear = document.getElementById("organ-filter-clear");
  var tabButtons = document.querySelectorAll("[data-organ-tab]");

  function renderOrganTests(filterQuery) {
    if (!gridEl) return;
    var q = (filterQuery || "").trim().toLowerCase();
    var organTests = tests.filter(function (t) {
      if (t.category !== activeOrgan) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().indexOf(q) !== -1 ||
        t.parameters.toLowerCase().indexOf(q) !== -1 ||
        t.details.toLowerCase().indexOf(q) !== -1
      );
    });

    gridEl.innerHTML = "";

    if (!organTests.length) {
      var empty = document.createElement("div");
      empty.className = "organ-test-empty";
      empty.textContent = "No matching tests in this category. Try clearing the search filter or switching body systems above.";
      gridEl.appendChild(empty);
      return;
    }

    organTests.forEach(function (test) {
      var card = document.createElement("article");
      card.className = "organ-test-card";

      var top = document.createElement("div");
      top.className = "organ-test-top";

      var titleWrap = document.createElement("div");
      var badge = document.createElement("span");
      badge.className = "organ-test-badge";
      badge.textContent = organs[test.category] ? organs[test.category].shortLabel : test.category;

      var heading = document.createElement("h3");
      heading.className = "organ-test-name";
      heading.textContent = test.name;

      titleWrap.appendChild(badge);
      titleWrap.appendChild(heading);

      var price = document.createElement("div");
      price.className = "organ-test-price";
      price.textContent = "₹" + test.price;

      top.appendChild(titleWrap);
      top.appendChild(price);

      var desc = document.createElement("p");
      desc.className = "organ-test-desc";
      desc.textContent = test.details;

      var paramsBox = document.createElement("div");
      paramsBox.className = "organ-test-params";
      var paramsLabel = document.createElement("strong");
      paramsLabel.textContent = "Parameters included: ";
      paramsBox.appendChild(paramsLabel);
      paramsBox.appendChild(document.createTextNode(test.parameters));

      var specs = document.createElement("div");
      specs.className = "organ-test-specs";

      [
        ["Sample", test.sample],
        ["Fasting", test.fasting],
        ["Report", test.tat]
      ].forEach(function (pair) {
        var chip = document.createElement("span");
        chip.className = "organ-spec-chip";
        chip.textContent = pair[0] + ": " + pair[1];
        specs.appendChild(chip);
      });

      var foot = document.createElement("div");
      foot.className = "organ-test-foot";

      var bookLink = document.createElement("a");
      bookLink.className = "btn-pink organ-book-btn";
      bookLink.href = "index.html?bookTest=" + encodeURIComponent(test.name) + "#book";
      bookLink.textContent = "Book This Test →";

      foot.appendChild(bookLink);

      card.appendChild(top);
      card.appendChild(desc);
      card.appendChild(paramsBox);
      card.appendChild(specs);
      card.appendChild(foot);
      gridEl.appendChild(card);
    });
  }

  function applyOrgan(organKey, updateUrl) {
    activeOrgan = resolveOrganKey(organKey);
    var meta = organs[activeOrgan] || organs.Heart;

    var allInOrgan = tests.filter(function (t) {
      return t.category === activeOrgan;
    });

    document.title = meta.title + " – Adinika Healthcare Diagnostic";
    if (crumbEl) crumbEl.textContent = meta.shortLabel;
    if (eyebrowEl) {
      eyebrowEl.innerHTML = '<span class="hero-badge-dot"></span>' + meta.eyebrow;
    }
    if (titleEl) titleEl.textContent = meta.title;
    if (descEl) descEl.textContent = meta.description;
    if (prepEl) prepEl.textContent = meta.prepNote;
    if (tatEl) tatEl.textContent = meta.turnaround;
    if (countEl) countEl.textContent = allInOrgan.length + " Tests";
    if (iconEl) iconEl.innerHTML = organIcons[activeOrgan] || organIcons.Heart;
    if (labelEl) labelEl.textContent = meta.label;

    tabButtons.forEach(function (btn) {
      var active = btn.getAttribute("data-organ-tab") === activeOrgan;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    if (updateUrl && window.history && window.history.replaceState) {
      var nextUrl = "organ-tests.html?organ=" + encodeURIComponent(activeOrgan);
      window.history.replaceState(null, "", nextUrl);
    }

    renderOrganTests(filterInput ? filterInput.value : "");
  }

  tabButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (filterInput) filterInput.value = "";
      applyOrgan(btn.getAttribute("data-organ-tab"), true);
    });
  });

  if (filterInput) {
    filterInput.addEventListener("input", function () {
      renderOrganTests(filterInput.value);
    });
  }

  if (filterClear) {
    filterClear.addEventListener("click", function () {
      if (filterInput) filterInput.value = "";
      renderOrganTests("");
    });
  }

  /* Support navbar.js live search jump on this page */
  window.filterCatalogByQuery = function (query) {
    var q = (query || "").trim().toLowerCase();
    var match = tests.find(function (t) {
      return t.name.toLowerCase() === q || t.name.toLowerCase().indexOf(q) !== -1;
    });
    if (match && match.category !== activeOrgan) {
      applyOrgan(match.category, true);
    }
    if (filterInput) {
      filterInput.value = query || "";
    }
    renderOrganTests(query || "");
  };

  applyOrgan(activeOrgan, false);
})();
