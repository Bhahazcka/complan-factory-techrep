/* ==========================================================================
   MOTOR ACTUARIAL, FINANCIERO Y AUDITORÍA LEGAL WFDSA/FTC
   Fábrica de Planes de Compensación - By TechRep SRL (2027)
   ========================================================================== */

const ActuarialEngine = (() => {

  function calculateUnitEconomics(state) {
    const cv = state.distributorPrice * (state.cvRatio / 100);
    const retailProfit = Math.max(0, state.retailPrice - state.distributorPrice);
    const retailMarginPct = state.distributorPrice > 0
      ? (retailProfit / state.distributorPrice) * 100
      : 0;

    // Impuestos corporativos (ej. IVA 13% + IT 3% = 16% en Bolivia)
    const corpTaxAmount = state.distributorPrice * (state.corpTaxRate / 100);

    // Suma de niveles residuales
    const levelsSumPct = state.levels.reduce((acc, val) => acc + Number(val || 0), 0);

    // Factor estructural según matriz seleccionada
    let structuralMultiplier = 1.0;
    let activeBinaryPct = 0;
    let activeFastStartWeighted = state.fastStartBonus * 0.25; // Ponderación 25% nuevas altas vs 75% reconsumo

    if (state.matrix === "unilevel") {
      structuralMultiplier = state.dynamicCompression ? 1.0 : 0.88;
      activeBinaryPct = 0;
    } else if (state.matrix === "binary") {
      // En binario el pago máximo teórico ocurre cuando las piernas están 50/50 (max 50% del volumen)
      activeBinaryPct = state.binaryCycleBonus * 0.5;
      structuralMultiplier = 0.65; // Niveles reducidos en binario puro
    } else if (state.matrix === "forced") {
      structuralMultiplier = 0.92;
      activeBinaryPct = 0;
    } else if (state.matrix === "breakaway") {
      structuralMultiplier = 1.05; // Diferenciales + Generacionales con Roll-Up
      activeBinaryPct = 0;
    } else if (state.matrix === "hybrid") {
      activeBinaryPct = state.binaryCycleBonus * 0.45;
      structuralMultiplier = state.dynamicCompression ? 0.95 : 0.85;
    }

    // Matching bonus ponderado (aprox. 20% del residual genera matching)
    const effectiveMatchingPct = (levelsSumPct * structuralMultiplier) * (state.matchingBonus / 100) * 0.25;

    // Payout Teórico Total (% sobre CV)
    const theoreticalPayoutPct =
      (levelsSumPct * structuralMultiplier) +
      activeFastStartWeighted +
      activeBinaryPct +
      effectiveMatchingPct +
      state.leadershipPoolBonus;

    // Aplicar Pool Cap (Candado Global)
    const cappedPayoutPct = Math.min(theoreticalPayoutPct, state.globalPoolCap);
    const isCapped = theoreticalPayoutPct > state.globalPoolCap;

    // Aplicar Breakage (comisiones no cobradas por inactividad)
    // Si compresión dinámica está desactivada, el breakage natural sube un 6%
    const effectiveBreakage = state.dynamicCompression
      ? state.estimatedBreakage
      : Math.min(35, state.estimatedBreakage + 6);

    const realPayoutPct = cappedPayoutPct * (1 - effectiveBreakage / 100);
    const breakageSavedPct = cappedPayoutPct - realPayoutPct;

    // Montos monetarios por unidad vendida
    const grossCommissionAmount = cv * (realPayoutPct / 100);
    const withholdingAmount = grossCommissionAmount * (state.withholdingTaxRate / 100);
    const netCommissionToLeader = grossCommissionAmount - withholdingAmount;

    // Utilidad neta unitaria de la empresa antes de gastos fijos
    const unitNetProfit = state.distributorPrice - corpTaxAmount - state.productCogs - grossCommissionAmount;
    const unitNetMarginPct = state.distributorPrice > 0
      ? (unitNetProfit / state.distributorPrice) * 100
      : 0;

    return {
      cv,
      retailProfit,
      retailMarginPct,
      corpTaxAmount,
      levelsSumPct,
      theoreticalPayoutPct,
      cappedPayoutPct,
      isCapped,
      realPayoutPct,
      breakageSavedPct,
      grossCommissionAmount,
      withholdingAmount,
      netCommissionToLeader,
      unitNetProfit,
      unitNetMarginPct
    };
  }

  function evaluateCompliance(state, unit) {
    const checks = [];
    let score = 100;

    // 1. Regla FTC / Amway del 70% Consumo Real
    if (state.retailSalesPercent >= 70) {
      checks.push({
        status: "ok",
        code: "FTC-70",
        title: "Consumo Real Externo (Regla del 70%)",
        detail: `${state.retailSalesPercent}% de ventas van a clientes finales. Cumple estándar anti-pirámide.`
      });
    } else if (state.retailSalesPercent >= 50) {
      score -= 20;
      checks.push({
        status: "warn",
        code: "FTC-70",
        title: "Consumo Externo Bajo (<70%)",
        detail: `Solo ${state.retailSalesPercent}% es venta minorista. Riesgo de observación regulatoria.`
      });
    } else {
      score -= 40;
      checks.push({
        status: "danger",
        code: "FTC-70",
        title: "ALERTA ROJA: Autoconsumo Forzado",
        detail: `${state.retailSalesPercent}% de venta real es insuficiente. Alto riesgo de ser catalogado como pirámide.`
      });
    }

    // 2. Garantía de Recompra WFDSA (90% a 12 meses)
    if (state.wfdsaBuyback >= 90) {
      checks.push({
        status: "ok",
        code: "WFDSA-90",
        title: "Política de Recompra (Buyback 90%)",
        detail: "Garantiza devolución del 90% hasta 12 meses según Código de Ética WFDSA."
      });
    } else if (state.wfdsaBuyback >= 70) {
      score -= 12;
      checks.push({
        status: "warn",
        code: "WFDSA-90",
        title: "Recompra Parcial (70%)",
        detail: "La WFDSA recomienda elevar el reembolso de inventario al 90%."
      });
    } else {
      score -= 25;
      checks.push({
        status: "danger",
        code: "WFDSA-90",
        title: "Sin Garantía de Devolución",
        detail: "Incumple norma WFDSA contra acumulación de inventario (Inventory Loading)."
      });
    }

    // 3. Test Koscot (Ratio Kit de Inicio vs Reconsumo)
    const kitRatio = state.distributorPrice > 0 ? state.starterKitPrice / state.distributorPrice : 0;
    if (kitRatio <= 3.5 && state.fastStartBonus <= 30) {
      checks.push({
        status: "ok",
        code: "KOSCOT-OK",
        title: "Equilibrio Reclutamiento vs. Producto",
        detail: `Kit inicial (${kitRatio.toFixed(1)}x) y bono inicio (${state.fastStartBonus}%) centrados en producto.`
      });
    } else {
      score -= 20;
      checks.push({
        status: "danger",
        code: "KOSCOT-RISK",
        title: "Énfasis Excesivo en Reclutamiento",
        detail: "Kit de inicio muy costoso o bono de afiliación >30%. Riesgo legal bajo Test Koscot."
      });
    }

    // 4. Sostenibilidad Actuarial y Margen Empresa
    if (unit.unitNetMarginPct >= 18 && !unit.isCapped) {
      checks.push({
        status: "ok",
        code: "ACT-MARGIN",
        title: "Sostenibilidad Financiera Empresa",
        detail: `Margen neto unitario saludable (${unit.unitNetMarginPct.toFixed(1)}%) tras impuestos y comisiones.`
      });
    } else if (unit.unitNetMarginPct >= 8) {
      score -= 10;
      checks.push({
        status: "warn",
        code: "ACT-MARGIN",
        title: "Margen Ajustado / Pool Cap Activo",
        detail: `Margen unitario de ${unit.unitNetMarginPct.toFixed(1)}%. Vigilar gastos fijos operativos.`
      });
    } else {
      score -= 30;
      checks.push({
        status: "danger",
        code: "ACT-LOSS",
        title: "INSOSTENIBLE: Pérdida por Venta",
        detail: `Margen neto de ${unit.unitNetMarginPct.toFixed(1)}%. La empresa pierde dinero al crecer.`
      });
    }

    // 5. Equilibrio de Piernas (Anti-pasividad)
    if (state.legBalanceRule <= 60) {
      checks.push({
        status: "ok",
        code: "LEG-BAL",
        title: `Regla de Equilibrio (${state.legBalanceRule}% máx/pierna)`,
        detail: "Evita que líderes suban de rango sin construir equipos balanceados."
      });
    } else {
      score -= 8;
      checks.push({
        status: "warn",
        code: "LEG-BAL",
        title: "Sin Regla de Equilibrio de Piernas",
        detail: "Permite rangos apalancados en una sola pierna de derrame."
      });
    }

    return {
      score: Math.max(0, score),
      checks
    };
  }
  function simulate36Months(state, unit) {
    const timeline = [];
    let activeDistributors = Number(state.initialDistributors) || 50;
    const netGrowthRate = (state.monthlyGrowthRate - state.monthlyChurnRate) / 100;
    const avgOrdersPerActive = Math.max(1.0, state.monthlyAutoship / 100);

    for (let month = 1; month <= 36; month++) {
      if (month > 1) {
        activeDistributors = Math.max(1, activeDistributors * (1 + netGrowthRate));
      }

      const totalUnits = activeDistributors * avgOrdersPerActive;
      const grossRevenue = totalUnits * state.distributorPrice;
      const totalTaxes = totalUnits * unit.corpTaxAmount;
      const totalCogs = totalUnits * state.productCogs;
      const totalCommissions = totalUnits * unit.grossCommissionAmount;
      const netProfit = grossRevenue - totalTaxes - totalCogs - totalCommissions - state.fixedOpex;

      timeline.push({
        month,
        activeDistributors: Math.round(activeDistributors),
        grossRevenue,
        totalTaxes,
        totalCommissions,
        netProfit
      });
    }

    return timeline;
  }

  function simulateDistributorCheck(state, unit) {
    const directs = Math.max(1, Number(state.simDirects) || 3);
    const dup = Math.max(1, Number(state.simDuplication) || 3);
    const unitCv = unit.cv;
    const capFactor = unit.isCapped ? (state.globalPoolCap / unit.theoreticalPayoutPct) : 1;

    let totalTeam = 0;
    let totalResidualGross = 0;

    for (let lvl = 0; lvl < state.levels.length; lvl++) {
      const membersAtLevel = directs * Math.pow(dup, lvl);
      totalTeam += membersAtLevel;
      const lvlPct = Number(state.levels[lvl] || 0) / 100;
      totalResidualGross += membersAtLevel * unitCv * lvlPct * capFactor;
    }

    // Sumar bono binario estimado si aplica
    let binaryExtra = 0;
    if (state.matrix === "binary" || state.matrix === "hybrid") {
      const payLegVolume = (totalTeam * 0.4) * unitCv;
      binaryExtra = payLegVolume * (state.binaryCycleBonus / 100) * capFactor;
    }

    // Sumar matching bonus sobre directos (Nivel 1)
    const directAvgCheck = directs > 0 ? (totalResidualGross / directs) * 0.25 : 0;
    const matchingExtra = directs * directAvgCheck * (state.matchingBonus / 100);

    const grossCheck = totalResidualGross + binaryExtra + matchingExtra;
    const netCheck = grossCheck * (1 - state.withholdingTaxRate / 100);
    const groupVolume = totalTeam * unitCv;

    return {
      totalTeam: Math.round(totalTeam),
      groupVolume,
      grossCheck,
      netCheck
    };
  }

  return {
    calculateUnitEconomics,
    evaluateCompliance,
    simulate36Months,
    simulateDistributorCheck
  };
})();
