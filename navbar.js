/* ==========================================================================
   Adinika Healthcare Diagnostic — Header & Navigation Behavior
   Handles accessible slide-out drawer, active link indicator,
   animated typewriter search placeholder, and live search listbox.
   ========================================================================== */

(function () {
  "use strict";

  var drawer = document.getElementById("ah-drawer");
  var backdrop = document.getElementById("ah-drawer-backdrop");
  var closeBtn = document.getElementById("ah-drawer-close");
  var toggleButtons = document.querySelectorAll("[data-ah-drawer-toggle]");
  var navLinks = document.querySelectorAll("[data-ah-nav-link]");
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  var lastTrigger = null;
  var closeTimer = null;

  /* ------------------------------------------------------------------------
     1. Slide-out Drawer (Mobile & Portrait Tablet)
     ------------------------------------------------------------------------ */
  function setExpanded(isOpen) {
    toggleButtons.forEach(function (btn) {
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  function getFocusableInDrawer() {
    if (!drawer) return [];
    return Array.prototype.slice.call(
      drawer.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    );
  }

  function openDrawer(triggerEl) {
    if (!drawer || !backdrop) return;
    clearTimeout(closeTimer);
    lastTrigger = triggerEl || document.activeElement;

    drawer.hidden = false;
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    setExpanded(true);

    if (reducedMotion.matches) {
      drawer.classList.add("is-open");
      backdrop.classList.add("is-open");
    } else {
      requestAnimationFrame(function () {
        drawer.classList.add("is-open");
        backdrop.classList.add("is-open");
      });
    }

    if (closeBtn) {
      closeBtn.focus();
    }
  }

  function closeDrawer(restoreFocus) {
    if (!drawer || !backdrop || drawer.hidden) return;
    drawer.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    document.body.style.overflow = "";
    setExpanded(false);

    function finalizeClose() {
      drawer.hidden = true;
      backdrop.hidden = true;
      if (restoreFocus && lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    if (reducedMotion.matches) {
      finalizeClose();
    } else {
      closeTimer = setTimeout(finalizeClose, 240);
    }
  }

  toggleButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var isOpen = drawer && !drawer.hidden && drawer.classList.contains("is-open");
      if (isOpen) {
        closeDrawer(true);
      } else {
        openDrawer(btn);
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      closeDrawer(true);
    });
  }

  if (backdrop) {
    backdrop.addEventListener("click", function () {
      closeDrawer(true);
    });
  }

  if (drawer) {
    drawer.querySelectorAll("a[href]").forEach(function (link) {
      link.addEventListener("click", function () {
        closeDrawer(false);
      });
    });

    drawer.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeDrawer(true);
        return;
      }

      if (e.key === "Tab") {
        var focusables = getFocusableInDrawer();
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  window.addEventListener("resize", function () {
    if (window.innerWidth >= 1024 && drawer && !drawer.hidden) {
      closeDrawer(false);
    }
  });

  /* ------------------------------------------------------------------------
     2. Active Navigation Link Indicator + Clean URL Section Routing
     ------------------------------------------------------------------------ */
  var ROUTE_TO_SECTION = {
    "/": "top",
    "/home": "top",
    "/services": "tests",
    "/packages": "packages",
    "/home-collection": "how",
    "/why-adinika": "why",
    "/doctors": "doctors",
    "/reviews": "reviews-heading",
    "/faq": "faq",
    "/prescription": "prescription",
    "/contact": "contact"
  };

  var HASH_TO_ROUTE = {
    "#top": "/",
    "#tests": "/services",
    "#packages": "/packages",
    "#how": "/home-collection",
    "#why": "/why-adinika",
    "#doctors": "/doctors",
    "#reviews-heading": "/reviews",
    "#faq": "/faq",
    "#prescription": "/prescription",
    "#contact": "/contact"
  };

  var isHomePage = !!document.getElementById("tests") && !!document.getElementById("packages");

  function normalizePath(path) {
    if (!path) return "/";
    var clean = path.toLowerCase().replace(/\/+$/, "");
    return clean || "/";
  }

  function setActiveLink(targetHref) {
    if (!targetHref) return;
    var normTarget = normalizePath(HASH_TO_ROUTE[targetHref] || targetHref);
    navLinks.forEach(function (link) {
      var raw = link.getAttribute("href") || "";
      var normLink = normalizePath(HASH_TO_ROUTE[raw] || raw.replace(/^index\.html/, ""));
      var match = raw === targetHref || normLink === normTarget;
      link.classList.toggle("is-active", match);
      if (match) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function scrollToSectionById(sectionId, instant) {
    var behavior = instant || reducedMotion.matches ? "auto" : "smooth";
    if (!sectionId || sectionId === "top") {
      window.scrollTo({ top: 0, behavior: behavior });
      return;
    }
    var targetEl = document.getElementById(sectionId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: behavior, block: "start" });
    }
  }

  var isLocalPreview =
    window.location.protocol === "file:" ||
    /^(localhost|127\.0\.0\.1|0\.0\.0\.0)$/i.test(window.location.hostname) ||
    /\.html$/i.test(window.location.pathname);

  var ORGAN_ROUTE_TO_ID = {
    "/services=heart": "heart",
    "/services=blood": "blood",
    "/services=diabetes": "diabetes",
    "/services=hormones": "hormones",
    "/services=liver-kidney": "liverkidney",
    "/services=liverkidney": "liverkidney",
    "/services=vitamins": "vitamins",
    "/services=brain": "brain",
    "/services=lungs": "lungs",
    "/services=digestive": "digestive",
    "/services=bone": "bone",
    "/services=reproductive": "reproductive",
    "/services=fever": "fever",
    "/services=immunity": "immunity",
    "/services=other-tests": "other",
    "/services=other": "other",
    "/heart": "heart",
    "/blood": "blood",
    "/diabetes": "diabetes",
    "/hormones": "hormones",
    "/liver-kidney": "liverkidney",
    "/liverkidney": "liverkidney",
    "/vitamins": "vitamins",
    "/brain": "brain",
    "/lungs": "lungs",
    "/digestive": "digestive",
    "/bone": "bone",
    "/reproductive": "reproductive",
    "/fever": "fever",
    "/immunity": "immunity",
    "/other-tests": "other",
    "/other": "other"
  };

  function toLocalStaticUrl(rawHref) {
    if (!rawHref) return null;
    var qIdx = rawHref.indexOf("?");
    var pathPart = qIdx === -1 ? rawHref : rawHref.slice(0, qIdx);
    var queryPart = qIdx === -1 ? "" : rawHref.slice(qIdx);
    var norm = normalizePath(pathPart);

    if (Object.prototype.hasOwnProperty.call(ORGAN_ROUTE_TO_ID, norm)) {
      var oid = ORGAN_ROUTE_TO_ID[norm];
      return "organ-tests.html?organ=" + encodeURIComponent(oid) + (queryPart ? "&" + queryPart.slice(1) : "");
    }
    if (norm === "/tests") {
      return "organ-tests.html" + queryPart;
    }
    if (norm === "/book") {
      return "book.html" + queryPart;
    }
    if (norm.indexOf("/test=") === 0) {
      var slugVal = norm.slice("/test=".length);
      return "test-details.html?test=" + encodeURIComponent(slugVal);
    }
    if (norm === "/test-details" || norm === "/test") {
      return "test-details.html" + queryPart;
    }
    if (norm === "/about" || norm === "/about-us") {
      return "about.html" + queryPart;
    }
    if (!isHomePage && Object.prototype.hasOwnProperty.call(ROUTE_TO_SECTION, norm)) {
      var secId = ROUTE_TO_SECTION[norm];
      return secId === "top" ? "index.html" : "index.html#" + secId;
    }
    return null;
  }

  document.addEventListener("click", function (e) {
    if (e.defaultPrevented) return;
    var anchor = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!anchor || anchor.target === "_blank") return;
    var href = anchor.getAttribute("href") || "";
    if (!href || href.indexOf("http") === 0 || href.indexOf("tel:") === 0 || href.indexOf("mailto:") === 0) return;

    if (isHomePage) {
      var routePath = null;
      if (href.charAt(0) === "#") {
        routePath = HASH_TO_ROUTE[href] || null;
      } else if (href.indexOf("#") !== -1 && href.indexOf("index.html") === 0) {
        routePath = HASH_TO_ROUTE[href.slice(href.indexOf("#"))] || null;
      } else if (Object.prototype.hasOwnProperty.call(ROUTE_TO_SECTION, normalizePath(href))) {
        routePath = normalizePath(href);
      }

      if (routePath) {
        e.preventDefault();
        var sectionId = ROUTE_TO_SECTION[routePath];
        scrollToSectionById(sectionId, false);
        setActiveLink(routePath);
        if (!isLocalPreview && window.history && window.history.pushState) {
          var nextUrl = routePath === "/home" ? "/" : routePath;
          if (window.location.pathname !== nextUrl || window.location.hash) {
            window.history.pushState({ route: nextUrl }, "", nextUrl);
          }
        }
        return;
      }
    }

    if (isLocalPreview) {
      var localTarget = toLocalStaticUrl(href);
      if (localTarget) {
        e.preventDefault();
        window.location.href = localTarget;
      }
    }
  });

  if (isHomePage) {
    /* Handle landing directly on clean section URLs like /services, /packages, /doctors */
    var initialRoute = normalizePath(window.location.pathname);
    if (initialRoute !== "/" && Object.prototype.hasOwnProperty.call(ROUTE_TO_SECTION, initialRoute)) {
      setActiveLink(initialRoute);
      window.requestAnimationFrame(function () {
        scrollToSectionById(ROUTE_TO_SECTION[initialRoute], true);
      });
    } else if (window.location.hash && HASH_TO_ROUTE[window.location.hash]) {
      var cleanInitial = HASH_TO_ROUTE[window.location.hash];
      setActiveLink(cleanInitial);
      if (!isLocalPreview && window.history && window.history.replaceState) {
        window.history.replaceState(null, "", cleanInitial);
      }
    }

    window.addEventListener("popstate", function () {
      var route = normalizePath(window.location.pathname);
      if (Object.prototype.hasOwnProperty.call(ROUTE_TO_SECTION, route)) {
        scrollToSectionById(ROUTE_TO_SECTION[route], true);
        setActiveLink(route);
      }
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      setActiveLink(link.getAttribute("href"));
    });
  });

  window.addEventListener("hashchange", function () {
    if (window.location.hash) {
      setActiveLink(window.location.hash);
    }
  });

  /* ------------------------------------------------------------------------
     3. Animated Typewriter Search Placeholder (matches reference)
     Cycles test names character-by-character with green highlight & "|" cursor
     ------------------------------------------------------------------------ */
  var searchTerms = [
    "Thyroid Profile",
    "CBC",
    "Lipid Profile",
    "Vitamin D",
    "HbA1c",
    "Full Body Checkup"
  ];
  var termSlots = document.querySelectorAll("[data-ah-ph-term]");
  var termIndex = 0;
  var charIndex = 0;
  var isDeleting = false;
  var typeTimer = null;

  function renderTypedTerm(text) {
    termSlots.forEach(function (slot) {
      slot.textContent = text;
    });
  }

  function stepTypewriter() {
    if (!termSlots.length) return;
    if (reducedMotion.matches) {
      renderTypedTerm("Thyroid Profile");
      return;
    }

    var currentWord = searchTerms[termIndex];

    if (!isDeleting) {
      charIndex += 1;
      renderTypedTerm(currentWord.slice(0, charIndex));

      if (charIndex >= currentWord.length) {
        isDeleting = true;
        typeTimer = setTimeout(stepTypewriter, 1600);
        return;
      }
      typeTimer = setTimeout(stepTypewriter, 80);
    } else {
      charIndex -= 1;
      renderTypedTerm(currentWord.slice(0, Math.max(0, charIndex)));

      if (charIndex <= 0) {
        isDeleting = false;
        termIndex = (termIndex + 1) % searchTerms.length;
        typeTimer = setTimeout(stepTypewriter, 320);
        return;
      }
      typeTimer = setTimeout(stepTypewriter, 42);
    }
  }

  if (termSlots.length) {
    stepTypewriter();
  }

  /* ------------------------------------------------------------------------
     4. Header Test-Search Dropdown Listbox
     ------------------------------------------------------------------------ */
  function getCatalog() {
    if (Array.isArray(window.T) && window.T.length) return window.T;
    var list = [];
    if (Array.isArray(window.ADK_ORGANS)) {
      window.ADK_ORGANS.forEach(function (o) {
        (o.groups || []).forEach(function (g) {
          (g.tests || []).forEach(function (t) {
            list.push([t[0], t[1] || 0, o.label, g.title]);
          });
        });
      });
    }
    if (Array.isArray(window.ADK_OTHER)) {
      window.ADK_OTHER.forEach(function (t) {
        list.push([t[0], t[1] || 0, "Other Tests", t[2]]);
      });
    }
    if (list.length) window.T = list;
    return list;
  }

  function selectTest(testName) {
    if (typeof window.filterCatalogByQuery === "function") {
      window.filterCatalogByQuery(testName);
      var testsSection = document.getElementById("tests");
      if (testsSection) {
        testsSection.scrollIntoView({
          behavior: reducedMotion.matches ? "auto" : "smooth",
          block: "start"
        });
      }
      return;
    }
    var slug = String(testName || "").trim().toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    if (slug) {
      window.location.href = isLocalPreview ? "test-details.html?test=" + slug : "/test=" + slug;
      return;
    }
    window.location.href = isLocalPreview ? "organ-tests.html" : "/tests";
  }

  /* Ensure WhatsApp links work on pages without app.js/organ-tests.js (e.g. about.html) */
  document.querySelectorAll('a[data-whatsapp][href="#"]').forEach(function (el) {
    el.setAttribute(
      "href",
      "https://wa.me/919870969797?text=" +
        encodeURIComponent("Hi Adinika Healthcare, I have a question about diagnostic tests or home sample collection.")
    );
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  document.querySelectorAll("[data-ah-search]").forEach(function (wrapper) {
    var input = wrapper.querySelector(".ah-search-input");
    var placeholderOverlay = wrapper.querySelector(".ah-search-placeholder");
    var button = wrapper.querySelector(".ah-search-btn");
    var listbox = wrapper.querySelector(".ah-search-results");
    if (!input || !listbox) return;

    var activeIndex = -1;

    function syncPlaceholderVisibility() {
      if (!placeholderOverlay) return;
      var hide = input.value.length > 0 || document.activeElement === input;
      placeholderOverlay.classList.toggle("is-hidden", hide);
    }

    function closeList() {
      listbox.hidden = true;
      listbox.innerHTML = "";
      input.setAttribute("aria-expanded", "false");
      activeIndex = -1;
    }

    function renderList(query) {
      var term = query.trim().toLowerCase();
      if (!term) {
        closeList();
        return;
      }

      var matches = getCatalog().filter(function (item) {
        return item[0].toLowerCase().indexOf(term) !== -1;
      });

      listbox.innerHTML = "";
      activeIndex = -1;

      if (!matches.length) {
        var emptyEl = document.createElement("div");
        emptyEl.className = "ah-search-empty";
        emptyEl.textContent = "No matching tests found. Try Thyroid, CBC, or HbA1c.";
        listbox.appendChild(emptyEl);
      } else {
        matches.slice(0, 6).forEach(function (item, idx) {
          var opt = document.createElement("button");
          opt.type = "button";
          opt.className = "ah-search-item";
          opt.setAttribute("role", "option");
          opt.setAttribute("aria-selected", "false");
          opt.id = listbox.id + "-opt-" + idx;

          var nameSpan = document.createElement("span");
          nameSpan.textContent = item[0];
          var priceStrong = document.createElement("strong");
          priceStrong.textContent = item[1] ? "₹" + item[1] : "Ask price";

          opt.appendChild(nameSpan);
          opt.appendChild(priceStrong);
          opt.addEventListener("click", function () {
            input.value = item[0];
            syncPlaceholderVisibility();
            closeList();
            selectTest(item[0]);
          });
          listbox.appendChild(opt);
        });
      }

      listbox.hidden = false;
      input.setAttribute("aria-expanded", "true");
    }

    function updateOptionHighlight(options) {
      options.forEach(function (opt, idx) {
        opt.setAttribute("aria-selected", String(idx === activeIndex));
      });
      if (activeIndex >= 0 && options[activeIndex]) {
        options[activeIndex].scrollIntoView({ block: "nearest" });
      }
    }

    input.addEventListener("input", function () {
      syncPlaceholderVisibility();
      renderList(input.value);
    });

    input.addEventListener("focus", function () {
      syncPlaceholderVisibility();
      if (input.value.trim()) {
        renderList(input.value);
      }
    });

    input.addEventListener("blur", function () {
      syncPlaceholderVisibility();
    });

    input.addEventListener("keydown", function (e) {
      var options = Array.prototype.slice.call(listbox.querySelectorAll('[role="option"]'));

      if (e.key === "Escape") {
        closeList();
        return;
      }

      if (e.key === "ArrowDown" && !listbox.hidden && options.length) {
        e.preventDefault();
        activeIndex = (activeIndex + 1) % options.length;
        updateOptionHighlight(options);
        return;
      }

      if (e.key === "ArrowUp" && !listbox.hidden && options.length) {
        e.preventDefault();
        activeIndex = activeIndex <= 0 ? options.length - 1 : activeIndex - 1;
        updateOptionHighlight(options);
        return;
      }

      if (e.key === "Enter") {
        e.preventDefault();
        if (activeIndex >= 0 && options[activeIndex]) {
          options[activeIndex].click();
        } else if (input.value.trim()) {
          closeList();
          selectTest(input.value.trim());
        }
      }
    });

    if (button) {
      button.addEventListener("click", function () {
        if (input.value.trim()) {
          closeList();
          selectTest(input.value.trim());
        } else {
          input.focus();
        }
      });
    }

    document.addEventListener("click", function (e) {
      if (!wrapper.contains(e.target)) {
        closeList();
      }
    });

    syncPlaceholderVisibility();
  });

  /* ------------------------------------------------------------------------
     5. Auto-Hide Header on Scroll Down, Reveal on Scroll Up / Near Top / Cart Add
     ------------------------------------------------------------------------ */
  var headerEl = document.querySelector(".ah-header");
  var revealHoldUntil = 0;

  window.revealAdinikaNavbar = function (pulseCart) {
    if (!headerEl) return;
    headerEl.classList.remove("is-hidden");
    revealHoldUntil = Date.now() + 1800;

    if (pulseCart) {
      document.querySelectorAll("[data-ah-cart-open]").forEach(function (trigger) {
        trigger.classList.remove("is-cart-pulsed");
        void trigger.offsetWidth;
        trigger.classList.add("is-cart-pulsed");
        setTimeout(function () {
          trigger.classList.remove("is-cart-pulsed");
        }, 720);
      });
    }
  };

  if (headerEl) {
    var lastScrollY = window.scrollY || window.pageYOffset || 0;
    var scrollTicking = false;

    function updateHeaderOnScroll() {
      scrollTicking = false;
      var y = window.scrollY || window.pageYOffset || 0;
      var drawerOpen = drawer && !drawer.hidden;
      var headerFocused = headerEl.contains(document.activeElement);

      /* Header stays fixed at the top while scrolling */
      headerEl.classList.remove("is-hidden");
      lastScrollY = Math.max(0, y);
    }

    window.addEventListener("scroll", function () {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateHeaderOnScroll);
      }
    }, { passive: true });
  }
})();


/* Help button (WhatsApp + Customer support) and rotating location text */
(function () {
  "use strict";

  var fab = document.querySelector("[data-help-fab]");
  if (fab) {
    var toggle = fab.querySelector(".help-fab-toggle");
    var setOpen = function (open) {
      fab.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close help menu" : "Help and support");
    };
    toggle.addEventListener("click", function (e) {
      e.stopPropagation();
      setOpen(!fab.classList.contains("is-open"));
      if (window.closeSosHint) window.closeSosHint();
    });
    document.addEventListener("click", function (e) {
      if (!fab.contains(e.target)) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
    fab.querySelectorAll(".help-fab-item").forEach(function (item) {
      item.addEventListener("click", function () { setOpen(false); });
    });
  }

  var chips = Array.prototype.slice.call(document.querySelectorAll(".ah-location > span:last-child"));
  if (chips.length) {
    var places = ["Mira-Bhayandar", "Bhayandar East", "Mira Road East", "Navghar Road", "Jesal Park", "Indralok", "BP Road", "Goddev", "Bhayandar West", "Kanakia", "Shanti Nagar", "Sheetal Nagar", "Beverly Park"];
    chips.forEach(function (chip) {
      chip.parentNode.setAttribute("title", "Areas we serve");
      chip.classList.add("ah-loc-text");
      chip.textContent = places[0];

      /* Keep each chip a fixed width so the search bar never jumps */
      var cs = window.getComputedStyle(chip);
      var probe = document.createElement("span");
      probe.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap;font:" + cs.font;
      document.body.appendChild(probe);
      var widest = 0;
      places.forEach(function (p) {
        probe.textContent = p;
        widest = Math.max(widest, probe.getBoundingClientRect().width);
      });
      document.body.removeChild(probe);
      chip.style.minWidth = Math.ceil(widest) + "px";
    });

    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var idx = 0;
    if (!reduce) {
      setInterval(function () {
        if (document.hidden) return;
        chips.forEach(function (chip) { chip.classList.add("is-leaving"); });
        setTimeout(function () {
          idx = (idx + 1) % places.length;
          chips.forEach(function (chip) {
            chip.textContent = places[idx];
            chip.classList.remove("is-leaving");
            chip.classList.add("is-entering");
            void chip.offsetWidth;
            chip.classList.remove("is-entering");
          });
        }, 230);
      }, 2800);
    }
  }
})();


/* First-visit emergency tip pointing at the SOS button */
(function () {
  "use strict";
  var hint = document.querySelector("[data-sos-hint]");
  if (!hint) return;
  var KEY = "adinikaSosHintSeen";
  var seen = false;
  try { seen = window.sessionStorage.getItem(KEY) === "1"; } catch (err) { seen = false; }

  function closeHint() {
    hint.classList.remove("is-visible");
    setTimeout(function () { hint.hidden = true; }, 300);
    try { window.sessionStorage.setItem(KEY, "1"); } catch (err) { /* ignore */ }
  }
  window.closeSosHint = closeHint;

  var closeBtn = hint.querySelector("[data-sos-hint-close]");
  if (closeBtn) closeBtn.addEventListener("click", closeHint);
  var sosBtn = document.querySelector("[data-sos-fab]");
  if (sosBtn) sosBtn.addEventListener("click", closeHint);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !hint.hidden) closeHint();
  });

  if (!seen) {
    setTimeout(function () {
      hint.hidden = false;
      void hint.offsetWidth;
      hint.classList.add("is-visible");
    }, 1200);
  }
})();
