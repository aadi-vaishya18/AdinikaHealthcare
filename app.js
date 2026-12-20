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
  var WHATSAPP_NUMBER = "919870969797";
  var WHATSAPP_MESSAGE = "Hi Adinika Healthcare, I would like to book a home sample collection.";
  var waHref = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(WHATSAPP_MESSAGE);
  document.querySelectorAll("[data-whatsapp]").forEach(function (el) {
    el.setAttribute("href", waHref);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  /* ------------------------------------------------------------------------
     1. Diagnostic Test Catalog (Loaded from test-data.js)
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
     4. Header Search Redirect -> Dedicated Organ / Other Tests Page
     ------------------------------------------------------------------------ */
  window.filterCatalogByQuery = function (query) {
    var q = (query || "").trim().toLowerCase();
    var targetId = "heart";

    for (var i = 0; i < ORGANS.length; i += 1) {
      var o = ORGANS[i];
      var foundInOrgan = false;
      for (var g = 0; g < o.groups.length; g += 1) {
        if (o.groups[g].tests.some(function (t) { return t[0].toLowerCase() === q || t[0].toLowerCase().indexOf(q) !== -1; })) {
          foundInOrgan = true;
          break;
        }
      }
      if (foundInOrgan) {
        targetId = o.id;
        break;
      }
    }

    if (targetId === "heart" && OTHER_TESTS.some(function (t) { return t[0].toLowerCase() === q || t[0].toLowerCase().indexOf(q) !== -1; })) {
      targetId = "other";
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

    if (useHtmlFallback) {
      window.location.href = "organ-tests.html?organ=" + encodeURIComponent(targetId) + (query ? "&q=" + encodeURIComponent(query) : "");
    } else {
      window.location.href = (ORGAN_TO_PATH[targetId] || "/tests") + (query ? "?q=" + encodeURIComponent(query) : "");
    }
  };

  /* ------------------------------------------------------------------------
     4b. Organ Slider Navigation & Auto-Slide (Cards open organ-tests.html)
     ------------------------------------------------------------------------ */
  var organTrack = document.querySelector("[data-organ-track]");
  var organCards = document.querySelectorAll("[data-organ]");
  var organPrev = document.querySelector("[data-organ-prev]");
  var organNext = document.querySelector("[data-organ-next]");
  var dragMoved = false;

  organCards.forEach(function (c) {
    c.addEventListener("click", function (e) {
      if (dragMoved) {
        e.preventDefault();
        dragMoved = false;
      }
    });
  });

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
      if (Math.abs(dx) > 10) {
        dragMoved = true;
        organTrack.classList.add("is-dragging");
        organTrack.scrollLeft = startLeft - dx;
      }
    });
    function endTrackDrag() {
      downX = null;
      organTrack.classList.remove("is-dragging");
      setTimeout(function () { dragMoved = false; }, 0);
    }
    window.addEventListener("pointerup", endTrackDrag);
    window.addEventListener("pointercancel", endTrackDrag);

    /* Gentle auto-slide, paused on hover, focus and touch */
    var hovering = false;
    var autoStep = function () {
      if (hovering || document.hidden) return;
      if (organTrack.scrollLeft + organTrack.clientWidth >= organTrack.scrollWidth - 2) {
        organTrack.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        slideBy(0.5);
      }
    };
    if (!reducedMotion.matches) {
      setInterval(autoStep, 3800);
      var slider = document.querySelector("[data-organ-slider]");
      if (slider) {
        ["mouseenter", "focusin", "touchstart"].forEach(function (ev) {
          slider.addEventListener(ev, function () { hovering = true; }, { passive: true });
        });
        ["mouseleave", "focusout"].forEach(function (ev) {
          slider.addEventListener(ev, function () { hovering = false; });
        });
      }
    }
  }

  /* ------------------------------------------------------------------------
     4c. Google Maps Reviews Auto-Slideshow (Eased Glide + Progress + Drag)
     ------------------------------------------------------------------------ */
  var reviewsSlider = document.querySelector("[data-reviews-slider]");
  var reviewsTrack = document.querySelector("[data-reviews-track]");
  var reviewsPrev = document.querySelector("[data-reviews-prev]");
  var reviewsNext = document.querySelector("[data-reviews-next]");
  var reviewsDotsWrap = document.querySelector("[data-reviews-dots]");

  if (reviewsTrack) {
    var reviewCards = Array.prototype.slice.call(reviewsTrack.querySelectorAll(".review-card"));
    var reviewHovering = false;
    var reviewDotBtns = [];
    var reviewAnimId = null;
    var reviewTimerId = null;
    var REVIEW_DELAY = 3600;

    function getStepSize() {
      if (!reviewCards.length) return 320;
      var style = window.getComputedStyle(reviewsTrack);
      var gap = parseFloat(style.columnGap || style.gap) || 22;
      return reviewCards[0].offsetWidth + gap;
    }

    function syncReviewDots() {
      if (!reviewCards.length) return;
      var step = getStepSize();
      var idx = Math.round(reviewsTrack.scrollLeft / Math.max(step, 1));
      idx = Math.max(0, Math.min(reviewCards.length - 1, idx));
      reviewCards.forEach(function (card, i) {
        card.classList.toggle("is-active-slide", i === idx);
      });
      reviewDotBtns.forEach(function (btn, i) {
        btn.classList.toggle("is-active", i === idx);
        btn.setAttribute("aria-current", i === idx ? "true" : "false");
      });
    }

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function animateReviewScroll(targetLeft) {
      var maxScroll = Math.max(0, reviewsTrack.scrollWidth - reviewsTrack.clientWidth);
      var clamped = Math.max(0, Math.min(maxScroll, targetLeft));
      if (reducedMotion.matches) {
        reviewsTrack.scrollLeft = clamped;
        syncReviewDots();
        return;
      }
      if (reviewAnimId) {
        window.cancelAnimationFrame(reviewAnimId);
        reviewAnimId = null;
      }
      var startLeft = reviewsTrack.scrollLeft;
      var delta = clamped - startLeft;
      var duration = 680;
      var startTime = null;
      reviewsTrack.classList.add("is-animating");

      function frame(ts) {
        if (startTime === null) startTime = ts;
        var elapsed = ts - startTime;
        var progress = Math.min(1, elapsed / duration);
        reviewsTrack.scrollLeft = startLeft + delta * easeInOutCubic(progress);
        syncReviewDots();
        if (progress < 1) {
          reviewAnimId = window.requestAnimationFrame(frame);
        } else {
          reviewAnimId = null;
          reviewsTrack.classList.remove("is-animating");
          syncReviewDots();
        }
      }
      reviewAnimId = window.requestAnimationFrame(frame);
    }

    function scheduleAutoAdvance() {
      if (reviewTimerId) clearInterval(reviewTimerId);
      if (reducedMotion.matches || reviewCards.length <= 1) return;
      reviewTimerId = setInterval(function () {
        if (reviewHovering || document.hidden) return;
        stepReviews(1);
      }, REVIEW_DELAY);
    }

    if (reviewsDotsWrap && reviewCards.length) {
      reviewsDotsWrap.innerHTML = "";
      reviewCards.forEach(function (_, idx) {
        var dot = document.createElement("button");
        dot.type = "button";
        dot.className = "reviews-dot" + (idx === 0 ? " is-active" : "");
        dot.setAttribute("aria-label", "Go to review " + (idx + 1));
        dot.addEventListener("click", function () {
          animateReviewScroll(idx * getStepSize());
          scheduleAutoAdvance();
        });
        reviewsDotsWrap.appendChild(dot);
        reviewDotBtns.push(dot);
      });
    }

    function stepReviews(dir) {
      var step = getStepSize();
      var maxScroll = Math.max(0, reviewsTrack.scrollWidth - reviewsTrack.clientWidth);
      if (dir > 0 && reviewsTrack.scrollLeft >= maxScroll - 8) {
        animateReviewScroll(0);
      } else if (dir < 0 && reviewsTrack.scrollLeft <= 4) {
        animateReviewScroll(maxScroll);
      } else {
        animateReviewScroll(reviewsTrack.scrollLeft + dir * step);
      }
    }

    if (reviewsPrev) {
      reviewsPrev.addEventListener("click", function () {
        stepReviews(-1);
        scheduleAutoAdvance();
      });
    }
    if (reviewsNext) {
      reviewsNext.addEventListener("click", function () {
        stepReviews(1);
        scheduleAutoAdvance();
      });
    }

    /* Mouse drag support on desktop */
    var rDownX = null;
    var rStartLeft = 0;
    reviewsTrack.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse") return;
      if (reviewAnimId) {
        window.cancelAnimationFrame(reviewAnimId);
        reviewAnimId = null;
      }
      rDownX = e.clientX;
      rStartLeft = reviewsTrack.scrollLeft;
    });
    window.addEventListener("pointermove", function (e) {
      if (rDownX === null) return;
      var dx = e.clientX - rDownX;
      if (Math.abs(dx) > 6) {
        reviewsTrack.classList.add("is-dragging");
        reviewsTrack.scrollLeft = rStartLeft - dx;
      }
    });
    function endReviewDrag() {
      if (rDownX === null) return;
      rDownX = null;
      reviewsTrack.classList.remove("is-dragging");
    }
    window.addEventListener("pointerup", endReviewDrag);
    window.addEventListener("pointercancel", endReviewDrag);

    reviewsTrack.addEventListener("scroll", syncReviewDots, { passive: true });
    window.addEventListener("resize", syncReviewDots);
    syncReviewDots();
    scheduleAutoAdvance();

    if (reviewsSlider) {
      ["mouseenter", "focusin", "touchstart"].forEach(function (ev) {
        reviewsSlider.addEventListener(
          ev,
          function () {
            reviewHovering = true;
          },
          { passive: true }
        );
      });
      ["mouseleave", "focusout", "touchend"].forEach(function (ev) {
        reviewsSlider.addEventListener(ev, function () {
          reviewHovering = false;
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. Package Selection & Details Modal
     ------------------------------------------------------------------------ */
  var packageDetails = {
    "Full Body Checkup": {
      price: "₹3,500",
      mrp: "₹5,550",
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
      price: "₹999",
      mrp: "₹1,450",
      subtitle: "Comprehensive glucose control panel",
      items: [
        "HbA1c (3-month average blood sugar)",
        "Fasting Blood Glucose",
        "Urine Sugar & Routine Micro-examination"
      ]
    },
    "Vitamin Profile": {
      price: "₹1,999",
      mrp: "₹2,850",
      subtitle: "Essential bone & energy vitamin check",
      items: [
        "Vitamin D (25-Hydroxy)",
        "Vitamin B12 (Cyanocobalamin)"
      ]
    }
  };

  function selectBookingOption(pkgName) {
    if (pkgName && window.AdinikaCart) {
      window.AdinikaCart.add(pkgName);
    }
    var useHtmlFallback =
      window.location.protocol === "file:" ||
      /^(localhost|127\.0\.0\.1|0\.0\.0\.0)$/i.test(window.location.hostname) ||
      /\.html$/i.test(window.location.pathname);
    var base = useHtmlFallback ? "book.html" : "/book";
    var target = pkgName
      ? base + "?test=" + encodeURIComponent(pkgName)
      : base;
    window.location.href = target;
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
      var pkgName = btn.getAttribute("data-pkg-details");
      if (!pkgName) return;
      var slug = String(pkgName).trim().toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
      var useHtmlFallback =
        window.location.protocol === "file:" ||
        /^(localhost|127\.0\.0\.1|0\.0\.0\.0)$/i.test(window.location.hostname) ||
        /\.html$/i.test(window.location.pathname);
      window.location.href = useHtmlFallback ? "test-details.html?test=" + slug : "/test=" + slug;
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
     6. FAQ Accordion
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
