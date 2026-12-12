/* ==========================================================================
   Adinika Healthcare Diagnostic — Directory Routing, Carousels & Animations
   ========================================================================== */

(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ------------------------------------------------------------------------
     1. Same-Page Directory-Path Router
     Keeps all sections inside index.html while switching URL path cleanly
     (e.g. /AdinikaHealthcare/tests, /AdinikaHealthcare/health-packages)
     ------------------------------------------------------------------------ */
  var routeMeta = {
    "home": {
      title: "Adinika Healthcare Diagnostic – Pathology & Diagnostics Lab",
      label: "Home"
    },
    "tests": {
      title: "Tests & Vitals Directory – Adinika Healthcare Diagnostic",
      label: "Services & Tests"
    },
    "health-packages": {
      title: "Health Packages – Adinika Healthcare Diagnostic",
      label: "Health Packages"
    },
    "home-collection": {
      title: "Home Sample Collection – Adinika Healthcare Diagnostic",
      label: "Home Collection"
    },
    "about-us": {
      title: "About Us – Adinika Healthcare Diagnostic",
      label: "About Us"
    },
    "contact-us": {
      title: "Contact & Service Areas – Adinika Healthcare Diagnostic",
      label: "Contact Us"
    },
    "book-appointment": {
      title: "Book Appointment – Adinika Healthcare Diagnostic",
      label: "Book Appointment"
    }
  };

  var routeSlugs = Object.keys(routeMeta).filter(function (k) { return k !== "home"; });
  var isFileProtocol = window.location.protocol === "file:";

  function computeBaseDir() {
    var path = window.location.pathname || "/";
    path = path.replace(/\/index\.html$/i, "/");
    for (var i = 0; i < routeSlugs.length; i += 1) {
      var re = new RegExp("/" + routeSlugs[i] + "/?$", "i");
      if (re.test(path)) {
        path = path.replace(re, "/");
        break;
      }
    }
    if (path.charAt(path.length - 1) !== "/") {
      path += "/";
    }
    return path;
  }

  var baseDir = computeBaseDir();
  var routeBanner = document.getElementById("route-banner");
  var routeCurrentLabel = document.getElementById("route-current-label");
  var routeBlocks = document.querySelectorAll("[data-routes]");
  var navRouteLinks = document.querySelectorAll("[data-route-link]");

  function parseRouteFromLocation() {
    var params = new URLSearchParams(window.location.search);
    var queryRoute = params.get("route");
    if (queryRoute && routeMeta[queryRoute]) {
      return queryRoute;
    }

    if (isFileProtocol && window.location.hash) {
      var hashSlug = window.location.hash.replace(/^#\/?/, "").toLowerCase();
      if (routeMeta[hashSlug]) return hashSlug;
    }

    var cleanPath = (window.location.pathname || "/").replace(/\/+$/, "");
    var segments = cleanPath.split("/").filter(Boolean);
    var lastSeg = segments.length ? segments[segments.length - 1].toLowerCase() : "";
    if (routeMeta[lastSeg]) {
      return lastSeg;
    }

    return "home";
  }

  function applyRoute(routeName, historyMode) {
    var route = routeMeta[routeName] ? routeName : "home";
    var meta = routeMeta[route];

    document.title = meta.title;

    if (routeBanner && routeCurrentLabel) {
      if (route === "home") {
        routeBanner.hidden = true;
      } else {
        routeCurrentLabel.textContent = meta.label;
        routeBanner.hidden = false;
      }
    }

    routeBlocks.forEach(function (block) {
      var allowed = (block.getAttribute("data-routes") || "").split(",");
      var visible = allowed.indexOf(route) !== -1;
      block.hidden = !visible;

      if (visible) {
        if (!reducedMotion.matches) {
          block.classList.remove("route-entering");
          void block.offsetWidth;
          block.classList.add("route-entering");
        }
        block.querySelectorAll("[data-reveal]").forEach(function (el) {
          el.classList.add("is-revealed");
        });
      }
    });

    navRouteLinks.forEach(function (link) {
      var isMatch = link.getAttribute("data-route-link") === route;
      link.classList.toggle("is-active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    if (historyMode === "push" || historyMode === "replace") {
      if (isFileProtocol) {
        var nextHash = route === "home" ? "#/" : "#/" + route;
        if (window.location.hash !== nextHash) {
          window.location.hash = nextHash;
        }
      } else {
        var nextUrl = route === "home" ? baseDir : baseDir + route;
        try {
          if (historyMode === "push") {
            window.history.pushState({ route: route }, meta.title, nextUrl);
          } else {
            window.history.replaceState({ route: route }, meta.title, nextUrl);
          }
        } catch (err) {
          window.location.hash = route === "home" ? "#/" : "#/" + route;
        }
      }
    }
  }

  window.navigateToRoute = function (routeName, scrollBehavior) {
    applyRoute(routeName, "push");
    window.scrollTo({
      top: 0,
      behavior: scrollBehavior || (reducedMotion.matches ? "auto" : "smooth")
    });
  };

  navRouteLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      var targetRoute = link.getAttribute("data-route-link") || "home";
      window.navigateToRoute(targetRoute);
    });
  });

  window.addEventListener("popstate", function (e) {
    var route = (e.state && e.state.route) || parseRouteFromLocation();
    applyRoute(route, "none");
  });

  if (isFileProtocol) {
    window.addEventListener("hashchange", function () {
      var route = parseRouteFromLocation();
      if (routeMeta[route]) {
        applyRoute(route, "none");
      }
    });
  }

  var initialRoute = parseRouteFromLocation();
  applyRoute(initialRoute, window.location.search.indexOf("route=") !== -1 ? "replace" : "none");

  /* ------------------------------------------------------------------------
     2. Diagnostic Test Catalog (Shared with Header Search)
     [Name, Price, Category, Turnaround, Fasting]
     ------------------------------------------------------------------------ */
  var catalogData = [
    ["Thyroid Profile (T3, T4, TSH)", 399, "Hormones", "Reports in 24 hrs", "No fasting needed"],
    ["Complete Blood Count (CBC)", 250, "Blood", "Same-day report", "No fasting needed"],
    ["HbA1c (Glycated Hemoglobin)", 450, "Diabetes", "Same-day report", "No fasting needed"],
    ["Fasting Blood Sugar", 80, "Diabetes", "Same-day report", "8–10 hr fasting"],
    ["Lipid Profile (Heart)", 450, "Heart", "Same-day report", "8–10 hr fasting"],
    ["Vitamin D (25-OH)", 800, "Vitamins", "Reports in 24 hrs", "No fasting needed"],
    ["Vitamin B12", 600, "Vitamins", "Reports in 24 hrs", "No fasting needed"],
    ["Liver Function Test (LFT)", 500, "Organs", "Same-day report", "8–10 hr fasting"],
    ["Kidney Function Test (KFT)", 550, "Organs", "Same-day report", "No fasting needed"],
    ["Dengue NS1 Antigen", 700, "Blood", "Same-day report", "No fasting needed"],
    ["Widal (Typhoid)", 250, "Blood", "Same-day report", "No fasting needed"],
    ["Urine Routine & Microscopy", 120, "Organs", "Same-day report", "Morning sample"]
  ];

  window.T = catalogData;

  /* ------------------------------------------------------------------------
     2B. Multi-Test Booking Basket (Agilus-inspired Cart)
     ------------------------------------------------------------------------ */
  var basketItems = [];
  var basketDrawer = document.getElementById("basket-drawer");
  var basketBackdrop = document.getElementById("basket-backdrop");
  var basketCloseBtn = document.getElementById("basket-close");
  var basketListEl = document.getElementById("basket-list");
  var basketTotalEl = document.getElementById("basket-total-price");
  var basketProceedBtn = document.getElementById("basket-proceed");
  var basketCounts = document.querySelectorAll("[data-basket-count]");
  var basketTriggers = document.querySelectorAll("[data-basket-open]");
  var lastBasketTrigger = null;

  function isInBasket(name) {
    return basketItems.some(function (it) { return it.name === name; });
  }

  function renderBasket() {
    basketCounts.forEach(function (badge) {
      badge.textContent = String(basketItems.length);
      badge.setAttribute("data-count", String(basketItems.length));
    });

    if (!basketListEl || !basketTotalEl) return;
    basketListEl.innerHTML = "";

    if (!basketItems.length) {
      var empty = document.createElement("div");
      empty.className = "basket-empty";
      empty.textContent = "No tests selected yet. Click + Add on any test or package to combine them into one booking.";
      basketListEl.appendChild(empty);
      basketTotalEl.textContent = "₹0";
      if (basketProceedBtn) basketProceedBtn.disabled = true;
      return;
    }

    var total = 0;
    basketItems.forEach(function (it) {
      total += it.price;
      var row = document.createElement("div");
      row.className = "basket-item";

      var info = document.createElement("div");
      var title = document.createElement("strong");
      title.textContent = it.name;
      var pr = document.createElement("span");
      pr.textContent = "₹" + it.price;
      info.appendChild(title);
      info.appendChild(pr);

      var rem = document.createElement("button");
      rem.type = "button";
      rem.className = "basket-remove";
      rem.setAttribute("aria-label", "Remove " + it.name);
      rem.innerHTML = "&times;";
      rem.addEventListener("click", function () {
        basketItems = basketItems.filter(function (x) { return x.name !== it.name; });
        renderBasket();
        renderCatalog(catalogSearch ? catalogSearch.value : "", activeCategory);
      });

      row.appendChild(info);
      row.appendChild(rem);
      basketListEl.appendChild(row);
    });

    basketTotalEl.textContent = "₹" + total;
    if (basketProceedBtn) basketProceedBtn.disabled = false;
  }

  window.addToBasket = function (name, price) {
    if (!isInBasket(name)) {
      basketItems.push({ name: name, price: Number(price) || 0 });
    }
    renderBasket();
    renderCatalog(catalogSearch ? catalogSearch.value : "", activeCategory);
  };

  function openBasket(trigger) {
    if (!basketDrawer || !basketBackdrop) return;
    lastBasketTrigger = trigger || document.activeElement;
    basketDrawer.hidden = false;
    basketBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    if (reducedMotion.matches) {
      basketDrawer.classList.add("is-open");
      basketBackdrop.classList.add("is-open");
    } else {
      requestAnimationFrame(function () {
        basketDrawer.classList.add("is-open");
        basketBackdrop.classList.add("is-open");
      });
    }
    if (basketCloseBtn) basketCloseBtn.focus();
  }

  function closeBasket() {
    if (!basketDrawer || !basketBackdrop || basketDrawer.hidden) return;
    basketDrawer.classList.remove("is-open");
    basketBackdrop.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(function () {
      basketDrawer.hidden = true;
      basketBackdrop.hidden = true;
      if (lastBasketTrigger && typeof lastBasketTrigger.focus === "function") {
        lastBasketTrigger.focus();
      }
    }, reducedMotion.matches ? 0 : 220);
  }

  basketTriggers.forEach(function (btn) {
    btn.addEventListener("click", function () {
      openBasket(btn);
    });
  });

  if (basketCloseBtn) basketCloseBtn.addEventListener("click", closeBasket);
  if (basketBackdrop) basketBackdrop.addEventListener("click", closeBasket);

  if (basketProceedBtn) {
    basketProceedBtn.addEventListener("click", function () {
      if (!basketItems.length) return;
      var summary = basketItems.map(function (it) { return it.name; }).join(", ");
      closeBasket();
      applyRoute("book-appointment", "push");
      selectBookingOption(summary);
      window.scrollTo({
        top: 0,
        behavior: reducedMotion.matches ? "auto" : "smooth"
      });
    });
  }

  renderBasket();

  /* ------------------------------------------------------------------------
     3. Hero Fade Carousel
     ------------------------------------------------------------------------ */
  var heroRoot = document.querySelector("[data-hero-carousel]");
  if (heroRoot) {
    var slides = Array.prototype.slice.call(heroRoot.querySelectorAll(".hero-slide"));
    var dots = Array.prototype.slice.call(heroRoot.querySelectorAll(".hero-dot"));
    var prevHero = heroRoot.querySelector("[data-hero-prev]");
    var nextHero = heroRoot.querySelector("[data-hero-next]");
    var heroIdx = 0;
    var heroTimer = null;

    function showHeroSlide(nextIdx) {
      heroIdx = (nextIdx + slides.length) % slides.length;
      slides.forEach(function (slide, i) {
        var active = i === heroIdx;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", String(!active));
      });
      dots.forEach(function (dot, i) {
        var active = i === heroIdx;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-current", active ? "true" : "false");
      });
    }

    function startHeroAuto() {
      if (reducedMotion.matches) return;
      stopHeroAuto();
      heroTimer = setInterval(function () {
        showHeroSlide(heroIdx + 1);
      }, 5500);
    }

    function stopHeroAuto() {
      clearInterval(heroTimer);
    }

    if (prevHero) {
      prevHero.addEventListener("click", function () {
        showHeroSlide(heroIdx - 1);
        startHeroAuto();
      });
    }

    if (nextHero) {
      nextHero.addEventListener("click", function () {
        showHeroSlide(heroIdx + 1);
        startHeroAuto();
      });
    }

    dots.forEach(function (dot, idx) {
      dot.addEventListener("click", function () {
        showHeroSlide(idx);
        startHeroAuto();
      });
    });

    heroRoot.addEventListener("mouseenter", stopHeroAuto);
    heroRoot.addEventListener("mouseleave", startHeroAuto);
    heroRoot.addEventListener("focusin", stopHeroAuto);
    heroRoot.addEventListener("focusout", startHeroAuto);

    showHeroSlide(0);
    startHeroAuto();
  }

  /* ------------------------------------------------------------------------
     4. Featured Health Tests Horizontal Slide Carousel
     ------------------------------------------------------------------------ */
  var promoShell = document.querySelector("[data-promo-carousel]");
  if (promoShell) {
    var track = promoShell.querySelector(".promo-track");
    var promoSlides = promoShell.querySelectorAll(".promo-slide");
    var promoPrev = promoShell.querySelector("[data-promo-prev]");
    var promoNext = promoShell.querySelector("[data-promo-next]");
    var promoIdx = 0;

    function updatePromo(next) {
      promoIdx = (next + promoSlides.length) % promoSlides.length;
      if (track) {
        track.style.transform = "translateX(-" + promoIdx * 100 + "%)";
      }
    }

    if (promoPrev) {
      promoPrev.addEventListener("click", function () {
        updatePromo(promoIdx - 1);
      });
    }

    if (promoNext) {
      promoNext.addEventListener("click", function () {
        updatePromo(promoIdx + 1);
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. Test Catalog & Vitals Filtering
     ------------------------------------------------------------------------ */
  var catalogGrid = document.getElementById("catalog-grid");
  var catalogSearch = document.getElementById("catalog-q");
  var catalogChips = document.querySelectorAll("[data-cat-chip]");
  var vitalCards = document.querySelectorAll("[data-vital-filter]");
  var activeCategory = "All";

  function renderCatalog(filterText, category) {
    if (!catalogGrid) return;
    var q = (filterText || "").trim().toLowerCase();
    var cat = category || "All";

    var items = catalogData.filter(function (row) {
      var matchesCat = cat === "All" || row[2].toLowerCase() === cat.toLowerCase();
      var matchesText = !q || row[0].toLowerCase().indexOf(q) !== -1 || row[2].toLowerCase().indexOf(q) !== -1;
      return matchesCat && matchesText;
    });

    catalogGrid.innerHTML = "";

    if (!items.length) {
      var empty = document.createElement("div");
      empty.className = "test-row";
      empty.style.gridColumn = "1 / -1";
      empty.textContent = "No matching test found. Try clearing your filter or request a callback.";
      catalogGrid.appendChild(empty);
      return;
    }

    items.forEach(function (row) {
      var card = document.createElement("div");
      card.className = "test-row";

      var top = document.createElement("div");
      var name = document.createElement("div");
      name.className = "test-row-name";
      name.textContent = row[0];
      var catEl = document.createElement("span");
      catEl.className = "test-row-cat";
      catEl.textContent = row[2];
      var meta = document.createElement("div");
      meta.className = "test-row-meta";
      var slaPill = document.createElement("span");
      slaPill.className = "test-meta-pill";
      slaPill.textContent = row[3];
      var fastPill = document.createElement("span");
      fastPill.className = "test-meta-pill";
      fastPill.textContent = row[4];
      meta.appendChild(slaPill);
      meta.appendChild(fastPill);
      top.appendChild(name);
      top.appendChild(catEl);
      top.appendChild(meta);

      var foot = document.createElement("div");
      foot.className = "test-row-foot";
      var price = document.createElement("b");
      price.textContent = "₹" + row[1];

      var actionsWrap = document.createElement("div");
      actionsWrap.className = "test-row-actions";

      var added = isInBasket(row[0]);
      var addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.className = "test-add-btn" + (added ? " is-added" : "");
      addBtn.textContent = added ? "Added" : "+ Add";
      addBtn.addEventListener("click", function () {
        if (isInBasket(row[0])) {
          basketItems = basketItems.filter(function (x) { return x.name !== row[0]; });
          renderBasket();
          renderCatalog(catalogSearch ? catalogSearch.value : "", activeCategory);
        } else {
          window.addToBasket(row[0], row[1]);
        }
      });

      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "Book";
      btn.addEventListener("click", function () {
        selectBookingOption(row[0]);
      });

      actionsWrap.appendChild(addBtn);
      actionsWrap.appendChild(btn);

      foot.appendChild(price);
      foot.appendChild(actionsWrap);
      card.appendChild(top);
      card.appendChild(foot);
      catalogGrid.appendChild(card);
    });
  }

  function setCategory(cat) {
    activeCategory = cat;
    catalogChips.forEach(function (chip) {
      chip.classList.toggle("is-active", chip.getAttribute("data-cat-chip") === cat);
    });
    vitalCards.forEach(function (vc) {
      vc.classList.toggle("is-active", vc.getAttribute("data-vital-filter") === cat);
    });
    renderCatalog(catalogSearch ? catalogSearch.value : "", activeCategory);
  }

  catalogChips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      setCategory(chip.getAttribute("data-cat-chip"));
    });
  });

  vitalCards.forEach(function (vc) {
    vc.addEventListener("click", function () {
      var cat = vc.getAttribute("data-vital-filter");
      if (catalogSearch) catalogSearch.value = "";
      setCategory(cat);
      var panel = document.getElementById("catalog-panel");
      if (panel) {
        panel.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "nearest" });
      }
    });
  });

  if (catalogSearch) {
    catalogSearch.addEventListener("input", function () {
      renderCatalog(catalogSearch.value, activeCategory);
    });
  }

  var catalogResetBtn = document.getElementById("catalog-reset");
  if (catalogResetBtn) {
    catalogResetBtn.addEventListener("click", function () {
      if (catalogSearch) catalogSearch.value = "";
      setCategory("All");
    });
  }

  window.filterCatalogByQuery = function (query) {
    if (catalogSearch) {
      catalogSearch.value = query;
    }
    setCategory("All");
  };

  renderCatalog("", "All");

  /* ------------------------------------------------------------------------
     6. Package Selection & Details Modal
     ------------------------------------------------------------------------ */
  var packageDetails = {
    "Full Body Checkup": {
      price: "₹1,499",
      subtitle: "70+ parameters · Same-day digital report",
      items: [
        "Complete Blood Count (CBC) & ESR",
        "Thyroid Profile (T3, T4, TSH)",
        "Lipid Profile (Cholesterol, HDL, LDL, Triglycerides)",
        "Liver Function Test (LFT) & Kidney Function Test (KFT)",
        "Fasting Blood Sugar & Urine Routine"
      ]
    },
    "Thyroid Profile": {
      price: "₹399",
      subtitle: "3 key parameters · Reports within 24 hours",
      items: [
        "Total Triiodothyronine (T3)",
        "Total Thyroxine (T4)",
        "Thyroid Stimulating Hormone (TSH)"
      ]
    },
    "Diabetes Care": {
      price: "₹549",
      subtitle: "Comprehensive glucose control panel",
      items: [
        "HbA1c (3-month average blood sugar)",
        "Fasting Blood Glucose",
        "Urine Sugar & Routine Micro-examination"
      ]
    },
    "Vitamin Profile": {
      price: "₹899",
      subtitle: "Essential bone & energy vitamin check",
      items: [
        "Vitamin D (25-Hydroxy)",
        "Vitamin B12 (Cyanocobalamin)"
      ]
    }
  };

  function selectBookingOption(pkgName) {
    var selectEl = document.getElementById("t");
    if (selectEl) {
      var found = false;
      for (var i = 0; i < selectEl.options.length; i += 1) {
        if (selectEl.options[i].value === pkgName || selectEl.options[i].text === pkgName) {
          selectEl.selectedIndex = i;
          found = true;
          break;
        }
      }
      if (!found) {
        var opt = document.createElement("option");
        opt.value = pkgName;
        opt.textContent = pkgName;
        selectEl.appendChild(opt);
        selectEl.value = pkgName;
      }
      updatePrepAdvisor(selectEl.value);
    }

    var bookSection = document.getElementById("how");
    if (bookSection && bookSection.hidden) {
      applyRoute("book-appointment", "push");
    }

    var bookCard = document.getElementById("book");
    if (bookCard) {
      setTimeout(function () {
        bookCard.scrollIntoView({
          behavior: reducedMotion.matches ? "auto" : "smooth",
          block: "center"
        });
      }, 60);
    }
  }

  window.pick = selectBookingOption;

  var modal = document.getElementById("pkg-modal");
  var modalTitle = document.getElementById("pkg-modal-title");
  var modalSub = document.getElementById("pkg-modal-sub");
  var modalList = document.getElementById("pkg-modal-list");
  var modalBookBtn = document.getElementById("pkg-modal-book");
  var modalCloseBtn = document.getElementById("pkg-modal-close");
  var currentModalPkg = "";
  var lastModalTrigger = null;

  function openPackageModal(pkgName, trigger) {
    var info = packageDetails[pkgName];
    if (!modal || !info) return;
    currentModalPkg = pkgName;
    lastModalTrigger = trigger || document.activeElement;

    if (modalTitle) modalTitle.textContent = pkgName + " (" + info.price + ")";
    if (modalSub) modalSub.textContent = info.subtitle;
    if (modalList) {
      modalList.innerHTML = "";
      info.items.forEach(function (line) {
        var li = document.createElement("li");
        li.textContent = line;
        modalList.appendChild(li);
      });
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closePackageModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastModalTrigger && typeof lastModalTrigger.focus === "function") {
      lastModalTrigger.focus();
    }
  }

  document.querySelectorAll("[data-pkg-details]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openPackageModal(btn.getAttribute("data-pkg-details"), btn);
    });
  });

  document.querySelectorAll("[data-pkg-book]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      selectBookingOption(btn.getAttribute("data-pkg-book"));
    });
  });

  if (modalBookBtn) {
    modalBookBtn.addEventListener("click", function () {
      var pkg = currentModalPkg;
      closePackageModal();
      selectBookingOption(pkg);
    });
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closePackageModal);
  }

  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closePackageModal();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (modal && !modal.hidden) closePackageModal();
      if (basketDrawer && !basketDrawer.hidden) closeBasket();
      if (rxModal && !rxModal.hidden) closeRxModal();
      if (finderModal && !finderModal.hidden) closeFinderModal();
    }
  });

  /* ------------------------------------------------------------------------
     6B. Package Filter Tabs & Upload Prescription Modal & Floating Callback
     ------------------------------------------------------------------------ */
  var pkgTabs = document.querySelectorAll("[data-pkg-tab]");
  var pkgCards = document.querySelectorAll("[data-pkg-category]");

  pkgTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var group = tab.getAttribute("data-pkg-tab");
      pkgTabs.forEach(function (t) {
        t.classList.toggle("is-active", t === tab);
      });
      pkgCards.forEach(function (card) {
        var cat = card.getAttribute("data-pkg-category");
        card.hidden = group !== "all" && cat !== group;
      });
    });
  });

  var rxModal = document.getElementById("rx-modal");
  var rxCloseBtn = document.getElementById("rx-modal-close");
  var rxFileInput = document.getElementById("rx-file");
  var rxFileLabel = document.getElementById("rx-file-name");
  var rxPhoneInput = document.getElementById("rx-phone");
  var rxSubmitBtn = document.getElementById("rx-submit");
  var rxStatus = document.getElementById("rx-status");
  var lastRxTrigger = null;

  function openRxModal(trigger) {
    if (!rxModal) return;
    lastRxTrigger = trigger || document.activeElement;
    rxModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (rxCloseBtn) rxCloseBtn.focus();
  }

  function closeRxModal() {
    if (!rxModal || rxModal.hidden) return;
    rxModal.hidden = true;
    document.body.style.overflow = "";
    if (lastRxTrigger && typeof lastRxTrigger.focus === "function") {
      lastRxTrigger.focus();
    }
  }

  document.querySelectorAll("[data-open-rx]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openRxModal(btn);
    });
  });

  if (rxCloseBtn) rxCloseBtn.addEventListener("click", closeRxModal);
  if (rxModal) {
    rxModal.addEventListener("click", function (e) {
      if (e.target === rxModal) closeRxModal();
    });
  }

  if (rxFileInput && rxFileLabel) {
    rxFileInput.addEventListener("change", function () {
      var file = rxFileInput.files && rxFileInput.files[0];
      rxFileLabel.textContent = file ? "Selected: " + file.name : "Choose prescription image or PDF (.jpg, .png, .pdf)";
    });
  }

  if (rxSubmitBtn) {
    rxSubmitBtn.addEventListener("click", function () {
      var phone = rxPhoneInput ? rxPhoneInput.value.replace(/\D/g, "") : "";
      var hasFile = rxFileInput && rxFileInput.files && rxFileInput.files.length > 0;
      if (!rxStatus) return;
      rxStatus.style.display = "block";
      if (!hasFile || phone.length !== 10) {
        rxStatus.textContent = "Please attach your prescription file and enter a valid 10-digit mobile number.";
        return;
      }
      rxStatus.textContent = "Prescription received for review. Our lab team will call " + phone + " shortly with test estimates.";
    });
  }

  /* Dismissible Floating Bottom Callback Strip */
  var floatAssist = document.getElementById("float-assist");
  var floatClose = document.getElementById("float-assist-close");
  var floatPhone = document.getElementById("float-assist-phone");
  var floatBtn = document.getElementById("float-assist-submit");
  var floatMsg = document.getElementById("float-assist-copy");

  if (floatClose && floatAssist) {
    floatClose.addEventListener("click", function () {
      floatAssist.hidden = true;
    });
  }

  if (floatBtn && floatPhone && floatMsg) {
    floatBtn.addEventListener("click", function () {
      var digits = floatPhone.value.replace(/\D/g, "");
      if (digits.length !== 10) {
        floatMsg.innerHTML = "<strong>Please enter a valid 10-digit mobile number</strong> for a callback.";
        return;
      }
      floatMsg.innerHTML = "<strong>Callback requested</strong> for " + digits + ". Our lab desk will reach out shortly.";
      floatPhone.value = "";
    });
  }

  /* ------------------------------------------------------------------------
     7. Home Collection Booking, Prep Advisor, Digital Pass & Report Lookup
     ------------------------------------------------------------------------ */
  var testSelect = document.getElementById("t");
  var prepBadge = document.getElementById("prep-badge");
  var prepSlotHint = document.getElementById("prep-slot-hint");
  var prepTips = document.getElementById("prep-tips");

  function requiresFasting(label) {
    var s = (label || "").toLowerCase();
    return (
      s.indexOf("full body") !== -1 ||
      s.indexOf("fasting") !== -1 ||
      s.indexOf("lipid") !== -1 ||
      s.indexOf("liver") !== -1 ||
      s.indexOf("lft") !== -1 ||
      s.indexOf("diabetes") !== -1
    );
  }

  function updatePrepAdvisor(selectedLabel) {
    if (!prepBadge || !prepSlotHint || !prepTips) return;
    var fasting = requiresFasting(selectedLabel);
    prepBadge.textContent = fasting ? "8–10 Hr Fasting Required" : "No Fasting Required";
    prepBadge.classList.toggle("prep-badge--flex", !fasting);
    prepSlotHint.textContent = fasting
      ? "Recommended: Morning slot (7:00 – 9:30 AM)"
      : "Flexible: Morning or evening slot";
    prepTips.innerHTML = fasting
      ? "<li>Drink plain water normally; avoid tea, coffee, milk, or juice before sample draw.</li><li>Take regular morning medicines unless your doctor advises otherwise.</li>"
      : "<li>No dietary restriction needed before this test.</li><li>Keep your doctor's prescription or previous report handy if available.</li>";
  }

  if (testSelect) {
    testSelect.addEventListener("change", function () {
      updatePrepAdvisor(testSelect.value);
    });
    updatePrepAdvisor(testSelect.value);
  }

  var savedWrap = document.getElementById("saved-bookings");
  var savedList = document.getElementById("saved-bookings-list");
  var clearSavedBtn = document.getElementById("clear-saved-bookings");
  var storageKey = "adinika_saved_bookings";

  function loadSavedBookings() {
    try {
      var raw = localStorage.getItem(storageKey);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function renderSavedBookings() {
    if (!savedWrap || !savedList) return;
    var items = loadSavedBookings();
    if (!items.length) {
      savedWrap.hidden = true;
      savedList.innerHTML = "";
      return;
    }
    savedWrap.hidden = false;
    savedList.innerHTML = "";
    items.slice(0, 3).forEach(function (b) {
      var row = document.createElement("div");
      row.className = "saved-booking-item";
      var left = document.createElement("span");
      left.textContent = b.ref + " · " + b.test + " (" + b.date + ")";
      var right = document.createElement("strong");
      right.textContent = b.slot;
      row.appendChild(left);
      row.appendChild(right);
      savedList.appendChild(row);
    });
  }

  if (clearSavedBtn) {
    clearSavedBtn.addEventListener("click", function () {
      try { localStorage.removeItem(storageKey); } catch (e) {}
      renderSavedBookings();
    });
  }

  renderSavedBookings();

  var slipEl = document.getElementById("booking-slip");
  var slipRef = document.getElementById("slip-ref");
  var slipDetails = document.getElementById("slip-details");
  var slipPrintBtn = document.getElementById("slip-print");

  if (slipPrintBtn) {
    slipPrintBtn.addEventListener("click", function () {
      window.print();
    });
  }

  window.book = function () {
    var n = document.getElementById("n").value.trim();
    var p = document.getElementById("p").value.replace(/\D/g, "");
    var testVal = testSelect ? testSelect.value : "Health Checkup";
    var dateVal = document.getElementById("d") ? document.getElementById("d").value : "";
    var slotVal = document.getElementById("slot") ? document.getElementById("slot").value : "Morning (7–9 AM)";
    var ptsVal = document.getElementById("pts") ? document.getElementById("pts").value : "1 Person";
    var o = document.getElementById("ok");
    if (!o) return;
    o.style.display = "block";
    if (!n || p.length !== 10) {
      o.textContent = "Please enter your full name and a valid 10-digit mobile number.";
      if (slipEl) slipEl.hidden = true;
      return;
    }
    var refId = "AH-" + String(1000 + Math.floor(Math.random() * 9000));
    var chosenDate = dateVal || "Next Available Day";
    o.textContent = "Callback confirmed for " + n + " (" + p + "). Reference: " + refId + ".";

    if (slipEl && slipRef && slipDetails) {
      slipRef.textContent = refId;
      slipDetails.innerHTML =
        "<div><span>Patient</span><strong>" + n + " (" + ptsVal + ")</strong></div>" +
        "<div><span>Slot &amp; Date</span><strong>" + chosenDate + " · " + slotVal + "</strong></div>" +
        "<div><span>Selected Test</span><strong>" + testVal + "</strong></div>" +
        "<div><span>Prep Note</span><strong>" + (requiresFasting(testVal) ? "8–10 hr fasting" : "No fasting needed") + "</strong></div>";
      slipEl.hidden = false;
    }

    var existing = loadSavedBookings();
    existing.unshift({ ref: refId, test: testVal, date: chosenDate, slot: slotVal });
    try { localStorage.setItem(storageKey, JSON.stringify(existing.slice(0, 5))); } catch (e) {}
    renderSavedBookings();
  };

  window.rep = function () {
    var a = document.getElementById("r1").value.trim();
    var b = document.getElementById("r2").value.replace(/\D/g, "");
    var rk = document.getElementById("rk");
    if (!rk) return;
    rk.style.display = "block";
    rk.textContent = a && b.length === 10
      ? "Online report portal is being connected. Please request your PDF copy at the lab desk."
      : "Enter your Report ID and registered 10-digit mobile number.";
  };

  /* ------------------------------------------------------------------------
     7B. Compare Packages Matrix, Smart Test Finder & Locality Checker
     ------------------------------------------------------------------------ */
  var compareBtn = document.getElementById("pkg-compare-btn");
  var compareWrap = document.getElementById("pkg-compare-wrap");
  if (compareBtn && compareWrap) {
    compareBtn.addEventListener("click", function () {
      var expanded = compareBtn.getAttribute("aria-expanded") === "true";
      compareBtn.setAttribute("aria-expanded", String(!expanded));
      compareWrap.hidden = expanded;
    });
  }

  /* Smart Test Finder Modal */
  var finderModal = document.getElementById("finder-modal");
  var finderClose = document.getElementById("finder-close");
  var finderChips = document.querySelectorAll("[data-symptom]");
  var finderAge = document.getElementById("finder-age");
  var finderList = document.getElementById("finder-list");
  var finderTotal = document.getElementById("finder-total");
  var finderAddAllBtn = document.getElementById("finder-add-all");
  var lastFinderTrigger = null;

  var symptomMap = {
    "fatigue": ["Thyroid Profile (T3, T4, TSH)", "Vitamin D (25-OH)", "Vitamin B12", "Complete Blood Count (CBC)"],
    "hair": ["Thyroid Profile (T3, T4, TSH)", "Vitamin B12", "Vitamin D (25-OH)"],
    "weight": ["Thyroid Profile (T3, T4, TSH)", "HbA1c (Glycated Hemoglobin)", "Lipid Profile (Heart)"],
    "sugar": ["HbA1c (Glycated Hemoglobin)", "Fasting Blood Sugar", "Kidney Function Test (KFT)"],
    "heart": ["Lipid Profile (Heart)", "Fasting Blood Sugar", "Liver Function Test (LFT)"],
    "bone": ["Vitamin D (25-OH)", "Vitamin B12"],
    "annual": ["Complete Blood Count (CBC)", "Thyroid Profile (T3, T4, TSH)", "Lipid Profile (Heart)", "Liver Function Test (LFT)", "Kidney Function Test (KFT)", "HbA1c (Glycated Hemoglobin)"]
  };

  var currentRecommendations = [];

  function computeRecommendations() {
    if (!finderList || !finderTotal) return;
    var selectedSymptoms = [];
    finderChips.forEach(function (chip) {
      if (chip.classList.contains("is-selected")) {
        selectedSymptoms.push(chip.getAttribute("data-symptom"));
      }
    });

    var recNames = {};
    if (!selectedSymptoms.length) {
      selectedSymptoms.push("fatigue");
    }
    selectedSymptoms.forEach(function (sym) {
      (symptomMap[sym] || []).forEach(function (testName) {
        recNames[testName] = true;
      });
    });

    if (finderAge && finderAge.value === "50+") {
      recNames["Lipid Profile (Heart)"] = true;
      recNames["Kidney Function Test (KFT)"] = true;
    }

    currentRecommendations = catalogData.filter(function (row) {
      return Boolean(recNames[row[0]]);
    });

    finderList.innerHTML = "";
    var sum = 0;
    currentRecommendations.forEach(function (row) {
      sum += row[1];
      var r = document.createElement("div");
      r.className = "finder-rec-row";
      var left = document.createElement("span");
      left.textContent = row[0];
      var right = document.createElement("strong");
      right.textContent = "₹" + row[1];
      r.appendChild(left);
      r.appendChild(right);
      finderList.appendChild(r);
    });

    finderTotal.textContent = "₹" + sum;
  }

  function openFinderModal(trigger) {
    if (!finderModal) return;
    lastFinderTrigger = trigger || document.activeElement;
    computeRecommendations();
    finderModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (finderClose) finderClose.focus();
  }

  function closeFinderModal() {
    if (!finderModal || finderModal.hidden) return;
    finderModal.hidden = true;
    document.body.style.overflow = "";
    if (lastFinderTrigger && typeof lastFinderTrigger.focus === "function") {
      lastFinderTrigger.focus();
    }
  }

  document.querySelectorAll("[data-open-finder]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openFinderModal(btn);
    });
  });

  if (finderClose) finderClose.addEventListener("click", closeFinderModal);
  if (finderModal) {
    finderModal.addEventListener("click", function (e) {
      if (e.target === finderModal) closeFinderModal();
    });
  }

  finderChips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chip.classList.toggle("is-selected");
      computeRecommendations();
    });
  });

  if (finderAge) {
    finderAge.addEventListener("change", computeRecommendations);
  }

  if (finderAddAllBtn) {
    finderAddAllBtn.addEventListener("click", function () {
      currentRecommendations.forEach(function (row) {
        window.addToBasket(row[0], row[1]);
      });
      closeFinderModal();
      openBasket(finderAddAllBtn);
    });
  }

  /* Locality Availability Checker */
  var areaInput = document.getElementById("area-check-input");
  var areaStatus = document.getElementById("area-check-status");
  var areaChips = document.querySelectorAll(".areas-grid .area-chip");

  if (areaInput && areaStatus) {
    areaInput.addEventListener("input", function () {
      var q = areaInput.value.trim().toLowerCase();
      if (!q) {
        areaChips.forEach(function (c) {
          c.classList.remove("is-match", "is-dim");
        });
        areaStatus.textContent = "";
        return;
      }

      var matches = 0;
      areaChips.forEach(function (c) {
        var text = c.textContent.trim().toLowerCase();
        var hit = text.indexOf(q) !== -1;
        c.classList.toggle("is-match", hit);
        c.classList.toggle("is-dim", !hit);
        if (hit) matches += 1;
      });

      areaStatus.textContent = matches > 0
        ? "Doorstep collection is available in " + matches + " matching area" + (matches > 1 ? "s" : "") + " highlighted below."
        : "Not listed above? Request a callback in Book Appointment to confirm pickup for your lane.";
    });
  }

  /* ------------------------------------------------------------------------
     8. FAQ Accordion
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".faq-trigger").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      var expanded = trigger.getAttribute("aria-expanded") === "true";
      var panelId = trigger.getAttribute("aria-controls");
      var panel = panelId ? document.getElementById(panelId) : null;
      trigger.setAttribute("aria-expanded", String(!expanded));
      if (panel) {
        panel.hidden = expanded;
      }
    });
  });

  /* ------------------------------------------------------------------------
     9. IntersectionObserver Scroll Reveal & Stat Counter Animation
     ------------------------------------------------------------------------ */
  var revealItems = document.querySelectorAll("[data-reveal]");
  if (revealItems.length) {
    if (reducedMotion.matches || !("IntersectionObserver" in window)) {
      revealItems.forEach(function (el) {
        el.classList.add("is-revealed");
      });
    } else {
      var revealObs = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
      );

      revealItems.forEach(function (el) {
        revealObs.observe(el);
      });
    }
  }

  var countEls = document.querySelectorAll("[data-count-to]");
  if (countEls.length && !reducedMotion.matches && "IntersectionObserver" in window) {
    var countObs = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var target = parseInt(el.getAttribute("data-count-to"), 10);
          var suffix = el.getAttribute("data-count-suffix") || "";
          var prefix = el.getAttribute("data-count-prefix") || "";
          var startTime = null;
          var duration = 900;

          function stepCount(ts) {
            if (!startTime) startTime = ts;
            var progress = Math.min((ts - startTime) / duration, 1);
            var eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = prefix + Math.round(eased * target) + suffix;
            if (progress < 1) {
              requestAnimationFrame(stepCount);
            }
          }

          requestAnimationFrame(stepCount);
          obs.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );

    countEls.forEach(function (el) {
      countObs.observe(el);
    });
  }
})();
