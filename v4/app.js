/* ==========================================================================
   Adinika Healthcare Diagnostic — Front Page Interactions & Animations
   ========================================================================== */

(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ------------------------------------------------------------------------
     0. WhatsApp contact (set WHATSAPP_NUMBER once the number is decided,
        digits only with country code, e.g. "919876543210")
     ------------------------------------------------------------------------ */
  var WHATSAPP_NUMBER = "";
  var WHATSAPP_MESSAGE = "Hi Adinika Healthcare, I would like to book a home sample collection.";
  var waHref = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(WHATSAPP_MESSAGE);
  document.querySelectorAll("[data-whatsapp]").forEach(function (el) {
    el.setAttribute("href", waHref);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  /* ------------------------------------------------------------------------
     1. Diagnostic Test Catalog (Shared with Header Search)
     ------------------------------------------------------------------------ */
  var ORGANS = window.ADK_ORGANS || [];
  var OTHER_TESTS = window.ADK_OTHER || [];
  var catalogData = []; /* [name, price (0 = ask), list label, sub-group] */
  ORGANS.forEach(function (o) {
    o.groups.forEach(function (g) {
      g.tests.forEach(function (t) { catalogData.push([t[0], t[1] || 0, o.label, g.title]); });
    });
  });
  OTHER_TESTS.forEach(function (t) { catalogData.push([t[0], t[1] || 0, "Other Tests", t[2]]); });

  /* Expose [name, price] tuples globally for navbar.js live search */
  window.T = catalogData;
  function priceText(p) { return p ? "\u20b9" + p : "Ask for price"; }

  /* ------------------------------------------------------------------------
     2. Hero Fade Carousel (Auto-Slide, Progress Bar, Touch & Keyboard)
     ------------------------------------------------------------------------ */
  var heroRoot = document.querySelector("[data-hero-carousel]");
  if (heroRoot && heroRoot.querySelectorAll(".hero-slide").length > 1) {
    var slides = Array.prototype.slice.call(heroRoot.querySelectorAll(".hero-slide"));
    var dots = Array.prototype.slice.call(heroRoot.querySelectorAll(".hero-dot"));
    var prevHero = heroRoot.querySelector("[data-hero-prev]");
    var nextHero = heroRoot.querySelector("[data-hero-next]");
    var progressBar = heroRoot.querySelector("[data-hero-progress]");
    var heroIdx = 0;
    var heroTimer = null;
    var heroPaused = false;

    function resetProgressBar() {
      if (!progressBar) return;
      progressBar.classList.remove("is-running");
      if (reducedMotion.matches) return;
      void progressBar.offsetWidth;
      progressBar.classList.add("is-running");
    }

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
      resetProgressBar();
    }

    function startHeroAuto() {
      heroPaused = false;
      heroRoot.classList.remove("is-paused");
      if (reducedMotion.matches) return;
      stopHeroAuto(true);
      heroTimer = setInterval(function () {
        showHeroSlide(heroIdx + 1);
      }, 5500);
    }

    function stopHeroAuto(keepUnpaused) {
      clearInterval(heroTimer);
      if (!keepUnpaused) {
        heroPaused = true;
        heroRoot.classList.add("is-paused");
      }
    }

    if (prevHero) {
      prevHero.addEventListener("click", function () {
        showHeroSlide(heroIdx - 1);
        if (!heroPaused) startHeroAuto();
      });
    }

    if (nextHero) {
      nextHero.addEventListener("click", function () {
        showHeroSlide(heroIdx + 1);
        if (!heroPaused) startHeroAuto();
      });
    }

    dots.forEach(function (dot, idx) {
      dot.addEventListener("click", function () {
        showHeroSlide(idx);
        if (!heroPaused) startHeroAuto();
      });
    });

    heroRoot.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") {
        showHeroSlide(heroIdx - 1);
      } else if (e.key === "ArrowRight") {
        showHeroSlide(heroIdx + 1);
      }
    });

    var heroTouchX = null;
    heroRoot.addEventListener("touchstart", function (e) {
      heroTouchX = e.touches && e.touches[0] ? e.touches[0].clientX : null;
    }, { passive: true });
    heroRoot.addEventListener("touchend", function (e) {
      if (heroTouchX === null) return;
      var endX = e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientX : heroTouchX;
      var diff = heroTouchX - endX;
      heroTouchX = null;
      if (Math.abs(diff) > 45) {
        showHeroSlide(diff > 0 ? heroIdx + 1 : heroIdx - 1);
        startHeroAuto();
      }
    }, { passive: true });

    heroRoot.addEventListener("mouseenter", function () { stopHeroAuto(false); });
    heroRoot.addEventListener("mouseleave", startHeroAuto);
    heroRoot.addEventListener("focusin", function () { stopHeroAuto(false); });
    heroRoot.addEventListener("focusout", startHeroAuto);

    showHeroSlide(0);
    startHeroAuto();
  }

  /* ------------------------------------------------------------------------
     3. Featured Health Tests Horizontal Slide Carousel (Auto-Advance + Dots)
     ------------------------------------------------------------------------ */
  var promoShell = document.querySelector("[data-promo-carousel]");
  if (promoShell) {
    var track = promoShell.querySelector(".promo-track");
    var promoSlides = Array.prototype.slice.call(promoShell.querySelectorAll(".promo-slide"));
    var promoPrev = promoShell.querySelector("[data-promo-prev]");
    var promoNext = promoShell.querySelector("[data-promo-next]");
    var promoDotsWrap = promoShell.parentElement ? promoShell.parentElement.querySelector("[data-promo-dots]") : null;
    var promoDots = promoDotsWrap ? Array.prototype.slice.call(promoDotsWrap.querySelectorAll(".promo-dot")) : [];
    var promoIdx = 0;
    var promoTimer = null;

    function updatePromo(next) {
      promoIdx = (next + promoSlides.length) % promoSlides.length;
      if (track) {
        track.style.transform = "translateX(-" + promoIdx * 100 + "%)";
      }
      promoSlides.forEach(function (slide, i) {
        slide.classList.toggle("is-active", i === promoIdx);
      });
      promoDots.forEach(function (dot, i) {
        var active = i === promoIdx;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-current", active ? "true" : "false");
      });
    }

    function startPromoAuto() {
      if (reducedMotion.matches || promoSlides.length < 2) return;
      stopPromoAuto();
      promoTimer = setInterval(function () {
        updatePromo(promoIdx + 1);
      }, 5000);
    }

    function stopPromoAuto() {
      clearInterval(promoTimer);
    }

    if (promoPrev) {
      promoPrev.addEventListener("click", function () {
        updatePromo(promoIdx - 1);
        startPromoAuto();
      });
    }

    if (promoNext) {
      promoNext.addEventListener("click", function () {
        updatePromo(promoIdx + 1);
        startPromoAuto();
      });
    }

    promoDots.forEach(function (dot, idx) {
      dot.addEventListener("click", function () {
        updatePromo(idx);
        startPromoAuto();
      });
    });

    var promoTouchX = null;
    promoShell.addEventListener("touchstart", function (e) {
      promoTouchX = e.touches && e.touches[0] ? e.touches[0].clientX : null;
    }, { passive: true });
    promoShell.addEventListener("touchend", function (e) {
      if (promoTouchX === null) return;
      var endX = e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientX : promoTouchX;
      var diff = promoTouchX - endX;
      promoTouchX = null;
      if (Math.abs(diff) > 45) {
        updatePromo(diff > 0 ? promoIdx + 1 : promoIdx - 1);
        startPromoAuto();
      }
    }, { passive: true });

    promoShell.addEventListener("mouseenter", stopPromoAuto);
    promoShell.addEventListener("mouseleave", startPromoAuto);
    promoShell.addEventListener("focusin", stopPromoAuto);
    promoShell.addEventListener("focusout", startPromoAuto);

    updatePromo(0);
    startPromoAuto();
  }

  /* ------------------------------------------------------------------------
     4. Test Catalog & Vitals Filtering
     ------------------------------------------------------------------------ */
  var catalogGrid = document.getElementById("catalog-grid");
  var catalogSearch = document.getElementById("catalog-q");
  var catalogChips = document.querySelectorAll("[data-cat-chip]");
  var activeCategory = "Other";
  var PAGE_SIZE = 48;
  var shown = PAGE_SIZE;

  function renderCatalog(filterText, category) {
    if (!catalogGrid) return;
    var q = (filterText || "").trim().toLowerCase();
    var cat = category || "Other";

    var items = catalogData.filter(function (row) {
      var matchesCat = cat === "All" || row[2] === "Other Tests";
      var matchesText = !q || row[0].toLowerCase().indexOf(q) !== -1 || row[2].toLowerCase().indexOf(q) !== -1;
      return matchesCat && matchesText;
    });

    catalogGrid.innerHTML = "";

    if (!items.length) {
      var empty = document.createElement("div");
      empty.className = "test-row";
      empty.style.gridColumn = "1 / -1";
      empty.textContent = "No matching test found. Try clearing your filter or request a callback below.";
      catalogGrid.appendChild(empty);
      return;
    }

    items.slice(0, shown).forEach(function (row) {
      var card = document.createElement("div");
      card.className = "test-row";

      var top = document.createElement("div");
      var name = document.createElement("div");
      name.className = "test-row-name";
      name.textContent = row[0];
      var catEl = document.createElement("div");
      catEl.className = "test-row-cat";
      catEl.textContent = row[2] === "Other Tests" ? row[3] : row[2] + " \u00b7 " + row[3];
      top.appendChild(name);
      top.appendChild(catEl);

      var foot = document.createElement("div");
      foot.className = "test-row-foot";
      var price = document.createElement("b");
      price.textContent = priceText(row[1]);
      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "Book";
      btn.addEventListener("click", function () {
        selectBookingOption(row[0]);
      });

      foot.appendChild(price);
      foot.appendChild(btn);
      card.appendChild(top);
      card.appendChild(foot);
      catalogGrid.appendChild(card);
    });

    if (items.length > shown) {
      var more = document.createElement("button");
      more.type = "button";
      more.className = "catalog-more";
      more.style.gridColumn = "1 / -1";
      more.textContent = "Show more tests (" + (items.length - shown) + " remaining)";
      more.addEventListener("click", function () {
        shown += PAGE_SIZE;
        renderCatalog(catalogSearch ? catalogSearch.value : "", activeCategory);
      });
      catalogGrid.appendChild(more);
    }
  }

  function setCategory(cat) {
    activeCategory = cat;
    shown = PAGE_SIZE;
    catalogChips.forEach(function (chip) {
      chip.classList.toggle("is-active", chip.getAttribute("data-cat-chip") === cat);
    });
    renderCatalog(catalogSearch ? catalogSearch.value : "", activeCategory);
  }

  catalogChips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      setCategory(chip.getAttribute("data-cat-chip"));
    });
  });

  if (catalogSearch) {
    catalogSearch.addEventListener("input", function () {
      if (catalogSearch.value.trim() && activeCategory === "Other") {
        setCategory("All");
      } else {
        shown = PAGE_SIZE;
        renderCatalog(catalogSearch.value, activeCategory);
      }
    });
  }

  var catalogResetBtn = document.getElementById("catalog-reset");
  if (catalogResetBtn) {
    catalogResetBtn.addEventListener("click", function () {
      if (catalogSearch) catalogSearch.value = "";
      setCategory("Other");
    });
  }

  window.filterCatalogByQuery = function (query) {
    if (catalogSearch) {
      catalogSearch.value = query;
    }
    setCategory("All");
  };

  renderCatalog("", "Other");

  /* ------------------------------------------------------------------------
     4b. Organ Slider + In-place Test List Panel
     ------------------------------------------------------------------------ */
  var organTrack = document.querySelector("[data-organ-track]");
  var organCards = document.querySelectorAll("[data-organ]");
  var organPanel = document.getElementById("organ-panel");
  var organTitle = document.getElementById("organ-panel-title");
  var organCount = document.getElementById("organ-panel-count");
  var organBody = document.getElementById("organ-panel-body");
  var organQ = document.getElementById("organ-q");
  var organClose = document.getElementById("organ-close");
  var activeOrgan = null;
  var organPrev = document.querySelector("[data-organ-prev]");
  var organNext = document.querySelector("[data-organ-next]");
  var dragMoved = false;

  function organById(id) {
    for (var i = 0; i < ORGANS.length; i += 1) { if (ORGANS[i].id === id) return ORGANS[i]; }
    return null;
  }

  function renderOrganTests(o, text) {
    var q = (text || "").trim().toLowerCase();
    organBody.innerHTML = "";
    var total = 0;
    o.groups.forEach(function (g) {
      var list = g.tests.filter(function (t) { return !q || t[0].toLowerCase().indexOf(q) !== -1; });
      if (!list.length) return;
      total += list.length;
      var sec = document.createElement("section");
      sec.className = "organ-group";
      var h4 = document.createElement("h4");
      h4.className = "organ-group-title";
      h4.textContent = g.title;
      var cnt = document.createElement("span");
      cnt.textContent = list.length + (list.length === 1 ? " test" : " tests");
      h4.appendChild(cnt);
      var grid = document.createElement("div");
      grid.className = "organ-tests";
      list.forEach(function (t) {
        var row = document.createElement("div");
        row.className = "organ-test";
        var nm = document.createElement("span");
        nm.className = "organ-test-name";
        nm.textContent = t[0];
        var pr = document.createElement("b");
        pr.className = "organ-test-price";
        pr.textContent = priceText(t[1]);
        var bk = document.createElement("button");
        bk.type = "button";
        bk.textContent = "Book";
        bk.addEventListener("click", function () { selectBookingOption(t[0]); });
        row.appendChild(nm);
        row.appendChild(pr);
        row.appendChild(bk);
        grid.appendChild(row);
      });
      sec.appendChild(h4);
      sec.appendChild(grid);
      organBody.appendChild(sec);
    });
    if (!total) {
      var none = document.createElement("p");
      none.className = "organ-empty";
      none.textContent = "No test matches your search in this list.";
      organBody.appendChild(none);
    }
    organCount.textContent = total + (total === 1 ? " test" : " tests") + (q ? " found" : " available");
  }

  function closeOrgan() {
    activeOrgan = null;
    if (organPanel) organPanel.classList.remove("is-open");
    organCards.forEach(function (c) { c.classList.remove("is-active"); c.setAttribute("aria-expanded", "false"); });
  }

  function openOrgan(id) {
    var o = organById(id);
    if (!o || !organPanel) return;
    if (activeOrgan === id) { closeOrgan(); return; }
    activeOrgan = id;
    organCards.forEach(function (c) {
      var on = c.getAttribute("data-organ") === id;
      c.classList.toggle("is-active", on);
      c.setAttribute("aria-expanded", String(on));
    });
    organTitle.textContent = o.label;
    if (organQ) organQ.value = "";
    renderOrganTests(o, "");
    organPanel.classList.add("is-open");
    setTimeout(function () {
      organPanel.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "nearest" });
    }, 120);
  }

  organCards.forEach(function (c) {
    c.addEventListener("click", function () {
      if (dragMoved) { dragMoved = false; return; }
      openOrgan(c.getAttribute("data-organ"));
    });
  });
  if (organClose) organClose.addEventListener("click", closeOrgan);
  if (organQ) {
    organQ.addEventListener("input", function () {
      var o = organById(activeOrgan);
      if (o) renderOrganTests(o, organQ.value);
    });
  }

  if (organTrack) {
    var slideBy = function (dir) {
      var step = Math.max(organTrack.clientWidth * 0.8, 160);
      organTrack.scrollBy({ left: dir * step, behavior: reducedMotion.matches ? "auto" : "smooth" });
    };
    var syncNav = function () {
      if (organPrev) organPrev.disabled = organTrack.scrollLeft <= 2;
      if (organNext) organNext.disabled = organTrack.scrollLeft + organTrack.clientWidth >= organTrack.scrollWidth - 2;
    };
    if (organPrev) organPrev.addEventListener("click", function () { slideBy(-1); });
    if (organNext) organNext.addEventListener("click", function () { slideBy(1); });
    organTrack.addEventListener("scroll", syncNav, { passive: true });
    window.addEventListener("resize", syncNav);
    syncNav();

    /* Mouse drag to slide */
    var downX = null, startLeft = 0;
    organTrack.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse") return;
      downX = e.clientX; startLeft = organTrack.scrollLeft; dragMoved = false;
    });
    window.addEventListener("pointermove", function (e) {
      if (downX === null) return;
      var dx = e.clientX - downX;
      if (Math.abs(dx) > 6) {
        dragMoved = true;
        organTrack.classList.add("is-dragging");
        organTrack.scrollLeft = startLeft - dx;
      }
    });
    window.addEventListener("pointerup", function () {
      downX = null;
      organTrack.classList.remove("is-dragging");
      setTimeout(function () { dragMoved = false; }, 0);
    });

    /* Gentle auto-slide, paused on hover, focus, touch and while a list is open */
    var autoTimer = null, hovering = false;
    var autoStep = function () {
      if (hovering || activeOrgan || document.hidden) return;
      if (organTrack.scrollLeft + organTrack.clientWidth >= organTrack.scrollWidth - 2) {
        organTrack.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        slideBy(0.5);
      }
    };
    if (!reducedMotion.matches) {
      autoTimer = setInterval(autoStep, 3800);
      var slider = document.querySelector("[data-organ-slider]");
      ["mouseenter", "focusin", "touchstart"].forEach(function (ev) {
        slider.addEventListener(ev, function () { hovering = true; }, { passive: true });
      });
      ["mouseleave", "focusout"].forEach(function (ev) {
        slider.addEventListener(ev, function () { hovering = false; });
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. Package Selection & Details Modal
     ------------------------------------------------------------------------ */
  var packageDetails = {
    "Full Body Checkup": {
      price: "₹1,499",
      mrp: "₹2,600",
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
      mrp: "₹700",
      subtitle: "3 key parameters · Reports within 24 hours",
      items: [
        "Total Triiodothyronine (T3)",
        "Total Thyroxine (T4)",
        "Thyroid Stimulating Hormone (TSH)"
      ]
    },
    "Diabetes Care": {
      price: "₹549",
      mrp: "₹900",
      subtitle: "Comprehensive glucose control panel",
      items: [
        "HbA1c (3-month average blood sugar)",
        "Fasting Blood Glucose",
        "Urine Sugar & Routine Micro-examination"
      ]
    },
    "Vitamin Profile": {
      price: "₹899",
      mrp: "₹1,500",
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
    }
    var bookCard = document.getElementById("book");
    if (bookCard) {
      bookCard.scrollIntoView({
        behavior: reducedMotion.matches ? "auto" : "smooth",
        block: "center"
      });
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
    btn.addEventListener("click", function () {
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
    if (e.key === "Escape" && modal && !modal.hidden) {
      closePackageModal();
    }
  });

  /* ------------------------------------------------------------------------
     6. Home Collection Booking & Report Lookup Forms
     ------------------------------------------------------------------------ */
  window.book = function () {
    var n = document.getElementById("n").value.trim();
    var p = document.getElementById("p").value.replace(/\D/g, "");
    var o = document.getElementById("ok");
    if (!o) return;
    o.style.display = "block";
    if (!n || p.length !== 10) {
      o.textContent = "Please enter your full name and a valid 10-digit mobile number.";
      return;
    }
    o.textContent = "Thank you, " + n + ". Our team will reach out on " + p + " to confirm your home collection slot.";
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
     7. FAQ Accordion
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
     8. IntersectionObserver Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  var revealItems = document.querySelectorAll("[data-reveal]");
  if (revealItems.length) {
    if (reducedMotion.matches || !("IntersectionObserver" in window)) {
      revealItems.forEach(function (el) {
        el.classList.add("is-revealed");
      });
    } else {
      var observer = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
      );

      revealItems.forEach(function (el) {
        observer.observe(el);
      });
    }
  }
})();
