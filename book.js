/* ==========================================================================
   Adinika Healthcare Diagnostic — Dedicated Booking Page & Bucket List
   ========================================================================== */

(function () {
  "use strict";

  var ORGANS = Array.isArray(window.ADK_ORGANS) ? window.ADK_ORGANS : [];
  var OTHER_TESTS = Array.isArray(window.ADK_OTHER) ? window.ADK_OTHER : [];
  var Cart = window.AdinikaCart;

  var WHATSAPP_NUMBER = "919870969797";
  var WHATSAPP_BASE = "https://wa.me/" + WHATSAPP_NUMBER + "?text=";
  var defaultWaHref = WHATSAPP_BASE + encodeURIComponent("Hi Adinika Healthcare, I would like to book a home sample collection.");
  document.querySelectorAll("[data-whatsapp]").forEach(function (el) {
    el.setAttribute("href", defaultWaHref);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  var priceMap = {
    "Full Body Checkup": 3500,
    "Diabetes Care": 999,
    "Vitamin Profile": 1999,
    "Thyroid Profile": 399
  };

  var searchCatalog = [];
  ORGANS.forEach(function (o) {
    o.groups.forEach(function (g) {
      g.tests.forEach(function (t) {
        searchCatalog.push([t[0], t[1] || 0, o.label, g.title]);
        priceMap[t[0]] = t[1] || 0;
      });
    });
  });
  OTHER_TESTS.forEach(function (t) {
    searchCatalog.push([t[0], t[1] || 0, "Other Tests", t[2]]);
    priceMap[t[0]] = t[1] || 0;
  });
  window.T = searchCatalog;

  function formatPrice(p) {
    return p ? "\u20b9" + p : "Ask for price";
  }

  var selectEl = document.getElementById("t");
  var addBtn = document.getElementById("book-add-select");
  var bucketListEl = document.getElementById("book-bucket-list");
  var bucketCountEl = document.getElementById("book-bucket-count");
  var selectedPriceEl = document.getElementById("book-selected-price");
  var nameInput = document.getElementById("n");
  var phoneInput = document.getElementById("p");
  var dateInput = document.getElementById("d");
  var slotInput = document.getElementById("slot");
  var addrInput = document.getElementById("addr");
  var waSendBtn = document.getElementById("book-wa-send");
  var okEl = document.getElementById("ok");

  function populateTestSelect() {
    if (!selectEl) return;
    selectEl.innerHTML = "";

    var pkgGroup = document.createElement("optgroup");
    pkgGroup.label = "Health Packages";
    [
      ["Full Body Checkup", 3500],
      ["Diabetes Care", 999],
      ["Vitamin Profile", 1999],
      ["Thyroid Profile", 399]
    ].forEach(function (pkg) {
      var opt = document.createElement("option");
      opt.value = pkg[0];
      opt.textContent = pkg[0] + " (" + formatPrice(pkg[1]) + ")";
      pkgGroup.appendChild(opt);
    });
    selectEl.appendChild(pkgGroup);

    ORGANS.forEach(function (o) {
      var og = document.createElement("optgroup");
      og.label = o.label;
      o.groups.forEach(function (g) {
        g.tests.forEach(function (t) {
          var opt = document.createElement("option");
          opt.value = t[0];
          opt.textContent = t[0] + " (" + formatPrice(t[1]) + ")";
          og.appendChild(opt);
        });
      });
      selectEl.appendChild(og);
    });

    if (OTHER_TESTS.length) {
      var otherGroup = document.createElement("optgroup");
      otherGroup.label = "Other & Specialized Tests";
      OTHER_TESTS.forEach(function (t) {
        var opt = document.createElement("option");
        opt.value = t[0];
        opt.textContent = t[0] + " (" + formatPrice(t[1]) + ")";
        otherGroup.appendChild(opt);
      });
      selectEl.appendChild(otherGroup);
    }
  }

  function findCanonicalName(rawName) {
    if (!selectEl || !rawName) return rawName;
    var needle = String(rawName).trim().toLowerCase();
    for (var i = 0; i < selectEl.options.length; i += 1) {
      if (selectEl.options[i].value.toLowerCase() === needle) {
        return selectEl.options[i].value;
      }
    }
    for (var j = 0; j < selectEl.options.length; j += 1) {
      var optV = selectEl.options[j].value.toLowerCase();
      if (optV.indexOf(needle) !== -1 || needle.indexOf(optV) !== -1) {
        return selectEl.options[j].value;
      }
    }
    return rawName;
  }

  function renderBucket() {
    var items = Cart ? Cart.getItems() : [];
    var totals = Cart ? Cart.getTotal() : { sum: 0, hasAskPrice: false, count: 0 };

    if (bucketCountEl) {
      bucketCountEl.textContent = totals.count === 1
        ? "1 Service Selected"
        : totals.count + " Services Selected";
    }

    if (selectedPriceEl) {
      if (!totals.count) {
        selectedPriceEl.textContent = "\u20b90";
      } else {
        selectedPriceEl.textContent = totals.sum
          ? "\u20b9" + totals.sum + (totals.hasAskPrice ? " + ask-rate" : "")
          : "Ask for price";
      }
    }

    if (bucketListEl) {
      bucketListEl.innerHTML = "";
      if (!items.length) {
        var emptyLi = document.createElement("li");
        emptyLi.className = "book-bucket-empty";
        emptyLi.textContent = "No services in your cart yet. Select a test or package below and click + Add.";
        bucketListEl.appendChild(emptyLi);
      } else {
        items.forEach(function (item) {
          var li = document.createElement("li");
          li.className = "book-bucket-item";

          var nameSpan = document.createElement("span");
          nameSpan.className = "book-bucket-item-name";
          nameSpan.textContent = item.name;

          var rightWrap = document.createElement("div");
          rightWrap.className = "book-bucket-item-right";

          var priceB = document.createElement("b");
          priceB.textContent = formatPrice(item.price);

          var rmBtn = document.createElement("button");
          rmBtn.type = "button";
          rmBtn.className = "book-bucket-rm";
          rmBtn.setAttribute("aria-label", "Remove " + item.name);
          rmBtn.innerHTML = "&times;";
          rmBtn.addEventListener("click", function () {
            if (Cart) Cart.remove(item.name);
          });

          rightWrap.appendChild(priceB);
          rightWrap.appendChild(rmBtn);
          li.appendChild(nameSpan);
          li.appendChild(rightWrap);
          bucketListEl.appendChild(li);
        });
      }
    }

    updateWaLink(items, totals);
  }

  function updateWaLink(items, totals) {
    if (!waSendBtn) return;
    var patientName = nameInput ? nameInput.value.trim() : "";
    var phoneVal = phoneInput ? phoneInput.value.replace(/\D/g, "") : "";
    var dateVal = dateInput ? dateInput.value : "";
    var slotVal = slotInput ? slotInput.value : "";
    var addrVal = addrInput ? addrInput.value.trim() : "";

    var lines = [
      "*New Home Sample Collection Booking*",
      "Hi Adinika Healthcare Diagnostic,",
      ""
    ];

    lines.push("*Selected Tests:*");
    if (items && items.length) {
      items.forEach(function (it, idx) {
        lines.push((idx + 1) + ". " + it.name + " (" + formatPrice(it.price) + ")");
      });
    } else {
      var fallbackName = selectEl && selectEl.value ? selectEl.value : "Diagnostic Test";
      lines.push("1. " + fallbackName);
    }

    if (totals && (totals.sum || totals.hasAskPrice)) {
      var totalLabel = totals.sum
        ? "\u20b9" + totals.sum + (totals.hasAskPrice ? " + ask-rate tests" : "")
        : "Ask for price";
      lines.push("");
      lines.push("*Estimated Total:* " + totalLabel);
    } else {
      lines.push("");
    }

    if (patientName) lines.push("*Patient Name:* " + patientName);
    if (phoneVal) lines.push("*Mobile:* " + phoneVal);
    if (dateVal) lines.push("*Preferred Date:* " + dateVal);
    if (slotVal) lines.push("*Time Slot:* " + slotVal);
    if (addrVal) lines.push("*Address:* " + addrVal);

    waSendBtn.setAttribute("href", WHATSAPP_BASE + encodeURIComponent(lines.join("\n")));
  }

  if (dateInput) {
    var today = new Date();
    var yyyy = today.getFullYear();
    var mm = String(today.getMonth() + 1).padStart(2, "0");
    var dd = String(today.getDate()).padStart(2, "0");
    var isoToday = yyyy + "-" + mm + "-" + dd;
    dateInput.min = isoToday;
    dateInput.value = isoToday;
  }

  populateTestSelect();

  /* Add URL-passed ?test=... into bucket cleanly */
  var params = new URLSearchParams(window.location.search);
  var requested = params.get("test") || params.get("bookTest");
  if (requested && Cart) {
    var canonical = findCanonicalName(requested);
    Cart.add(canonical, Object.prototype.hasOwnProperty.call(priceMap, canonical) ? priceMap[canonical] : undefined);
    if (selectEl) {
      for (var k = 0; k < selectEl.options.length; k += 1) {
        if (selectEl.options[k].value === canonical) {
          selectEl.selectedIndex = k;
          break;
        }
      }
    }
  }

  function syncAddBtn() {
    if (!addBtn || !selectEl) return;
    var inCart = !!(Cart && selectEl.value && Cart.has(selectEl.value));
    addBtn.classList.toggle("is-added", inCart);
    addBtn.textContent = inCart ? "\u2713 Added" : "+ Add";
  }

  if (Cart) {
    Cart.onChange(function () { renderBucket(); syncAddBtn(); });
  }
  renderBucket();
  if (selectEl) selectEl.addEventListener("change", syncAddBtn);
  syncAddBtn();

  if (addBtn && selectEl) {
    addBtn.addEventListener("click", function () {
      var val = selectEl.value;
      if (val && Cart) {
        Cart.add(val, Object.prototype.hasOwnProperty.call(priceMap, val) ? priceMap[val] : undefined);
      }
    });
  }

  [nameInput, phoneInput, dateInput, slotInput, addrInput].forEach(function (el) {
    if (el) {
      ["input", "change"].forEach(function (evt) {
        el.addEventListener(evt, function () {
          var items = Cart ? Cart.getItems() : [];
          var totals = Cart ? Cart.getTotal() : { sum: 0, hasAskPrice: false, count: 0 };
          updateWaLink(items, totals);
        });
      });
    }
  });

  window.book = function () {
    if (!okEl) return;
    var n = nameInput ? nameInput.value.trim() : "";
    var p = phoneInput ? phoneInput.value.replace(/\D/g, "") : "";
    var items = Cart ? Cart.getItems() : [];

    if (!items.length && selectEl && selectEl.value && Cart) {
      Cart.add(selectEl.value);
      items = Cart.getItems();
    }

    okEl.style.display = "block";
    if (!n || p.length !== 10) {
      okEl.textContent = "Please enter your full name and a valid 10-digit mobile number.";
      return;
    }

    var serviceNames = items.map(function (it) { return it.name; }).join(", ");
    var dateText = dateInput && dateInput.value ? " on " + dateInput.value : "";
    var slotText = slotInput && slotInput.value ? " (" + slotInput.value + ")" : "";

    okEl.textContent =
      "Thank you, " + n + ". Your booking request for " + items.length + " service(s) [" +
      serviceNames + "]" + dateText + slotText +
      " is noted — our Bhayandar East team will call " + p + " shortly to confirm.";
  };

  /* Allow selecting a test from navbar live search directly on book.html */
  window.filterCatalogByQuery = function (query) {
    if (!query || !Cart) return;
    var canonical = findCanonicalName(query);
    Cart.add(canonical, Object.prototype.hasOwnProperty.call(priceMap, canonical) ? priceMap[canonical] : undefined);
  };
})();
