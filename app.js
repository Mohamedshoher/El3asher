(function () {
  const CATALOG = window.MUSHAF_CATALOG;
  const PAGES = window.MUSHAF_PAGES;
  const AVAILABLE = CATALOG.availablePages;

  const state = {
    currentPageNum: 1,
    currentData: null,
    typeFilter: "all", // 'all' | 'farsh' | 'usul'
    qariFilter: "all",
    studyMode: false,
    selectedTokenId: null,
    fontScale: 1.65,
    mobileCustomZoom: false,
    quiz: {
      index: 0,
      score: 0,
      answered: false
    }
  };

  let tokenMap = new Map();
  let orderedInteractiveTokens = [];

  // عناصر الواجهة
  const elLines = document.getElementById("mushaf-lines");
  const elBannerSurah = document.getElementById("banner-surah");
  const elBannerJuz = document.getElementById("banner-juz");
  const elPageBadge = document.getElementById("page-num-badge");
  const elPrevPageBtn = document.getElementById("btn-prev-page");
  const elNextPageBtn = document.getElementById("btn-next-page");

  const elSurahOpening = document.getElementById("surah-opening");
  const elSurahHeadpiece = document.getElementById("surah-headpiece");
  const elBasmalahBanner = document.getElementById("basmalah-banner");
  const elSideHizb = document.getElementById("mushaf-side-hizb");
  const elHizbPill = document.getElementById("hizb-pill");
  const elMobileHizbTag = document.getElementById("mobile-hizb-tag");

  const elSideDrawer = document.getElementById("side-drawer");
  const elDrawerBackdrop = document.getElementById("drawer-backdrop");
  const elOpenDrawerBtn = document.getElementById("btn-open-drawer");
  const elCloseDrawerBtn = document.getElementById("btn-close-drawer");
  const elDrawerSubtitle = document.getElementById("drawer-subtitle");
  const elSurahNavList = document.getElementById("surah-nav-list");
  const elPagePills = document.getElementById("page-pills");
  const elActiveChip = document.getElementById("active-filter-chip");
  const elQariPills = document.getElementById("qari-pills");
  const elStudyBtn = document.getElementById("btn-study-mode");

  const elWordModal = document.getElementById("word-modal");
  const elWordModalContent = document.getElementById("word-modal-content");

  const elIndexModal = document.getElementById("index-modal");
  const elIndexTitle = document.getElementById("index-modal-title");
  const elFarshList = document.getElementById("farsh-list");
  const elUsulTableBody = document.getElementById("usul-table-body");
  const elShawahidList = document.getElementById("shawahid-list");
  const elTabBtnNotes = document.getElementById("tab-btn-notes");
  const elExtraNotesList = document.getElementById("extra-notes-list");

  const elQuizModal = document.getElementById("quiz-modal");
  const elQuizTitle = document.getElementById("quiz-title");
  const elQuizBody = document.getElementById("quiz-body");
  const elQuickNavModal = document.getElementById("quick-nav-modal");
  const elQuickNavTitle = document.getElementById("quick-nav-title");
  const elQuickNavBody = document.getElementById("quick-nav-body");
  const elToast = document.getElementById("toast-msg");

  let toastTimer = null;
  let ignorePopStateCount = 0;

  function hasAnyOverlayOpen() {
    return (
      !elWordModal.classList.contains("hidden") ||
      !elIndexModal.classList.contains("hidden") ||
      !elQuizModal.classList.contains("hidden") ||
      (elQuickNavModal && !elQuickNavModal.classList.contains("hidden")) ||
      elSideDrawer.classList.contains("is-open")
    );
  }

  function pushOverlayHistory() {
    if (window.history && window.history.pushState) {
      if (!window.history.state || !window.history.state.mushafOverlay) {
        const targetUrl = window.location.hash || `#page=${state.currentPageNum}`;
        window.history.pushState({ mushafOverlay: true }, "", targetUrl);
      }
    }
  }

  function popOverlayHistoryIfIdle() {
    if (!hasAnyOverlayOpen() && window.history && window.history.state && window.history.state.mushafOverlay) {
      ignorePopStateCount += 1;
      window.history.back();
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(message) {
    elToast.textContent = message;
    elToast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      elToast.classList.add("hidden");
    }, 2200);
  }

  function openDrawer() {
    elDrawerBackdrop.classList.remove("hidden");
    elSideDrawer.classList.add("is-open");
    elSideDrawer.setAttribute("aria-hidden", "false");
    elOpenDrawerBtn.setAttribute("aria-expanded", "true");
    pushOverlayHistory();
  }

  function closeDrawer(fromPopState = false) {
    if (!elSideDrawer.classList.contains("is-open")) return;
    elSideDrawer.classList.remove("is-open");
    elDrawerBackdrop.classList.add("hidden");
    elSideDrawer.setAttribute("aria-hidden", "true");
    elOpenDrawerBtn.setAttribute("aria-expanded", "false");
    if (!fromPopState) popOverlayHistoryIfIdle();
  }

  function getQariName(qariId) {
    const q = CATALOG.qaris.find((item) => item.id === qariId);
    return q ? q.name : "";
  }

  function getFilteredRulesForToken(token) {
    const DATA = state.currentData;
    if (!DATA || !token || !token.ruleIds) return [];
    return token.ruleIds
      .map((id) => DATA.rules[id])
      .filter((rule) => {
        if (!rule) return false;
        if (state.typeFilter !== "all" && rule.type !== state.typeFilter) {
          return false;
        }
        if (state.qariFilter !== "all") {
          return Array.isArray(rule.qariIds) && rule.qariIds.includes(state.qariFilter);
        }
        return true;
      });
  }

  function getTokenVisualCategory(rules) {
    const hasFarsh = rules.some((r) => r.type === "farsh");
    const hasUsul = rules.some((r) => r.type === "usul");
    if (hasFarsh) return "farsh";
    if (hasUsul) return "usul";
    return null;
  }

  function renderShahidParts(parts) {
    return parts
      .map((part) => {
        if (part.ramz) {
          return `<span class="ramz-char" title="${escapeHtml(part.ramz)}">${escapeHtml(part.text)}</span>`;
        }
        return escapeHtml(part.text);
      })
      .join("");
  }

  function collectShahidRumuz(shahid) {
    const items = [];
    shahid.lines.forEach((line) => {
      line.parts.forEach((p) => {
        if (p.ramz && !items.includes(p.ramz)) {
          items.push(p.ramz);
        }
      });
    });
    return items;
  }

  function loadPageScript(pageNum) {
    return new Promise((resolve, reject) => {
      if (PAGES[pageNum]) {
        resolve(PAGES[pageNum]);
        return;
      }
      const script = document.createElement("script");
      script.src = `pages/page-${pageNum}.js`;
      script.onload = () => {
        if (PAGES[pageNum]) resolve(PAGES[pageNum]);
        else reject(new Error(`Missing page data for ${pageNum}`));
      };
      script.onerror = () => reject(new Error(`Failed to load page-${pageNum}.js`));
      document.body.appendChild(script);
    });
  }

  function rebuildTokenIndex(pageData) {
    tokenMap = new Map();
    orderedInteractiveTokens = [];
    pageData.lines.forEach((line, lineIdx) => {
      line.forEach((token) => {
        if (token.id && token.ruleIds && token.ruleIds.length > 0) {
          const enriched = { ...token, lineNumber: lineIdx + 1 };
          tokenMap.set(token.id, enriched);
          orderedInteractiveTokens.push(enriched);
        }
      });
    });
  }

  function renderNavigation() {
    elSurahNavList.innerHTML = CATALOG.surahs
      .map((s) => {
        const isActive =
          state.currentPageNum >= s.startPage && state.currentPageNum <= s.endPage;
        const rangeLabel =
          s.startPage === s.endPage
            ? `ص ${CATALOG.pagesMeta[s.startPage].pageNumber}`
            : `ص ${CATALOG.pagesMeta[s.startPage].pageNumber}–${CATALOG.pagesMeta[s.endPage].pageNumber}`;
        return `
          <button type="button" class="surah-nav-btn ${isActive ? "active" : ""}" data-go-page="${s.startPage}">
            <span>${escapeHtml(s.name)}</span>
            <span class="surah-nav-meta">${escapeHtml(s.type)} • ${escapeHtml(rangeLabel)}</span>
          </button>
        `;
      })
      .join("");

    elPagePills.innerHTML = AVAILABLE.map((num) => {
      const meta = CATALOG.pagesMeta[num];
      return `
        <button
          type="button"
          class="page-pill ${state.currentPageNum === num ? "active" : ""}"
          data-go-page="${num}"
          title="${escapeHtml(meta.label)}">
          ${escapeHtml(meta.pageNumber)}
        </button>
      `;
    }).join("");

    const idx = AVAILABLE.indexOf(state.currentPageNum);
    elPrevPageBtn.disabled = idx <= 0;
    elNextPageBtn.disabled = idx === -1 || idx >= AVAILABLE.length - 1;
  }

  function renderQariPills() {
    elQariPills.innerHTML = CATALOG.qaris
      .map(
        (q) => `
        <button
          type="button"
          class="qari-pill ${state.qariFilter === q.id ? "active" : ""}"
          data-qari-id="${q.id}">
          ${escapeHtml(q.name)}
        </button>
      `
      )
      .join("");
  }

  function renderActiveFilterChip() {
    const parts = [];
    if (state.typeFilter === "farsh") parts.push("الفرش");
    else if (state.typeFilter === "usul") parts.push("الأصول");

    if (state.qariFilter !== "all") {
      parts.push(`القارئ: ${getQariName(state.qariFilter)}`);
    }

    if (parts.length === 0) {
      elActiveChip.classList.add("hidden");
      elActiveChip.textContent = "";
    } else {
      elActiveChip.textContent = `${parts.join(" • ")} ✕`;
      elActiveChip.classList.remove("hidden");
    }
  }

  function renderMushafChrome() {
    const meta = state.currentData.meta;
    elBannerSurah.textContent = meta.surah;
    elBannerJuz.textContent = meta.juz;
    elPageBadge.textContent = meta.pageNumber;
    elDrawerSubtitle.textContent = `صفحة ${meta.pageNumber} • ${meta.surah} (${meta.ayahRange})`;
    document.title = `المصحف التفاعلي — صفحة ${meta.pageNumber} (${meta.surah})`;

    if (meta.surahHeadpiece) {
      elSurahHeadpiece.textContent = meta.surahHeadpiece;
      elSurahOpening.classList.remove("hidden");
      if (meta.basmalah) {
        elBasmalahBanner.textContent = meta.basmalah;
        elBasmalahBanner.classList.remove("hidden");
      } else {
        elBasmalahBanner.classList.add("hidden");
      }
    } else {
      elSurahOpening.classList.add("hidden");
      elBasmalahBanner.classList.add("hidden");
    }

    if (meta.isFatihahLayout) {
      elLines.classList.add("is-opening-layout");
    } else {
      elLines.classList.remove("is-opening-layout");
    }

    if (meta.hizbMarker) {
      elHizbPill.textContent = meta.hizbMarker;
      elSideHizb.classList.remove("hidden");
      if (elMobileHizbTag) {
        elMobileHizbTag.textContent = meta.hizbMarker;
        elMobileHizbTag.classList.remove("hidden");
      }
    } else {
      elSideHizb.classList.add("hidden");
      if (elMobileHizbTag) {
        elMobileHizbTag.classList.add("hidden");
      }
    }
  }

  const KASHIDA_BASES = new Set("بتثجحخسشصضطظعغفقكمنهي".split(""));
  const DIACRITIC_RE = /[\u064B-\u065F\u0670]/;
  const KASHIDA_SKIP_NEXT = new Set("ةىءؤئاأإآ\u0670\u06E2\u06ED".split(""));

  function findKashidaInsertPoints(word, allowExtend = false) {
    const preferred = [];
    const fallback = [];
    for (let i = 0; i < word.length; i++) {
      const ch = word[i];
      if (!KASHIDA_BASES.has(ch)) continue;
      let j = i + 1;
      let hasShadda = false;
      while (j < word.length && DIACRITIC_RE.test(word[j])) {
        if (word[j] === "\u0651") hasShadda = true;
        j++;
      }
      if (j >= word.length) continue;
      let tatCount = 0;
      let k = j;
      while (k < word.length && word[k] === "\u0640") {
        tatCount++;
        k++;
      }
      if (tatCount > 0 && (!allowExtend || tatCount >= 4)) continue;
      if (k >= word.length) continue;
      const nxt = word[k];
      if (KASHIDA_SKIP_NEXT.has(nxt) || DIACRITIC_RE.test(nxt)) continue;
      if (hasShadda) fallback.push(j);
      else preferred.push(j);
    }
    return preferred.concat(fallback);
  }

  function measureLineChildrenWidth(lineEl) {
    let total = 0;
    const children = lineEl.children;
    for (let i = 0; i < children.length; i++) {
      total += children[i].getBoundingClientRect().width;
    }
    return total;
  }

  function justifyLinesAsMushaf() {
    if (!elLines) return;
    const isOpening = elLines.classList.contains("is-opening-layout");
    const isZoomed = elLines.classList.contains("is-mobile-zoomed");
    const fontSize = parseFloat(window.getComputedStyle(elLines).fontSize) || 18;
    const lineEls = elLines.querySelectorAll(".mushaf-line");

    lineEls.forEach((lineEl) => {
      const tokEls = lineEl.querySelectorAll(".q-token[data-base-text]");
      tokEls.forEach((el) => {
        if (el.textContent !== el.dataset.baseText) {
          el.textContent = el.dataset.baseText;
        }
      });
      lineEl.style.justifyContent = "";

      if (isOpening || isZoomed) return;
      const gapCount = lineEl.children.length - 1;
      if (gapCount < 2) return;

      const availW = lineEl.clientWidth;
      if (!availW) return;

      let childrenW = measureLineChildrenWidth(lineEl);
      if (childrenW >= availW - 2) return;

      const minGap = fontSize * 0.16;
      const targetMaxGap = fontSize * 0.28;
      let slack = availW - childrenW;

      // Distribute balanced Mushaf kashidas in passes until word spacing is tight and edges align
      if (slack > gapCount * targetMaxGap && tokEls.length > 0) {
        const tokens = Array.from(tokEls);
        for (let pass = 0; pass < 8 && slack > gapCount * targetMaxGap; pass++) {
          let changed = false;
          const allowExtend = pass >= 1;
          for (let t = 0; t < tokens.length && slack > gapCount * targetMaxGap; t++) {
            const el = tokens[t];
            const prevText = el.textContent;
            const pts = findKashidaInsertPoints(prevText, allowExtend);
            if (!pts.length) continue;
            const idx = pts[pass % pts.length];
            el.textContent = prevText.slice(0, idx) + "\u0640" + prevText.slice(idx);

            const nextW = measureLineChildrenWidth(lineEl);
            if (nextW + gapCount * minGap > availW - 3) {
              el.textContent = prevText;
            } else {
              childrenW = nextW;
              slack = availW - childrenW;
              changed = true;
            }
          }
          if (!changed) break;
        }
      }

      if (childrenW + gapCount * (fontSize * 0.14) <= availW - 2 && slack >= 0 && slack / gapCount <= fontSize * 0.95) {
        lineEl.style.justifyContent = "space-between";
      }
    });
  }

  function fitMobileMushaf() {
    if (window.innerWidth > 720) {
      elLines.style.fontSize = "";
      elLines.style.lineHeight = "";
      elLines.classList.remove("is-mobile-zoomed");
      justifyLinesAsMushaf();
      return;
    }

    if (state.mobileCustomZoom) {
      elLines.style.fontSize = "";
      elLines.style.lineHeight = "";
      elLines.classList.add("is-mobile-zoomed");
      justifyLinesAsMushaf();
      return;
    }

    elLines.classList.remove("is-mobile-zoomed");
    const lineEls = elLines.querySelectorAll(".mushaf-line");
    if (!lineEls.length) return;

    // Reset base text and font before measuring so wide initial lines never inflate clientWidth
    elLines.querySelectorAll(".q-token[data-base-text]").forEach((el) => {
      if (el.textContent !== el.dataset.baseText) {
        el.textContent = el.dataset.baseText;
      }
    });
    lineEls.forEach((lineEl) => {
      lineEl.style.justifyContent = "";
    });

    elLines.style.fontSize = "10px";
    elLines.style.lineHeight = "1.50";

    const availW = elLines.clientWidth;
    const availH = elLines.clientHeight;
    if (!availW || !availH) return;

    const perLineH = availH / lineEls.length;

    let lo = 9.5;
    let hi = Math.min(25.0, Math.max(12.0, perLineH * 0.64));
    let best = lo;

    for (let i = 0; i < 12; i++) {
      const mid = (lo + hi) / 2;
      elLines.style.fontSize = `${mid.toFixed(2)}px`;
      let fits = elLines.scrollHeight <= availH + 1;
      if (fits) {
        for (let j = 0; j < lineEls.length; j++) {
          const childrenW = measureLineChildrenWidth(lineEls[j]);
          const gaps = Math.max(0, lineEls[j].children.length - 1);
          if (lineEls[j].scrollWidth > availW || childrenW + gaps * (mid * 0.19) > availW - 3) {
            fits = false;
            break;
          }
        }
      }
      if (fits) {
        best = mid;
        lo = mid;
      } else {
        hi = mid;
      }
    }

    elLines.style.fontSize = `${best.toFixed(2)}px`;
    justifyLinesAsMushaf();
  }

  function renderMushaf() {
    const DATA = state.currentData;
    if (!DATA) return;

    const selectedToken = state.selectedTokenId ? tokenMap.get(state.selectedTokenId) : null;
    const pairId = selectedToken ? selectedToken.pairWith : null;
    const modalOpen = !elWordModal.classList.contains("hidden");

    const buildEntry = (token) => {
      if (token.isAyahEnd) {
        return { kind: "mark", html: `<span class="ayah-end">${escapeHtml(token.text)}</span>` };
      }
      if (token.isStopMark) {
        return { kind: "stop", html: `<span class="stop-mark">${escapeHtml(token.text)}</span>` };
      }
      if (token.isHizbMark) {
        return { kind: "mark", html: `<span class="hizb-mark" title="علامة الربع">${escapeHtml(token.text)}</span>` };
      }
      if (!token.id || !token.ruleIds) {
        return { kind: "plain", html: `<span class="q-token is-plain" data-base-text="${escapeHtml(token.text)}">${escapeHtml(token.text)}</span>` };
      }

      const activeRules = getFilteredRulesForToken(token);
      const allRules = token.ruleIds.map((id) => DATA.rules[id]).filter(Boolean);
      const isNonMatch = activeRules.length === 0;
      const visualCat = getTokenVisualCategory(isNonMatch ? allRules : activeRules);
      const isSelected = modalOpen && (state.selectedTokenId === token.id || (pairId && pairId === token.id));

      const classes = ["q-token"];
      if (!isNonMatch) {
        classes.push("is-interactive");
        if (visualCat) classes.push(`type-${visualCat}`);
      } else {
        classes.push("is-nonmatch");
      }
      if (state.studyMode) classes.push("study-hidden");
      if (isSelected) classes.push("is-selected");

      const titleHint = !isNonMatch ? activeRules.map((r) => r.title).join(" • ") : "";
      const html = `
        <span
          class="${classes.join(" ")}"
          data-token-id="${token.id}"
          data-base-text="${escapeHtml(token.text)}"
          role="button"
          tabindex="${isNonMatch ? -1 : 0}"
          ${titleHint ? `title="${escapeHtml(titleHint)}"` : ""}
          aria-label="${escapeHtml(token.text + (titleHint ? " - " + titleHint : ""))}"
        >${escapeHtml(token.text)}</span>
      `;
      return {
        kind: isNonMatch ? "plain" : "active",
        html,
        activeRules,
        activeRuleIds: activeRules.map((r) => r.id),
        visualCat,
        isSelected
      };
    };

    const sharesActiveRule = (a, b) =>
      a && b && a.kind === "active" && b.kind === "active" &&
      a.activeRuleIds.some((id) => b.activeRuleIds.includes(id));

    elLines.innerHTML = DATA.lines
      .map((line) => {
        const entries = line.map(buildEntry);
        const partsHtml = [];
        let i = 0;
        while (i < entries.length) {
          const cur = entries[i];
          if (cur.kind !== "active") {
            partsHtml.push(cur.html);
            i++;
            continue;
          }

          const run = [cur];
          let j = i + 1;
          while (j < entries.length) {
            const nxt = entries[j];
            if (sharesActiveRule(run[run.length - 1], nxt)) {
              run.push(nxt);
              j++;
            } else if (
              nxt.kind === "stop" &&
              j + 1 < entries.length &&
              sharesActiveRule(run[run.length - 1], entries[j + 1])
            ) {
              run.push(nxt);
              run.push(entries[j + 1]);
              j += 2;
            } else {
              break;
            }
          }

          const activeMembers = run.filter((item) => item.kind === "active");
          if (activeMembers.length > 1) {
            const sharedIds = activeMembers[0].activeRuleIds.filter((id) =>
              activeMembers.every((m) => m.activeRuleIds.includes(id))
            );
            const sharedRules = sharedIds.map((id) => DATA.rules[id]).filter(Boolean);
            const allRunRules = activeMembers.flatMap((m) => m.activeRules);
            const groupCat = getTokenVisualCategory(sharedRules.length ? sharedRules : allRunRules) || activeMembers[0].visualCat;
            const groupSelected = activeMembers.some((m) => m.isSelected);
            const groupClasses = ["q-rule-group"];
            if (groupCat) groupClasses.push(`type-${groupCat}`);
            if (state.studyMode) groupClasses.push("study-hidden");
            if (groupSelected) groupClasses.push("is-selected");

            partsHtml.push(`<span class="${groupClasses.join(" ")}">${run.map((r) => r.html).join("")}</span>`);
          } else {
            partsHtml.push(cur.html);
          }
          i = j;
        }

        return `<div class="mushaf-line">${partsHtml.join("")}</div>`;
      })
      .join("");

    window.requestAnimationFrame(fitMobileMushaf);
  }

  function renderWordModal(tokenId) {
    const DATA = state.currentData;
    const token = tokenMap.get(tokenId);
    if (!DATA || !token) return;

    const filteredRules = getFilteredRulesForToken(token);
    const rulesToShow =
      filteredRules.length > 0
        ? filteredRules
        : token.ruleIds.map((id) => DATA.rules[id]).filter(Boolean);

    const hasFarsh = rulesToShow.some((r) => r.type === "farsh");
    const hasUsul = rulesToShow.some((r) => r.type === "usul");
    const primaryAyah = rulesToShow[0] ? rulesToShow[0].ayah : "";

    let headerWord = token.text;
    if (token.pairWith && tokenMap.has(token.pairWith)) {
      const firstRule = rulesToShow[0];
      if (firstRule && ((firstRule.usulGroupId || "").includes("ghunnah") || firstRule.type === "farsh")) {
        headerWord = firstRule.wordDisplay.replace(/\s*\(.*?\)\s*$/, "");
      }
    }

    const blocksHtml = rulesToShow
      .map((rule) => {
        if (rule.type === "farsh") {
          const readingsHtml = rule.readings
            .map((rd) => {
              const isMatch =
                state.qariFilter !== "all" && rd.qariIds.includes(state.qariFilter);
              return `
                <div class="reading-row ${isMatch ? "qari-match" : ""}">
                  <div>
                    <span class="reading-word ${rd.colorClass}">${rd.num}- ${escapeHtml(rd.text)}</span>
                    <span class="reading-readers">: ${escapeHtml(rd.readers)}</span>
                  </div>
                  <div class="reading-note">${escapeHtml(rd.note)}</div>
                </div>
              `;
            })
            .join("");

          const shawahidHtml = (rule.shawahidIds || [])
            .map((sid) => DATA.shawahid.find((s) => s.id === sid))
            .filter(Boolean)
            .map((s) => {
              const rumuz = collectShahidRumuz(s);
              return `
                <div class="mini-shahid">
                  <div style="font-size:0.8rem;font-family:'Tajawal',sans-serif;font-weight:700;color:var(--maroon);margin-bottom:4px;">
                    الشاهد ${escapeHtml(s.num)}:
                  </div>
                  ${s.lines
                    .map(
                      (ln) =>
                        `<div><strong>${escapeHtml(ln.source)}</strong> ${renderShahidParts(ln.parts)}</div>`
                    )
                    .join("")}
                  <div class="ramz-legend">
                    ${rumuz.map((rz) => `<span class="ramz-chip">${escapeHtml(rz)}</span>`).join("")}
                  </div>
                </div>
              `;
            })
            .join("");

          return `
            <div class="rule-block block-farsh">
              <div class="rule-block-title">
                <span>${escapeHtml(rule.title)}</span>
                <span class="pill-tag pill-farsh">${escapeHtml(rule.readingsCount)}</span>
              </div>
              ${readingsHtml}
              <p class="explanation-text">${escapeHtml(rule.explanation)}</p>
              ${shawahidHtml}
            </div>
          `;
        }

        return `
          <div class="rule-block block-usul">
            <div class="rule-block-title">
              <span>${escapeHtml(rule.title)}</span>
              <span class="reader-tag">${escapeHtml(rule.readerBadge)}</span>
            </div>
            <div class="ruling-highlight">${escapeHtml(rule.ruling)}</div>
            <p class="explanation-text">${escapeHtml(rule.explanation)}</p>
          </div>
        `;
      })
      .join("");

    elWordModalContent.innerHTML = `
      <div class="word-modal-top">
        <div class="word-modal-title-wrap">
          <h2 id="word-modal-title" class="word-modal-arabic">${escapeHtml(headerWord)}</h2>
        </div>
        <div class="word-modal-top-actions">
          <button type="button" class="modal-nav-btn" id="btn-prev-word">السابق</button>
          <button type="button" class="modal-nav-btn" id="btn-next-word">التالي</button>
          <button type="button" class="close-btn" id="btn-close-word" aria-label="إغلاق">✕</button>
        </div>
      </div>
      <div class="modal-body">
        <div class="word-modal-meta">
          ${hasFarsh ? '<span class="pill-tag pill-farsh">فرش الحروف</span>' : ""}
          ${hasUsul ? '<span class="pill-tag pill-usul">أصول القراءات</span>' : ""}
          <span class="pill-tag pill-ayah">الآية ${escapeHtml(primaryAyah)} • السطر ${token.lineNumber}</span>
        </div>
        ${blocksHtml}
      </div>
    `;
  }

  function openWordModal(tokenId) {
    if (!tokenMap.has(tokenId)) return;
    state.selectedTokenId = tokenId;
    elIndexModal.classList.add("hidden");
    closeDrawer(true);
    renderWordModal(tokenId);
    elWordModal.classList.remove("hidden");
    pushOverlayHistory();
    renderMushaf();
  }

  function closeWordModal(fromPopState = false) {
    if (elWordModal.classList.contains("hidden")) return;
    elWordModal.classList.add("hidden");
    state.selectedTokenId = null;
    renderMushaf();
    if (!fromPopState) popOverlayHistoryIfIdle();
  }

  function stepWordModal(direction) {
    const pool = orderedInteractiveTokens.filter(
      (t) => getFilteredRulesForToken(t).length > 0
    );
    if (pool.length === 0) return;

    const currentIdx = pool.findIndex((t) => t.id === state.selectedTokenId);
    const nextIdx =
      currentIdx === -1
        ? 0
        : (currentIdx + direction + pool.length) % pool.length;
    openWordModal(pool[nextIdx].id);
  }

  function renderIndexContent() {
    const DATA = state.currentData;
    elIndexTitle.textContent = `فرش الحروف وجدول الأصول والشواهد — صفحة ${DATA.meta.pageNumber}`;

    elFarshList.innerHTML = DATA.farshItems
      .map((item) => {
        const rule = DATA.rules[item.ruleId];
        return `
          <div class="farsh-card" data-jump-token="${item.targetTokenId}">
            <div class="farsh-card-head">
              <span class="farsh-num-octagon">${escapeHtml(item.number)}</span>
              <span class="farsh-card-word">﴿ ${escapeHtml(item.word)} ﴾</span>
              <span class="pill-tag pill-ayah">الشاهد (${escapeHtml(item.shahidRef)})</span>
            </div>
            ${rule.readings
              .map(
                (rd) => `
              <div style="font-size:0.9rem;margin-top:4px;">
                <strong class="${rd.colorClass}">${rd.num}- ${escapeHtml(rd.text)}</strong> : ${escapeHtml(rd.readers)}.
              </div>
            `
              )
              .join("")}
          </div>
        `;
      })
      .join("");

    elUsulTableBody.innerHTML = DATA.usulTable
      .map((row) => {
        const entriesHtml = row.entries
          .map(
            (e) =>
              `<button type="button" class="table-word-btn" data-jump-token="${e.targetTokenId}">﴿ ${escapeHtml(e.label)} ﴾</button>${e.suffix}`
          )
          .join("");
        return `
          <tr>
            <td>${escapeHtml(row.category)}</td>
            <td>${entriesHtml}</td>
          </tr>
        `;
      })
      .join("");

    elShawahidList.innerHTML = DATA.shawahid
      .map((s) => {
        const rumuz = collectShahidRumuz(s);
        const matchingFarsh = DATA.farshItems.find((f) => f.ruleId === s.relatedRuleId);
        const jumpId = matchingFarsh ? matchingFarsh.targetTokenId : "";
        return `
          <div class="shahid-card">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
              <strong style="color:var(--maroon);">الشاهد ${escapeHtml(s.num)}</strong>
              ${
                jumpId
                  ? `<button type="button" class="icon-btn" data-jump-token="${jumpId}">عرض الكلمة</button>`
                  : ""
              }
            </div>
            ${s.lines
              .map(
                (ln) => `
              <div class="shahid-line">
                <span class="shahid-source" title="${escapeHtml(ln.sourceName)}">${escapeHtml(ln.source)}</span>
                <span>${renderShahidParts(ln.parts)}</span>
              </div>
            `
              )
              .join("")}
            <div class="ramz-legend">
              ${rumuz.map((rz) => `<span class="ramz-chip">${escapeHtml(rz)}</span>`).join("")}
            </div>
          </div>
        `;
      })
      .join("");

    if (Array.isArray(DATA.extraNotes) && DATA.extraNotes.length > 0) {
      elTabBtnNotes.classList.remove("hidden");
      elExtraNotesList.innerHTML = DATA.extraNotes
        .map((note) => {
          const noteTitle =
            note.title ||
            `تنبيه في (${note.word || "الصفحة"})${note.ayah ? ` — الآية ${note.ayah}` : ""}`;
          const noteItems = Array.isArray(note.items)
            ? note.items
            : note.ruleText
            ? [`(${note.word || ""}): ${note.ruleText}`]
            : [];
          return `
          <div class="note-box">
            <h3>${escapeHtml(noteTitle)}</h3>
            <ul>
              ${noteItems.map((it) => `<li>${escapeHtml(it)}</li>`).join("")}
            </ul>
          </div>
        `;
        })
        .join("");
    } else {
      elTabBtnNotes.classList.add("hidden");
      elExtraNotesList.innerHTML = "";
    }

    // إعادة ضبط التبويب الأول عند فتح الفهرس
    elIndexModal.querySelectorAll("[data-index-tab]").forEach((t) => {
      t.classList.toggle("active", t.dataset.indexTab === "usul");
    });
    elIndexModal.querySelectorAll(".index-panel").forEach((p) => {
      p.classList.toggle("hidden", p.id !== "tab-panel-usul");
    });
  }

  function renderQuiz() {
    const DATA = state.currentData;
    const questions = DATA.quizQuestions || [];
    elQuizTitle.textContent = `اختبر نفسك — صفحة ${DATA.meta.pageNumber}`;

    if (questions.length === 0) {
      elQuizBody.innerHTML = "<p>لا توجد أسئلة مضافة لهذه الصفحة بعد.</p>";
      return;
    }

    if (state.quiz.index >= questions.length) {
      elQuizBody.innerHTML = `
        <div style="text-align:center;padding:14px 6px;">
          <div style="font-size:2.4rem;color:var(--gold);">۞</div>
          <h3>أحسنت! انتهى الاختبار</h3>
          <p style="font-size:1.1rem;font-weight:700;color:var(--maroon);">
            نتيجتك: ${state.quiz.score} من ${questions.length}
          </p>
          <button type="button" class="tool-btn-primary" id="btn-restart-quiz">إعادة الاختبار</button>
        </div>
      `;
      return;
    }

    const q = questions[state.quiz.index];
    elQuizBody.innerHTML = `
      <div class="quiz-progress">السؤال ${state.quiz.index + 1} من ${questions.length} • النقاط: ${state.quiz.score}</div>
      <p class="quiz-q">${escapeHtml(q.question)}</p>
      <div class="quiz-options">
        ${q.options
          .map(
            (opt, i) => `
          <button type="button" class="quiz-opt" data-opt-index="${i}">
            ${escapeHtml(opt)}
          </button>
        `
          )
          .join("")}
      </div>
      <div id="quiz-feedback-area"></div>
    `;
  }

  async function goToPage(pageNum) {
    if (!AVAILABLE.includes(pageNum)) return;
    try {
      const pageData = await loadPageScript(pageNum);
      state.currentPageNum = pageNum;
      state.currentData = pageData;
      state.selectedTokenId = null;
      elWordModal.classList.add("hidden");
      elIndexModal.classList.add("hidden");
      elQuizModal.classList.add("hidden");
      if (elQuickNavModal) elQuickNavModal.classList.add("hidden");
      closeDrawer(true);

      try {
        localStorage.setItem("mushaf_last_page", String(pageNum));
      } catch (_) {}
      window.history.replaceState({ mushafOverlay: false }, "", `#page=${pageNum}`);

      rebuildTokenIndex(pageData);
      renderNavigation();
      renderMushafChrome();
      renderMushaf();
      renderIndexContent();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      showToast("تعذّر تحميل الصفحة المطلوبة");
    }
  }

  function stepPage(delta) {
    const idx = AVAILABLE.indexOf(state.currentPageNum);
    const nextIdx = idx + delta;
    if (nextIdx >= 0 && nextIdx < AVAILABLE.length) {
      const inner = document.querySelector(".mushaf-frame-inner");
      if (inner) {
        inner.classList.remove("anim-next", "anim-prev");
        void inner.offsetWidth;
        inner.classList.add(delta > 0 ? "anim-next" : "anim-prev");
      }
      goToPage(AVAILABLE[nextIdx]);
    }
  }

  // مستمعو القائمة الجانبية والتنقل
  elOpenDrawerBtn.addEventListener("click", openDrawer);
  elCloseDrawerBtn.addEventListener("click", () => closeDrawer(false));
  elDrawerBackdrop.addEventListener("click", () => closeDrawer(false));

  document.addEventListener("click", (e) => {
    const goBtn = e.target.closest("[data-go-page]");
    if (goBtn) {
      goToPage(Number(goBtn.dataset.goPage));
    }
  });

  elPrevPageBtn.addEventListener("click", () => stepPage(-1));
  elNextPageBtn.addEventListener("click", () => stepPage(1));

  elActiveChip.addEventListener("click", () => {
    state.typeFilter = "all";
    state.qariFilter = "all";
    document.querySelectorAll("[data-type-filter]").forEach((b) => {
      b.classList.toggle("active", b.dataset.typeFilter === "all");
    });
    renderQariPills();
    renderActiveFilterChip();
    renderMushaf();
  });

  // مستمعو أحداث كلمات المصحف
  elLines.addEventListener("click", (e) => {
    const tokenEl = e.target.closest(".q-token");
    if (!tokenEl) return;

    if (tokenEl.dataset.tokenId) {
      if (tokenEl.classList.contains("is-nonmatch")) {
        if (state.qariFilter !== "all") {
          showToast(`هذه الكلمة لا تنفرد بحكم لـ ${getQariName(state.qariFilter)} في التصفية الحالية`);
        } else {
          showToast("هذه الكلمة لا تطابق نوع الحكم المختار حاليًا");
        }
        return;
      }
      openWordModal(tokenEl.dataset.tokenId);
    } else if (tokenEl.classList.contains("is-plain")) {
      showToast("كلمة متفق عليها (لا يوجد بها فرش أو أصل في جدول الصفحة)");
    }
  });

  elLines.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const tokenEl = e.target.closest("[data-token-id]");
    if (!tokenEl || tokenEl.classList.contains("is-nonmatch")) return;
    e.preventDefault();
    openWordModal(tokenEl.dataset.tokenId);
  });

  // أحداث النافذة المنبثقة للكلمة
  elWordModal.addEventListener("click", (e) => {
    if (e.target === elWordModal || e.target.id === "btn-close-word") {
      closeWordModal();
    } else if (e.target.id === "btn-prev-word") {
      stepWordModal(-1);
    } else if (e.target.id === "btn-next-word") {
      stepWordModal(1);
    }
  });

  // تصفية نوع الحكم
  document.querySelectorAll("[data-type-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll("[data-type-filter]")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.typeFilter = btn.dataset.typeFilter;
      renderActiveFilterChip();
      renderMushaf();
    });
  });

  // تصفية القارئ
  elQariPills.addEventListener("click", (e) => {
    const pill = e.target.closest("[data-qari-id]");
    if (!pill) return;
    state.qariFilter = pill.dataset.qariId;
    renderQariPills();
    renderActiveFilterChip();
    renderMushaf();
  });

  elStudyBtn.addEventListener("click", () => {
    state.studyMode = !state.studyMode;
    elStudyBtn.setAttribute("aria-pressed", String(state.studyMode));
    elStudyBtn.textContent = state.studyMode
      ? "إظهار التلوين في المصحف"
      : "قراءة صافية (إخفاء التلوين)";
    renderMushaf();
  });

  document.getElementById("btn-font-inc").addEventListener("click", () => {
    if (window.innerWidth <= 720 && !state.mobileCustomZoom) {
      state.mobileCustomZoom = true;
      state.fontScale = 1.35;
    } else {
      state.fontScale = Math.min(2.3, +(state.fontScale + 0.1).toFixed(2));
    }
    document.documentElement.style.setProperty("--mushaf-font-size", `${state.fontScale}rem`);
    fitMobileMushaf();
  });

  document.getElementById("btn-font-dec").addEventListener("click", () => {
    if (window.innerWidth <= 720 && state.mobileCustomZoom && state.fontScale <= 1.25) {
      state.mobileCustomZoom = false;
      showToast("تمت إعادة ملاءمة الصفحة لمقاس الشاشة");
      fitMobileMushaf();
      return;
    }
    state.fontScale = Math.max(1.15, +(state.fontScale - 0.1).toFixed(2));
    document.documentElement.style.setProperty("--mushaf-font-size", `${state.fontScale}rem`);
    fitMobileMushaf();
  });

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(fitMobileMushaf, 80);
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      fitMobileMushaf();
    });
  }

  // نافذة فهرس الأصول والفرش والشواهد
  function closeIndexModal(fromPopState = false) {
    if (elIndexModal.classList.contains("hidden")) return;
    elIndexModal.classList.add("hidden");
    if (!fromPopState) popOverlayHistoryIfIdle();
  }

  document.getElementById("btn-open-index").addEventListener("click", () => {
    closeDrawer(true);
    elIndexModal.classList.remove("hidden");
    pushOverlayHistory();
  });

  document.getElementById("btn-close-index").addEventListener("click", () => closeIndexModal(false));

  elIndexModal.addEventListener("click", (e) => {
    if (e.target === elIndexModal) {
      closeIndexModal(false);
      return;
    }

    const tabBtn = e.target.closest("[data-index-tab]");
    if (tabBtn) {
      const targetTab = tabBtn.dataset.indexTab;
      elIndexModal.querySelectorAll("[data-index-tab]").forEach((t) => t.classList.remove("active"));
      tabBtn.classList.add("active");
      elIndexModal.querySelectorAll(".index-panel").forEach((p) => p.classList.add("hidden"));
      document.getElementById(`tab-panel-${targetTab}`).classList.remove("hidden");
      return;
    }

    const jumpBtn = e.target.closest("[data-jump-token]");
    if (jumpBtn) {
      const targetId = jumpBtn.dataset.jumpToken;
      openWordModal(targetId);
      const tokenEl = elLines.querySelector(`[data-token-id="${targetId}"]`);
      if (tokenEl) tokenEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  // نافذة الاختبار
  function closeQuizModal(fromPopState = false) {
    if (elQuizModal.classList.contains("hidden")) return;
    elQuizModal.classList.add("hidden");
    if (!fromPopState) popOverlayHistoryIfIdle();
  }

  document.getElementById("btn-open-quiz").addEventListener("click", () => {
    closeDrawer(true);
    state.quiz = { index: 0, score: 0, answered: false };
    renderQuiz();
    elQuizModal.classList.remove("hidden");
    pushOverlayHistory();
  });

  document.getElementById("btn-close-quiz").addEventListener("click", () => closeQuizModal(false));

  elQuizModal.addEventListener("click", (e) => {
    if (e.target === elQuizModal) {
      closeQuizModal(false);
      return;
    }

    if (e.target.id === "btn-restart-quiz") {
      state.quiz = { index: 0, score: 0, answered: false };
      renderQuiz();
      return;
    }

    if (e.target.id === "btn-quiz-next") {
      state.quiz.index += 1;
      state.quiz.answered = false;
      renderQuiz();
      return;
    }

    const optBtn = e.target.closest("[data-opt-index]");
    if (optBtn && !state.quiz.answered) {
      state.quiz.answered = true;
      const chosen = Number(optBtn.dataset.optIndex);
      const q = state.currentData.quizQuestions[state.quiz.index];
      const allOpts = elQuizBody.querySelectorAll(".quiz-opt");
      allOpts.forEach((b, idx) => {
        b.disabled = true;
        if (idx === q.correctIndex) b.classList.add("is-correct");
        else if (idx === chosen) b.classList.add("is-wrong");
      });

      if (chosen === q.correctIndex) {
        state.quiz.score += 1;
      }

      const feedbackEl = document.getElementById("quiz-feedback-area");
      feedbackEl.innerHTML = `
        <div class="quiz-feedback">
          <strong>${chosen === q.correctIndex ? "إجابة صحيحة!" : "إجابة غير صحيحة."}</strong>
          <div>${escapeHtml(q.explanation)}</div>
        </div>
        <div class="quiz-actions">
          <button type="button" class="tool-btn-primary" id="btn-quiz-next">
            ${state.quiz.index + 1 < state.currentData.quizQuestions.length ? "السؤال التالي" : "عرض النتيجة"}
          </button>
        </div>
      `;
    }
  });

  // إغلاق النوافذ والقائمة بزر Esc
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!elWordModal.classList.contains("hidden")) closeWordModal(false);
    if (!elIndexModal.classList.contains("hidden")) closeIndexModal(false);
    if (!elQuizModal.classList.contains("hidden")) closeQuizModal(false);
    if (elQuickNavModal && !elQuickNavModal.classList.contains("hidden")) closeQuickNav(false);
    if (elSideDrawer.classList.contains("is-open")) closeDrawer(false);
  });

  // زر الرجوع في المتصفح والموبايل يغلق النافذة المنبثقة أو القائمة الجانبية أولاً
  window.addEventListener("popstate", () => {
    if (ignorePopStateCount > 0) {
      ignorePopStateCount -= 1;
      return;
    }
    if (!elWordModal.classList.contains("hidden")) {
      closeWordModal(true);
    } else if (elQuickNavModal && !elQuickNavModal.classList.contains("hidden")) {
      closeQuickNav(true);
    } else if (!elIndexModal.classList.contains("hidden")) {
      closeIndexModal(true);
    } else if (!elQuizModal.classList.contains("hidden")) {
      closeQuizModal(true);
    } else if (elSideDrawer.classList.contains("is-open")) {
      closeDrawer(true);
    }
  });

  function normalizeArabicNumberInput(str) {
    return String(str || "")
      .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
      .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
      .replace(/[^\d]/g, "");
  }

  // نافذة التنقل السريع (فهرس السور فقط / الأجزاء فقط / كتابة رقم الصفحة)
  function closeQuickNav(fromPopState = false) {
    if (!elQuickNavModal || elQuickNavModal.classList.contains("hidden")) return;
    elQuickNavModal.classList.add("hidden");
    if (!fromPopState) popOverlayHistoryIfIdle();
  }

  function openQuickNav(mode) {
    if (!elQuickNavModal) return;
    renderQuickNav(mode);
    elQuickNavModal.classList.remove("hidden");
    pushOverlayHistory();
    if (mode === "page") {
      const inp = document.getElementById("page-jump-input");
      if (inp && inp.focus) {
        setTimeout(() => inp.focus(), 40);
      }
    }
  }

  function renderQuickNav(mode) {
    const maxPage = AVAILABLE[AVAILABLE.length - 1];
    const maxPageAr = CATALOG.pagesMeta[maxPage]?.pageNumber || String(maxPage);

    if (mode === "surah") {
      elQuickNavTitle.textContent = "فهرس السور";
      const surahList = CATALOG.surahsDirectory || CATALOG.surahs;
      elQuickNavBody.innerHTML = `
        <div class="quick-nav-list">
          ${surahList
            .map((s) => {
              const isCurrent = state.currentPageNum >= s.startPage && state.currentPageNum <= s.endPage;
              return `
                <button type="button" class="quick-nav-item ${isCurrent ? "active" : ""}" data-go-page="${s.startPage}">
                  <span class="quick-nav-item-main">${escapeHtml(s.name)}</span>
                  <span class="quick-nav-item-meta">${escapeHtml(s.type)} • ${escapeHtml(s.ayahCount)}</span>
                </button>
              `;
            })
            .join("")}
        </div>
      `;
      return;
    }

    if (mode === "juz") {
      elQuickNavTitle.textContent = "فهرس الأجزاء";
      const juzList = CATALOG.juzs || [];
      elQuickNavBody.innerHTML = `
        <div class="quick-nav-list">
          ${juzList
            .map((j) => {
              const isCurrent = state.currentPageNum >= j.startPage && state.currentPageNum <= j.endPage;
              return `
                <button type="button" class="quick-nav-item ${isCurrent ? "active" : ""}" data-go-page="${j.startPage}">
                  <span class="quick-nav-item-main">${escapeHtml(j.name)}</span>
                  <span class="quick-nav-item-meta">${escapeHtml(j.label)}</span>
                </button>
              `;
            })
            .join("")}
        </div>
      `;
      return;
    }

    elQuickNavTitle.textContent = "الانتقال إلى صفحة";
    elQuickNavBody.innerHTML = `
      <form id="page-jump-form" class="page-jump-form" novalidate>
        <input
          id="page-jump-input"
          class="page-jump-input"
          type="text"
          inputmode="numeric"
          placeholder="اكتب رقم الصفحة (١ – ${escapeHtml(maxPageAr)})"
          aria-label="رقم الصفحة المطلوبة"
          autocomplete="off"
        />
        <button type="submit" class="page-jump-btn">انتقال</button>
      </form>
      <p id="page-jump-error" class="page-jump-error hidden"></p>
      <p class="page-jump-hint">اكتب رقم الصفحة بالأرقام العربية أو الإنجليزية (المتاح الآن: ١ – ${escapeHtml(maxPageAr)})</p>
      <div class="quick-nav-pages-grid">
        ${AVAILABLE.map((p) => {
          const meta = CATALOG.pagesMeta[p] || { pageNumber: String(p), surah: "" };
          const isCurrent = p === state.currentPageNum;
          return `
            <button type="button" class="quick-page-tile ${isCurrent ? "active" : ""}" data-go-page="${p}" title="${escapeHtml(meta.label || "")}">
              <span class="quick-page-num">${escapeHtml(meta.pageNumber)}</span>
              <span class="quick-page-surah">${escapeHtml(meta.surah.replace("سُورَةُ ", ""))}</span>
            </button>
          `;
        }).join("")}
      </div>
    `;

    const form = document.getElementById("page-jump-form");
    const inp = document.getElementById("page-jump-input");
    const errEl = document.getElementById("page-jump-error");
    if (form && inp) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const cleaned = normalizeArabicNumberInput(inp.value);
        const num = Number(cleaned);
        if (!cleaned || !AVAILABLE.includes(num)) {
          if (errEl) {
            errEl.textContent = `أدخل رقم صفحة صحيحاً من ١ إلى ${maxPage}`;
            errEl.classList.remove("hidden");
          }
          return;
        }
        goToPage(num);
      });
    }
  }

  elBannerSurah.addEventListener("click", () => openQuickNav("surah"));
  elBannerJuz.addEventListener("click", () => openQuickNav("juz"));
  elPageBadge.addEventListener("click", () => openQuickNav("page"));

  if (elQuickNavModal) {
    document.getElementById("btn-close-quick-nav").addEventListener("click", () => closeQuickNav(false));

    elQuickNavModal.addEventListener("click", (e) => {
      if (e.target === elQuickNavModal) {
        closeQuickNav(false);
      }
    });
  }

  // تحديد الصفحة الابتدائية من الرابط أو الذاكرة
  function resolveInitialPage() {
    const hashMatch = window.location.hash.match(/page=(\d+)/);
    if (hashMatch) {
      const n = Number(hashMatch[1]);
      if (AVAILABLE.includes(n)) return n;
    }
    try {
      const saved = Number(localStorage.getItem("mushaf_last_page"));
      if (AVAILABLE.includes(saved)) return saved;
    } catch (_) {}
    return 1;
  }

  window.addEventListener("hashchange", () => {
    const m = window.location.hash.match(/page=(\d+)/);
    if (m) {
      const n = Number(m[1]);
      if (AVAILABLE.includes(n) && n !== state.currentPageNum) {
        goToPage(n);
      }
    }
  });

  // دعم السحب (باللمس أو المؤشر): من يمين الشاشة لفتح القائمة الجانبية، وبالسحب يمينًا أو شمالًا للتنقل بين الصفحات
  function handleSwipeGesture(startX, startY, endX, endY, dt, fromPointer) {
    if (startX === null || dt > 900) return;

    const dx = endX - startX;
    const dy = endY - startY;
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);
    if (absX < 36 || absX < absY * 1.25) return;

    // تجاهل الإيماءات عند فتح النوافذ المنبثقة
    const modalOpen =
      !elWordModal.classList.contains("hidden") ||
      !elIndexModal.classList.contains("hidden") ||
      !elQuizModal.classList.contains("hidden") ||
      (elQuickNavModal && !elQuickNavModal.classList.contains("hidden"));
    if (modalOpen) return;

    // إذا كانت القائمة الجانبية مفتوحة: السحب يمينًا يغلقها
    if (elSideDrawer.classList.contains("is-open")) {
      if (dx > 40) closeDrawer(false);
      return;
    }

    // السحب من الحافة اليمنى يسارًا يفتح القائمة الجانبية
    const rightEdgeZone = window.innerWidth - 56;
    if (startX >= rightEdgeZone && dx < -32) {
      openDrawer();
      return;
    }

    // في سحب الفأرة على الحاسوب نكتفي بالسحب السريع دون تحديد نص حتى لا نعطل النسخ
    if (fromPointer) {
      const sel = window.getSelection ? String(window.getSelection()) : "";
      if (sel.length > 0 || dt > 500) return;
    }

    // إذا كان المستخدم في وضع التكبير الأفقي اليدوي لا نعترض التمرير
    if (elLines.classList.contains("is-mobile-zoomed")) return;

    // السحب على الصفحة: يمينًا (تقليب كالمصحف) -> الصفحة التالية، يسارًا -> الصفحة السابقة
    if (absX >= 50) {
      if (dx > 0) stepPage(1);
      else stepPage(-1);
    }
  }

  let touchStartX = null;
  let touchStartY = null;
  let touchStartTime = 0;

  document.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length !== 1) {
        touchStartX = null;
        return;
      }
      const t = e.touches[0];
      touchStartX = t.clientX;
      touchStartY = t.clientY;
      touchStartTime = Date.now();
    },
    { passive: true }
  );

  document.addEventListener(
    "touchcancel",
    () => {
      touchStartX = null;
      touchStartY = null;
    },
    { passive: true }
  );

  document.addEventListener(
    "touchend",
    (e) => {
      if (touchStartX === null || e.changedTouches.length !== 1) return;
      const t = e.changedTouches[0];
      const sx = touchStartX;
      const sy = touchStartY;
      const dt = Date.now() - touchStartTime;
      touchStartX = null;
      touchStartY = null;
      handleSwipeGesture(sx, sy, t.clientX, t.clientY, dt, false);
    },
    { passive: true }
  );

  let ptrStartX = null;
  let ptrStartY = null;
  let ptrStartTime = 0;

  document.addEventListener(
    "pointerdown",
    (e) => {
      if (e.pointerType === "touch" || e.button !== 0) return;
      ptrStartX = e.clientX;
      ptrStartY = e.clientY;
      ptrStartTime = Date.now();
    },
    { passive: true }
  );

  document.addEventListener(
    "pointercancel",
    () => {
      ptrStartX = null;
      ptrStartY = null;
    },
    { passive: true }
  );

  document.addEventListener(
    "pointerup",
    (e) => {
      if (e.pointerType === "touch" || ptrStartX === null) return;
      const sx = ptrStartX;
      const sy = ptrStartY;
      const dt = Date.now() - ptrStartTime;
      ptrStartX = null;
      ptrStartY = null;
      handleSwipeGesture(sx, sy, e.clientX, e.clientY, dt, true);
    },
    { passive: true }
  );

  // تسجيل تطبيق الويب التفاعلي (PWA) وزر التثبيت على الجوال
  let deferredInstallPrompt = null;
  const elInstallBtn = document.getElementById("btn-install-pwa");

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (elInstallBtn) elInstallBtn.classList.remove("hidden");
  });

  if (elInstallBtn) {
    elInstallBtn.addEventListener("click", async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      if (choice && choice.outcome === "accepted") {
        elInstallBtn.classList.add("hidden");
      }
      deferredInstallPrompt = null;
    });
  }

  window.addEventListener("appinstalled", () => {
    if (elInstallBtn) elInstallBtn.classList.add("hidden");
    showToast("تم تثبيت المصحف التفاعلي كتطبيق على جهازك");
  });

  if ("serviceWorker" in navigator && (window.location.protocol === "https:" || window.location.protocol === "http:")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }

  renderQariPills();
  renderActiveFilterChip();
  goToPage(resolveInitialPage());
})();
