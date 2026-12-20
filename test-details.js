/* ==========================================================================
   Adinika Healthcare Diagnostic — Dedicated Individual Test Details Page
   Uses ADK_ORGANS, ADK_OTHER (test-data.js) and ADK_TEST_META (test-meta.js)
   ========================================================================== */
(function () {
  "use strict";

  var BASE_ORGANS = Array.isArray(window.ADK_ORGANS) ? window.ADK_ORGANS : [];
  var OTHER_TESTS = Array.isArray(window.ADK_OTHER) ? window.ADK_OTHER : [];
  var Meta = window.ADK_TEST_META;

  var useHtmlFallback =
    window.location.protocol === "file:" ||
    /^(localhost|127\.0\.0\.1|0\.0\.0\.0)$/i.test(window.location.hostname) ||
    /\.html$/i.test(window.location.pathname);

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

  function organUrl(id) {
    if (useHtmlFallback) {
      return "organ-tests.html?organ=" + encodeURIComponent(id || "heart");
    }
    return ORGAN_TO_PATH[id] || "/services=heart";
  }

  function detailsUrl(testName) {
    if (Meta && typeof Meta.getTestUrl === "function") {
      return Meta.getTestUrl(testName, useHtmlFallback);
    }
    var base = useHtmlFallback ? "test-details.html" : "/test-details";
    return base + "?test=" + encodeURIComponent(testName);
  }

  function bookUrl(testName) {
    var base = useHtmlFallback ? "book.html" : "/book";
    return testName ? base + "?test=" + encodeURIComponent(testName) : base;
  }

  function priceText(p) {
    return p ? "\u20b9" + p : "Ask for price";
  }

  /* Populate flattened search catalog for navbar.js */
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

  var WHATSAPP_NUMBER = "919870969797";
  var defaultWaHref =
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent("Hi Adinika Healthcare, I have a question about diagnostic tests.");
  document.querySelectorAll("[data-whatsapp]").forEach(function (el) {
    el.setAttribute("href", defaultWaHref);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  function findRelatedTests(organId, currentName, groupTitle) {
    var list = [];
    var needle = String(currentName || "").toLowerCase();

    if (organId === "other") {
      var sameCat = [];
      var rest = [];
      OTHER_TESTS.forEach(function (t) {
        if (t[0].toLowerCase() === needle) return;
        var item = { name: t[0], price: t[1], organId: "other", organLabel: "Other Tests", groupTitle: t[2] || "Specialized Tests" };
        if (t[2] === groupTitle) sameCat.push(item);
        else rest.push(item);
      });
      list = sameCat.concat(rest);
    } else {
      for (var i = 0; i < BASE_ORGANS.length; i += 1) {
        if (BASE_ORGANS[i].id === organId) {
          BASE_ORGANS[i].groups.forEach(function (g) {
            g.tests.forEach(function (t) {
              if (t[0].toLowerCase() === needle) return;
              list.push({
                name: t[0],
                price: t[1],
                organId: BASE_ORGANS[i].id,
                organLabel: BASE_ORGANS[i].label,
                groupTitle: g.title
              });
            });
          });
          break;
        }
      }
    }
    return list.slice(0, 6);
  }

  function renderRelated(detail) {
    var grid = document.getElementById("td-related-grid");
    var sec = document.getElementById("td-related-sec");
    if (!grid || !sec) return;

    var related = findRelatedTests(detail.organId, detail.name, detail.groupTitle);
    grid.innerHTML = "";
    if (!related.length) {
      sec.hidden = true;
      return;
    }
    sec.hidden = false;

    related.forEach(function (item) {
      var d = Meta ? Meta.getDetails(item.name, item.price, item.organId, item.organLabel, item.groupTitle) : null;

      var card = document.createElement("article");
      card.className = "organ-test-card";

      var top = document.createElement("div");
      top.className = "organ-test-top";

      var testTitle = document.createElement("h3");
      testTitle.className = "organ-test-name";
      testTitle.textContent = item.name;

      var price = document.createElement("div");
      price.className = item.price ? "organ-test-price" : "organ-test-price organ-test-price--ask";
      price.textContent = priceText(item.price);

      top.appendChild(testTitle);
      top.appendChild(price);

      var specs = document.createElement("div");
      specs.className = "organ-test-specs";
      if (d) {
        var s1 = document.createElement("span");
        s1.textContent = d.specimen;
        var s2 = document.createElement("span");
        s2.textContent = d.fasting;
        var s3 = document.createElement("span");
        s3.textContent = d.reportTime;
        specs.appendChild(s1);
        specs.appendChild(s2);
        specs.appendChild(s3);
      }

      var foot = document.createElement("div");
      foot.className = "organ-test-foot";

      var viewLink = document.createElement("a");
      viewLink.className = "organ-view-btn";
      viewLink.href = detailsUrl(item.name);
      viewLink.textContent = "View Details";

      var addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.className = "organ-add-btn";
      addBtn.setAttribute("data-add-cart", item.name);
      addBtn.setAttribute("data-add-price", String(item.price || 0));
      addBtn.setAttribute("data-add-label", "+ Add to Cart");
      if (window.AdinikaCart && window.AdinikaCart.has(item.name)) {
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
  }

  function renderFaqs(faqs) {
    var faqList = document.getElementById("td-faq-list");
    if (!faqList) return;
    faqList.innerHTML = "";

    faqs.forEach(function (item, idx) {
      var wrap = document.createElement("div");
      wrap.className = "td-faq-item";

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "td-faq-trigger";
      btn.setAttribute("aria-expanded", idx === 0 ? "true" : "false");
      var panelId = "td-faq-panel-" + idx;
      btn.setAttribute("aria-controls", panelId);

      var qSpan = document.createElement("span");
      qSpan.textContent = item.q;
      var iconSpan = document.createElement("span");
      iconSpan.className = "td-faq-icon";
      iconSpan.setAttribute("aria-hidden", "true");
      iconSpan.textContent = idx === 0 ? "\u2212" : "+";

      btn.appendChild(qSpan);
      btn.appendChild(iconSpan);

      var panel = document.createElement("div");
      panel.id = panelId;
      panel.className = "td-faq-panel";
      panel.hidden = idx !== 0;
      panel.textContent = item.a;

      btn.addEventListener("click", function () {
        var expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!expanded));
        panel.hidden = expanded;
        iconSpan.textContent = expanded ? "+" : "\u2212";
      });

      wrap.appendChild(btn);
      wrap.appendChild(panel);
      faqList.appendChild(wrap);
    });
  }

  function applyTest(testName, updateUrl) {
    var fallbackName = "CBC - Complete Blood Count";
    var targetName = testName && String(testName).trim() ? String(testName).trim() : fallbackName;
    var detail = Meta
      ? Meta.getDetails(targetName)
      : {
          name: targetName,
          price: null,
          organId: "heart",
          organLabel: "Diagnostic Tests",
          groupTitle: "Diagnostic Panel",
          specimen: "Blood Sample",
          fasting: "No Fasting Required",
          reportTime: "Same Day",
          homeCollection: true,
          collectionMode: "Home Collection & Lab",
          aka: "Diagnostic Test",
          summary: "",
          overview: "",
          parameters: null,
          preparation: [],
          faqs: []
        };

    /* SEO & Page Title */
    var seoTitle = detail.name + " Test in Bhayandar East — Price, Prep & Details | Adinika Healthcare";
    var seoDesc =
      detail.name +
      " (" +
      priceText(detail.price) +
      ") — Sample: " +
      detail.specimen +
      ", " +
      detail.fasting +
      ", Report in " +
      detail.reportTime +
      " at Adinika Healthcare Diagnostic.";
    document.title = seoTitle;
    [["meta[name='description']", seoDesc], ["meta[property='og:title']", seoTitle], ["meta[name='twitter:title']", seoTitle], ["meta[property='og:description']", seoDesc], ["meta[name='twitter:description']", seoDesc]].forEach(function (pair) {
      var el = document.querySelector(pair[0]);
      if (el) el.setAttribute("content", pair[1]);
    });
    var canonicalUrl = Meta && typeof Meta.toTestSlug === "function"
      ? "https://adinikahealthcare.vercel.app/test=" + Meta.toTestSlug(detail.name)
      : "https://adinikahealthcare.vercel.app/test-details?test=" + encodeURIComponent(detail.name);
    var canonicalEl = document.querySelector("link[rel='canonical']");
    if (canonicalEl) canonicalEl.setAttribute("href", canonicalUrl);
    var ogUrlEl = document.querySelector("meta[property='og:url']");
    if (ogUrlEl) ogUrlEl.setAttribute("content", canonicalUrl);

    /* Breadcrumb */
    var organLink = document.getElementById("td-organ-link");
    if (organLink) {
      organLink.textContent = detail.organLabel;
      organLink.href = organUrl(detail.organId);
    }
    var crumbEl = document.getElementById("td-crumb");
    if (crumbEl) crumbEl.textContent = detail.name;

    /* Main Hero Card */
    var catBadge = document.getElementById("td-cat-badge");
    if (catBadge) catBadge.textContent = detail.groupTitle;

    var modeBadge = document.getElementById("td-mode-badge");
    if (modeBadge) {
      modeBadge.textContent = detail.homeCollection ? "Home Sample Collection Available" : "In-Centre Lab Visit";
      modeBadge.className = detail.homeCollection ? "td-badge td-badge--green" : "td-badge td-badge--amber";
    }

    var titleEl = document.getElementById("td-title");
    if (titleEl) titleEl.textContent = detail.name;

    var summaryEl = document.getElementById("td-summary");
    if (summaryEl) summaryEl.textContent = detail.summary;

    var akaEl = document.getElementById("td-aka");
    if (akaEl) akaEl.textContent = detail.aka || detail.groupTitle;

    var setSpec = function (id, val) {
      var el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    setSpec("td-specimen", detail.specimen);
    setSpec("td-fasting", detail.fasting);
    setSpec("td-tat", detail.reportTime);
    setSpec("td-collection", detail.collectionMode);

    /* Overview & Parameters */
    var overviewEl = document.getElementById("td-overview");
    if (overviewEl) overviewEl.textContent = detail.overview;

    var paramsWrap = document.getElementById("td-params-wrap");
    var paramsList = document.getElementById("td-params-list");
    if (paramsWrap && paramsList) {
      paramsList.innerHTML = "";
      if (detail.parameters && detail.parameters.length) {
        detail.parameters.forEach(function (p) {
          var li = document.createElement("li");
          li.textContent = p;
          paramsList.appendChild(li);
        });
        paramsWrap.hidden = false;
      } else {
        paramsWrap.hidden = true;
      }
    }

    /* Preparation */
    var prepList = document.getElementById("td-prep-list");
    if (prepList) {
      prepList.innerHTML = "";
      detail.preparation.forEach(function (step) {
        var li = document.createElement("li");
        li.textContent = step;
        prepList.appendChild(li);
      });
    }

    /* FAQs */
    renderFaqs(detail.faqs || []);

    /* Sidebar Price & Actions */
    var priceEl = document.getElementById("td-price");
    if (priceEl) {
      priceEl.textContent = priceText(detail.price);
      priceEl.className = detail.price ? "td-price-amount" : "td-price-amount td-price-amount--ask";
    }

    setSpec(
      "td-side-mode",
      detail.homeCollection
        ? "Doorstep Home Pickup (From 7:00 AM)"
        : "Walk-in / Scheduled Visit at Bhayandar East Lab"
    );
    setSpec("td-side-tat", "Report in " + detail.reportTime + " · WhatsApp & PDF");

    var addBtn = document.getElementById("td-add-cart");
    if (addBtn) {
      addBtn.setAttribute("data-add-cart", detail.name);
      addBtn.setAttribute("data-add-price", String(detail.price || 0));
      addBtn.setAttribute("data-add-label", "+ Add to Cart");
      if (window.AdinikaCart && window.AdinikaCart.has(detail.name)) {
        addBtn.classList.add("is-added");
        addBtn.setAttribute("aria-pressed", "true");
        addBtn.textContent = "\u2713 Added to Cart";
      } else {
        addBtn.classList.remove("is-added");
        addBtn.setAttribute("aria-pressed", "false");
        addBtn.textContent = "+ Add to Cart";
      }
    }

    var bookEl = document.getElementById("td-book-link");
    if (bookEl) {
      bookEl.href = bookUrl(detail.name);
      bookEl.onclick = function () {
        if (window.AdinikaCart) {
          window.AdinikaCart.add(detail.name, detail.price || 0);
        }
      };
    }

    var waEl = document.getElementById("td-wa-link");
    if (waEl) {
      waEl.href =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(
          "Hi Adinika Healthcare, I would like to know more / book " +
            detail.name +
            (detail.price ? " (\u20b9" + detail.price + ")" : "") +
            "."
        );
    }

    var backBtn = document.getElementById("td-back-all-btn");
    if (backBtn) {
      backBtn.href = organUrl(detail.organId);
      backBtn.textContent = "All " + detail.organLabel + " Tests \u2192";
    }

    renderRelated(detail);

    if (updateUrl && window.history && window.history.replaceState) {
      window.history.replaceState(null, "", detailsUrl(detail.name));
    }
  }

  /* Support navbar.js live test search jumping right to that test's details page */
  window.filterCatalogByQuery = function (query) {
    var q = (query || "").trim();
    if (!q) return;
    applyTest(q, true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  var params = new URLSearchParams(window.location.search);
  var pathMatch = (window.location.pathname || "").match(/^\/?test=(.+)$/i);
  var requestedTest = (pathMatch ? decodeURIComponent(pathMatch[1]) : "") || params.get("test") || params.get("q") || "CBC - Complete Blood Count";
  applyTest(requestedTest, false);
})();
