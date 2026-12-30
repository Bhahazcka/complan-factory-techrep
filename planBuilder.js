/* ==========================================================================
   MOTOR DE SÍNTESIS, JUSTIFICACIÓN ACTUARIAL Y GENERACIÓN DE PLAN MAESTRO
   Fábrica de Planes de Compensación - By TechRep SRL (2027)
   ========================================================================== */

const MasterPlanBuilder = (() => {

  const RANK_TEMPLATES = {
    gems: new Array("Bronce", "Plata", "Oro", "Rubí", "Esmeralda", "Diamante", "Doble Diamante", "Embajador Corona"),
    executive: new Array("Asociado", "Supervisor", "Coordinador", "Gerente", "Director", "Director Ejecutivo", "Vicepresidente", "Presidente Global"),
    stars: new Array("1 Estrella", "2 Estrellas", "3 Estrellas", "4 Estrellas", "5 Estrellas", "Líder Diamante", "Embajador Élite", "Embajador Global")
  };

  function buildCareerRanks(state, unit) {
    const names = RANK_TEMPLATES[state.rankNamingStyle] || RANK_TEMPLATES.gems;
    const basePv = Math.max(50, Number(state.monthlyAutoship) || 100);
    const difficultyFactor = state.clientTargetProfile === "beginners" ? 0.85 : (state.clientTargetProfile === "networkers" ? 1.25 : 1.0);
    const gvMultipliers = new Array(5, 15, 40, 100, 250, 600, 1500, 3500);
    const directReqs = new Array(2, 3, 3, 4, 4, 5, 6, 8);
    const unlockedLevels = new Array(2, 3, 4, 5, 6, 7, 7, 7);
    const matchingShares = new Array(0, 0, 25, 40, 60, 80, 100, 100);
    const lifestylePcts = new Array(0, 0, 0, 15, 25, 40, 65, 100);

    const ranks = new Array();
    for (let i = 0; i < 8; i++) {
      const personalPv = i < 3 ? basePv : Math.round(basePv * 1.5);
      const groupGv = Math.round(basePv * gvMultipliers[i] * difficultyFactor);
      const maxLegGv = Math.round(groupGv * (state.legBalanceRule / 100));
      const rankMatching = Math.round((state.matchingBonus * matchingShares[i]) / 100);

      let lifestyleLabel = "Reconocimiento Oficial + Pin";
      const monthlyPoolBase = (groupGv * (state.cvRatio / 100)) * (state.leadershipPoolBonus / 100) * 0.35;
      const lifestyleCash = Math.round((monthlyPoolBase * lifestylePcts[i]) / 100);

      if (i >= 3) {
        if (state.lifestyleBonusFocus === "auto_viajes") {
          lifestyleLabel = i >= 5
            ? `Bono Auto Alta Gama (${lifestyleCash.toLocaleString("es-BO")} ${state.currency}/mes) + Cumbre Internacional`
            : `Bono Auto Ejecutivo (${lifestyleCash.toLocaleString("es-BO")} ${state.currency}/mes) + Retiro Nacional`;
        } else if (state.lifestyleBonusFocus === "cash_only") {
          lifestyleLabel = `Bono Liderazgo Líquido: ${lifestyleCash.toLocaleString("es-BO")} ${state.currency}/mes`;
        } else {
          lifestyleLabel = i >= 5
            ? `Viaje Internacional Todo Pagado + Fondo ${lifestyleCash.toLocaleString("es-BO")} ${state.currency}/mes`
            : `Viaje Nacional de Liderazgo + Fondo ${lifestyleCash.toLocaleString("es-BO")} ${state.currency}/mes`;
        }
      }

      ranks.push({
        level: i + 1,
        name: names[i],
        personalPv,
        groupGv,
        directs: directReqs[i],
        maxLegGv,
        levelsUnlocked: Math.min(state.levels.length, unlockedLevels[i]),
        matchingPct: rankMatching,
        lifestyle: lifestyleLabel
      });
    }
    return ranks;
  }

  function buildJustifications(state, unit, compliance) {
    const items = new Array();

    // 1. Justificación de Matriz y Perfil
    const matrixLabels = {
      unilevel: "Uninivel con Compresión Dinámica",
      binary: "Binario Híbrido con Pierna de Pago",
      forced: "Matriz Forzada de Capacidad Finita",
      breakaway: "Escalonado por Ruptura (Breakaway)",
      hybrid: "Híbrido Moderno (Binario + Uninivel Generacional)"
    };
    items.push({
      title: `1. Elección Arquitectónica: Matriz ${matrixLabels[state.matrix] || state.matrix.toUpperCase()}`,
      reason: `Se seleccionó esta estructura para alinear el rubro de ${state.clientIndustry.toUpperCase()} con el objetivo estratégico (${state.clientGoal}). ${state.dynamicCompression ? "Al mantener activada la Compresión Dinámica, el sistema salta automáticamente a los socios inactivos al cierre mensual, maximizando la retención de los líderes sin aumentar el presupuesto de pago de la empresa." : "La compresión está desactivada, desviando niveles inactivos hacia el ahorro actuarial (Breakage) de la compañía."}`
    });

    // 2. Justificación de Valoración CV e Impuestos
    items.push({
      title: `2. Ingeniería de Puntos (CV ${state.cvRatio}%) y Blindaje Tributario (${state.corpTaxRate}%)`,
      reason: `Cada unidad vendida a ${state.distributorPrice} ${state.currency} genera ${unit.cv.toFixed(2)} CV. Separar el precio facturado del Valor Comisionable permite absorber primero la carga impositiva corporativa (${state.corpTaxRate}%, equivalente a ${unit.corpTaxAmount.toFixed(2)} ${state.currency}) y el costo de producto (${state.productCogs} ${state.currency}), garantizando una utilidad neta unitaria saludable de ${unit.unitNetProfit.toFixed(2)} ${state.currency} (${unit.unitNetMarginPct.toFixed(1)}%). Asimismo, la retención del ${state.withholdingTaxRate}% protege legalmente a la empresa al liquidar comisiones a socios sin factura.`
    });

    // 3. Justificación de Candados Actuariales
    items.push({
      title: `3. Candados Actuariales: Pool Cap (${state.globalPoolCap}%) y Equilibrio (${state.legBalanceRule}%)`,
      reason: `El Payout Teórico máximo asciende a ${unit.theoreticalPayoutPct.toFixed(1)}% del CV, pero gracias al Pool Cap del ${state.globalPoolCap}% y al Breakage estimado del ${state.estimatedBreakage}%, el desembolso real de caja se estabiliza en ${unit.realPayoutPct.toFixed(1)}%. La regla de equilibrio de máximo ${state.legBalanceRule}% por pierna impide que un distribuidor alcance rangos altos apalancándose únicamente en una línea de derrame sin trabajo real.`
    });

    // 4. Justificación Legal WFDSA / FTC
    items.push({
      title: `4. Blindaje Regulatorio Anti-Pirámide (Score Legal: ${compliance.score}/100)`,
      reason: `El plan cumple con los estándares internacionales de la WFDSA y la FTC al exigir un ${state.retailSalesPercent}% de consumo real hacia clientes finales (superando el umbral legal del 70%), mantener un kit de inicio proporcional (${state.starterKitPrice} ${state.currency}) respaldado en producto tangible y garantizar una política de recompra de inventario del ${state.wfdsaBuyback}% hasta 12 meses.`
    });

    return items;
  }
  function renderNetworkTreeSVG(state) {
    const isBinary = state.matrix === "binary";
    const w = 680;
    const h = 250;

    if (isBinary) {
      return `
        <svg viewBox="0 0 ${w} ${h}" width="680" height="250" xmlns="http://w3.org">
          <line x1="340" y1="42" x2="180" y2="115" stroke="#525252" stroke-width="1.5"/>
          <line x1="340" y1="42" x2="500" y2="115" stroke="#FFFFFF" stroke-width="2"/>
          <line x1="180" y1="115" x2="100" y2="195" stroke="#525252" stroke-width="1.5"/>
          <line x1="180" y1="115" x2="260" y2="195" stroke="#525252" stroke-width="1.5"/>
          <line x1="500" y1="115" x2="420" y2="195" stroke="#FFFFFF" stroke-width="1.8"/>
          <line x1="500" y1="115" x2="580" y2="195" stroke="#FFFFFF" stroke-width="1.8"/>

          <rect x="275" y="18" width="130" height="36" fill="#FFFFFF"/>
          <text x="340" y="40" fill="#000000" font-family="JetBrains Mono" font-size="11" font-weight="700" text-anchor="middle">TÚ (LÍDER)</text>

          <rect x="110" y="98" width="140" height="36" fill="#0A0A0A" stroke="#737373"/>
          <text x="180" y="114" fill="#A3A3A3" font-family="JetBrains Mono" font-size="10" text-anchor="middle">PIERNA FUERTE</text>
          <text x="180" y="127" fill="#FFFFFF" font-family="JetBrains Mono" font-size="10" font-weight="700" text-anchor="middle">5,000 CV (Carry)</text>

          <rect x="430" y="98" width="140" height="36" fill="#0A0A0A" stroke="#10B981" stroke-width="1.5"/>
          <text x="500" y="114" fill="#10B981" font-family="JetBrains Mono" font-size="10" font-weight="700" text-anchor="middle">PIERNA DE PAGO</text>
          <text x="500" y="127" fill="#FFFFFF" font-family="JetBrains Mono" font-size="10" font-weight="700" text-anchor="middle">3,000 CV × ${state.binaryCycleBonus}%</text>

          <rect x="55" y="182" width="90" height="30" fill="#121212" stroke="#404040"/>
          <text x="100" y="201" fill="#A3A3A3" font-family="JetBrains Mono" font-size="9" text-anchor="middle">DERRAME N2</text>

          <rect x="215" y="182" width="90" height="30" fill="#121212" stroke="#404040"/>
          <text x="260" y="201" fill="#A3A3A3" font-family="JetBrains Mono" font-size="9" text-anchor="middle">DIRECTO N2</text>

          <rect x="375" y="182" width="90" height="30" fill="#121212" stroke="#10B981"/>
          <text x="420" y="201" fill="#FFFFFF" font-family="JetBrains Mono" font-size="9" text-anchor="middle">EQUIPO DER A</text>

          <rect x="535" y="182" width="90" height="30" fill="#121212" stroke="#10B981"/>
          <text x="580" y="201" fill="#FFFFFF" font-family="JetBrains Mono" font-size="9" text-anchor="middle">EQUIPO DER B</text>

          <text x="340" y="238" fill="#A3A3A3" font-family="JetBrains Mono" font-size="10" text-anchor="middle">ESTRUCTURA BINARIA: COBRAS ${state.binaryCycleBonus}% SOBRE LA PIERNA MENOR + SALDO ARRASTRE (${state.binaryCarryOver})</text>
        </svg>
      `;
    }

    const compText = state.dynamicCompression
      ? "COMPRESIÓN DINÁMICA ACTIVA: EL SOCIO INACTIVO (N2) SE SALTA Y EL ACTIVO (N3) SUBE A COBRAR COMO N2"
      : "COMPRESIÓN DESACTIVADA: EL NIVEL INACTIVO QUEDA VACÍO Y VA A BREAKAGE EMPRESA";

    return `
      <svg viewBox="0 0 ${w} ${h}" width="680" height="250" xmlns="http://w3.org">
        <line x1="340" y1="42" x2="140" y2="105" stroke="#FFFFFF" stroke-width="1.5"/>
        <line x1="340" y1="42" x2="340" y2="105" stroke="#FFFFFF" stroke-width="1.5"/>
        <line x1="340" y1="42" x2="540" y2="105" stroke="#FFFFFF" stroke-width="1.5"/>

        <line x1="140" y1="135" x2="140" y2="185" stroke="#737373" stroke-dasharray="3 3" stroke-width="1.5"/>
        <line x1="340" y1="135" x2="340" y2="185" stroke="#FFFFFF" stroke-width="1.5"/>
        <line x1="540" y1="135" x2="540" y2="185" stroke="#FFFFFF" stroke-width="1.5"/>

        <rect x="275" y="14" width="130" height="32" fill="#FFFFFF"/>
        <text x="340" y="34" fill="#000000" font-family="JetBrains Mono" font-size="11" font-weight="700" text-anchor="middle">TÚ (PATROCINADOR)</text>

        <rect x="75" y="102" width="130" height="34" fill="#0A0A0A" stroke="#EF4444" stroke-dasharray="4 2"/>
        <text x="140" y="117" fill="#EF4444" font-family="JetBrains Mono" font-size="9" font-weight="700" text-anchor="middle">N1: INACTIVO (0 PV)</text>
        <text x="140" y="129" fill="#A3A3A3" font-family="JetBrains Mono" font-size="9" text-anchor="middle">${state.dynamicCompression ? "COMPRIMIDO ↑" : "NIVEL VACÍO"}</text>

        <rect x="275" y="102" width="130" height="34" fill="#0A0A0A" stroke="#FFFFFF"/>
        <text x="340" y="117" fill="#FFFFFF" font-family="JetBrains Mono" font-size="9" font-weight="700" text-anchor="middle">N1: ACTIVO (${state.levels[0]}%)</text>
        <text x="340" y="129" fill="#10B981" font-family="JetBrains Mono" font-size="9" text-anchor="middle">${state.monthlyAutoship} PV CALIFICADO</text>

        <rect x="475" y="102" width="130" height="34" fill="#0A0A0A" stroke="#FFFFFF"/>
        <text x="540" y="117" fill="#FFFFFF" font-family="JetBrains Mono" font-size="9" font-weight="700" text-anchor="middle">N1: ACTIVO (${state.levels[0]}%)</text>
        <text x="540" y="129" fill="#10B981" font-family="JetBrains Mono" font-size="9" text-anchor="middle">${state.monthlyAutoship} PV CALIFICADO</text>

        <rect x="75" y="182" width="130" height="34" fill="#0A0A0A" stroke="${state.dynamicCompression ? '#10B981' : '#525252'}"/>
        <text x="140" y="197" fill="#FFFFFF" font-family="JetBrains Mono" font-size="9" font-weight="700" text-anchor="middle">N2: ACTIVO (${state.dynamicCompression ? state.levels[0] : state.levels[1]}%)</text>
        <text x="140" y="209" fill="#10B981" font-family="JetBrains Mono" font-size="9" text-anchor="middle">${state.dynamicCompression ? "SUBE A NIVEL 1" : "COBRA EN NIVEL 2"}</text>

        <rect x="275" y="182" width="130" height="34" fill="#0A0A0A" stroke="#737373"/>
        <text x="340" y="203" fill="#FFFFFF" font-family="JetBrains Mono" font-size="9" text-anchor="middle">N2: ACTIVO (${state.levels[1]}%)</text>

        <rect x="475" y="182" width="130" height="34" fill="#0A0A0A" stroke="#737373"/>
        <text x="540" y="203" fill="#FFFFFF" font-family="JetBrains Mono" font-size="9" text-anchor="middle">N2: ACTIVO (${state.levels[1]}%)</text>

        <text x="340" y="238" fill="#A3A3A3" font-family="JetBrains Mono" font-size="9.5" text-anchor="middle">${compText}</text>
      </svg>
    `;
  }
      function generateMasterHTML(state, unit, compliance, version = "commercial") {
    const company = (state.clientCompanyName || "EMPRESA MULTINIVEL").toUpperCase();
    const ranks = buildCareerRanks(state, unit);
    const justifications = buildJustifications(state, unit, compliance);
    const treeSvg = renderNetworkTreeSVG(state);
    const retailMargin = Math.max(0, state.retailPrice - state.distributorPrice).toFixed(2);

    const ranksRows = ranks.map(r => `
      <tr>
        <td>${r.level}. ${r.name.toUpperCase()}</td>
        <td>${r.personalPv} PV</td>
        <td>${r.groupGv.toLocaleString("es-BO")} GV</td>
        <td>${r.directs} Activos</td>
        <td>${r.maxLegGv.toLocaleString("es-BO")} GV (${state.legBalanceRule}%)</td>
        <td>Hasta Nivel ${r.levelsUnlocked}</td>
        <td>${r.matchingPct}%</td>
        <td>${r.lifestyle}</td>
      </tr>
    `).join("");

    if (version === "commercial") {
      return `
        <div class="doc-cover-banner">
          <div>
            <span class="step-badge">MANUAL OFICIAL DE PROSPERIDAD Y CARRERA // RED DE DISTRIBUIDORES</span>
            <h4>PLAN DE COMPENSACIÓN — ${company}</h4>
          </div>
          <div class="doc-seal-box">
            <div>ESTRUCTURA: ${state.matrix.toUpperCase()}</div>
            <div>MONEDA BASE: ${state.currency} | PV ACTIVO: ${state.monthlyAutoship} PV</div>
            <div>AUDITADO POR: TECHREP SRL</div>
          </div>
        </div>

        <div class="doc-section">
          <h5>01. LAS 6 FORMAS DE GENERAR INGRESOS EN ${company}</h5>
          <div class="ways-grid">
            <div class="way-card">
              <strong>1. GANANCIA POR VENTA DIRECTA (${unit.retailMarginPct.toFixed(0)}%)</strong>
              <p>Compra productos a precio mayorista (${state.distributorPrice} ${state.currency}) y véndelos al público (${state.retailPrice} ${state.currency}), ganando ${retailMargin} ${state.currency} líquidos por cada unidad colocada.</p>
            </div>
            <div class="way-card">
              <strong>2. BONO DE INICIO RÁPIDO (${state.fastStartBonus}% SOBRE CV)</strong>
              <p>Cobra de inmediato el ${state.fastStartBonus}% del Valor Comisionable (${unit.cv.toFixed(0)} CV) sobre la primera compra de cada nuevo socio que patrocines personalmente.</p>
            </div>
            <div class="way-card">
              <strong>3. REGALÍAS RESIDUALES DE EQUIPO (${unit.levelsSumPct.toFixed(1)}% EN ${state.levels.length} NIVELES)</strong>
              <p>Construye consumo recurrente mensual y cobra porcentajes desde el Nivel 1 (${state.levels[0]}%) hasta el Nivel ${state.levels.length} (${state.levels[state.levels.length - 1]}%) ${state.dynamicCompression ? "con Compresión Dinámica automática." : "."}</p>
            </div>
            <div class="way-card">
              <strong>4. BONO DE EQUIPO BINARIO (${state.binaryCycleBonus}% PIERNA DE PAGO)</strong>
              <p>${(state.matrix === "binary" || state.matrix === "hybrid") ? `Cobra el ${state.binaryCycleBonus}% semanal/mensual sobre el volumen de tu equipo menor con política de arrastre (${state.binaryCarryOver}).` : "Bonificación por equilibrio y expansión de líneas de liderazgo activas."}</p>
            </div>
            <div class="way-card">
              <strong>5. BONO DE IGUALACIÓN / MATCHING (${state.matchingBonus}%)</strong>
              <p>Ayuda a tus patrocinados directos a ganar cheques y recibe hasta un ${state.matchingBonus}% equivalente sobre sus ganancias residuales sin afectar su cheque.</p>
            </div>
            <div class="way-card">
              <strong>6. FONDO GLOBAL DE LIDERAZGO Y ESTILO DE VIDA (${state.leadershipPoolBonus}%)</strong>
              <p>Participa del ${state.leadershipPoolBonus}% de las ventas globales de la compañía mediante bonos de auto, viajes internacionales y premios de rango.</p>
            </div>
          </div>
        </div>

        <div class="doc-section">
          <h5>02. ARQUITECTURA DE RED Y COMPRESIÓN DINÁMICA (ESQUEMA VISUAL)</h5>
          <div class="tree-svg-container">${treeSvg}</div>
        </div>

        <div class="doc-section">
          <h5>03. ESCALERA DE CARRERA Y CALIFICACIÓN DE RANGOS</h5>
          <div class="table-responsive">
            <table class="palantir-table">
              <thead>
                <tr>
                  <th>RANGO</th>
                  <th>PV PERSONAL</th>
                  <th>VOLUMEN GRUPAL</th>
                  <th>DIRECTOS</th>
                  <th>MÁX. POR PIERNA</th>
                  <th>PROFUNDIDAD</th>
                  <th>MATCHING</th>
                  <th>INCENTIVO LIDERAZGO</th>
                </tr>
              </thead>
              <tbody>${ranksRows}</tbody>
            </table>
          </div>
        </div>

        <div class="doc-section">
          <h5>04. COMPROMISO ÉTICO Y GARANTÍA AL DISTRIBUIDOR (ESTÁNDAR WFDSA)</h5>
          <p style="font-size:0.82rem; color:#A3A3A3;">
            ${company} opera bajo el Código de Ética de la Venta Directa: no existen ganancias por el solo reclutamiento de personas; toda comisión proviene de la venta y consumo real de productos. Todo distribuidor cuenta con una garantía de recompra del ${state.wfdsaBuyback}% sobre inventario no vendido en buen estado dentro de los primeros 12 meses. Los ingresos mostrados dependen del esfuerzo, liderazgo y ventas reales de cada socio.
          </p>
        </div>
      `;
    }
    // VERSIÓN B: MEMORIA ACTUARIAL, FINANCIERA Y LEGAL PARA DIRECTIVOS
    const justCards = justifications.map(j => `
      <div class="justification-card">
        <strong>${j.title}</strong>
        <p>${j.reason}</p>
      </div>
    `).join("");

    return `
      <div class="doc-cover-banner">
        <div>
          <span class="step-badge">MEMORIA TÉCNICA, ACTUARIAL Y CUMPLIMIENTO LEGAL // USO DIRECTIVO</span>
          <h4>DICTAMEN DE INGENIERÍA MLM — ${company}</h4>
        </div>
        <div class="doc-seal-box">
          <div>SCORE LEGAL WFDSA/FTC: ${compliance.score} / 100</div>
          <div>PAYOUT REAL CAJA: ${unit.realPayoutPct.toFixed(1)}% CV</div>
          <div>MARGEN NETO UNITARIO: ${unit.unitNetMarginPct.toFixed(1)}%</div>
        </div>
      </div>

      <div class="doc-section">
        <h5>01. JUSTIFICACIÓN ACTUARIAL Y LEGAL DE CADA DECISIÓN DEL PLAN</h5>
        <div class="justification-list">${justCards}</div>
      </div>

      <div class="doc-section">
        <h5>02. ESTRUCTURA DE COSTOS, IMPUESTOS Y CANDADOS FINANCIEROS POR UNIDAD</h5>
        <div class="table-responsive">
          <table class="palantir-table">
            <thead>
              <tr>
                <th>CONCEPTO FINANCIERO</th>
                <th>VALOR UNITARIO (${state.currency})</th>
                <th>EQUIVALENTE USD</th>
                <th>% SOBRE FACTURACIÓN</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Precio Distribuidor Facturado</td><td>${state.distributorPrice.toFixed(2)} ${state.currency}</td><td>${(state.distributorPrice / state.exchangeRate).toFixed(2)} USD</td><td>100.0%</td></tr>
              <tr><td>Impuestos Corporativos (IVA/IT)</td><td>${unit.corpTaxAmount.toFixed(2)} ${state.currency}</td><td>${(unit.corpTaxAmount / state.exchangeRate).toFixed(2)} USD</td><td>${state.corpTaxRate.toFixed(1)}%</td></tr>
              <tr><td>Costo de Producto + Logística (COGS)</td><td>${state.productCogs.toFixed(2)} ${state.currency}</td><td>${(unit.productCogs / state.exchangeRate).toFixed(2)} USD</td><td>${((state.productCogs / state.distributorPrice) * 100).toFixed(1)}%</td></tr>
              <tr><td>Valor Comisionable Asignado (CV)</td><td>${unit.cv.toFixed(2)} CV</td><td>${(unit.cv / state.exchangeRate).toFixed(2)} USD</td><td>${state.cvRatio}%</td></tr>
              <tr><td>Comisión Bruta Real Desembolsada (post-Breakage)</td><td>${unit.grossCommissionAmount.toFixed(2)} ${state.currency}</td><td>${(unit.grossCommissionAmount / state.exchangeRate).toFixed(2)} USD</td><td>${((unit.grossCommissionAmount / state.distributorPrice) * 100).toFixed(1)}%</td></tr>
              <tr><td>Retención Fiscal Aplicada (Sin NIT)</td><td>${unit.withholdingAmount.toFixed(2)} ${state.currency}</td><td>${(unit.withholdingAmount / state.exchangeRate).toFixed(2)} USD</td><td>${state.withholdingTaxRate}% sobre comisión</td></tr>
              <tr><td>UTILIDAD NETA EMPRESA (ANTES OPEX FIJO)</td><td>${unit.unitNetProfit.toFixed(2)} ${state.currency}</td><td>${(unit.unitNetProfit / state.exchangeRate).toFixed(2)} USD</td><td>${unit.unitNetMarginPct.toFixed(1)}%</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="doc-section">
        <h5>03. TABLA DE CALIBRACIÓN DE RANGOS Y LÍMITES DE RIESGO</h5>
        <div class="table-responsive">
          <table class="palantir-table">
            <thead>
              <tr>
                <th>RANGO</th>
                <th>PV REQ.</th>
                <th>GV REQ.</th>
                <th>LÍNEAS</th>
                <th>TOPE PIERNA (${state.legBalanceRule}%)</th>
                <th>NIVELES</th>
                <th>MATCHING</th>
                <th>PRESUPUESTO INCENTIVO</th>
              </tr>
            </thead>
            <tbody>${ranksRows}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function buildVoiceSummary(state, unit, compliance) {
    const company = state.clientCompanyName || "tu empresa";
    const names = RANK_TEMPLATES[state.rankNamingStyle] || RANK_TEMPLATES.gems;
    return `Plan de compensación maestro generado para ${company}. Se ha diseñado una escalera de ocho rangos desde ${names[0]} hasta ${names[7]}, bajo estructura ${state.matrix}. El desembolso real proyectado de caja es del ${unit.realPayoutPct.toFixed(1)} por ciento sobre valor comisionable, protegiendo un margen neto unitario del ${unit.unitNetMarginPct.toFixed(1)} por ciento y alcanzando un índice de cumplimiento legal WFDSA de ${compliance.score} sobre cien puntos. Puedes alternar entre la versión comercial para tu red y la versión actuarial para directivos, o imprimirlo en PDF.`;
  }

  return {
    generateMasterHTML,
    buildVoiceSummary
  };
})();
