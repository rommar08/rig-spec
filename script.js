/* ==========================================================================
   RIG//SPEC — Application State, Compatibility Engine & Signature Animations
   ========================================================================== */

import "./parts.js";

(function () {
  "use strict";

  const CATEGORY_DESCRIPTIONS = {
    cpu: "01 // PROCESSOR UNIT",
    motherboard: "02 // MAINBOARD PLATFORM",
    ram: "03 // SYSTEM MEMORY",
    gpu: "04 // GRAPHICS ACCELERATOR",
    storage: "05 // SOLID STATE STORAGE",
    psu: "06 // POWER SUPPLY UNIT"
  };

  const state = {
    activeCategory: "cpu",
    budget: 35000,
    theme: "dark",
    build: {
      cpu: null,
      motherboard: null,
      ram: null,
      gpu: null,
      storage: null,
      psu: null
    },
    lastAnimatedSlot: null,
    lastRenderedCategory: null,
    displayedPrice: 0,
    priceAnimFrame: null,
    displayedGaming: 0,
    gamingAnimFrame: null,
    displayedWork: 0,
    workAnimFrame: null,
    hadConflictLastCheck: false,
    inspectedPart: null,
    inspectedCategory: null
  };

  // DOM Elements
  const els = {
    html: document.documentElement,
    themeToggle: document.getElementById("themeToggle"),
    themeLabel: document.getElementById("themeLabel"),
    categoryTabs: document.getElementById("categoryTabs"),
    activeCategoryMeta: document.getElementById("activeCategoryMeta"),
    compatHint: document.getElementById("compatHint"),
    selectionCounter: document.getElementById("selectionCounter"),
    partsGrid: document.getElementById("partsGrid"),
    statusPill: document.getElementById("statusPill"),
    conflictList: document.getElementById("conflictList"),
    budgetInput: document.getElementById("budgetInput"),
    totalPriceDisplay: document.getElementById("totalPriceDisplay"),
    wattageDisplay: document.getElementById("wattageDisplay"),
    budgetBarFill: document.getElementById("budgetBarFill"),
    budgetPercentText: document.getElementById("budgetPercentText"),
    budgetRemainingText: document.getElementById("budgetRemainingText"),
    rigStack: document.getElementById("rigStack"),
    resetBtn: document.getElementById("resetBtn"),
    copyBtn: document.getElementById("copyBtn"),
    toast: document.getElementById("toast"),
    toastText: document.getElementById("toastText"),
    tierBadge: document.getElementById("tierBadge"),
    chassisSvg: document.getElementById("chassisSvg"),
    svgPowerTraces: document.getElementById("svgPowerTraces"),
    svgTelemetryLine: document.getElementById("svgTelemetryLine"),
    svgPowerLine: document.getElementById("svgPowerLine"),
    specMatrixGrid: document.getElementById("specMatrixGrid"),
    gamingScoreText: document.getElementById("gamingScoreText"),
    gamingMeterFill: document.getElementById("gamingMeterFill"),
    workScoreText: document.getElementById("workScoreText"),
    workMeterFill: document.getElementById("workMeterFill"),
    psuLoadText: document.getElementById("psuLoadText"),
    psuMeterFill: document.getElementById("psuMeterFill"),
    buildChecksBar: document.getElementById("buildChecksBar"),
    equippedDatasheets: document.getElementById("equippedDatasheets"),
    partModal: document.getElementById("partModal"),
    modalEyebrow: document.getElementById("modalEyebrow"),
    modalPartName: document.getElementById("modalPartName"),
    modalPartSubtitle: document.getElementById("modalPartSubtitle"),
    modalCloseBtn: document.getElementById("modalCloseBtn"),
    modalVisualStage: document.getElementById("modalVisualStage"),
    modalPrice: document.getElementById("modalPrice"),
    modalWatt: document.getElementById("modalWatt"),
    modalPills: document.getElementById("modalPills"),
    modalCompatPreview: document.getElementById("modalCompatPreview"),
    modalBuildStateTag: document.getElementById("modalBuildStateTag"),
    modalSpecsTable: document.getElementById("modalSpecsTable"),
    modalPromptText: document.getElementById("modalPromptText"),
    modalSecondaryBtn: document.getElementById("modalSecondaryBtn"),
    modalPrimaryBtn: document.getElementById("modalPrimaryBtn")
  };

  let toastTimer = null;

  function formatPHP(amount) {
    return "₱" + Math.round(amount).toLocaleString("en-PH");
  }

  /* ------------------------------------------------------------------------
     REAL-TIME COMPATIBILITY ENGINE (3 Core Rules)
     ------------------------------------------------------------------------ */
  function evaluateRig(customBuild) {
    const targetBuild = customBuild || state.build;
    const { cpu, motherboard, ram, gpu, storage, psu } = targetBuild;
    const selectedParts = Object.values(targetBuild).filter(Boolean);

    const totalPrice = selectedParts.reduce((sum, p) => sum + p.price, 0);
    const systemWatts = [cpu, motherboard, ram, gpu, storage]
      .filter(Boolean)
      .reduce((sum, p) => sum + (p.watts || 0), 0);
    const requiredPsuWatts = systemWatts > 0 ? systemWatts + 100 : 100;

    const conflicts = [];
    const conflictingSlots = new Set();

    // Rule A: CPU socket must match Motherboard socket
    if (cpu && motherboard && cpu.socket !== motherboard.socket) {
      conflicts.push(
        `SOCKET MISMATCH: ${cpu.name} (${cpu.socket}) is incompatible with ${motherboard.name} (${motherboard.socket}).`
      );
      conflictingSlots.add("cpu");
      conflictingSlots.add("motherboard");
    }

    // Rule B: RAM type must match Motherboard RAM type
    if (ram && motherboard && ram.ramType !== motherboard.ramType) {
      conflicts.push(
        `MEMORY MISMATCH: ${ram.name} (${ram.ramType}) cannot slot into ${motherboard.name} (${motherboard.ramType}).`
      );
      conflictingSlots.add("ram");
      conflictingSlots.add("motherboard");
    }

    // Rule C: PSU wattage must be at least Total System Watts + 100W headroom
    if (psu && psu.capacity < requiredPsuWatts) {
      const deficit = requiredPsuWatts - psu.capacity;
      conflicts.push(
        `INSUFFICIENT POWER: ${psu.name} (${psu.capacity}W) is ${deficit}W short of the ${requiredPsuWatts}W requirement (${systemWatts}W load + 100W headroom).`
      );
      conflictingSlots.add("psu");
    }

    return {
      totalPrice,
      systemWatts,
      requiredPsuWatts,
      selectedCount: selectedParts.length,
      conflicts,
      conflictingSlots,
      isCompatible: conflicts.length === 0
    };
  }

  /* ------------------------------------------------------------------------
     ROLLING PRICE COUNTER (300ms requestAnimationFrame)
     ------------------------------------------------------------------------ */
  function animatePriceTo(targetPrice, isOverBudget) {
    if (state.priceAnimFrame) {
      cancelAnimationFrame(state.priceAnimFrame);
    }

    const startPrice = state.displayedPrice;
    const delta = targetPrice - startPrice;
    const duration = 300;

    els.totalPriceDisplay.classList.toggle("is-over-budget", isOverBudget);

    if (delta === 0) {
      els.totalPriceDisplay.textContent = formatPHP(targetPrice);
      return;
    }

    const startTime = performance.now();

    function tick(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startPrice + delta * eased;

      state.displayedPrice = current;
      els.totalPriceDisplay.textContent = formatPHP(current);

      if (progress < 1) {
        state.priceAnimFrame = requestAnimationFrame(tick);
      } else {
        state.displayedPrice = targetPrice;
        els.totalPriceDisplay.textContent = formatPHP(targetPrice);
        state.priceAnimFrame = null;
      }
    }

    state.priceAnimFrame = requestAnimationFrame(tick);
  }

  function animateScoreCounter(type, targetVal, textEl) {
    const valKey = type === "gaming" ? "displayedGaming" : "displayedWork";
    const frameKey = type === "gaming" ? "gamingAnimFrame" : "workAnimFrame";

    if (state[frameKey]) {
      cancelAnimationFrame(state[frameKey]);
    }

    const startVal = state[valKey];
    const delta = targetVal - startVal;
    if (delta === 0) {
      textEl.textContent = `${targetVal} / 100`;
      return;
    }

    const duration = 320;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startVal + delta * eased;
      state[valKey] = current;
      textEl.textContent = `${Math.round(current)} / 100`;

      if (progress < 1) {
        state[frameKey] = requestAnimationFrame(step);
      } else {
        state[valKey] = targetVal;
        textEl.textContent = `${targetVal} / 100`;
        state[frameKey] = null;
      }
    }

    state[frameKey] = requestAnimationFrame(step);
  }

  /* ------------------------------------------------------------------------
     UI RENDERING
     ------------------------------------------------------------------------ */
  function getCategoryHint(category) {
    const { cpu, motherboard, ram } = state.build;
    const report = evaluateRig();

    if (category === "cpu" && motherboard) {
      return `Target socket: ${motherboard.socket} (matched to ${motherboard.name})`;
    }
    if (category === "motherboard") {
      const hints = [];
      if (cpu) hints.push(`Socket ${cpu.socket}`);
      if (ram) hints.push(ram.ramType);
      if (hints.length) return `Filter target: ${hints.join(" + ")}`;
    }
    if (category === "ram" && motherboard) {
      return `Target memory: ${motherboard.ramType} (matched to ${motherboard.name})`;
    }
    if (category === "psu" && report.systemWatts > 0) {
      return `Recommended capacity: ≥ ${report.requiredPsuWatts}W (${report.systemWatts}W + 100W headroom)`;
    }
    return "Click any card to inspect full specs & choose to include in build";
  }

  function wouldPartMismatchTag(part, tag) {
    const { cpu, motherboard, ram } = state.build;
    if (part.category === "cpu" && motherboard && tag === part.socket && part.socket !== motherboard.socket) {
      return true;
    }
    if (part.category === "motherboard") {
      if (cpu && tag === part.socket && part.socket !== cpu.socket) return true;
      if (ram && tag === part.ramType && part.ramType !== ram.ramType) return true;
    }
    if (part.category === "ram" && motherboard && tag === part.ramType && part.ramType !== motherboard.ramType) {
      return true;
    }
    if (part.category === "psu") {
      const report = evaluateRig();
      if (tag === `${part.capacity}W` && part.capacity < report.requiredPsuWatts) {
        return true;
      }
    }
    return false;
  }

  function renderTabs(report) {
    els.categoryTabs.innerHTML = "";
    window.RIG_CATEGORIES.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      const isActive = state.activeCategory === cat.key;
      const hasSelection = Boolean(state.build[cat.key]);
      const hasConflict = report.conflictingSlots.has(cat.key);

      btn.className = [
        "tab-btn",
        isActive ? "is-active" : "",
        hasSelection ? "has-selection" : "",
        hasConflict ? "has-conflict" : ""
      ]
        .filter(Boolean)
        .join(" ");

      btn.setAttribute("aria-selected", String(isActive));
      btn.innerHTML = `
        <span class="tab-top">
          <span>${cat.code}</span>
          <span class="tab-dot" aria-hidden="true"></span>
        </span>
        <span class="tab-label">${cat.label}</span>
      `;

      btn.addEventListener("click", () => {
        state.activeCategory = cat.key;
        renderAll({ triggerShake: false });
      });

      els.categoryTabs.appendChild(btn);
    });
  }

  function renderPartsGrid(report) {
    const category = state.activeCategory;
    const parts = window.RIG_PARTS[category] || [];
    const selectedPart = state.build[category];
    const shouldStagger = state.lastRenderedCategory !== category;
    state.lastRenderedCategory = category;

    els.activeCategoryMeta.textContent = CATEGORY_DESCRIPTIONS[category] || "";
    els.compatHint.textContent = getCategoryHint(category);
    els.partsGrid.innerHTML = "";

    parts.forEach((part, index) => {
      const isSelected = selectedPart && selectedPart.id === part.id;
      const isConflicting = isSelected && report.conflictingSlots.has(category);

      const card = document.createElement("button");
      card.type = "button";
      card.className = [
        "part-card",
        isSelected ? "is-selected" : "",
        isConflicting ? "is-conflicting" : ""
      ]
        .filter(Boolean)
        .join(" ");

      if (shouldStagger) {
        card.style.setProperty("--card-index", String(index));
      } else {
        card.style.animation = "none";
      }

      const pillsHtml = part.tags
        .map((tag, idx) => {
          const mismatch = wouldPartMismatchTag(part, tag);
          const cls = [
            "spec-pill",
            idx === 0 ? "is-key" : "",
            mismatch ? "is-mismatch" : ""
          ]
            .filter(Boolean)
            .join(" ");
          return `<span class="${cls}">${tag}</span>`;
        })
        .join("");

      const wattText =
        part.category === "psu" ? `${part.capacity}W MAX` : `${part.watts}W TDP`;

      const visualSvg =
        typeof window.getPartVisualSVG === "function" ? window.getPartVisualSVG(part) : "";

      card.innerHTML = `
        <div class="part-visual-frame">
          <span class="visual-brand-tag">${part.brand || "SPEC"}</span>
          ${visualSvg}
        </div>
        <div>
          <div class="part-card-top">
            <div>
              <div class="part-name">${part.name}</div>
              <div class="part-subtitle">${part.subtitle}</div>
            </div>
            <span class="select-badge">${isSelected ? "IN BUILD" : "INSPECT"}</span>
          </div>
        </div>
        <div class="spec-pills">${pillsHtml}</div>
        <div class="part-card-footer">
          <span class="part-price">${formatPHP(part.price)}</span>
          <span class="part-watt">${wattText}</span>
        </div>
      `;

      card.addEventListener("click", () => openPartInspector(category, part));
      els.partsGrid.appendChild(card);
    });
  }

  function renderStack(report) {
    els.rigStack.innerHTML = "";

    window.RIG_CATEGORIES.forEach((cat) => {
      const part = state.build[cat.key];
      const isConflict = report.conflictingSlots.has(cat.key);
      const shouldAnimate = state.lastAnimatedSlot === cat.key && Boolean(part);

      const li = document.createElement("li");
      li.className = [
        "stack-slot",
        part ? "is-filled" : "",
        isConflict ? "is-conflict" : "",
        shouldAnimate ? "animate-entry" : ""
      ]
        .filter(Boolean)
        .join(" ");

      if (part) {
        const keySpec =
          part.socket || part.ramType || (part.capacity ? `${part.capacity}W` : part.tags[0]);
        const miniSvg =
          typeof window.getPartVisualSVG === "function" ? window.getPartVisualSVG(part) : "";

        li.innerHTML = `
          <div class="slot-visual-wrap">
            <div class="slot-mini-thumb" aria-hidden="true">${miniSvg}</div>
            <div class="slot-left">
              <div class="slot-cat-row">
                <span class="slot-cat">${cat.code} // ${cat.label}</span>
                <span class="slot-tag">${keySpec}</span>
              </div>
              <div class="slot-name" title="${part.name}">${part.name}</div>
            </div>
          </div>
          <div class="slot-right">
            <span class="slot-price">${formatPHP(part.price)}</span>
            <button type="button" class="slot-remove" aria-label="Remove ${part.name}">×</button>
          </div>
        `;

        li.style.cursor = "pointer";
        li.title = "Click to inspect full specifications";
        li.addEventListener("click", () => openPartInspector(cat.key, part));

        li.querySelector(".slot-remove").addEventListener("click", (e) => {
          e.stopPropagation();
          state.build[cat.key] = null;
          state.lastAnimatedSlot = null;
          renderAll({ triggerShake: false });
        });
      } else {
        li.innerHTML = `
          <div class="slot-left">
            <div class="slot-cat-row">
              <span class="slot-cat">${cat.code} // ${cat.label}</span>
            </div>
            <div class="slot-empty">+ Select ${cat.label}</div>
          </div>
          <div class="slot-right">
            <span class="slot-price" style="color: var(--text-muted)">—</span>
          </div>
        `;
        li.querySelector(".slot-empty").addEventListener("click", () => {
          state.activeCategory = cat.key;
          renderAll({ triggerShake: false });
        });
      }

      els.rigStack.appendChild(li);
    });

    // Clear one-shot entry animation target after rendering
    state.lastAnimatedSlot = null;
  }

  function triggerStatusShake() {
    els.statusPill.classList.remove("shake");
    // Force reflow to restart CSS keyframe animation reliably
    void els.statusPill.offsetWidth;
    els.statusPill.classList.add("shake");
  }

  function renderSummary(report, options = {}) {
    const { triggerShake = false } = options;

    els.selectionCounter.textContent = `${report.selectedCount} / 6 SLOTS`;

    // Compatibility Status Pill & Conflict List
    if (report.isCompatible) {
      els.statusPill.textContent = "● COMPATIBLE";
      els.statusPill.className = "status-pill is-compatible";
      els.conflictList.hidden = true;
      els.conflictList.innerHTML = "";
    } else {
      els.statusPill.textContent = "▲ CONFLICT DETECTED";
      els.statusPill.className = "status-pill is-conflict";
      els.conflictList.hidden = false;
      els.conflictList.innerHTML = report.conflicts
        .map((msg) => `<div class="conflict-item"><span>▲</span><span>${msg}</span></div>`)
        .join("");

      if (triggerShake) {
        triggerStatusShake();
      }
    }

    // Wattage Readout
    const psuPart = state.build.psu;
    const psuConflict = report.conflictingSlots.has("psu");
    els.wattageDisplay.classList.toggle("is-conflict", psuConflict);
    if (psuPart) {
      els.wattageDisplay.innerHTML = `${report.systemWatts}W <span class="muted">/ ${psuPart.capacity}W PSU (MIN ${report.requiredPsuWatts}W)</span>`;
    } else {
      els.wattageDisplay.innerHTML = `${report.systemWatts}W <span class="muted">/ MIN ${report.requiredPsuWatts}W</span>`;
    }

    // Budget Progress & Rolling Counter
    const safeBudget = Math.max(1, state.budget);
    const ratio = (report.totalPrice / safeBudget) * 100;
    const clampedWidth = Math.min(100, Math.max(0, ratio));
    const isOverBudget = report.totalPrice > state.budget;

    animatePriceTo(report.totalPrice, isOverBudget);

    els.budgetBarFill.style.width = `${clampedWidth.toFixed(2)}%`;
    els.budgetBarFill.classList.toggle("is-over", isOverBudget);

    els.budgetPercentText.textContent = `${Math.round(ratio)}% OF BUDGET`;
    els.budgetPercentText.classList.toggle("is-over", isOverBudget);

    const diff = state.budget - report.totalPrice;
    if (diff >= 0) {
      els.budgetRemainingText.textContent = `${formatPHP(diff)} REMAINING`;
      els.budgetRemainingText.classList.remove("is-over");
    } else {
      els.budgetRemainingText.textContent = `OVER BY ${formatPHP(Math.abs(diff))}`;
      els.budgetRemainingText.classList.add("is-over");
    }
  }

  function renderVisualizer(report) {
    const { cpu, motherboard, ram, gpu, storage, psu } = state.build;

    // 1. Update SVG component nodes
    const svgLabelDefaults = {
      cpu: "SOCKET",
      motherboard: "mATX",
      ram: "DIMM",
      gpu: "PCIe",
      storage: "M.2",
      psu: "ATX"
    };

    const svgEquippedLabels = {
      cpu: cpu ? cpu.socket : null,
      motherboard: motherboard ? `${motherboard.socket}/${motherboard.ramType}` : null,
      ram: ram ? `${ram.capacityLabel} ${ram.ramType}` : null,
      gpu: gpu ? gpu.shortChip : cpu && cpu.hasIGPU ? "VEGA iGPU" : null,
      storage: storage ? storage.tags[0] : null,
      psu: psu ? `${psu.capacity}W` : null
    };

    window.RIG_CATEGORIES.forEach((cat) => {
      const node = document.getElementById(`viz-${cat.key}`);
      const labelEl = document.getElementById(`svgLabel-${cat.key}`);
      if (!node) return;

      const isEquipped = Boolean(state.build[cat.key]);
      const isConflict = report.conflictingSlots.has(cat.key);
      const isActiveTab = state.activeCategory === cat.key;

      node.classList.toggle("is-equipped", isEquipped);
      node.classList.toggle("is-conflict", isConflict);
      node.classList.toggle("is-active-tab", isActiveTab);

      if (state.lastAnimatedSlot === cat.key && isEquipped) {
        node.classList.remove("just-installed");
        void node.getBoundingClientRect();
        node.classList.add("just-installed");
      }

      if (labelEl) {
        labelEl.textContent = svgEquippedLabels[cat.key] || svgLabelDefaults[cat.key];
      }
    });

    // Power traces & SVG telemetry lines
    if (els.svgPowerTraces) {
      els.svgPowerTraces.classList.toggle("is-powered", Boolean(psu));
      els.svgPowerTraces.classList.toggle(
        "is-conflict",
        report.conflictingSlots.has("psu")
      );
    }

    if (els.svgTelemetryLine) {
      els.svgTelemetryLine.textContent = `${report.selectedCount}/6 MODULES ONLINE`;
    }
    if (els.svgPowerLine) {
      const headroom = psu ? `${psu.capacity - report.systemWatts}W` : "--";
      els.svgPowerLine.textContent = `DRAW: ${report.systemWatts}W // HEADROOM: ${headroom}`;
    }

    // 2. Build Tier Classification Badge
    if (!report.isCompatible) {
      els.tierBadge.textContent = "TIER // ▲ CHECK CONFLICTS";
      els.tierBadge.classList.add("is-conflict");
    } else {
      els.tierBadge.classList.remove("is-conflict");
      let tierLabel = "TIER // UNCONFIGURED";
      if (report.selectedCount > 0) {
        if (gpu && gpu.price >= 20000) {
          tierLabel = "TIER // 1440P PERFORMANCE";
        } else if (gpu && gpu.price >= 11500) {
          tierLabel = "TIER // 1080P ULTRA GAMING";
        } else if (gpu || (cpu && cpu.hasIGPU)) {
          tierLabel = "TIER // ESPORTS & STUDENT";
        } else {
          tierLabel = "TIER // BUILD IN PROGRESS";
        }
      }
      els.tierBadge.textContent = tierLabel;
    }

    // 3. Consolidated Spec Matrix Cells
    const socketConflict =
      report.conflictingSlots.has("cpu") && report.conflictingSlots.has("motherboard");
    const ramConflict = report.conflictingSlots.has("ram");
    const psuConflict = report.conflictingSlots.has("psu");

    const cells = [
      {
        label: "PROCESSOR // CORES",
        val: cpu ? `${cpu.cores} @ ${cpu.boost}` : "—",
        sub: cpu ? cpu.name : "No CPU selected",
        empty: !cpu,
        conflict: report.conflictingSlots.has("cpu")
      },
      {
        label: "PLATFORM // SOCKET",
        val:
          cpu && motherboard
            ? socketConflict
              ? `${cpu.socket} ≠ ${motherboard.socket}`
              : `${motherboard.socket} · ${motherboard.chipset}`
            : motherboard
            ? `${motherboard.socket} · ${motherboard.chipset}`
            : cpu
            ? `${cpu.socket} (Need Mobo)`
            : "—",
        sub: motherboard ? motherboard.name : "No Motherboard selected",
        empty: !cpu && !motherboard,
        conflict: socketConflict
      },
      {
        label: "MEMORY // BANDWIDTH",
        val: ram
          ? `${ram.capacityLabel} ${ram.ramType} · ${ram.speedLabel}`
          : motherboard
          ? `Supports ${motherboard.ramType}`
          : "—",
        sub: ram ? ram.name : "No RAM kit selected",
        empty: !ram,
        conflict: ramConflict
      },
      {
        label: "GRAPHICS // DISPLAY",
        val: gpu
          ? `${gpu.shortChip} · ${gpu.vram}`
          : cpu && cpu.hasIGPU
          ? "Radeon Vega 7 (iGPU)"
          : cpu
          ? "Dedicated GPU Req."
          : "—",
        sub: gpu
          ? gpu.name
          : cpu && cpu.hasIGPU
          ? "Integrated APU Graphics"
          : "No GPU selected",
        empty: !gpu && !(cpu && cpu.hasIGPU),
        conflict: false
      },
      {
        label: "STORAGE // INTERFACE",
        val: storage ? `${storage.sizeLabel} · ${storage.busLabel}` : "—",
        sub: storage ? storage.name : "No NVMe SSD selected",
        empty: !storage,
        conflict: false
      },
      {
        label: "POWER // HEADROOM",
        val: psu
          ? `${psu.capacity}W (${psu.capacity - report.systemWatts}W Free)`
          : `${report.systemWatts}W Draw`,
        sub: psu ? `${psu.name} · ${psu.rating}` : `Min PSU: ${report.requiredPsuWatts}W`,
        empty: !psu,
        conflict: psuConflict
      }
    ];

    const animatedSlot = state.lastAnimatedSlot;
    const slotToCellIndex = {
      cpu: [0, 1],
      motherboard: [1, 2],
      ram: [2],
      gpu: [3],
      storage: [4],
      psu: [5]
    };
    const refreshedIndices = new Set(
      animatedSlot ? slotToCellIndex[animatedSlot] || [] : []
    );

    els.specMatrixGrid.innerHTML = cells
      .map(
        (c, idx) => `
        <div class="spec-cell ${c.empty ? "is-empty" : ""} ${c.conflict ? "is-conflict" : ""} ${refreshedIndices.has(idx) ? "animate-refresh" : ""}">
          <span class="spec-cell-label">${c.label}</span>
          <div class="spec-cell-val" title="${c.val}">${c.val}</div>
          <div class="spec-cell-sub" title="${c.sub}">${c.sub}</div>
        </div>
      `
      )
      .join("");

    // 4. Capability & PSU Utilization Meters (with rolling numbers)
    let gamingScore = 0;
    if (gpu && cpu) {
      gamingScore = Math.min(100, Math.round(gpu.gameScore * 0.72 + cpu.gameScore * 0.28));
    } else if (gpu) {
      gamingScore = Math.round(gpu.gameScore * 0.65);
    } else if (cpu && cpu.hasIGPU) {
      gamingScore = 34;
    }

    let workScore = 0;
    if (cpu) {
      workScore = cpu.workScore + (ram ? ram.workBonus : 0) + (storage ? 5 : 0);
      workScore = Math.min(100, workScore);
    } else if (ram || storage) {
      workScore = (ram ? ram.workBonus : 0) + (storage ? 8 : 0);
    }

    animateScoreCounter("gaming", gamingScore, els.gamingScoreText);
    els.gamingMeterFill.style.width = `${gamingScore}%`;

    animateScoreCounter("work", workScore, els.workScoreText);
    els.workMeterFill.style.width = `${workScore}%`;

    if (psu) {
      const loadPct = Math.round((report.systemWatts / psu.capacity) * 100);
      const clampedLoad = Math.min(100, Math.max(0, loadPct));
      els.psuLoadText.textContent = `${loadPct}% (${report.systemWatts}W / ${psu.capacity}W)`;
      els.psuLoadText.classList.toggle("is-conflict", psuConflict);
      els.psuMeterFill.style.width = `${clampedLoad}%`;
      els.psuMeterFill.classList.toggle("is-conflict", psuConflict);
    } else {
      els.psuLoadText.textContent = report.systemWatts > 0 ? `${report.systemWatts}W / NO PSU` : "NO PSU";
      els.psuLoadText.classList.remove("is-conflict");
      els.psuMeterFill.style.width = "0%";
      els.psuMeterFill.classList.remove("is-conflict");
    }

    // 5. Real-World PC Building Physical, Bus & Clearance Checks + Full Datasheets
    renderPCBuildingDatasheets(report);
  }

  function renderPCBuildingDatasheets(report) {
    if (!els.buildChecksBar || !els.equippedDatasheets) return;
    const { cpu, motherboard, ram, gpu, storage, psu } = state.build;

    // A) Video Signal Check (F-series CPUs without iGPU need discrete GPU)
    const noDisplayWarn = Boolean(cpu && !cpu.hasIGPU && !gpu);
    const displayStatus = gpu
      ? `ACTIVE (${gpu.shortChip} Discrete)`
      : cpu && cpu.hasIGPU
      ? "ACTIVE (CPU Vega 7 iGPU)"
      : cpu
      ? "▲ NO VIDEO OUT (Add GPU)"
      : "AWAITING CPU / GPU";

    // B) PCIe Link Negotiation (CPU vs Motherboard vs GPU)
    let pcieStatus = "AWAITING PLATFORM";
    if (cpu && motherboard) {
      const linkGen = Math.min(cpu.pcieGen || 4, motherboard.pcieGen || 4);
      pcieStatus = gpu
        ? `PCIe ${linkGen}.0 (${gpu.pcieInterface})`
        : `PCIe ${linkGen}.0 Ready`;
    } else if (gpu) {
      pcieStatus = gpu.pcieInterface;
    }

    // C) Chassis & GPU Physical Length Clearance (340mm Mid-Tower Limit)
    const maxGpuMM = 340;
    const gpuOverLength = Boolean(gpu && gpu.lengthMM > maxGpuMM);
    const clearanceStatus = gpu
      ? `${gpu.lengthMM}mm / ${maxGpuMM}mm (${maxGpuMM - gpu.lengthMM}mm Free)`
      : motherboard
      ? `${motherboard.chipset} Fits ATX/mATX`
      : "340mm GPU · 165mm Cooler";

    // D) Memory Channel & DIMM Slot Check
    const ramSlotWarn = report.conflictingSlots.has("ram");
    let dimmStatus = "AWAITING RAM / MOBO";
    if (ram && motherboard) {
      dimmStatus = ramSlotWarn
        ? `▲ ${ram.ramType} ≠ ${motherboard.ramType} SLOTS`
        : `${ram.sticks}/${motherboard.dimmSlots} SLOTS (${ram.sticks >= 2 ? "DUAL-CH" : "SINGLE-CH"})`;
    } else if (ram) {
      dimmStatus = `${ram.sticks}x DIMM (${ram.sticks >= 2 ? "Dual-Ch" : "Single-Ch"})`;
    } else if (motherboard) {
      dimmStatus = `${motherboard.dimmSlots}x ${motherboard.ramType} (Max ${motherboard.maxRamGB}GB)`;
    }

    // E) M.2 NVMe Slot & Bus Speed Check
    let m2Status = "AWAITING STORAGE";
    if (storage && motherboard) {
      const negotiatedGen = Math.min(
        storage.pcieGen || 4,
        motherboard.pcieGen || 4,
        cpu ? cpu.pcieGen || 4 : 5
      );
      m2Status = `1/${motherboard.m2Slots} M.2 @ PCIe ${negotiatedGen}.0 x4`;
    } else if (storage) {
      m2Status = `M.2 2280 · ${storage.busLabel}`;
    } else if (motherboard) {
      m2Status = `${motherboard.m2Slots}x M.2 Slots Available`;
    }

    // F) Power Connectors & Cooler Inclusion
    const psuWarn = report.conflictingSlots.has("psu");
    let powerCableStatus = "AWAITING PSU";
    if (psu && gpu) {
      powerCableStatus = `${gpu.powerConnector} ← ${psu.pcieCables}`;
    } else if (psu) {
      powerCableStatus = `${psu.modular} · ${psu.pcieCables}`;
    } else if (cpu) {
      powerCableStatus = `Cooler: ${cpu.includedCooler}`;
    }

    const checks = [
      { k: "VIDEO SIGNAL OUTPUT", v: displayStatus, warn: noDisplayWarn },
      { k: "PCIe LINK NEGOTIATION", v: pcieStatus, warn: false },
      { k: "PHYSICAL CLEARANCE", v: clearanceStatus, warn: gpuOverLength },
      { k: "DIMM TOPOLOGY", v: dimmStatus, warn: ramSlotWarn },
      { k: "M.2 NVME BAY", v: m2Status, warn: false },
      { k: "POWER & COOLING", v: powerCableStatus, warn: psuWarn }
    ];

    els.buildChecksBar.innerHTML = checks
      .map(
        (c) => `
        <div class="check-chip ${c.warn ? "is-warn" : ""}">
          <span class="check-chip-k">${c.k}</span>
          <span class="check-chip-v" title="${c.v}">${c.v}</span>
        </div>`
      )
      .join("");

    // Render Full Component Datasheets with Picture + Exact Specs for all equipped parts
    const equippedCats = window.RIG_CATEGORIES.filter((cat) => Boolean(state.build[cat.key]));

    if (equippedCats.length === 0) {
      els.equippedDatasheets.innerHTML = `
        <div class="datasheet-empty">
          NO MODULES EQUIPPED — SELECT HARDWARE ABOVE TO INSPECT FULL MANUFACTURER SPECIFICATIONS &amp; DIAGRAMS
        </div>`;
      return;
    }

    els.equippedDatasheets.innerHTML = equippedCats
      .map((cat) => {
        const part = state.build[cat.key];
        const isConflict = report.conflictingSlots.has(cat.key);
        const svg =
          typeof window.getPartVisualSVG === "function" ? window.getPartVisualSVG(part) : "";
        const rows = Object.entries(part.exactSpecs || {})
          .map(
            ([k, v]) => `
            <div class="datasheet-row">
              <span>${k}</span>
              <span>${v}</span>
            </div>`
          )
          .join("");

        return `
          <article class="datasheet-card ${isConflict ? "is-conflict" : ""}" data-cat="${cat.key}">
            <div class="datasheet-card-top">
              <div class="datasheet-thumb" aria-hidden="true">${svg}</div>
              <div class="datasheet-title-wrap">
                <div class="datasheet-cat">${cat.code} // ${cat.label.toUpperCase()} · ${formatPHP(part.price)}</div>
                <div class="datasheet-name" title="${part.name}">${part.name}</div>
              </div>
            </div>
            <div class="datasheet-table">${rows}</div>
          </article>`;
      })
      .join("");

    els.equippedDatasheets.querySelectorAll(".datasheet-card").forEach((cardEl) => {
      const catKey = cardEl.getAttribute("data-cat");
      const partObj = catKey ? state.build[catKey] : null;
      if (catKey && partObj) {
        cardEl.addEventListener("click", () => openPartInspector(catKey, partObj));
      }
    });
  }

  function renderAll(options = {}) {
    const report = evaluateRig();
    renderTabs(report);
    renderPartsGrid(report);
    renderVisualizer(report);
    renderStack(report);
    renderSummary(report, options);
    state.hadConflictLastCheck = !report.isCompatible;
  }

  /* ------------------------------------------------------------------------
     PRODUCT DETAIL INSPECTOR & "INCLUDE IN BUILD?" PROMPT MODAL
     ------------------------------------------------------------------------ */
  function openPartInspector(category, part) {
    state.inspectedCategory = category;
    state.inspectedPart = part;

    const currentInSlot = state.build[category];
    const isAlreadyEquipped = Boolean(currentInSlot && currentInSlot.id === part.id);
    const isReplacingOther = Boolean(currentInSlot && currentInSlot.id !== part.id);

    const catHeader = CATEGORY_DESCRIPTIONS[category] || category.toUpperCase();
    els.modalEyebrow.textContent = `${catHeader} · ${part.brand || "HARDWARE"}`;
    els.modalPartName.textContent = part.name;
    els.modalPartSubtitle.textContent = part.subtitle;
    els.modalPrice.textContent = formatPHP(part.price);
    els.modalWatt.textContent =
      part.category === "psu" ? `${part.capacity}W CONTINUOUS` : `${part.watts}W TDP`;

    els.modalVisualStage.innerHTML =
      typeof window.getPartVisualSVG === "function" ? window.getPartVisualSVG(part) : "";

    els.modalPills.innerHTML = (part.tags || [])
      .map((tag, idx) => {
        const mismatch = wouldPartMismatchTag(part, tag);
        const cls = [
          "spec-pill",
          idx === 0 ? "is-key" : "",
          mismatch ? "is-mismatch" : ""
        ]
          .filter(Boolean)
          .join(" ");
        return `<span class="${cls}">${tag}</span>`;
      })
      .join("");

    // Simulate Rig Compatibility & Projected Total if included
    const simulatedBuild = Object.assign({}, state.build, { [category]: part });
    const simReport = evaluateRig(simulatedBuild);
    const overBudget = simReport.totalPrice > state.budget;

    if (simReport.isCompatible) {
      els.modalCompatPreview.className = "modal-compat-preview";
      els.modalCompatPreview.textContent = `● COMPATIBLE WITH CURRENT RIG — Projected Build Total: ${formatPHP(simReport.totalPrice)}${overBudget ? ` (Exceeds ${formatPHP(state.budget)} budget)` : ""}`;
    } else {
      els.modalCompatPreview.className = "modal-compat-preview is-conflict";
      els.modalCompatPreview.textContent = `▲ ${simReport.conflicts[0]}`;
    }

    // Populate Full Exact Manufacturer Specifications Table
    const specEntries = Object.entries(part.exactSpecs || {});
    els.modalSpecsTable.innerHTML = specEntries
      .map(
        ([k, v]) => `
        <div class="modal-spec-row">
          <span class="modal-spec-k">${k}</span>
          <span class="modal-spec-v">${v}</span>
        </div>`
      )
      .join("");

    // Configure "Include in Build or No?" Footer Controls
    if (isAlreadyEquipped) {
      els.modalBuildStateTag.textContent = "● CURRENTLY IN BUILD";
      els.modalPromptText.textContent = "THIS COMPONENT IS ACTIVE IN YOUR RIG";
      els.modalSecondaryBtn.textContent = "REMOVE FROM BUILD";
      els.modalSecondaryBtn.className = "btn btn-secondary btn-danger-outline";
      els.modalPrimaryBtn.textContent = "KEEP IN BUILD";
    } else if (isReplacingOther) {
      els.modalBuildStateTag.textContent = `REPLACES: ${currentInSlot.name}`;
      els.modalPromptText.textContent = "REPLACE CURRENT SLOT WITH THIS COMPONENT?";
      els.modalSecondaryBtn.textContent = "NO, KEEP CURRENT";
      els.modalSecondaryBtn.className = "btn btn-secondary";
      els.modalPrimaryBtn.textContent = "YES, INCLUDE IN BUILD";
    } else {
      els.modalBuildStateTag.textContent = "AVAILABLE MODULE";
      els.modalPromptText.textContent = "INCLUDE THIS COMPONENT IN YOUR BUILD?";
      els.modalSecondaryBtn.textContent = "NO, KEEP BROWSING";
      els.modalSecondaryBtn.className = "btn btn-secondary";
      els.modalPrimaryBtn.textContent = "YES, INCLUDE IN BUILD";
    }

    els.partModal.hidden = false;
    els.partModal.setAttribute("aria-hidden", "false");
    els.modalPrimaryBtn.focus();
  }

  function closePartInspector() {
    if (!els.partModal) return;
    els.partModal.hidden = true;
    els.partModal.setAttribute("aria-hidden", "true");
    state.inspectedPart = null;
    state.inspectedCategory = null;
  }

  function equipPartInBuild(category, part) {
    state.build[category] = part;
    state.lastAnimatedSlot = category;

    const nextReport = evaluateRig();
    const selectedCausesConflict =
      !nextReport.isCompatible && nextReport.conflictingSlots.has(category);

    renderAll({ triggerShake: selectedCausesConflict || !nextReport.isCompatible });
    showToast(`Added ${part.name}`);
  }

  function showToast(message) {
    els.toastText.textContent = message;
    els.toast.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.remove("is-visible");
    }, 2200);
  }

  function buildPlainTextSummary() {
    const report = evaluateRig();
    const lines = [
      "RIG//SPEC — PC BUILD MANIFEST",
      "========================================"
    ];

    window.RIG_CATEGORIES.forEach((cat) => {
      const part = state.build[cat.key];
      if (part) {
        lines.push(`${cat.label.padEnd(12, " ")}: ${part.name} — ${formatPHP(part.price)}`);
        if (part.exactSpecs) {
          Object.entries(part.exactSpecs).forEach(([k, v]) => {
            lines.push(`              · ${k}: ${v}`);
          });
        }
      } else {
        lines.push(`${cat.label.padEnd(12, " ")}: [Not Selected]`);
      }
    });

    lines.push("----------------------------------------");
    lines.push(`EST. LOAD   : ${report.systemWatts}W (Min PSU: ${report.requiredPsuWatts}W)`);
    lines.push(`TOTAL PRICE : ${formatPHP(report.totalPrice)} / ${formatPHP(state.budget)} Budget`);
    lines.push(
      `STATUS      : ${report.isCompatible ? "COMPATIBLE" : "CONFLICT DETECTED"}`
    );

    if (!report.isCompatible) {
      report.conflicts.forEach((c) => lines.push(`  ! ${c}`));
    }

    return lines.join("\n");
  }

  async function copyBuildToClipboard() {
    const summary = buildPlainTextSummary();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(summary);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = summary;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      showToast("Copied!");
    } catch (_) {
      showToast("Copied!");
    }
  }

  function initEvents() {
    // Theme toggle (Dark <-> Blueprint Light) with View Transitions API support
    els.themeToggle.addEventListener("click", () => {
      const applyTheme = () => {
        state.theme = state.theme === "dark" ? "light" : "dark";
        els.html.setAttribute("data-theme", state.theme);
        els.themeLabel.textContent =
          state.theme === "dark" ? "MODE // DARK" : "MODE // BLUEPRINT";
      };

      if (typeof document.startViewTransition === "function") {
        document.startViewTransition(applyTheme);
      } else {
        applyTheme();
      }
    });

    // Editable Budget Input
    els.budgetInput.addEventListener("input", () => {
      const parsed = parseFloat(els.budgetInput.value);
      state.budget = Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
      renderSummary(evaluateRig(), { triggerShake: false });
    });

    els.budgetInput.addEventListener("blur", () => {
      if (!els.budgetInput.value || Number(els.budgetInput.value) < 0) {
        state.budget = 35000;
        els.budgetInput.value = "35000";
        renderSummary(evaluateRig(), { triggerShake: false });
      }
    });

    // Reset Build
    els.resetBtn.addEventListener("click", () => {
      Object.keys(state.build).forEach((k) => {
        state.build[k] = null;
      });
      state.lastAnimatedSlot = null;
      renderAll({ triggerShake: false });
      showToast("Build Reset");
    });

    // Copy Build List
    els.copyBtn.addEventListener("click", copyBuildToClipboard);

    // Product Detail & "Include in Build?" Modal Events
    els.modalCloseBtn.addEventListener("click", closePartInspector);

    els.partModal.addEventListener("click", (e) => {
      if (e.target === els.partModal) {
        closePartInspector();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && els.partModal && !els.partModal.hidden) {
        closePartInspector();
      }
    });

    els.modalSecondaryBtn.addEventListener("click", () => {
      const cat = state.inspectedCategory;
      const part = state.inspectedPart;
      if (!cat || !part) {
        closePartInspector();
        return;
      }
      const current = state.build[cat];
      const isAlreadyEquipped = Boolean(current && current.id === part.id);
      if (isAlreadyEquipped) {
        // User clicked "REMOVE FROM BUILD"
        state.build[cat] = null;
        state.lastAnimatedSlot = null;
        closePartInspector();
        renderAll({ triggerShake: false });
        showToast(`Removed ${part.name}`);
      } else {
        // User clicked "NO, KEEP BROWSING" / "NO, KEEP CURRENT"
        closePartInspector();
      }
    });

    els.modalPrimaryBtn.addEventListener("click", () => {
      const cat = state.inspectedCategory;
      const part = state.inspectedPart;
      if (!cat || !part) {
        closePartInspector();
        return;
      }
      const current = state.build[cat];
      const isAlreadyEquipped = Boolean(current && current.id === part.id);
      closePartInspector();
      if (!isAlreadyEquipped) {
        equipPartInBuild(cat, part);
      }
    });

    // Interactive Schematic Nodes (click or press Enter/Space to jump to category)
    document.querySelectorAll(".viz-node").forEach((node) => {
      const slot = node.getAttribute("data-slot");
      if (!slot) return;
      node.addEventListener("click", () => {
        state.activeCategory = slot;
        renderAll({ triggerShake: false });
      });
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          state.activeCategory = slot;
          renderAll({ triggerShake: false });
        }
      });
    });
  }

  // Initialize
  initEvents();
  renderAll({ triggerShake: false });
})();
