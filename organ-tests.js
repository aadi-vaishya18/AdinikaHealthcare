/* ==========================================================================
   Adinika Healthcare Diagnostic — Dedicated Organ & Other Tests Page
   Uses window.ADK_ORGANS and window.ADK_OTHER from test-data.js
   ========================================================================== */

(function () {
  "use strict";

  var BASE_ORGANS = Array.isArray(window.ADK_ORGANS) ? window.ADK_ORGANS : [];
  var OTHER_TESTS = Array.isArray(window.ADK_OTHER) ? window.ADK_OTHER : [];

  /* Group non-organ-specific ADK_OTHER tests by category into an "other" view */
  var otherGroupsMap = {};
  var otherGroupOrder = [];
  OTHER_TESTS.forEach(function (t) {
    var groupTitle = t[2] || "Specialized Tests";
    if (!otherGroupsMap[groupTitle]) {
      otherGroupsMap[groupTitle] = { title: groupTitle, tests: [] };
      otherGroupOrder.push(otherGroupsMap[groupTitle]);
    }
    otherGroupsMap[groupTitle].tests.push([t[0], t[1]]);
  });

  var ORGANS = BASE_ORGANS.slice();
  if (OTHER_TESTS.length) {
    ORGANS.push({
      id: "other",
      label: "Other Tests",
      groups: otherGroupOrder,
      count: OTHER_TESTS.length
    });
  }

  /* Expose flattened catalog tuples globally for navbar.js live search */
  var searchCatalog = [];
  BASE_ORGANS.forEach(function (o) {
    o.groups.forEach(function (g) {
      g.tests.forEach(function (t) {
        searchCatalog.push([t[0], t[1] || 0, o.label, g.title]);
      });
    });
  });
  OTHER_TESTS.forEach(function (t) {
    searchCatalog.push([t[0], t[1] || 0, "Other Tests", t[2]]);
  });
  window.T = searchCatalog;

  function priceText(p) {
    return p ? "\u20b9" + p : "Ask for price";
  }

  var WHATSAPP_NUMBER = "919870969797";
  var WHATSAPP_MESSAGE = "Hi Adinika Healthcare, I have a question about diagnostic tests.";
  var waHref = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(WHATSAPP_MESSAGE);
  document.querySelectorAll("[data-whatsapp]").forEach(function (el) {
    el.setAttribute("href", waHref);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  var organMeta = {
    heart: {
      eyebrow: "Cardiac Risk & Lipid Screening",
      description: "Comprehensive lipid profiles, cardiac enzymes, ECG, 2D Echo, and vascular inflammation markers to safeguard heart health.",
      prep: "Lipid, Homocysteine & Apo tests generally need 8–10 hrs overnight fasting."
    },
    blood: {
      eyebrow: "Hematology, Anaemia & Clotting",
      description: "Complete blood counts, iron studies, hemoglobin electrophoresis, coagulation profiles, and blood group evaluations.",
      prep: "Most routine blood counts need no fasting; Iron Studies prefer morning fasting."
    },
    diabetes: {
      eyebrow: "Glycemic & Insulin Control",
      description: "Fasting/post-meal glucose, HbA1c, GTT, insulin resistance, and C-peptide tests for diabetes screening and monitoring.",
      prep: "Fasting Glucose & Fasting Insulin require 8–10 hrs overnight fasting."
    },
    hormones: {
      eyebrow: "Endocrine & Thyroid Balance",
      description: "Total and Free Thyroid panels, thyroid antibodies, cortisol, PTH, growth hormone, and endocrine evaluations.",
      prep: "Thyroid tests need no fasting; Cortisol & ACTH follow morning slot timings."
    },
    liverkidney: {
      eyebrow: "Hepatic, Renal & Electrolyte Care",
      description: "Liver enzymes, hepatitis markers, kidney filtration panels, creatinine, uric acid, electrolytes, and urine diagnostics.",
      prep: "Most liver, kidney, and urine tests can be collected without strict fasting."
    },
    vitamins: {
      eyebrow: "Micronutrients, Energy & Bone Health",
      description: "Essential Vitamin D (25-OH), Vitamin D3, Vitamin B12, and nutritional deficiency evaluations.",
      prep: "No fasting required; morning home collection slots available."
    },
    brain: {
      eyebrow: "Neurological & Autoimmune Markers",
      description: "Specialized antibody panels for neuromuscular and central nervous system evaluations.",
      prep: "Ask our lab team for specific sample handling instructions."
    },
    lungs: {
      eyebrow: "Respiratory, Sputum & TB Care",
      description: "Chest X-Ray, spirometry, AFB smears, GeneXpert/MTB cultures, and tuberculosis screening panels.",
      prep: "Early-morning sputum samples are preferred for respiratory microbiology."
    },
    digestive: {
      eyebrow: "Gastrointestinal, Pancreas & Stool Tests",
      description: "Pancreatic enzymes, H. pylori, celiac antibodies, occult blood, and comprehensive stool analysis.",
      prep: "Amylase/Lipase & stool samples need minimal prep; check with our desk."
    },
    bone: {
      eyebrow: "Calcium, Arthritis & Joint Health",
      description: "Calcium, phosphorus, rheumatoid factor, anti-CCP, HLA-B27, and joint inflammation markers.",
      prep: "No fasting required for routine arthritis and bone mineral screenings."
    },
    reproductive: {
      eyebrow: "Fertility, Pregnancy & Antenatal Panels",
      description: "AMH, FSH, LH, estradiol, testosterone, semen analysis, beta-hCG, TORCH, and antenatal screening.",
      prep: "Day-2/Day-3 cycle timings may apply for hormone panels; check with your doctor."
    },
    fever: {
      eyebrow: "Fever, Vector-Borne & Infectious Panels",
      description: "Rapid dengue, malaria, typhoid, viral serology, CRP, and infectious disease diagnostics.",
      prep: "No fasting required; same-day priority reporting for acute fever panels."
    },
    immunity: {
      eyebrow: "Autoimmune & Allergy Screening",
      description: "ANA profiles, IgE, dsDNA, food & respiratory allergy panels, and immune system evaluations.",
      prep: "No fasting required for most autoimmune and allergy blood panels."
    },
    other: {
      eyebrow: "Specialized & Multi-System Diagnostics",
      description: "Cancer markers, microbiology cultures, body fluid analysis, genetics, drug levels, and imaging investigations.",
      prep: "Preparation varies by test; our lab desk confirms instructions when scheduling."
    }
  };

  var organIcons = {
    heart:
      '<svg class="vital-art" viewBox="0 0 96 96" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><linearGradient id="og-heart" gradientUnits="userSpaceOnUse" x1="20" y1="8" x2="76" y2="92"><stop stop-color="#ff8fa3"/><stop offset="1" stop-color="#d4143f"/></linearGradient></defs><path d="M48 85C21 67 11 51 11 37C11 25 20 16 31 16C38 16 44 20 48 26C52 20 58 16 65 16C76 16 85 25 85 37C85 51 75 67 48 85Z" fill="url(#og-heart)"/><path d="M22 50H36L42 38L51 62L57 48H74" stroke="#fff" stroke-width="4"/></svg>',
    blood:
      '<svg class="vital-art" viewBox="0 0 96 96" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><linearGradient id="og-blood" gradientUnits="userSpaceOnUse" x1="24" y1="8" x2="72" y2="90"><stop stop-color="#ff7b7b"/><stop offset="1" stop-color="#b80f2e"/></linearGradient></defs><path d="M48 9C48 9 21 39 21 59C21 74 33 87 48 87C63 87 75 74 75 59C75 39 48 9 48 9Z" fill="url(#og-blood)"/><circle cx="62" cy="68" r="9" fill="#fff" fill-opacity="0.9"/><path d="M62 63V73M57 68H67" stroke="#d4143f" stroke-width="3.2"/></svg>',
    diabetes:
      '<svg class="vital-art" viewBox="0 0 96 96" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><linearGradient id="og-sugar" gradientUnits="userSpaceOnUse" x1="24" y1="8" x2="72" y2="88"><stop stop-color="#5ab0ff"/><stop offset="1" stop-color="#1a4aa6"/></linearGradient></defs><rect x="24" y="8" width="48" height="80" rx="16" fill="url(#og-sugar)"/><rect x="32" y="18" width="32" height="28" rx="8" fill="#e6f6ff"/><path d="M36 38L43 30L49 37L55 28L60 33" stroke="#0f9d6e" stroke-width="3"/><circle cx="48" cy="62" r="8" fill="#fff" fill-opacity="0.92"/></svg>',
    hormones:
      '<svg class="vital-art" viewBox="0 0 96 96" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><linearGradient id="og-thy" gradientUnits="userSpaceOnUse" x1="20" y1="28" x2="76" y2="84"><stop stop-color="#ffc24d"/><stop offset="1" stop-color="#e0680d"/></linearGradient></defs><rect x="39" y="6" width="18" height="84" rx="9" fill="#cfe4ff"/><path d="M43 36C31 26 15 34 14 54C14 68 22 80 33 76C42 73 46 58 43 36Z" fill="url(#og-thy)"/><path d="M53 36C65 26 81 34 82 54C82 68 74 80 63 76C54 73 50 58 53 36Z" fill="url(#og-thy)"/></svg>',
    liverkidney:
      '<svg class="vital-art" viewBox="0 0 96 96" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><linearGradient id="og-liver" gradientUnits="userSpaceOnUse" x1="10" y1="22" x2="86" y2="76"><stop stop-color="#4fd6a2"/><stop offset="1" stop-color="#0a7a55"/></linearGradient><linearGradient id="og-kid" gradientUnits="userSpaceOnUse" x1="56" y1="52" x2="88" y2="80"><stop stop-color="#46b9d6"/><stop offset="1" stop-color="#0e6b86"/></linearGradient></defs><path d="M10 42C10 30 24 22 44 23C64 24 82 29 85 43C88 57 74 72 56 74C42 76 30 70 23 62C15 56 10 50 10 42Z" fill="url(#og-liver)"/><path d="M66 54C58 51 52 58 56 68C60 78 74 82 82 76C90 70 88 58 80 56C76 60 72 58 66 54Z" fill="url(#og-kid)"/></svg>',
    vitamins:
      '<svg class="vital-art" viewBox="0 0 96 96" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><linearGradient id="og-va" gradientUnits="userSpaceOnUse" x1="14" y1="30" x2="44" y2="66"><stop stop-color="#5ab0ff"/><stop offset="1" stop-color="#1e56b8"/></linearGradient><linearGradient id="og-vb" gradientUnits="userSpaceOnUse" x1="44" y1="30" x2="74" y2="66"><stop stop-color="#3ddc9f"/><stop offset="1" stop-color="#0a7a55"/></linearGradient></defs><g transform="rotate(-38 44 48)"><path d="M14 48C14 38 22 30 32 30H44V66H32C22 66 14 58 14 48Z" fill="url(#og-va)"/><path d="M44 30H56C66 30 74 38 74 48C74 58 66 66 56 66H44Z" fill="url(#og-vb)"/></g><circle cx="68" cy="70" r="15" fill="#ffc24d"/></svg>',
    brain:
      '<svg class="vital-art" viewBox="0 0 96 96" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><linearGradient id="og-brain" gradientUnits="userSpaceOnUse" x1="14" y1="12" x2="82" y2="84"><stop stop-color="#ff9ec4"/><stop offset="1" stop-color="#c2336f"/></linearGradient></defs><path d="M48 14C40 10 28 14 25 24C15 25 10 36 14 45C10 54 16 66 27 67C30 77 42 82 48 74C54 82 66 77 69 67C80 66 86 54 82 45C86 36 81 25 71 24C68 14 56 10 48 14Z" fill="url(#og-brain)"/><path d="M48 16V72" stroke="#fff" stroke-opacity=".55" stroke-width="3"/></svg>',
    lungs:
      '<svg class="vital-art" viewBox="0 0 96 96" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><linearGradient id="og-lung" gradientUnits="userSpaceOnUse" x1="14" y1="12" x2="82" y2="84"><stop stop-color="#7fd3ff"/><stop offset="1" stop-color="#1f6fb8"/></linearGradient></defs><rect x="45" y="8" width="6" height="36" rx="3" fill="#cfe4ff"/><path d="M45 42C40 48 34 43 29 46C17 52 11 68 13 79C15 88 28 88 36 82C45 75 46 60 45 42Z" fill="url(#og-lung)"/><path d="M51 42C56 48 62 43 67 46C79 52 85 68 83 79C81 88 68 88 60 82C51 75 50 60 51 42Z" fill="url(#og-lung)"/></svg>',
    digestive:
      '<svg class="vital-art" viewBox="0 0 96 96" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><linearGradient id="og-gut" gradientUnits="userSpaceOnUse" x1="14" y1="12" x2="82" y2="84"><stop stop-color="#ffc08a"/><stop offset="1" stop-color="#d9622b"/></linearGradient></defs><rect x="33" y="4" width="11" height="22" rx="5.5" fill="#ffd9b8"/><path d="M38 12C38 22 42 26 54 28C70 31 82 40 82 55C82 72 68 86 50 86C32 86 18 74 18 60C18 50 24 45 31 43C38 41 41 34 38 12Z" fill="url(#og-gut)"/></svg>',
    bone:
      '<svg class="vital-art" viewBox="0 0 96 96" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><linearGradient id="og-bone" gradientUnits="userSpaceOnUse" x1="14" y1="12" x2="82" y2="84"><stop stop-color="#f6d9a8"/><stop offset="1" stop-color="#c98a2b"/></linearGradient></defs><g transform="rotate(-40 48 48)"><rect x="20" y="40" width="56" height="16" rx="8" fill="url(#og-bone)"/><circle cx="20" cy="39" r="9" fill="url(#og-bone)"/><circle cx="20" cy="57" r="9" fill="url(#og-bone)"/><circle cx="76" cy="39" r="9" fill="url(#og-bone)"/><circle cx="76" cy="57" r="9" fill="url(#og-bone)"/></g></svg>',
    reproductive:
      '<svg class="vital-art" viewBox="0 0 96 96" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><linearGradient id="og-repro" gradientUnits="userSpaceOnUse" x1="14" y1="12" x2="82" y2="84"><stop stop-color="#ff9ad5"/><stop offset="1" stop-color="#b5179e"/></linearGradient></defs><circle cx="48" cy="36" r="19" stroke="url(#og-repro)" stroke-width="9"/><path d="M48 55V86M35 72H61" stroke="url(#og-repro)" stroke-width="9"/></svg>',
    fever:
      '<svg class="vital-art" viewBox="0 0 96 96" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><linearGradient id="og-fever" gradientUnits="userSpaceOnUse" x1="14" y1="12" x2="82" y2="84"><stop stop-color="#ff8a65"/><stop offset="1" stop-color="#c0392b"/></linearGradient></defs><rect x="38" y="8" width="20" height="62" rx="10" fill="#e8f3ff" stroke="#9cc3ee" stroke-width="2"/><rect x="45" y="24" width="6" height="48" rx="3" fill="url(#og-fever)"/><circle cx="48" cy="72" r="15" fill="url(#og-fever)"/></svg>',
    immunity:
      '<svg class="vital-art" viewBox="0 0 96 96" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><linearGradient id="og-imm" gradientUnits="userSpaceOnUse" x1="14" y1="12" x2="82" y2="84"><stop stop-color="#6ee7b7"/><stop offset="1" stop-color="#0f766e"/></linearGradient></defs><path d="M48 8L82 20V46C82 68 66 82 48 90C30 82 14 68 14 46V20Z" fill="url(#og-imm)"/><path d="M32 48L44 60L66 36" stroke="#fff" stroke-width="6"/></svg>',
    other:
      '<svg class="vital-art" viewBox="0 0 96 96" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><linearGradient id="og-other" gradientUnits="userSpaceOnUse" x1="16" y1="12" x2="80" y2="86"><stop stop-color="#60a5fa"/><stop offset="1" stop-color="#1e56b8"/></linearGradient></defs><path d="M36 14H60M40 14V35L21 67C18 73 22 82 30 82H66C74 82 78 73 75 67L56 35V14" fill="url(#og-other)"/><path d="M27 62C34 57 44 63 52 59C58 56 64 57 69 62L73 70C74 74 71 78 66 78H30C25 78 22 74 24 70Z" fill="#34d399" fill-opacity="0.88"/></svg>'
  };

  function organById(id) {
    for (var i = 0; i < ORGANS.length; i += 1) {
      if (ORGANS[i].id === id) return ORGANS[i];
    }
    return ORGANS[0] || null;
  }

  var ORGAN_TO_PATH = {
    heart: "/services=heart",
    blood: "/services=blood",
    diabetes: "/services=diabetes",
    hormones: "/services=hormones",
    liverkidney: "/services=liver-kidney",
    vitamins: "/services=vitamins",
    brain: "/services=brain",
    lungs: "/services=lungs",
    digestive: "/services=digestive",
    bone: "/services=bone",
    reproductive: "/services=reproductive",
    fever: "/services=fever",
    immunity: "/services=immunity",
    other: "/services=other-tests"
  };

  var useHtmlFallback =
    window.location.protocol === "file:" ||
    /^(localhost|127\.0\.0\.1|0\.0\.0\.0)$/i.test(window.location.hostname) ||
    /\.html$/i.test(window.location.pathname);

  function organRoute(id, query) {
    var base = useHtmlFallback
      ? "organ-tests.html?organ=" + encodeURIComponent(id)
      : (ORGAN_TO_PATH[id] || "/tests");
    if (query) {
      base += (base.indexOf("?") === -1 ? "?" : "&") + "q=" + encodeURIComponent(query);
    }
    return base;
  }

  function resolveOrganId(raw) {
    if (!raw) return ORGANS[0] ? ORGANS[0].id : "heart";
    var needle = String(raw).trim().toLowerCase().replace(/^\/+|\/+$/g, "");
    if (needle.indexOf("services=") === 0) {
      needle = needle.slice("services=".length);
    }
    if (needle === "all" || needle === "tests" || needle === "organ-tests" || needle === "organ-tests.html") {
      return ORGANS[0] ? ORGANS[0].id : "heart";
    }
    if (needle === "organs" || needle === "liver-kidney" || needle === "liverkidney") needle = "liverkidney";
    if (needle === "other tests" || needle === "other-tests") needle = "other";
    for (var i = 0; i < ORGANS.length; i += 1) {
      if (ORGANS[i].id.toLowerCase() === needle) return ORGANS[i].id;
    }
    return ORGANS[0] ? ORGANS[0].id : "heart";
  }

  var params = new URLSearchParams(window.location.search);
  var pathSlug = (window.location.pathname || "").replace(/^\/+|\/+$/g, "");
  var organSource = params.get("organ") || pathSlug;
  var activeOrganId = resolveOrganId(organSource);
  var initialQuery = params.get("q") || "";

  var crumbEl = document.getElementById("organ-crumb");
  var eyebrowEl = document.getElementById("organ-eyebrow");
  var titleEl = document.getElementById("organ-title");
  var descEl = document.getElementById("organ-desc");
  var prepEl = document.getElementById("organ-prep");
  var tatEl = document.getElementById("organ-tat");
  var countEl = document.getElementById("organ-count");
  var iconEl = document.getElementById("organ-hero-icon");
  var labelEl = document.getElementById("organ-hero-label");
  var tabsEl = document.getElementById("organ-tabs");
  var containerEl = document.getElementById("organ-tests-container");
  var filterInput = document.getElementById("organ-filter-q");
  var filterClear = document.getElementById("organ-filter-clear");

  function buildTabs() {
    if (!tabsEl) return;
    tabsEl.innerHTML = "";
    ORGANS.forEach(function (o) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "organ-tab";
      btn.setAttribute("data-organ-tab", o.id);
      btn.setAttribute("role", "tab");
      btn.textContent = o.label;
      btn.addEventListener("click", function () {
        if (filterInput) filterInput.value = "";
        applyOrgan(o.id, true);
      });
      tabsEl.appendChild(btn);
    });
  }

  function renderOrganTests(organ, filterQuery) {
    if (!containerEl || !organ) return;
    var q = (filterQuery || "").trim().toLowerCase();
    containerEl.innerHTML = "";

    var totalShown = 0;

    organ.groups.forEach(function (group) {
      var matching = group.tests.filter(function (t) {
        return !q || t[0].toLowerCase().indexOf(q) !== -1 || group.title.toLowerCase().indexOf(q) !== -1;
      });
      if (!matching.length) return;
      totalShown += matching.length;

      var section = document.createElement("section");
      section.className = "organ-group-section";

      var heading = document.createElement("h3");
      heading.className = "organ-group-title";
      heading.textContent = group.title;

      var countBadge = document.createElement("span");
      countBadge.textContent = matching.length + (matching.length === 1 ? " test" : " tests");
      heading.appendChild(countBadge);

      var grid = document.createElement("div");
      grid.className = "organ-tests-grid";

      matching.forEach(function (t) {
        var card = document.createElement("article");
        card.className = "organ-test-card";

        var metaInfo = window.ADK_TEST_META
          ? window.ADK_TEST_META.getDetails(t[0], t[1], organ.id, organ.label, group.title)
          : null;

        var top = document.createElement("div");
        top.className = "organ-test-top";

        var testTitle = document.createElement("h4");
        testTitle.className = "organ-test-name";
        testTitle.textContent = t[0];

        var price = document.createElement("div");
        price.className = t[1] ? "organ-test-price" : "organ-test-price organ-test-price--ask";
        price.textContent = priceText(t[1]);

        top.appendChild(testTitle);
        top.appendChild(price);

        var specs = document.createElement("div");
        specs.className = "organ-test-specs";
        if (metaInfo) {
          var sSpecimen = document.createElement("span");
          sSpecimen.textContent = metaInfo.specimen;
          var sFasting = document.createElement("span");
          sFasting.textContent = metaInfo.fasting;
          var sTat = document.createElement("span");
          sTat.textContent = metaInfo.reportTime;
          specs.appendChild(sSpecimen);
          specs.appendChild(sFasting);
          specs.appendChild(sTat);
        }

        var foot = document.createElement("div");
        foot.className = "organ-test-foot";

        var viewLink = document.createElement("a");
        viewLink.className = "organ-view-btn";
        viewLink.href = window.ADK_TEST_META
          ? window.ADK_TEST_META.getTestUrl(t[0], useHtmlFallback)
          : (useHtmlFallback ? "test-details.html?test=" : "/test-details?test=") + encodeURIComponent(t[0]);
        viewLink.textContent = "View Details";

        var addBtn = document.createElement("button");
        addBtn.type = "button";
        addBtn.className = "organ-add-btn";
        addBtn.setAttribute("data-add-cart", t[0]);
        addBtn.setAttribute("data-add-price", String(t[1] || 0));
        addBtn.setAttribute("data-add-label", "+ Add to Cart");
        if (window.AdinikaCart && window.AdinikaCart.has(t[0])) {
          addBtn.classList.add("is-added");
          addBtn.setAttribute("aria-pressed", "true");
          addBtn.textContent = "\u2713 Added";
        } else {
          addBtn.setAttribute("aria-pressed", "false");
          addBtn.textContent = "+ Add to Cart";
        }

        foot.appendChild(viewLink);
        foot.appendChild(addBtn);

        card.appendChild(top);
        card.appendChild(specs);
        card.appendChild(foot);
        grid.appendChild(card);
      });

      section.appendChild(heading);
      section.appendChild(grid);
      containerEl.appendChild(section);
    });

    if (!totalShown) {
      var empty = document.createElement("div");
      empty.className = "organ-test-empty";
      empty.textContent = "No matching tests in this category. Try clearing the search filter or switching categories above.";
      containerEl.appendChild(empty);
    }

    if (countEl) {
      countEl.textContent = totalShown + (totalShown === 1 ? " Test" : " Tests");
    }
  }

  function applyOrgan(organId, updateUrl) {
    activeOrganId = resolveOrganId(organId);
    var organ = organById(activeOrganId);
    if (!organ) return;

    var meta = organMeta[organ.id] || {
      eyebrow: "Diagnostic Panel",
      description: "Explore laboratory tests and profiles for " + organ.label + ".",
      prep: "Ask our team for fasting instructions when booking."
    };

    var seoSlug = organ.id === "liverkidney" ? "liver-kidney" : organ.id === "other" ? "other-tests" : organ.id;
    var seoTitle = (organ.id === "other" ? "Other & Specialized Tests" : organ.label + " Tests") + " in Bhayandar East | Adinika Healthcare Diagnostic";
    var seoDesc = meta.description + " Prices, preparation details and home sample collection at Adinika Healthcare Diagnostic, Bhayandar East.";
    var seoUrl = "https://adinikahealthcare.vercel.app/services=" + seoSlug;
    document.title = seoTitle;
    [["meta[name='description']", seoDesc], ["meta[property='og:title']", seoTitle], ["meta[name='twitter:title']", seoTitle], ["meta[property='og:description']", seoDesc], ["meta[name='twitter:description']", seoDesc]].forEach(function (pair) {
      var el = document.querySelector(pair[0]);
      if (el) el.setAttribute("content", pair[1]);
    });
    var canonicalEl = document.querySelector("link[rel='canonical']");
    if (canonicalEl) canonicalEl.setAttribute("href", seoUrl);
    var ogUrlEl = document.querySelector("meta[property='og:url']");
    if (ogUrlEl) ogUrlEl.setAttribute("content", seoUrl);
    if (crumbEl) crumbEl.textContent = organ.label;
    if (eyebrowEl) {
      eyebrowEl.innerHTML = '<span class="hero-badge-dot"></span>' + meta.eyebrow;
    }
    if (titleEl) titleEl.textContent = organ.id === "other" ? "Other & Specialized Tests" : organ.label + " Tests & Profiles";
    if (descEl) descEl.textContent = meta.description;
    if (prepEl) prepEl.textContent = meta.prep;
    if (tatEl) tatEl.textContent = "Same Day to 24 hrs";
    if (iconEl) iconEl.innerHTML = organIcons[organ.id] || organIcons.heart;
    if (labelEl) labelEl.textContent = organ.label;

    document.querySelectorAll("[data-organ-tab]").forEach(function (btn) {
      var active = btn.getAttribute("data-organ-tab") === organ.id;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    if (updateUrl && window.history && window.history.replaceState) {
      var qVal = filterInput ? filterInput.value.trim() : "";
      window.history.replaceState(null, "", organRoute(organ.id, qVal));
    }

    renderOrganTests(organ, filterInput ? filterInput.value : "");
  }

  if (filterInput) {
    if (initialQuery) filterInput.value = initialQuery;
    filterInput.addEventListener("input", function () {
      var organ = organById(activeOrganId);
      if (organ) renderOrganTests(organ, filterInput.value);
    });
  }

  if (filterClear) {
    filterClear.addEventListener("click", function () {
      if (filterInput) filterInput.value = "";
      var organ = organById(activeOrganId);
      if (organ) renderOrganTests(organ, "");
    });
  }

  /* Support navbar.js live search jump on this page */
  window.filterCatalogByQuery = function (query) {
    var q = (query || "").trim().toLowerCase();
    var targetId = null;

    for (var i = 0; i < BASE_ORGANS.length; i += 1) {
      var o = BASE_ORGANS[i];
      for (var g = 0; g < o.groups.length; g += 1) {
        if (o.groups[g].tests.some(function (t) { return t[0].toLowerCase() === q || t[0].toLowerCase().indexOf(q) !== -1; })) {
          targetId = o.id;
          break;
        }
      }
      if (targetId) break;
    }

    if (!targetId && OTHER_TESTS.some(function (t) { return t[0].toLowerCase() === q || t[0].toLowerCase().indexOf(q) !== -1; })) {
      targetId = "other";
    }

    if (filterInput) {
      filterInput.value = query || "";
    }
    if (targetId && targetId !== activeOrganId) {
      applyOrgan(targetId, true);
    } else {
      var organ = organById(activeOrganId);
      if (organ) renderOrganTests(organ, query || "");
    }
  };

  buildTabs();
  applyOrgan(activeOrganId, false);
})();
