/* ==========================================================================
   Adinika Healthcare Diagnostic — Shared Test Bucket (Cart) Manager
   Persists selected tests/packages across index.html, organ-tests.html, and book.html
   ========================================================================== */

(function (global) {
  "use strict";

  var STORAGE_KEY = "ah_test_bucket_v1";
  var memoryStore = [];
  var listeners = [];

  var PACKAGE_PRICES = {
    "Full Body Checkup": 3500,
    "Thyroid Profile": 399,
    "Diabetes Care": 999,
    "Diabetes Care Profile": 999,
    "Vitamin Profile": 1999,
    "Vitamin D & B12 Profile": 1999,
    "Vitamin D & B12": 1999
  };

  function lookupPrice(name) {
    if (!name) return 0;
    if (Object.prototype.hasOwnProperty.call(PACKAGE_PRICES, name)) {
      return PACKAGE_PRICES[name];
    }
    var needle = String(name).trim().toLowerCase();
    var pkgKeys = Object.keys(PACKAGE_PRICES);
    for (var k = 0; k < pkgKeys.length; k += 1) {
      if (pkgKeys[k].toLowerCase() === needle) return PACKAGE_PRICES[pkgKeys[k]];
    }
    if (Array.isArray(global.ADK_ORGANS)) {
      for (var i = 0; i < global.ADK_ORGANS.length; i += 1) {
        var groups = global.ADK_ORGANS[i].groups || [];
        for (var g = 0; g < groups.length; g += 1) {
          var tests = groups[g].tests || [];
          for (var t = 0; t < tests.length; t += 1) {
            if (tests[t][0].toLowerCase() === needle) return tests[t][1] || 0;
          }
        }
      }
    }
    if (Array.isArray(global.ADK_OTHER)) {
      for (var j = 0; j < global.ADK_OTHER.length; j += 1) {
        if (global.ADK_OTHER[j][0].toLowerCase() === needle) return global.ADK_OTHER[j][1] || 0;
      }
    }
    if (Array.isArray(global.T)) {
      for (var m = 0; m < global.T.length; m += 1) {
        if (global.T[m][0].toLowerCase() === needle) return global.T[m][1] || 0;
      }
    }
    return 0;
  }

  function loadItems() {
    try {
      var raw = global.localStorage ? global.localStorage.getItem(STORAGE_KEY) : null;
      if (!raw) return memoryStore.slice();
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return memoryStore.slice();
    }
  }

  function saveItems(items) {
    memoryStore = items.slice();
    try {
      if (global.localStorage) {
        global.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      }
    } catch (e) {
      /* ignore storage errors */
    }
  }

  function formatPrice(p) {
    return p ? "\u20b9" + p : "Ask for price";
  }

  function notify(items) {
    syncCartButtons(items);
    renderFloatingUI(items);
    listeners.forEach(function (fn) {
      try {
        fn(items.slice());
      } catch (e) {
        /* ignore */
      }
    });
  }

  var api = {
    getItems: function () {
      return loadItems();
    },
    has: function (name) {
      if (!name) return false;
      var needle = String(name).trim().toLowerCase();
      return loadItems().some(function (item) {
        return item.name.toLowerCase() === needle;
      });
    },
    add: function (name, price) {
      if (!name) return loadItems();
      var items = loadItems();
      if (!api.has(name)) {
        var resolvedPrice = typeof price === "number" ? price : lookupPrice(name);
        items.push({ name: String(name).trim(), price: resolvedPrice || 0 });
        saveItems(items);
        notify(items);
      }
      return items;
    },
    remove: function (name) {
      var needle = String(name || "").trim().toLowerCase();
      var items = loadItems().filter(function (item) {
        return item.name.toLowerCase() !== needle;
      });
      saveItems(items);
      notify(items);
      return items;
    },
    toggle: function (name, price) {
      if (api.has(name)) {
        return { added: false, items: api.remove(name) };
      }
      return { added: true, items: api.add(name, price) };
    },
    clear: function () {
      saveItems([]);
      notify([]);
    },
    getTotal: function () {
      var items = loadItems();
      var sum = 0;
      var hasAskPrice = false;
      items.forEach(function (item) {
        if (item.price && item.price > 0) {
          sum += Number(item.price);
        } else {
          hasAskPrice = true;
        }
      });
      return { sum: sum, hasAskPrice: hasAskPrice, count: items.length };
    },
    lookupPrice: lookupPrice,
    formatPrice: formatPrice,
    onChange: function (fn) {
      if (typeof fn === "function") listeners.push(fn);
    }
  };

  /* ------------------------------------------------------------------------
     Navbar Bucket Badge + Slide-Out Bucket Drawer (hidden on book.html)
     ------------------------------------------------------------------------ */
  var useHtmlFallback =
    window.location.protocol === "file:" ||
    /^(localhost|127\.0\.0\.1|0\.0\.0\.0)$/i.test(window.location.hostname) ||
    /\.html$/i.test(window.location.pathname);
  var isBookPage = /\/book(?:\.html)?(?:$|[?#/])/i.test(window.location.pathname) || !!document.getElementById("book-bucket-list");
  var bookUrl = useHtmlFallback ? "book.html" : "/book";
  var cartDrawer = null;
  var cartBackdrop = null;

  function ensureDrawerUI() {
    if (isBookPage || cartDrawer) return;

    cartBackdrop = document.createElement("div");
    cartBackdrop.className = "ah-cart-backdrop";
    cartBackdrop.hidden = true;

    cartDrawer = document.createElement("aside");
    cartDrawer.className = "ah-cart-drawer";
    cartDrawer.hidden = true;
    cartDrawer.setAttribute("role", "dialog");
    cartDrawer.setAttribute("aria-modal", "true");
    cartDrawer.setAttribute("aria-labelledby", "ah-cart-heading");
    cartDrawer.innerHTML =
      '<div class="ah-cart-drawer-head">' +
        '<div>' +
          '<h3 id="ah-cart-heading">Your Test Cart</h3>' +
          '<p data-ah-cart-sub>Added tests &amp; packages ready for booking</p>' +
        '</div>' +
        '<button type="button" class="ah-cart-close" data-ah-cart-close aria-label="Close cart">&times;</button>' +
      '</div>' +
      '<div class="ah-cart-drawer-body" data-ah-cart-list></div>' +
      '<div class="ah-cart-drawer-foot">' +
        '<div class="ah-cart-foot-total">' +
          '<span>Estimated Total</span>' +
          '<strong data-ah-cart-drawer-total>₹0</strong>' +
        '</div>' +
        '<div class="ah-cart-foot-actions">' +
          '<button type="button" class="ah-cart-clear" data-ah-cart-clear>Clear</button>' +
          '<a class="btn-pink ah-cart-proceed" href="' + bookUrl + '">Proceed to Book All &rarr;</a>' +
        '</div>' +
      '</div>';

    document.body.appendChild(cartBackdrop);
    document.body.appendChild(cartDrawer);

    cartDrawer.querySelector("[data-ah-cart-close]").addEventListener("click", closeDrawer);
    cartBackdrop.addEventListener("click", closeDrawer);
    cartDrawer.querySelector("[data-ah-cart-clear]").addEventListener("click", function () {
      api.clear();
      closeDrawer();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && cartDrawer && !cartDrawer.hidden) {
        closeDrawer();
      }
    });
  }

  function openDrawer() {
    if (isBookPage) {
      var target = document.getElementById("book-bucket-box");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }
    ensureDrawerUI();
    if (!cartDrawer || !cartBackdrop) return;
    renderDrawerList(loadItems());
    cartBackdrop.hidden = false;
    cartDrawer.hidden = false;
    document.body.style.overflow = "hidden";
    var closeBtn = cartDrawer.querySelector("[data-ah-cart-close]");
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer() {
    if (!cartDrawer || !cartBackdrop) return;
    cartBackdrop.hidden = true;
    cartDrawer.hidden = true;
    document.body.style.overflow = "";
  }

  function renderDrawerList(items) {
    if (!cartDrawer) return;
    var listEl = cartDrawer.querySelector("[data-ah-cart-list]");
    var drawerTotalEl = cartDrawer.querySelector("[data-ah-cart-drawer-total]");
    var proceedEl = cartDrawer.querySelector(".ah-cart-proceed");
    if (!listEl) return;

    listEl.innerHTML = "";
    if (!items.length) {
      var empty = document.createElement("p");
      empty.className = "ah-cart-empty";
      empty.textContent = "Your cart is empty. Add any diagnostic test or health package to book them together.";
      listEl.appendChild(empty);
    } else {
      items.forEach(function (item) {
        var row = document.createElement("div");
        row.className = "ah-cart-item";

        var info = document.createElement("div");
        info.className = "ah-cart-item-info";
        var nm = document.createElement("strong");
        nm.textContent = item.name;
        var pr = document.createElement("span");
        pr.textContent = formatPrice(item.price);
        info.appendChild(nm);
        info.appendChild(pr);

        var rm = document.createElement("button");
        rm.type = "button";
        rm.className = "ah-cart-rm";
        rm.setAttribute("aria-label", "Remove " + item.name);
        rm.innerHTML = "&times;";
        rm.addEventListener("click", function () {
          api.remove(item.name);
        });

        row.appendChild(info);
        row.appendChild(rm);
        listEl.appendChild(row);
      });
    }

    var totals = api.getTotal();
    if (drawerTotalEl) {
      drawerTotalEl.textContent = totals.sum
        ? "\u20b9" + totals.sum + (totals.hasAskPrice ? " + ask-rate" : "")
        : (totals.hasAskPrice ? "Ask for price" : "\u20b90");
    }
    if (proceedEl) {
      proceedEl.textContent = "Proceed to Book (" + totals.count + ") \u2192";
    }
  }

  function renderFloatingUI(items) {
    var totals = api.getTotal();

    document.querySelectorAll("[data-ah-cart-open]").forEach(function (trigger) {
      trigger.classList.toggle("has-items", totals.count > 0);
      trigger.setAttribute(
        "aria-label",
        totals.count === 1
          ? "Open test cart (1 item)"
          : "Open test cart (" + totals.count + " items)"
      );
      var countEl = trigger.querySelector("[data-ah-cart-count]");
      if (countEl) countEl.textContent = String(totals.count);
    });

    if (!isBookPage && cartDrawer && !cartDrawer.hidden) {
      renderDrawerList(items);
    }
  }

  function syncCartButtons(items) {
    document.querySelectorAll("[data-add-cart]").forEach(function (btn) {
      var name = btn.getAttribute("data-add-cart");
      var inCart = items.some(function (it) {
        return it.name.toLowerCase() === String(name || "").trim().toLowerCase();
      });
      btn.classList.toggle("is-added", inCart);
      btn.setAttribute("aria-pressed", String(inCart));
      var defaultLabel = btn.getAttribute("data-add-label") || "+ Add to Cart";
      btn.textContent = inCart ? "\u2713 Added" : defaultLabel;
    });
  }

  document.addEventListener("click", function (e) {
    var openTrigger = e.target && e.target.closest ? e.target.closest("[data-ah-cart-open]") : null;
    if (openTrigger) {
      e.preventDefault();
      openDrawer();
      return;
    }

    var btn = e.target && e.target.closest ? e.target.closest("[data-add-cart]") : null;
    if (!btn) return;
    e.preventDefault();
    var name = btn.getAttribute("data-add-cart");
    var rawPrice = btn.getAttribute("data-add-price");
    var price = rawPrice !== null && rawPrice !== "" ? Number(rawPrice) : lookupPrice(name);
    var res = api.toggle(name, price);
    if (res && res.added) {
      if (typeof global.revealAdinikaNavbar === "function") {
        global.revealAdinikaNavbar(true);
      } else {
        var hdr = document.querySelector(".ah-header");
        if (hdr) hdr.classList.remove("is-hidden");
      }
    }
  });

  global.AdinikaCart = api;

  /* Initial sync once DOM is ready */
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      var items = loadItems();
      syncCartButtons(items);
      renderFloatingUI(items);
    });
  } else {
    var initial = loadItems();
    syncCartButtons(initial);
    renderFloatingUI(initial);
  }
})(window);
