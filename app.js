/* ==========================================================================
   CONTROLADOR PRINCIPAL DE INTERFAZ Y TELEMETRÍA
   Fábrica de Planes de Compensación - By TechRep SRL (2027)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  VoiceAssistant.init();

  const state = {
    mode: "create",
    matrix: "unilevel",
    currency: "Bs",
    exchangeRate: 6.96,
    retailPrice: 350,
    distributorPrice: 250,
    productCogs: 55,
    cvRatio: 80,
    corpTaxRate: 16.0,
    withholdingTaxRate: 15.5,
    starterKitPrice: 700,
    retailSalesPercent: 72,
    dynamicCompression: true,
    rankRollup: true,
    legBalanceRule: 40,
    binaryCarryOver: "90days",
    globalPoolCap: 48,
    estimatedBreakage: 12,
    wfdsaBuyback: 90,
    monthlyAutoship: 100,
    fastStartBonus: 20,
    binaryCycleBonus: 10,
    matchingBonus: 10,
    leadershipPoolBonus: 3,
    levels: new Array(8, 6, 5, 4, 3, 1, 1),
    initialDistributors: 50,
    monthlyGrowthRate: 14,
    monthlyChurnRate: 8,
    fixedOpex: 25000,
    simDirects: 3,
    simDuplication: 3,
    clientCompanyName: "VITALIS LATAM S.R.L.",
    clientIndustry: "nutricion",
    clientGoal: "balanced",
    clientTargetProfile: "mixed",
    rankNamingStyle: "gems",
    lifestyleBonusFocus: "auto_viajes"
  };

  function formatMoney(amount) {
    const num = Number(amount) || 0;
    return `${num.toLocaleString("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${state.currency}`;
  }

  function updateCurrencyLabels() {
    document.querySelectorAll("[data-currency]").forEach(el => {
      el.textContent = state.currency;
    });
  }

  // MODO OPERATIVO: DISEÑAR PLAN VS AUDITAR EMPRESA EXISTENTE
  const btnModeCreate = document.getElementById("btnModeCreate");
  const btnModeAudit = document.getElementById("btnModeAudit");

  btnModeCreate.addEventListener("click", () => {
    state.mode = "create";
    btnModeCreate.classList.add("active");
    btnModeAudit.classList.remove("active");
    VoiceAssistant.speak("Modo Diseño de Plan Nuevo activado. Configura tu estructura y reglas para crear un plan competitivo y rentable.");
  });

  btnModeAudit.addEventListener("click", () => {
    state.mode = "audit";
    btnModeAudit.classList.add("active");
    btnModeCreate.classList.remove("active");
    VoiceAssistant.speak("Modo Auditoría de Empresa Existente activado. Ingresa los porcentajes y precios de la empresa que deseas evaluar para detectar riesgos financieros o piramidales.");
  });

  // ACORDEÓN DE MATRICES CON EXPLICACIÓN AUTOMÁTICA EN VOZ
  const accordionItems = document.querySelectorAll(".accordion-item");
  accordionItems.forEach(item => {
    const header = item.querySelector(".accordion-header");
    const matrixKey = item.dataset.matrix;

    if (matrixKey === state.matrix) {
      item.classList.add("selected");
    }

    header.addEventListener("click", () => {
      const wasActive = item.classList.contains("active");
      accordionItems.forEach(i => {
        i.classList.remove("active");
        i.querySelector(".accordion-header").setAttribute("aria-expanded", "false");
      });

      if (!wasActive) {
        item.classList.add("active");
        header.setAttribute("aria-expanded", "true");
        if (MATRIX_VOICE_SCRIPTS[matrixKey]) {
          VoiceAssistant.speak(MATRIX_VOICE_SCRIPTS[matrixKey]);
        }
      }
    });
  });

  document.querySelectorAll(".btn-listen-matrix").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const key = btn.dataset.matrixVoice;
      if (MATRIX_VOICE_SCRIPTS[key]) {
        VoiceAssistant.speak(MATRIX_VOICE_SCRIPTS[key], true);
      }
    });
  });

  document.querySelectorAll(".btn-select-matrix").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const selected = btn.dataset.selectMatrix;
      state.matrix = selected;
      accordionItems.forEach(i => {
        i.classList.toggle("selected", i.dataset.matrix === selected);
      });
      VoiceAssistant.speak(`Estructura ${selected.toUpperCase()} seleccionada como matriz base. Continúa configurando las pestañas y crea tu plan maestro en el Paso 06.`);
      recalculateAll();
    });
  });

  // NAVEGACIÓN DE PESTAÑAS
  const stepTabs = document.querySelectorAll(".step-tab");
  const tabContents = document.querySelectorAll(".tab-content");

  stepTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const targetId = tab.dataset.tab;
      stepTabs.forEach(t => t.classList.remove("active"));
      tabContents.forEach(c => c.classList.remove("active"));
      tab.classList.add("active");
      const targetEl = document.getElementById(targetId);
      if (targetEl) targetEl.classList.add("active");
    });
  });

  // MODAL EXPLICATIVO CON VOZ PARA CADA CAMPO
  const helpModal = document.getElementById("helpModal");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalExplanation = document.getElementById("modalExplanation");
  const modalExample = document.getElementById("modalExample");
  const modalFormula = document.getElementById("modalFormula");
  let currentModalSpeech = "";

  function openHelpModal(key) {
    const info = HELP_DICTIONARY[key];
    if (!info) return;

    modalCategory.textContent = info.category;
    modalTitle.textContent = info.title;
    modalExplanation.textContent = info.explanation;
    modalExample.textContent = info.example;
    modalFormula.textContent = info.formula;

    currentModalSpeech = `${info.title}. ${info.explanation} Ejemplo práctico: ${info.example}`;
    helpModal.classList.add("open");
    helpModal.setAttribute("aria-hidden", "false");
    VoiceAssistant.speak(currentModalSpeech);
  }

  function closeHelpModal() {
    helpModal.classList.remove("open");
    helpModal.setAttribute("aria-hidden", "true");
    VoiceAssistant.stop();
  }

  document.querySelectorAll("[data-help]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      openHelpModal(btn.dataset.help);
    });
  });

  document.getElementById("btnCloseModal").addEventListener("click", closeHelpModal);
  document.getElementById("btnModalOk").addEventListener("click", closeHelpModal);
  document.getElementById("btnModalSpeak").addEventListener("click", () => {
    VoiceAssistant.speak(currentModalSpeech, true);
  });
  helpModal.addEventListener("click", (e) => {
    if (e.target === helpModal) closeHelpModal();
  });
  // CAMBIO DE PAÍS / MONEDA / PRESET FISCAL
  const countrySelect = document.getElementById("countryTaxPreset");
  countrySelect.addEventListener("change", () => {
    const preset = TAX_PRESETS[countrySelect.value];
    if (!preset) return;
    state.currency = preset.currency;
    state.exchangeRate = preset.exchangeRate;
    state.corpTaxRate = preset.corpTax;
    state.withholdingTaxRate = preset.withholding;

    document.getElementById("exchangeRate").value = preset.exchangeRate;
    document.getElementById("corpTaxRate").value = preset.corpTax;
    document.getElementById("withholdingTaxRate").value = preset.withholding;
    updateCurrencyLabels();
    VoiceAssistant.speak(`Régimen fiscal actualizado a ${preset.label}. ${preset.notes}`);
    recalculateAll();
  });

  // SINCRONIZACIÓN DE INPUTS Y SLIDERS
  function bindNumericInput(id, stateKey, displayId = null, suffix = "") {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("input", () => {
      state[stateKey] = Number(el.value);
      if (displayId) {
        const disp = document.getElementById(displayId);
        if (disp) disp.textContent = `${el.value}${suffix}`;
      }
      recalculateAll();
    });
  }

  bindNumericInput("exchangeRate", "exchangeRate");
  bindNumericInput("retailPrice", "retailPrice");
  bindNumericInput("distributorPrice", "distributorPrice");
  bindNumericInput("productCogs", "productCogs");
  bindNumericInput("cvRatio", "cvRatio", "cvRatioVal", "%");
  bindNumericInput("corpTaxRate", "corpTaxRate");
  bindNumericInput("withholdingTaxRate", "withholdingTaxRate");
  bindNumericInput("starterKitPrice", "starterKitPrice");
  bindNumericInput("retailSalesPercent", "retailSalesPercent", "retailSalesPercentVal", "%");
  bindNumericInput("globalPoolCap", "globalPoolCap", "globalPoolCapVal", "%");
  bindNumericInput("estimatedBreakage", "estimatedBreakage", "estimatedBreakageVal", "%");
  bindNumericInput("monthlyAutoship", "monthlyAutoship");
  bindNumericInput("fastStartBonus", "fastStartBonus");
  bindNumericInput("binaryCycleBonus", "binaryCycleBonus");
  bindNumericInput("matchingBonus", "matchingBonus");
  bindNumericInput("leadershipPoolBonus", "leadershipPoolBonus");
  bindNumericInput("initialDistributors", "initialDistributors");
  bindNumericInput("monthlyGrowthRate", "monthlyGrowthRate");
  bindNumericInput("monthlyChurnRate", "monthlyChurnRate");
  bindNumericInput("fixedOpex", "fixedOpex");
  bindNumericInput("simDirects", "simDirects");
  bindNumericInput("simDuplication", "simDuplication");

  document.getElementById("dynamicCompression").addEventListener("change", (e) => {
    state.dynamicCompression = e.target.value === "true";
    recalculateAll();
  });
  document.getElementById("rankRollup").addEventListener("change", (e) => {
    state.rankRollup = e.target.value === "true";
    recalculateAll();
  });
  document.getElementById("legBalanceRule").addEventListener("change", (e) => {
    state.legBalanceRule = Number(e.target.value);
    recalculateAll();
  });
  document.getElementById("binaryCarryOver").addEventListener("change", (e) => {
    state.binaryCarryOver = e.target.value;
    recalculateAll();
  });
  document.getElementById("wfdsaBuyback").addEventListener("change", (e) => {
    state.wfdsaBuyback = Number(e.target.value);
    recalculateAll();
  });

  // INPUTS DE LA ENTREVISTA CONSULTIVA (PASO 06)
  document.getElementById("clientCompanyName").addEventListener("input", (e) => {
    state.clientCompanyName = e.target.value;
  });
  document.getElementById("clientIndustry").addEventListener("change", (e) => {
    state.clientIndustry = e.target.value;
  });
  document.getElementById("clientGoal").addEventListener("change", (e) => {
    state.clientGoal = e.target.value;
  });
  document.getElementById("clientTargetProfile").addEventListener("change", (e) => {
    state.clientTargetProfile = e.target.value;
  });
  document.getElementById("rankNamingStyle").addEventListener("change", (e) => {
    state.rankNamingStyle = e.target.value;
  });
  document.getElementById("lifestyleBonusFocus").addEventListener("change", (e) => {
    state.lifestyleBonusFocus = e.target.value;
  });

  document.querySelectorAll(".level-input").forEach(inp => {
    inp.addEventListener("input", () => {
      const idx = Number(inp.dataset.lvl) - 1;
      state.levels[idx] = Number(inp.value) || 0;
      recalculateAll();
    });
  });
  // RENDERIZADO DE GRÁFICO SVG A 36 MESES
  function renderProjectionChart(timeline) {
    const wrapper = document.getElementById("projectionChartWrapper");
    if (!wrapper || !timeline.length) return;

    const w = 720;
    const h = 210;
    const pad = 28;
    const maxVal = Math.max(...timeline.map(d => d.grossRevenue), 1000);

    const getX = (idx) => pad + (idx / (timeline.length - 1)) * (w - pad * 2);
    const getY = (val) => h - pad - ((Math.max(0, val) / maxVal) * (h - pad * 2));

    const revPoints = timeline.map((d, i) => `${getX(i).toFixed(1)},${getY(d.grossRevenue).toFixed(1)}`).join(" ");
    const comPoints = timeline.map((d, i) => `${getX(i).toFixed(1)},${getY(d.totalCommissions).toFixed(1)}`).join(" ");
    const netPoints = timeline.map((d, i) => `${getX(i).toFixed(1)},${getY(d.netProfit).toFixed(1)}`).join(" ");

    wrapper.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
        <line x1="${pad}" y1="${h - pad}" x2="${w - pad}" y2="${h - pad}" stroke="#404040" stroke-width="1"/>
        <line x1="${pad}" y1="${pad}" x2="${pad}" y2="${h - pad}" stroke="#404040" stroke-width="1"/>
        <polyline fill="none" stroke="#FFFFFF" stroke-width="2.2" points="${revPoints}"/>
        <polyline fill="none" stroke="#737373" stroke-width="2" stroke-dasharray="4 3" points="${comPoints}"/>
        <polyline fill="none" stroke="#10B981" stroke-width="2.2" points="${netPoints}"/>
        <text x="${pad}" y="${h - 8}" fill="#A3A3A3" font-size="10" font-family="JetBrains Mono">MES 1</text>
        <text x="${w / 2 - 20}" y="${h - 8}" fill="#A3A3A3" font-size="10" font-family="JetBrains Mono">MES 18</text>
        <text x="${w - pad - 42}" y="${h - 8}" fill="#A3A3A3" font-size="10" font-family="JetBrains Mono">MES 36</text>
      </svg>
    `;
  }

  let latestComplianceSummary = "";
  let currentDocVersion = "commercial";
  let currentMasterVoiceSummary = "";

  function recalculateAll() {
    const unit = ActuarialEngine.calculateUnitEconomics(state);
    const compliance = ActuarialEngine.evaluateCompliance(state, unit);
    const timeline = ActuarialEngine.simulate36Months(state, unit);
    const distSim = ActuarialEngine.simulateDistributorCheck(state, unit);

    document.getElementById("levelsSumDisplay").textContent = `SUMA NIVELES: ${unit.levelsSumPct.toFixed(1)}%`;
    document.getElementById("kpiCv").textContent = `${unit.cv.toFixed(2)} CV`;
    document.getElementById("kpiMarginRetail").textContent = `Margen Directo: ${unit.retailMarginPct.toFixed(1)}%`;
    document.getElementById("kpiTheoreticalPayout").textContent = `${unit.theoreticalPayoutPct.toFixed(1)}%`;
    document.getElementById("kpiCapStatus").textContent = unit.isCapped ? `CAP APLICADO (${state.globalPoolCap}%)` : `Pool Cap: ${state.globalPoolCap}% (OK)`;
    document.getElementById("kpiRealPayout").textContent = `${unit.realPayoutPct.toFixed(1)}%`;
    document.getElementById("kpiBreakageSaved").textContent = `Ahorro Breakage: ${unit.breakageSavedPct.toFixed(1)}%`;

    const netProfitEl = document.getElementById("kpiNetProfit");
    netProfitEl.textContent = formatMoney(unit.unitNetProfit);
    netProfitEl.style.color = unit.unitNetProfit > 0 ? "#FFFFFF" : "#EF4444";
    document.getElementById("kpiNetMarginPercent").textContent = `Margen Neto: ${unit.unitNetMarginPct.toFixed(1)}%`;
    document.getElementById("kpiCorpTax").textContent = formatMoney(unit.corpTaxAmount);
    document.getElementById("kpiWithholding").textContent = formatMoney(unit.withholdingAmount);
    document.getElementById("kpiNetCommission").textContent = formatMoney(unit.netCommissionToLeader);

    const scoreFill = document.getElementById("complianceScoreFill");
    const scoreText = document.getElementById("complianceScoreText");
    scoreFill.style.width = `${compliance.score}%`;

    let verdictLabel = "CUMPLIMIENTO ÓPTIMO";
    if (compliance.score < 60) {
      scoreFill.style.backgroundColor = "#EF4444";
      verdictLabel = "ALERTA CRÍTICA / RIESGO PIRAMIDAL";
    } else if (compliance.score < 85) {
      scoreFill.style.backgroundColor = "#F59E0B";
      verdictLabel = "REQUIERE AJUSTES DE CUMPLIMIENTO";
    } else {
      scoreFill.style.backgroundColor = "#10B981";
    }

    scoreText.textContent = `${compliance.score} / 100 — ${verdictLabel}`;
    latestComplianceSummary = `Dictamen legal y actuarial: puntuación ${compliance.score} sobre 100, estado ${verdictLabel}. El payout real de la empresa es del ${unit.realPayoutPct.toFixed(1)} por ciento sobre valor comisionable, dejando un margen neto unitario del ${unit.unitNetMarginPct.toFixed(1)} por ciento.`;

    document.getElementById("auditChecklist").innerHTML = compliance.checks.map(c => `
      <li class="audit-item ${c.status}">
        <div class="audit-item-title"><span>${c.title}</span><span>[${c.code}]</span></div>
        <div>${c.detail}</div>
      </li>
    `).join("");

    const milestones = new Array(1, 6, 12, 24, 36).map(m => timeline[m - 1]).filter(Boolean);
    document.getElementById("projectionTableBody").innerHTML = milestones.map(row => `
      <tr>
        <td>MES ${row.month}</td>
        <td>${row.activeDistributors.toLocaleString("es-BO")}</td>
        <td>${formatMoney(row.grossRevenue)}</td>
        <td>${formatMoney(row.totalTaxes)}</td>
        <td>${formatMoney(row.totalCommissions)}</td>
        <td style="color: ${row.netProfit >= 0 ? '#10B981' : '#EF4444'}">${formatMoney(row.netProfit)}</td>
      </tr>
    `).join("");

    renderProjectionChart(timeline);

    document.getElementById("simTeamSize").textContent = `${distSim.totalTeam.toLocaleString("es-BO")} activos`;
    document.getElementById("simGroupVolume").textContent = `${distSim.groupVolume.toLocaleString("es-BO")} CV`;
    document.getElementById("simGrossCheck").textContent = formatMoney(distSim.grossCheck);
    document.getElementById("simNetCheck").textContent = formatMoney(distSim.netCheck);
  }

  // VISOR EJECUTIVO DUAL (PASO 06)
  const masterModal = document.getElementById("masterPlanModal");
  const masterContent = document.getElementById("masterPlanContent");
  const btnVerCommercial = document.getElementById("btnVerCommercial");
  const btnVerCorporate = document.getElementById("btnVerCorporate");

  function renderMasterDocument() {
    const unit = ActuarialEngine.calculateUnitEconomics(state);
    const compliance = ActuarialEngine.evaluateCompliance(state, unit);
    masterContent.innerHTML = MasterPlanBuilder.generateMasterHTML(state, unit, compliance, currentDocVersion);
    currentMasterVoiceSummary = MasterPlanBuilder.buildVoiceSummary(state, unit, compliance);
  }

  document.getElementById("btnGenerateMasterPlan").addEventListener("click", () => {
    currentDocVersion = "commercial";
    btnVerCommercial.classList.add("active");
    btnVerCorporate.classList.remove("active");
    renderMasterDocument();
    masterModal.classList.add("open");
    masterModal.setAttribute("aria-hidden", "false");
    VoiceAssistant.speak(currentMasterVoiceSummary, true);
  });

  btnVerCommercial.addEventListener("click", () => {
    currentDocVersion = "commercial";
    btnVerCommercial.classList.add("active");
    btnVerCorporate.classList.remove("active");
    renderMasterDocument();
  });

  btnVerCorporate.addEventListener("click", () => {
    currentDocVersion = "corporate";
    btnVerCorporate.classList.add("active");
    btnVerCommercial.classList.remove("active");
    renderMasterDocument();
  });

  document.getElementById("btnSpeakMasterSummary").addEventListener("click", () => {
    VoiceAssistant.speak(currentMasterVoiceSummary, true);
  });

  document.getElementById("btnPrintMasterPlan").addEventListener("click", () => {
    window.print();
  });

  document.getElementById("btnCloseMasterModal").addEventListener("click", () => {
    masterModal.classList.remove("open");
    masterModal.setAttribute("aria-hidden", "true");
    VoiceAssistant.stop();
  });

  document.getElementById("btnReadAuditVoice").addEventListener("click", () => {
    VoiceAssistant.speak(latestComplianceSummary, true);
  });

  document.getElementById("btnExportReport").addEventListener("click", () => {
    const unit = ActuarialEngine.calculateUnitEconomics(state);
    const compliance = ActuarialEngine.evaluateCompliance(state, unit);
    const report = {
      generadoPor: "Fábrica de Planes de Compensación - TechRep SRL (2027)",
      fecha: new Date().toISOString(),
      configuracion: state,
      telemetriaUnitaria: unit,
      dictamenLegalWFDSA: compliance
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `dictamen-mlm-techrep-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    VoiceAssistant.speak("Dictamen actuarial y legal exportado correctamente.");
  });

  updateCurrencyLabels();
  recalculateAll();
});



  updateCurrencyLabels();
  recalculateAll();
});

