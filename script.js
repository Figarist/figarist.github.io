/* ============================================================
   IHOR SIVOCHKA — Bento UI Portfolio
   Vanilla JS: Scroll animations · WebGL overlay · Card tilt
   ============================================================ */

(function () {
  "use strict";

  var uiLang = (document.documentElement.lang || "en").slice(0, 2).toLowerCase();
  var uiCopy = {
    en: {
      copy: "Copy",
      copied: "Copied!",
      copyCode: "Copy Code",
      copiedCode: "Copied! ✔️",
      tzNotice: "Individual lessons (€20 / ~$22 / 1000 UAH) are exclusively for students from Ukraine, Europe, the US, Canada, and Israel. Payment to a Ukrainian sole proprietor (FOP) account."
    },
    uk: {
      copy: "Копіювати",
      copied: "Скопійовано!",
      copyCode: "Копіювати код",
      copiedCode: "Скопійовано! ✔️",
      tzNotice: "Індивідуальні заняття (1000 грн / 20 €) проходять виключно для учнів з України, Європи, США, Канади та Ізраїлю. Оплата на рахунок українського ФОП."
    },
    ru: {
      copy: "Копировать",
      copied: "Скопировано!",
      copyCode: "Копировать код",
      copiedCode: "Скопировано! ✔️",
      tzNotice: "Индивидуальные занятия (1000 грн / 20 €) проходят исключительно для учеников из Украины, Европы, США, Канады и Израиля. Оплата на счёт украинского ФОП."
    },
    ko: {
      copy: "복사",
      copied: "복사됨!",
      copyCode: "코드 복사",
      copiedCode: "복사됨! ✔️",
      tzNotice: "1:1 개인 수업(€20 / ~$22 / 1000 UAH)은 우크라이나, 유럽, 미국, 캐나다, 이스라엘 학생을 대상으로 진행되며, 우크라이나 개인사업자(FOP) 계좌로 결제됩니다."
    },
    pl: {
      copy: "Kopiuj",
      copied: "Skopiowano!",
      copyCode: "Kopiuj kod",
      copiedCode: "Skopiowano! ✔️",
      tzNotice: "Indywidualne lekcje (20 € / ~$22 / 1000 UAH) prowadzone są wyłącznie dla uczniów z Polski, Ukrainy, Europy, USA, Kanady i Izraela. Płatność na konto ukraińskiego FOP."
    }
  };
  var ui = uiCopy[uiLang] || uiCopy.en;

  /* ——————————————————————————————————————————
     1. SCROLL FADE-IN  (Intersection Observer)
  —————————————————————————————————————————— */
  var fadeEls = document.querySelectorAll(".fade-in");

  if ("IntersectionObserver" in window) {
    var lastIntersectTime = 0;
    var batchStaggerCount = 0;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var now = performance.now();
            // If more than 100ms passed since last intersection, reset the batch stagger
            if (now - lastIntersectTime > 100) {
              batchStaggerCount = 0;
            }

            // Staggered delay only for elements entering at the "same" time
            var delay = batchStaggerCount * 80; // 80ms per card in a batch sequence
            batchStaggerCount++;
            lastIntersectTime = now;

            setTimeout(function () {
              entry.target.classList.add("visible");
            }, delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );

    fadeEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show everything immediately
    fadeEls.forEach(function (el) {
      el.classList.add("visible");
    });
  }

  /* ——————————————————————————————————————————
     2. WEBGL GAME PLAYER (Lazy Mount + Fullscreen + GoatCounter)
  —————————————————————————————————————————— */
  var gamePlayer = document.getElementById("game-player");
  if (gamePlayer) {
    var gOverlay = document.getElementById("game-overlay");
    var gWrap = document.getElementById("game-player-wrap");
    var gStatus = document.getElementById("game-status");
    var gFsBtn = document.getElementById("game-fullscreen-btn");
    var gSlug = gamePlayer.getAttribute("data-game-slug") || "game";
    var gLaunched = false;

    var trackGame = function (path) {
      try {
        if (window.goatcounter && typeof window.goatcounter.count === "function") {
          window.goatcounter.count({ path: path, event: true });
        }
      } catch (e) {}
    };

    var launchGame = function () {
      if (gLaunched || !gWrap) return;
      var src = gamePlayer.getAttribute("data-build-src");
      if (!src) return;
      if (src.indexOf("https://play.sivochka.com/") !== 0) {
        console.warn("Game launch blocked: untrusted source");
        return;
      }
      gLaunched = true;
      trackGame("game-launch/" + gSlug);

      var frame = document.createElement("iframe");
      frame.id = "game-iframe";
      frame.className = "game-detail__player-iframe active";
      frame.src = src;
      frame.title = gamePlayer.getAttribute("data-game-title") || "Unity WebGL";
      frame.allow = gamePlayer.getAttribute("data-allow") || "fullscreen; pointer-lock";
      frame.allowFullscreen = true;
      frame.setAttribute("sandbox", "allow-scripts allow-same-origin allow-pointer-lock allow-downloads");
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      frame.onload = function () {
        if (gStatus) {
          gStatus.textContent = gamePlayer.getAttribute("data-running-text") || "● Running in browser";
          gStatus.style.color = "#3f6518";
        }
        if (gFsBtn) gFsBtn.disabled = false;
      };
      gWrap.appendChild(frame);

      if (gStatus) {
        gStatus.textContent = gamePlayer.getAttribute("data-loading-text") || "● Loading WebGL…";
        gStatus.style.color = "#b8d986";
      }
      if (gOverlay) {
        gOverlay.style.transition = "opacity 0.35s ease";
        gOverlay.style.opacity = "0";
        gOverlay.style.pointerEvents = "none";
        setTimeout(function () { gOverlay.style.display = "none"; }, 350);
      }
    };

    if (gOverlay) {
      gOverlay.addEventListener("click", launchGame);
      gOverlay.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); launchGame(); }
      });
    }
    if (gFsBtn && gWrap) {
      gFsBtn.addEventListener("click", function () {
        trackGame("game-fullscreen/" + gSlug);
        if (gWrap.requestFullscreen) gWrap.requestFullscreen();
        else if (gWrap.webkitRequestFullscreen) gWrap.webkitRequestFullscreen();
      });
    }
  }

  /* ——————————————————————————————————————————
     UTILITIES: Throttled MouseMove
     Abstracts rAF throttling and listener cleanup.
  —————————————————————————————————————————— */
  function createThrottledMouseMove(el, updateCallback, resetCallback) {
    var ticking = false;
    var rafId = null;

    var rect = null; // Cached rect

    function handleMouseEnter() {
      rect = el.getBoundingClientRect();
      el.style.transition = "transform 0.1s ease-out";
    }

    function handleMouseMove(e) {
      if (!ticking && rect) {
        rafId = window.requestAnimationFrame(function () {
          updateCallback(e, rect);
          ticking = false;
        });
        ticking = true;
      }
    }

    function handleMouseLeave() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      ticking = false;
      rect = null;
      if (resetCallback) resetCallback();
    }

    el.addEventListener("mouseenter", handleMouseEnter);
    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);
  }

  function debounce(func, wait) {
    var timeout;
    return function () {
      var context = this;
      var args = arguments;
      var later = function () {
        timeout = null;
        func.apply(context, args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  /* ——————————————————————————————————————————
     3. CARD SUBTLE TILT (on mouse move)
     Applies a gentle perspective tilt to hovered cards.
  —————————————————————————————————————————— */
  var tiltCards = document.querySelectorAll(".hub-card");

  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (!prefersReducedMotion) {
    tiltCards.forEach(function (card) {
      createThrottledMouseMove(
        card,
        function (e, rect) {
          var x = e.clientX - rect.left;
          var y = e.clientY - rect.top;
          var cw = rect.width;
          var ch = rect.height;
          var nx = (x / cw - 0.5) * 2;
          var ny = (y / ch - 0.5) * 2;
          var rotateX = -ny * 2.5;
          var rotateY = nx * 2.5;

          card.style.transform =
            "perspective(1000px) rotateX(" +
            rotateX +
            "deg) rotateY(" +
            rotateY +
            "deg)";
        },
        function () {
          card.style.transition = "transform 0.3s ease";
          card.style.transform = "";
        },
      );
    });
  }

  /* ——————————————————————————————————————————
     4. DOODLE PARALLAX on Bio card
  —————————————————————————————————————————— */
  var bioCard = document.getElementById("bio");
  var doodles = bioCard ? bioCard.querySelectorAll(".doodle") : [];

  if (bioCard && doodles.length && !prefersReducedMotion) {
    createThrottledMouseMove(
      bioCard,
      function (e, rect) {
        var x = (e.clientX - rect.left) / rect.width - 0.5;
        var y = (e.clientY - rect.top) / rect.height - 0.5;

        doodles.forEach(function (d, i) {
          var depth = (i + 1) * 6;
          d.style.transform =
            "translate(" + x * depth + "px, " + y * depth + "px)";
        });
      },
      function () {
        doodles.forEach(function (d) {
          d.style.transform = "";
        });
      },
    );
  }

  /* ——————————————————————————————————————————
     5. EMAIL COPY TO CLIPBOARD
  —————————————————————————————————————————— */
  var emailLinks = document.querySelectorAll('a[href^="mailto:"]');

  emailLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      // Don't prevent default, let the mailto string work its magic if they have an app.
      // But also copy it to clipboard if they don't!
      var emailAddress = this.getAttribute("href").replace("mailto:", "");

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard
          .writeText(emailAddress)
          .then(function () {
            var originalHTML = link.innerHTML;
            // Basic check to not duplicate the copied text if clicked rapidly
            if (link.textContent.indexOf(ui.copied) === -1) {
              link.innerHTML = ui.copied;
              setTimeout(function () {
                link.innerHTML = originalHTML;
              }, 2000);
            }
          })
          .catch(function (err) {
            console.error("Failed to copy email: ", err);
          });
      }
    });
  });

  /* ——————————————————————————————————————————
     6. READING PROGRESS
  —————————————————————————————————————————— */
  var pb = document.getElementById("reading-progress-bar");
  if (pb) {
    var ticking = false;
    var scrollableHeight = 0;
const docEl = document.documentElement; // Cache for performance

    function updateScrollHeight() {
      scrollableHeight = docEl.scrollHeight - docEl.clientHeight;
    }

    // Initial calculation
    updateScrollHeight();
    window.addEventListener("resize", debounce(updateScrollHeight, 150), { passive: true });

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          window.requestAnimationFrame(function () {
            var scrollTop = window.scrollY || docEl.scrollTop;
            var percent = 0;

            if (scrollableHeight > 0) {
              percent = (scrollTop / scrollableHeight) * 100;
              // Clamp percent
              if (percent > 100) percent = 100;
              if (percent < 0) percent = 0;
            }

            pb.style.transform = "scaleX(" + (percent / 100) + ")";
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true },
    );
  }
  /* ——————————————————————————————————————————
     7. CODE COPY BUTTONS
  —————————————————————————————————————————— */
  var codeBlocks = document.querySelectorAll("div.highlight");

  codeBlocks.forEach(function (block) {
    if (block.querySelector(".btn-copy-code")) return; // Avoid duplicates

    var button = document.createElement("button");
    button.className = "btn-copy-code";
    button.type = "button";
    button.textContent = ui.copy;
    button.setAttribute("aria-label", ui.copyCode);

    button.addEventListener("click", function () {
      var codeEl = block.querySelector("code");
      if (!codeEl) return;

const code = codeEl.textContent;

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard
          .writeText(code)
          .then(function () {
            button.textContent = ui.copiedCode;
            button.classList.add("copied");

            setTimeout(function () {
              button.textContent = ui.copy;
              button.classList.remove("copied");
            }, 2000);
          })
          .catch(function (err) {
            console.error("Failed to copy code: ", err);
          });
      }
    });

    block.appendChild(button);
  });

  /* ——————————————————————————————————————————
     8. ULTIMATE SEARCH (Lunr.js)
  —————————————————————————————————————————— */
  var searchModal = document.getElementById("search-modal");
  var searchInput = document.getElementById("search-input");
  var searchResults = document.getElementById("search-results");
  var closeSearch = document.getElementById("close-search");
  var searchTrigger = document.getElementById("search-trigger");
  var lunrIndex = null;
  var searchMap = {};

  function toggleSearch(show) {
    if (!searchModal) return;
    if (show) {
      if (!searchModal.open) {
        searchModal.showModal();
        searchInput.focus();
        if (!lunrIndex) initSearch();
      }
    } else {
      searchModal.close();
    }
  }

  function initSearch() {
    // Get localized path from modal's data attribute (passed from Liquid)
    var indexUrl = searchModal
      ? searchModal.getAttribute("data-index-url")
      : "search.json";

    fetch(indexUrl)
      .then(function (response) {
        return response.json();
      })
      .then(function (data) {
        // Construct a map for O(1) lookups during search
        searchMap = Object.create(null);
        data.forEach(function (item) {
          searchMap[item.id] = item;
        });

        lunrIndex = lunr(function () {
          // Disable stemming to ensure technical terms (Unity, C#, etc.) match exactly
          this.pipeline.remove(lunr.stemmer);
          this.searchPipeline.remove(lunr.stemmer);

          // Replace default trimmer (Latin-only \w) with Unicode-aware version
          // Fixes search for Cyrillic (UK, RU) and Korean (KO) text
          this.pipeline.remove(lunr.trimmer);
          this.searchPipeline.remove(lunr.trimmer);
          var unicodeTrimmer = function (token) {
            return token.update(function (s) {
              return s.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
            });
          };
          unicodeTrimmer.label = 'unicodeTrimmer';
          lunr.Pipeline.registerFunction(unicodeTrimmer, 'unicodeTrimmer');
          this.pipeline.add(unicodeTrimmer);
          this.searchPipeline.add(unicodeTrimmer);

          this.ref("id");
          this.field("title", { boost: 10 });
          this.field("tags", { boost: 5 });
          this.field("description", { boost: 3 });
          this.field("content");

          var self = this;
          data.forEach(function (doc) {
            self.add(doc);
          });
        });
      })
      .catch(function (err) {
        console.error("Search index failed to load:", err);
      });
  }

  function executeSearch(query) {
    if (!lunrIndex || !query) {
      searchResults.innerHTML = "";
      return;
    }

    var results = [];
    try {
      results = lunrIndex.search(query + "*"); // Wildcard for better UX
    } catch (e) {
      // lunr throws QueryParseError on syntax such as "foo:bar", "~" or "C++":
      // retry with lunr's special characters stripped.
      var safe = query.replace(/[:~^+*\-\\]/g, " ").trim();
      try {
        results = safe ? lunrIndex.search(safe + "*") : [];
      } catch (e2) {
        results = [];
      }
    }
    var html = "";

    if (results.length > 0) {
      results.forEach(function (result) {
        var item = searchMap[result.ref];
        if (item) {
          var tagsHtml = item.tags
            .split(" ")
            .map(function (t) {
              return t ? '<span class="search-tag">' + t + "</span>" : "";
            })
            .join("");

          html +=
            '<a href="' +
            item.url +
            '" class="search-result-item">' +
            '<div class="search-result-content">' +
            "<h4>" +
            item.title +
            "</h4>" +
            "<p>" +
            (item.description || "") +
            "</p>" +
            '<div class="search-result-tags">' +
            tagsHtml +
            "</div>" +
            "</div>" +
            "</a>";
        }
      });
    } else {
      var noResultsFoundText =
        searchResults.getAttribute("data-no-results") || "No matches found for";
      // The query is user input: build the empty state with textContent, never innerHTML.
      var p = document.createElement("p");
      p.className = "search-no-results";
      p.textContent = noResultsFoundText + ' "' + query + '"';
      searchResults.textContent = "";
      searchResults.appendChild(p);
      return;
    }

    searchResults.innerHTML = html;
  }

  // Event Listeners
  if (searchInput) {
    searchInput.addEventListener(
      "input",
      debounce(function (e) {
        executeSearch(e.target.value);
      }, 200),
    );

    searchInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        var firstResult = searchResults ? searchResults.querySelector(".search-result-item") : null;
        if (firstResult && firstResult.href) {
          e.preventDefault();
          window.location.href = firstResult.href;
        }
      }
    });
  }

  if (closeSearch) {
    closeSearch.addEventListener("click", function () {
      toggleSearch(false);
    });
  }

  // Keyboard Shortcuts
  window.addEventListener("keydown", function (e) {
    var isMac = navigator.platform.toUpperCase().indexOf("MAC") >= 0;
    var metaKey = isMac ? e.metaKey : e.ctrlKey;

    if (metaKey && e.key === "k") {
      e.preventDefault();
      toggleSearch(!searchModal.open);
    }
  });

  // Close on backdrop click (native dialog behavior)
  if (searchModal) {
    searchModal.addEventListener("click", function (e) {
      if (e.target === searchModal) {
        toggleSearch(false);
      }
    });

    // Handle trigger state update via trigger logic directly above
    if (searchTrigger) {
      searchTrigger.addEventListener("click", function () {
        toggleSearch(!searchModal.open);
      });
    }
  }

  /* ——————————————————————————————————————————
     9. LANGUAGE SWITCH — Dropdown & Save Preference
  —————————————————————————————————————————— */
  var langDropdowns = document.querySelectorAll('.lang-dropdown');
  function closeAllLangDropdowns(except) {
    langDropdowns.forEach(function (dd) {
      if (dd === except) return;
      var btn = dd.querySelector('.lang-dropdown__toggle');
      var m = dd.querySelector('.lang-dropdown__menu');
      if (btn) btn.setAttribute('aria-expanded', 'false');
      if (m) m.hidden = true;
    });
  }

  langDropdowns.forEach(function (dropdown) {
    var toggle = dropdown.querySelector('.lang-dropdown__toggle');
    var menu = dropdown.querySelector('.lang-dropdown__menu');
    var items = dropdown.querySelectorAll('.lang-dropdown__item[data-lang]');
    if (!toggle || !menu) return;

    function setOpen(open) {
      if (open) closeAllLangDropdowns(dropdown);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      menu.hidden = !open;
    }

    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(menu.hidden);
    });

    dropdown.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) {
        e.preventDefault();
        e.stopPropagation();
        setOpen(false);
        toggle.focus();
      }
    });

    items.forEach(function (link) {
      link.addEventListener('click', function () {
        var selectedLang = this.getAttribute('data-lang');
        if (selectedLang) {
          localStorage.setItem('preferred_lang', selectedLang.toLowerCase());
        }
        setOpen(false);
      });
    });
  });

  if (langDropdowns.length > 0) {
    document.addEventListener('click', function (e) {
      langDropdowns.forEach(function (dropdown) {
        if (!dropdown.contains(e.target)) {
          var btn = dropdown.querySelector('.lang-dropdown__toggle');
          var m = dropdown.querySelector('.lang-dropdown__menu');
          if (btn) btn.setAttribute('aria-expanded', 'false');
          if (m) m.hidden = true;
        }
      });
    });
  }

  /* ——————————————————————————————————————————
     10. MOBILE NAVIGATION
     Native <details> remains the no-JS fallback. JS only adds the
     expected Escape, outside-click and focus-return behavior.
  —————————————————————————————————————————— */
  var mobileMenus = document.querySelectorAll(".mobile-menu");

  mobileMenus.forEach(function (menu) {
    var summary = menu.querySelector("summary");
    var menuLinks = menu.querySelectorAll(".mobile-menu__panel a");

    if (!summary) return;

    function syncExpandedState() {
      summary.setAttribute("aria-expanded", menu.open ? "true" : "false");
    }

    menu.addEventListener("toggle", syncExpandedState);

    menu.addEventListener("keydown", function (e) {
      if (e.key !== "Escape" || !menu.open) return;
      e.preventDefault();
      e.stopPropagation();
      menu.removeAttribute("open");
      summary.focus();
    });

    menuLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        menu.removeAttribute("open");
      });
    });

    document.addEventListener("pointerdown", function (e) {
      if (menu.open && !menu.contains(e.target)) {
        menu.removeAttribute("open");
      }
    });

    syncExpandedState();
  });

  /* ——————————————————————————————————————————
     11. TUTORING MOBILE STICKY BAR
     Shows the floating bar on mobile whenever no other
     Telegram button of the page is on screen.
  —————————————————————————————————————————— */
  var tutoringMobileBar = document.querySelector(".tutoring-mobile-bar");
  var pageCtas = document.querySelectorAll(".tutoring-page .tutoring-button");

  if (tutoringMobileBar && pageCtas.length && "IntersectionObserver" in window) {
    var ctasOnScreen = new Set();
    var syncMobileBar = function () {
      tutoringMobileBar.classList.toggle("is-visible", window.scrollY > 180 && ctasOnScreen.size === 0);
    };
    var barObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) ctasOnScreen.add(entry.target);
        else ctasOnScreen.delete(entry.target);
      });
      syncMobileBar();
    }, { rootMargin: "0px 0px -70px 0px" }); // a button hidden behind the bar itself does not count
    pageCtas.forEach(function (el) { barObserver.observe(el); });
    window.addEventListener("scroll", syncMobileBar, { passive: true });
  }

  document.querySelectorAll(".case-card__media").forEach(function (media) {
    var cover = media.querySelector(".case-card__cover");
    var btns = media.querySelectorAll(".case-gallery__btn");
    if (!cover || !btns.length) return;
    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nextSrc = btn.getAttribute("data-case-src");
        var nextAlt = btn.getAttribute("data-case-alt") || "";
        if (nextSrc) {
          cover.setAttribute("src", nextSrc);
          cover.setAttribute("alt", nextAlt);
        }
        btns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
      });
    });
  });

  /* ——————————————————————————————————————————
     12. UNIVERSAL CONTACT MODAL & EMAIL ASSEMBLY
  —————————————————————————————————————————— */
  function initContactModal() {
    var modal = document.getElementById("contact-modal");
    var emailFromEl = function (el) {
      var u = el.getAttribute("data-email-u");
      var d = el.getAttribute("data-email-d");
      return u && d ? u + "@" + d : "";
    };

    // Assemble emails in JS so Cloudflare Email Obfuscation never rewrites them.
    document.querySelectorAll("[data-email-display][data-email-u][data-email-d]").forEach(function (el) {
      var addr = emailFromEl(el);
      if (addr) el.textContent = addr;
    });
    document.querySelectorAll("[data-email-link][data-email-u][data-email-d]").forEach(function (el) {
      var addr = emailFromEl(el);
      if (addr) el.setAttribute("href", "mailto:" + addr);
    });

    if (!modal) return;
    var tgUrl = modal.getAttribute("data-tg-url") || "https://t.me/Figarist";
    var waUrl = modal.getAttribute("data-wa-url") || "https://wa.me/380661326026";
    var emailAddr = emailFromEl(modal);
    var emailSubject = modal.getAttribute("data-email-subject") || "";
    var defaultMsg = modal.getAttribute("data-default-msg") || "";
    var closeBtn = document.getElementById("contact-modal-close");
    var previewEl = document.getElementById("contact-modal-preview");
    var msgEl = document.getElementById("contact-modal-msg");
    var tgLink = modal.querySelector('[data-contact-channel="telegram"]');
    var waLink = modal.querySelector('[data-contact-channel="whatsapp"]');
    var emailLink = modal.querySelector('[data-contact-channel="email"]');
    var lastTrigger = null;
    var currentMsg = "";

    function applyLinks(message) {
      var text = (message || "").trim();
      var enc = text ? encodeURIComponent(text) : "";
      if (tgLink) tgLink.setAttribute("href", enc ? tgUrl + "?text=" + enc : tgUrl);
      if (waLink) waLink.setAttribute("href", enc ? waUrl + "?text=" + enc : waUrl);
      if (emailLink && emailAddr) {
        var qp = [];
        if (emailSubject) qp.push("subject=" + encodeURIComponent(emailSubject));
        if (enc) qp.push("body=" + enc);
        emailLink.setAttribute("href", "mailto:" + emailAddr + (qp.length ? "?" + qp.join("&") : ""));
      }
    }

    function openContactModal(opts) {
      opts = opts || {};
      var source = opts.source || "cta";
      var rawMsg = typeof opts.message === "string" && opts.message.trim() ? opts.message.trim() : defaultMsg.trim();
      var showPreview = !!(opts.showPreview || (source === "calculator" && opts.message));
      currentMsg = rawMsg;
      applyLinks(rawMsg);
      if (previewEl) previewEl.hidden = !showPreview;
      if (msgEl) msgEl.value = rawMsg;
      if (modal.open) return;
      if (typeof modal.showModal === "function") modal.showModal();
      else modal.setAttribute("open", "");
      if (window.goatcounter && typeof window.goatcounter.count === "function") {
        window.goatcounter.count({ path: "contact-modal-open", title: source, event: true });
      }
    }

    function closeContactModal() {
      if (typeof modal.close === "function" && modal.open) modal.close();
      else modal.removeAttribute("open");
    }

    window.openContactModal = openContactModal;

    document.addEventListener("click", function (e) {
      var trigger = e.target && e.target.closest ? e.target.closest("[data-contact-trigger]") : null;
      if (!trigger) return;
      e.preventDefault();
      lastTrigger = trigger;
      openContactModal({
        source: trigger.getAttribute("data-contact-source") || "cta",
        message: trigger.getAttribute("data-contact-message") || "",
        showPreview: trigger.getAttribute("data-contact-preview") === "1"
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeContactModal);
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeContactModal();
    });
    modal.addEventListener("cancel", function (e) {
      e.preventDefault();
      closeContactModal();
    });
    modal.addEventListener("close", function () {
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
        lastTrigger = null;
      }
    });

    function copyText(text, onDone) {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(onDone, fallbackCopy);
        return;
      }
      fallbackCopy();
      function fallbackCopy() {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (err) {}
        document.body.removeChild(ta);
        onDone();
      }
    }

    function flashCopied(btn) {
      var span = btn.querySelector("span");
      if (!span) return;
      if (!btn.dataset.origLabel) btn.dataset.origLabel = span.textContent;
      clearTimeout(btn._copyTimer);
      span.textContent = btn.getAttribute("data-copied-text") || ui.copied;
      btn.classList.add("is-copied");
      btn._copyTimer = setTimeout(function () {
        span.textContent = btn.dataset.origLabel;
        btn.classList.remove("is-copied");
      }, 2000);
    }

    modal.addEventListener("click", function (e) {
      var btn = e.target && e.target.closest ? e.target.closest("[data-copy-value],[data-copy-email],[data-copy-message]") : null;
      if (!btn) return;
      var value = "";
      if (btn.hasAttribute("data-copy-message")) value = msgEl ? msgEl.value : currentMsg;
      else if (btn.hasAttribute("data-copy-email")) value = emailFromEl(btn) || emailAddr;
      else value = btn.getAttribute("data-copy-value") || "";
      if (!value) return;
      copyText(value, function () { flashCopied(btn); });
    });

    applyLinks(defaultMsg);
  }
  initContactModal();

  // Tutoring Track Selector + PC Check + Soft Region Notice
  (function () {
    var page = document.querySelector(".tutoring-page");
    if (page && window.Intl) {
      try {
        var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
        if (/^(Europe\/(Moscow|Minsk|Samara|Saratov|Volgograd|Kaliningrad)|Asia\/(Yekaterinburg|Novosibirsk|Omsk|Krasnoyarsk|Irkutsk|Vladivostok))/.test(tz)) {
          var note = document.createElement("p");
          note.className = "tz-notice";
          note.textContent = ui.tzNotice;
          page.insertBefore(note, page.firstChild);
        }
      } catch (e) {}
    }
  })();

  // Lead attribution without any browser storage (lead-source/<origin>): the origin is worked out at click time
  // from ?ref=<tool>, the referrer (external site or the previous page on this site) and the current page.
  (function () {
    if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) return;
    var tools = ["canirunUnity", "lego-catalog", "OGCruncher", "pyScratch", "wearview"];
    var fromPath = function (p) {
      if (/^\/(canirunUnity|lego-catalog|OGCruncher|pyScratch|wearview)\b/.test(p)) return "tool:" + p.split("/")[1];
      if (/^(?:\/(?:uk|ru|ko|pl))?\/tools\/code-translator\b/.test(p)) return "tool:code-translator";
      var m = p.match(/\/blog\/([^/]+)/);
      if (m) return "blog:" + m[1];
      m = p.match(/\/games\/([^/]+)/);
      return m ? "game:" + m[1] : "";
    };
    var leadOrigin = function () {
      var qr = (new URLSearchParams(location.search).get("ref") || "").toLowerCase();
      for (var i = 0; i < tools.length; i++) if (tools[i].toLowerCase() === qr) return "tool:" + tools[i];
      var ref = document.referrer;
      if (ref) {
        try {
          var u = new URL(ref);
          // Arriving from a local preview (localhost:4000) is the owner testing: never record a lead for it.
          if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(u.hostname)) return "dev";
          if (u.hostname.replace(/^www\./, "") !== location.hostname.replace(/^www\./, "")) return "ext:" + u.hostname;
          var o = fromPath(u.pathname);
          if (o) return o;
        } catch (e) {}
      }
      return fromPath(location.pathname) || "direct";
    };
    document.addEventListener("click", function (e) {
      // Fire lead-source/<origin> for any contact modal channel ([data-lead-channel]) and legacy tutoring Telegram links.
      var target = e.target && e.target.closest ? e.target.closest('[data-lead-channel], a[data-goatcounter-click^="tutoring-"][data-goatcounter-click*="telegram"]') : null;
      if (!target || !window.goatcounter || typeof window.goatcounter.count !== "function") return;
      var origin = leadOrigin();
      if (origin !== "dev") window.goatcounter.count({ path: "lead-source/" + origin, event: true });
    });
  })();

  // Blog -> tutoring: tutoring links inside a post body are plain Markdown links with no data-goatcounter-click,
  // so count them here as post-tutoring-<post slug> (same data as a pageview, see /privacy/).
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest('.post-body a[href*="/tutoring/"]') : null;
    if (!a || a.hasAttribute("data-goatcounter-click") || !window.goatcounter || typeof window.goatcounter.count !== "function") return;
    var m = location.pathname.match(/\/blog\/([^/]+)/);
    window.goatcounter.count({ path: "post-tutoring-" + (m ? m[1] : "post"), title: a.getAttribute("href"), event: true });
  });

  // Click-to-load YouTube: no request reaches YouTube/Google until the visitor presses play.
  document.addEventListener("click", function (e) {
    var btn = e.target && e.target.closest ? e.target.closest("button[data-yt-src]") : null;
    if (!btn) return;
    var f = document.createElement("iframe");
    f.className = "tutoring-video";
    f.src = btn.getAttribute("data-yt-src") + "?autoplay=1";
    f.title = btn.getAttribute("data-yt-title") || "";
    f.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    f.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");
    f.setAttribute("allowfullscreen", "");
    btn.replaceWith(f);
  });

})();

