/* ==========================================================================
   Adinika Healthcare Diagnostic — Header, Typewriter Search & Drawer
   ========================================================================== */

(function () {
  "use strict";

  var drawer = document.getElementById("ah-drawer");
  var backdrop = document.getElementById("ah-drawer-backdrop");
  var closeBtn = document.getElementById("ah-drawer-close");
  var toggleButtons = document.querySelectorAll("[data-ah-drawer-toggle]");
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
     2. Animated Typewriter Search Placeholder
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
        setTimeout(stepTypewriter, 1600);
        return;
      }
      setTimeout(stepTypewriter, 80);
    } else {
      charIndex -= 1;
      renderTypedTerm(currentWord.slice(0, Math.max(0, charIndex)));

      if (charIndex <= 0) {
        isDeleting = false;
        termIndex = (termIndex + 1) % searchTerms.length;
        setTimeout(stepTypewriter, 320);
        return;
      }
      setTimeout(stepTypewriter, 42);
    }
  }

  if (termSlots.length) {
    stepTypewriter();
  }

  /* ------------------------------------------------------------------------
     3. Header Test-Search Dropdown Listbox
     ------------------------------------------------------------------------ */
  function getCatalog() {
    return Array.isArray(window.T) ? window.T : [];
  }

  function selectTest(testName) {
    if (typeof window.filterCatalogByQuery === "function") {
      window.filterCatalogByQuery(testName);
    }
    if (typeof window.navigateToRoute === "function") {
      window.navigateToRoute("tests");
    }
    var panel = document.getElementById("catalog-panel");
    if (panel) {
      setTimeout(function () {
        panel.scrollIntoView({
          behavior: reducedMotion.matches ? "auto" : "smooth",
          block: "nearest"
        });
      }, 60);
    }
  }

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
      var catalog = getCatalog();
      var isPopularMode = !term;
      var matches = isPopularMode
        ? catalog.slice(0, 5)
        : catalog.filter(function (item) {
            return item[0].toLowerCase().indexOf(term) !== -1;
          });

      listbox.innerHTML = "";
      activeIndex = -1;

      var headerLabel = document.createElement("div");
      headerLabel.className = "ah-search-group-label";
      headerLabel.textContent = isPopularMode ? "Popular Tests & Checkups" : "Matching Tests";
      listbox.appendChild(headerLabel);

      if (!matches.length) {
        var emptyEl = document.createElement("div");
        emptyEl.className = "ah-search-empty";
        emptyEl.textContent = "No matching tests found. Try Thyroid, CBC, or HbA1c.";
        listbox.appendChild(emptyEl);
      } else {
        matches.slice(0, 6).forEach(function (item, idx) {
          var opt = document.createElement("div");
          opt.className = "ah-search-item";
          opt.setAttribute("role", "option");
          opt.setAttribute("aria-selected", "false");
          opt.setAttribute("tabindex", "-1");
          opt.id = listbox.id + "-opt-" + idx;

          var nameSpan = document.createElement("span");
          nameSpan.textContent = item[0];
          nameSpan.style.flex = "1";
          nameSpan.style.cursor = "pointer";
          nameSpan.addEventListener("click", function () {
            input.value = item[0];
            syncPlaceholderVisibility();
            closeList();
            selectTest(item[0]);
          });

          var rightWrap = document.createElement("span");
          rightWrap.style.display = "inline-flex";
          rightWrap.style.alignItems = "center";
          rightWrap.style.gap = "8px";

          var priceStrong = document.createElement("strong");
          priceStrong.textContent = "₹" + item[1];

          var addBtn = document.createElement("button");
          addBtn.type = "button";
          addBtn.className = "test-add-btn";
          addBtn.textContent = "+ Add";
          addBtn.addEventListener("click", function (e) {
            e.stopPropagation();
            if (typeof window.addToBasket === "function") {
              window.addToBasket(item[0], item[1]);
              addBtn.textContent = "Added";
              addBtn.classList.add("is-added");
            }
          });

          rightWrap.appendChild(priceStrong);
          rightWrap.appendChild(addBtn);

          opt.appendChild(nameSpan);
          opt.appendChild(rightWrap);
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
      renderList(input.value);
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
})();
