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
    simDuplication: 3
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
      VoiceAssistant.speak(`Estructura ${selected.toUpperCase()} seleccionada como matriz base. Ahora puedes ajustar los precios, impuestos y bonos en las pestañas inferiores.`);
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
  // EXPORTAR REPORTE ACTUARIAL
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