// Service Worker Registration
if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker
      .register("/sw.js")
      .then(function (reg) {
        console.log("SW registered:", reg);
      })
      .catch(function () {});
  });
}

// Seasonal falling snow (decor only, ends 2027-01-10)
(function () {
  "use strict";
  var SNOW_UNTIL = "2027-01-10";
  if (document.documentElement.dataset.snow === "off") return;
  var now = new Date();
  var today = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
  if (today > SNOW_UNTIL) return;
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var GLYPHS = ["❄", "❅", "•"];
  function rnd(min, max) { return min + Math.random() * (max - min); }
  function start() {
    if (document.querySelector(".snow")) return;
    var count = window.innerWidth < 600 ? 12 : 22;
    var layer = document.createElement("div");
    layer.className = "snow";
    layer.setAttribute("aria-hidden", "true");
    for (var i = 0; i < count; i++) {
      var f = document.createElement("span");
      var dur = rnd(10, 19);
      f.className = "snow-flake";
      f.textContent = GLYPHS[i % GLYPHS.length];
      f.style.left = rnd(0, 100).toFixed(1) + "%";
      f.style.fontSize = Math.round(rnd(10, 20)) + "px";
      f.style.opacity = rnd(0.28, 0.6).toFixed(2);
      f.style.animationDuration = dur.toFixed(1) + "s";
      f.style.animationDelay = "-" + rnd(0, dur).toFixed(1) + "s";
      f.style.setProperty("--sway", Math.round(rnd(12, 36)) * (i % 2 ? 1 : -1) + "px");
      layer.appendChild(f);
    }
    document.body.appendChild(layer);
    document.addEventListener("visibilitychange", function () {
      layer.classList.toggle("is-paused", document.hidden);
    });
  }
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, { once: true });
})();
