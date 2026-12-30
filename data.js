/* ==========================================================================
   BASE DE CONOCIMIENTO ACTUARIAL, FISCAL Y PEDAGÓGICA (LATAM / BOLIVIA)
   Fábrica de Planes de Compensación - By TechRep SRL (2027)
   ========================================================================== */

const TAX_PRESETS = {
  BO_BOB: { label: "Bolivia (Bs)", currency: "Bs", exchangeRate: 6.96, corpTax: 16.0, withholding: 15.5, notes: "Régimen General Bolivia: IVA 13% + IT 3%. Retención del 15.5% si el distribuidor no emite factura." },
  BO_USD: { label: "Bolivia ($us)", currency: "$us", exchangeRate: 1.0, corpTax: 16.0, withholding: 15.5, notes: "Cálculo dolarizado bajo normativa tributaria de Bolivia (IVA 13% + IT 3% + Retención 15.5%)." },
  INT_USD: { label: "Internacional (USD)", currency: "USD", exchangeRate: 1.0, corpTax: 12.0, withholding: 10.0, notes: "Estándar internacional en Dólares Americanos con carga impositiva editable." },
  PE_PEN: { label: "Perú (PEN)", currency: "S/", exchangeRate: 3.75, corpTax: 18.0, withholding: 8.0, notes: "Perú: IGV 18% y retención de cuarta categoría del 8% sobre recibos por honorarios." },
  CO_COP: { label: "Colombia (COP)", currency: "COP", exchangeRate: 4150, corpTax: 19.0, withholding: 11.0, notes: "Colombia: IVA 19%, retención en la fuente 11% y cumplimiento de Ley 1700 de Multinivel." },
  MX_MXN: { label: "México (MXN)", currency: "MXN", exchangeRate: 19.50, corpTax: 16.0, withholding: 10.0, notes: "México: IVA 16% y retención de ISR según tabla de asimilados o actividad empresarial." }
};

const MATRIX_VOICE_SCRIPTS = {
  unilevel: "Matriz Uninivel con Compresión Dinámica. En este modelo puedes inscribir a todas las personas que quieras en tu primera línea sin límite de ancho, y cobras porcentajes por profundidad, generalmente de cinco a nueve niveles. Es el plan más usado en Latinoamérica por gigantes como Natura, Yanbal y FuXion porque es transparente, fomenta la venta de productos de consumo masivo y cumple fácilmente con las normas de la WFDSA. Su regla de oro es activar la Compresión Dinámica para que los distribuidores inactivos no bloqueen tus comisiones.",
  binary: "Matriz Binaria Híbrida. Aquí cada distribuidor solo tiene dos equipos: izquierda y derecha. Cuando tu patrocinador inscribe gente nueva, cae debajo de ti por derrame, generando mucha sinergia y velocidad. Cobras un porcentaje sobre el volumen de tu pierna menor, llamada pierna de pago. Empresas como Teoma y Vida Divina la usan con éxito en Bolivia y Perú. Eso sí, requiere candados financieros estrictos como topes semanales y reglas de equilibrio para evitar que la empresa pague más dinero del que ingresa.",
  forced: "Matriz Forzada. Esta estructura tiene un ancho y una profundidad fijos, por ejemplo tres por siete, donde solo caben tres personas en tu primer nivel y el sistema rellena automáticamente los espacios vacíos de izquierda a derecha. Se usa mucho en clubes de compras y servicios digitales con cuotas mensuales bajas. Su ventaja es que tiene un techo matemático exacto que protege la caja de la empresa, pero exige buenos bonos de patrocinio directo para evitar que la gente se quede sentada esperando derrame.",
  breakaway: "Plan Escalonado por Ruptura o Breakaway. Es el estándar histórico de corporaciones como Herbalife, Amway y Oriflame. A medida que tu equipo vende más, subes de escalón porcentual y cobras la diferencia entre tu nivel y el de tus distribuidores. Cuando un líder de tu red alcanza el rango máximo, se independiza de tu grupo personal y pasas a cobrar regalías generacionales profundas. Es el modelo más sólido a largo plazo, ideal para fuerzas de ventas enfocadas en facturación alta.",
  hybrid: "Plan Híbrido Moderno. Combina lo mejor de dos mundos: utiliza bonos rápidos y estructura binaria para premiar las primeras compras y dar velocidad al arranque, pero paga las recompras mensuales mediante una matriz uninivel con compresión dinámica y bonos de igualación. Empresas como Hinode en Brasil y Latinoamérica popularizaron este modelo porque retiene tanto al vendedor rápido como al constructor de redes a largo plazo. Requiere un Pool Cap global bien calibrado."
};

const HELP_DICTIONARY = {
  matriz_general: {
    category: "ARQUITECTURA ESTRUCTURAL",
    title: "¿Qué es la Matriz de Compensación?",
    explanation: "La matriz es el plano arquitectónico que define cómo se acomodan los distribuidores en tu red y cómo viaja el dinero desde cada venta hacia arriba. Elegir la matriz correcta depende de tu tipo de producto y velocidad de expansión.",
    example: "Si vendes suplementos o cosméticos de recompra mensual en Bolivia, una Matriz Uninivel o Híbrida te dará estabilidad. Si buscas expansión explosiva con paquetes de inicio, el Binario Híbrido es más agresivo.",
    formula: "Sostenibilidad = (Estructura de Red) + (Candados de Pago) <= Pool Cap Global"
  },
  economia_general: {
    category: "INGENIERÍA ECONÓMICA Y TRIBUTARIA",
    title: "Precio, Puntos (CV) e Impuestos",
    explanation: "El error número uno de las empresas nuevas en Bolivia es pagar comisiones sobre el precio facturado con impuestos incluidos. Las comisiones siempre deben calcularse sobre el Valor Comisionable (CV), después de descontar impuestos y costo del producto.",
    example: "Si vendes un frasco a 250 Bs con factura en Bolivia, primero se restan IVA e IT (16%). Sobre el saldo neto se fija el CV (ej. 200 CV) para repartir bonos sin descapitalizar la empresa.",
    formula: "Utilidad Neta = Precio Distribuidor - Impuestos - Costo Producto - Comisiones Reales"
  },
  countryTaxPreset: {
    category: "RÉGIMEN TRIBUTARIO",
    title: "País, Moneda y Carga Fiscal",
    explanation: "Selecciona el país y moneda base de operación. En Bolivia, toda venta formal paga 13% de IVA y 3% de IT (16% combinado), además de retenciones si el distribuidor cobra comisiones sin emitir factura.",
    example: "En Bolivia, si un líder gana 1.000 Bs en comisiones y no tiene NIT activo para darte factura, tu empresa debe retenerle por ley el 15.5% (12.5% IUE + 3% IT) y pagarle 845 Bs líquidos.",
    formula: "Comisión Líquida = Comisión Bruta × (1 - % Retención)"
  },
  exchangeRate: {
    category: "MULTIMONEDA",
    title: "Tipo de Cambio Referencial",
    explanation: "Permite convertir todos los valores financieros y comisiones entre moneda local y Dólares Americanos para proyectar expansión internacional o comparar costos de importación.",
    example: "En Bolivia el tipo de cambio oficial referencial es 6.96 Bs por dólar, pero puedes ajustarlo si importas materia prima a un costo financiero distinto.",
    formula: "Monto USD = Monto Moneda Local / Tipo de Cambio"
  },
  retailPrice: {
    category: "MARGEN COMERCIAL",
    title: "Precio Público Sugerido (PVP)",
    explanation: "Es el precio final al que el distribuidor vende el producto a un cliente externo no afiliado. La diferencia entre el PVP y el Precio Distribuidor es la ganancia inmediata por venta directa.",
    example: "Si el distribuidor compra un colágeno a 250 Bs y lo vende al público en 350 Bs, gana 100 Bs directos en su bolsillo (40% de retorno sobre su compra).",
    formula: "Ganancia Venta Directa = PVP - Precio Distribuidor"
  },
  distributorPrice: {
    category: "BASE DE FACTURACIÓN",
    title: "Precio Distribuidor (Mayorista)",
    explanation: "Es el monto real que ingresa a la caja de tu empresa cuando un afiliado compra producto. Sobre este valor se calculan los impuestos corporativos y se asigna el puntaje comisionable.",
    example: "Un paquete mensual de 250 Bs o 700 Bs es el precio mayorista que paga el socio activo.",
    formula: "Ingreso Bruto Empresa = Unidades Vendidas × Precio Distribuidor"
  },
  productCogs: {
    category: "COSTO OPERATIVO",
    title: "Costo Real de Producto + Logística (COGS)",
    explanation: "Incluye fabricación, envase, etiquetas, registro sanitario, importación y envío base. En multinivel, el costo del producto no debe superar el 20% a 25% del precio distribuidor para dejar margen sano a la red.",
    example: "Si vendes un producto en 250 Bs, su costo puesto en almacén debería rondar entre 45 Bs y 60 Bs.",
    formula: "Margen Bruto Producto = Precio Distribuidor - COGS"
  },
  cvRatio: {
    category: "PUNTAJE COMISIONABLE",
    title: "Ratio de Valor Comisionable (CV %)",
    explanation: "Es el porcentaje del Precio Distribuidor que se convierte en puntos pagables (CV). Reducir ligeramente el CV frente al precio en dinero protege a la empresa contra la inflación y los impuestos.",
    example: "Si el producto cuesta 250 Bs y tu Ratio CV es 80%, el producto genera 200 CV. Todos los bonos (10%, 8%, 5%) se calculan sobre esos 200 CV, no sobre los 250 Bs.",
    formula: "CV = Precio Distribuidor × (Ratio CV / 100)"
  },
  corpTaxRate: {
    category: "IMPUESTOS CORPORATIVOS",
    title: "Carga Tributaria de la Empresa (IVA + IT)",
    explanation: "Porcentaje de impuestos directos sobre la facturación que la empresa debe reservar para el fisco antes de repartir utilidades.",
    example: "En Bolivia corresponde al 13% de IVA más 3% de IT (16%). En Perú es 18% de IGV y en Colombia 19% de IVA.",
    formula: "Impuesto Corporativo = Precio Distribuidor × (% Impuesto / 100)"
  },
  withholdingTaxRate: {
    category: "RETENCIONES LEGALES",
    title: "Retención a Distribuidores sin Factura",
    explanation: "Cuando pagas comisiones a distribuidores independientes que no emiten factura legal, la empresa actúa como agente de retención tributaria.",
    example: "En Bolivia se retiene 12.5% de IUE más 3% de IT (15.5% total). Si el distribuidor entrega factura con su NIT, recibe el 100% de su comisión bruta.",
    formula: "Retención = Comisión Bruta × (% Retención / 100)"
  },
  starterKitPrice: {
    category: "CUMPLIMIENTO WFDSA",
    title: "Costo del Kit de Inicio / Afiliación",
    explanation: "Monto inicial para ingresar al negocio. Según la WFDSA y la FTC, el kit de inicio debe ser accesible y estar respaldado por producto real o herramientas de trabajo, nunca ser un cobro vacío por reclutar.",
    example: "Un kit de 700 Bs (100 dólares) que entrega 3 o 4 productos reales al nuevo socio es 100% legal. Cobrar 1.000 dólares solo por una oficina virtual es alerta roja de pirámide.",
    formula: "Ratio Kit/Reconsumo saludable <= 3.5x"
  },
  retailSalesPercent: {
    category: "REGLA AMWAY / FTC DEL 70%",
    title: "Porcentaje de Ventas a Clientes Externos",
    explanation: "La jurisprudencia internacional exige que la mayoría del volumen de una empresa multinivel provenga de consumo real de clientes finales y no de compras forzadas de distribuidores para subir de rango.",
    example: "Si al menos el 70% de tus productos terminan en manos de consumidores reales fuera de la red, tu empresa está blindada contra acusaciones de esquema piramidal.",
    formula: "Umbral Legal Mínimo FTC >= 70% Consumo Real"
  },
  candados_general: {
    category: "INGENIERÍA ACTUARIAL",
    title: "Candados y Reglas de Sostenibilidad",
    explanation: "Los candados son reglas matemáticas que evitan que la empresa pague más comisiones de las que puede sostener y aseguran que los líderes cobren de forma justa por trabajo real.",
    example: "Activar la Compresión Dinámica premia a los líderes activos, mientras que el Pool Cap protege las finanzas de la empresa en meses de crecimiento explosivo.",
    formula: "Payout Real = Min(Payout Teórico, Pool Cap) × (1 - Breakage)"
  },
  dynamicCompression: {
    category: "MOTOR DE RED",
    title: "Compresión Dinámica (Dynamic Compression)",
    explanation: "Si un distribuidor en tu nivel 2 no realiza su recompra mensual, el sistema lo salta temporalmente al cierre de mes y sube al distribuidor activo del nivel 3 para ocupar ese lugar y pagarte el porcentaje completo.",
    example: "Imagina que Juan (Nivel 1) está activo, Pedro (Nivel 2) no compró este mes y María (Nivel 3) sí compró. Con Compresión Dinámica, María sube a tu Nivel 2 y tú no pierdes ni un centavo de comisión.",
    formula: "Si PV(Nivel_n) < Mínimo => Nivel_(n+1) ocupa Nivel_n"
  },
  rankRollup: {
    category: "BONOS GENERACIONALES",
    title: "Compresión de Rango Generacional (Roll-Up)",
    explanation: "En bonos generacionales o Breakaway, si un líder intermedio no califica a su rango ese mes, el sistema comprime hacia arriba y busca al siguiente líder calificado hacia abajo para completar tus generaciones de pago.",
    example: "Si cobras 3 generaciones de líderes Diamante y tu Diamante de primera generación no calificó este mes, el Diamante que está debajo de él sube como tu Primera Generación.",
    formula: "Generación_k = k-ésimo Líder Calificado en línea descendente"
  },
  legBalanceRule: {
    category: "REGLA ANTI-APALANCAMIENTO PASIVO",
    title: "Regla de Equilibrio de Piernas (Leg Balance)",
    explanation: "Exige que el volumen para calificar a un rango provenga de varias líneas o equipos distintos, evitando que una persona suba de rango aprovechándose únicamente de una pierna gigante caída por derrame.",
    example: "Con la regla del 40%, si un rango pide 10.000 puntos, máximo 4.000 puntos pueden venir de tu pierna más fuerte; los otros 6.000 deben venir de tus otras líneas.",
    formula: "Volumen_Calificable = Sum(Min(Pierna_i, Rango_Req × %Max_Pierna))"
  },
  binaryCarryOver: {
    category: "POLÍTICA BINARIA",
    title: "Arrastre Binario (Carry-Over) vs. Corte (Flush)",
    explanation: "En planes binarios siempre queda volumen sobrante en la pierna fuerte después de cobrar la pierna menor. El Carry-Over guarda esos puntos para el siguiente mes si el socio sigue activo; el Flush los borra a cero.",
    example: "Guardar los puntos por 90 días (Carry-Over 90 días) motiva al distribuidor a no dejar de hacer su recompra mensual para no perder su banco de puntos acumulados.",
    formula: "Saldo_Pierna_Fuerte(t+1) = Volumen_Fuerte(t) - Volumen_Pago(t)"
  },
  globalPoolCap: {
    category: "CANDADO FINANCIERO MAESTRO",
    title: "Techo Global de Comisiones (Pool Cap %)",
    explanation: "Es el porcentaje máximo sobre el Valor Comisionable (CV) que la empresa está dispuesta a pagar en total. Si la suma de todos los bonos supera este techo en un mes, el sistema prorratea automáticamente para proteger la utilidad.",
    example: "Si tu Pool Cap es 48% del CV y en un mes extraordinario los bonos suman 52%, el sistema aplica un factor de ajuste (48/52) para que la empresa nunca entre en pérdida.",
    formula: "Factor_Prorrateo = Min(1, Pool_Cap / Payout_Calculado)"
  },
  estimatedBreakage: {
    category: "MATEMÁTICA ACTUARIAL",
    title: "Breakage (Comisiones No Cobradas)",
    explanation: "En toda red multinivel existe un porcentaje de comisiones teóricas que no se desembolsan porque algunos socios olvidan hacer su reconsumo mínimo o no cumplen requisitos de rango. Ese ahorro vuelve a la caja de la empresa.",
    example: "En Latinoamérica el Breakage saludable oscila entre el 10% y el 15%. Si tu plan promete 48% teórico, con un 12% de Breakage el desembolso real de caja será del 42.2%.",
    formula: "Payout_Real = Payout_Teórico × (1 - % Breakage)"
  },
  wfdsaBuyback: {
    category: "CÓDIGO DE ÉTICA WFDSA",
    title: "Garantía de Recompra de Inventario (Buyback)",
    explanation: "La Federación Mundial de Asociaciones de Venta Directa exige que toda empresa legal recompre al menos al 90% del costo neto los productos no vendidos y en buen estado si un distribuidor decide retirarse dentro de los 12 meses.",
    example: "Ofrecer esta garantía elimina el miedo al ingreso, evita la acumulación forzada de inventario (inventory loading) y diferencia a tu empresa de cualquier estafa piramidal.",
    formula: "Reembolso_Garantizado >= 90% Costo_Neto (12 meses)"
  },
  monthlyAutoship: {
    category: "RETENCIÓN Y ACTIVIDAD",
    title: "Reconsumo Mensual Mínimo (PV)",
    explanation: "Es la compra mínima mensual en puntos de volumen que un distribuidor debe realizar o vender a sus clientes para mantenerse activo y tener derecho a cobrar comisiones de su red.",
    example: "Un reconsumo de 100 PV (aprox. 250 a 350 Bs en Bolivia) es accesible para cualquier familia y garantiza flujo de caja recurrente cada mes.",
    formula: "Estado_Activo = (PV_Personal + PV_Clientes) >= Mínimo_PV"
  },
  bonos_general: {
    category: "DISTRIBUCIÓN DE COMISIONES",
    title: "Estructura de Bonos y Niveles",
    explanation: "Un plan competitivo equilibra bonos rápidos para que el nuevo gane dinero en su primera semana (Inicio Rápido) con bonos residuales y de igualación (Matching) para retener a los constructores de redes.",
    example: "Pagar 20% de Inicio Rápido en la primera compra y entre 25% y 35% repartido en niveles residuales crea un plan atractivo y matemáticamente blindado.",
    formula: "Payout_Total = Inicio_Rápido + Residuales + Binario + Matching + Pool"
  },
  fastStartBonus: {
    category: "BONO DE ARRANCAR RÁPIDO",
    title: "Bono de Inicio Rápido (Fast Start)",
    explanation: "Comisión inmediata que recibe el patrocinador sobre la primera compra o paquete de afiliación de su nuevo directo. Ayuda al distribuidor nuevo a recuperar su inversión rápido.",
    example: "Si afilias a un socio con un paquete de 200 CV y el bono es 20%, ganas 40 CV (280 Bs) de inmediato esa misma semana.",
    formula: "Bono_Inicio = CV_Primera_Compra × (% Fast_Start)"
  },
  binaryCycleBonus: {
    category: "COMISIÓN DE EQUIPO",
    title: "Bono Binario / Pierna de Pago",
    explanation: "Porcentaje pagado sobre el volumen generado en tu equipo de menor facturación (pierna de pago) dentro de una estructura de dos equipos.",
    example: "Si tu pierna izquierda mueve 5.000 CV y tu pierna derecha mueve 3.000 CV, cobras el porcentaje binario (ej. 10% = 300 CV) sobre los 3.000 CV de la pierna derecha.",
    formula: "Bono_Binario = Min(Vol_Izq, Vol_Der) × (% Binario)"
  },
  matchingBonus: {
    category: "BONO DE LIDERAZGO",
    title: "Bono de Igualación (Matching Bonus)",
    explanation: "Permite al patrocinador cobrar un porcentaje equivalente sobre el cheque mensual que ganan sus distribuidores directos. Premia el mentorazgo real: si ayudas a tu equipo a ganar, tú ganas más.",
    example: "Si tienes un 10% de Matching Bonus y tu directo gana 10.000 Bs este mes, la empresa te paga 1.000 Bs adicionales sin descontarle nada a tu directo.",
    formula: "Matching = Cheque_Directo × (% Matching)"
  },
  leadershipPoolBonus: {
    category: "ESTILO DE VIDA Y RANGOS ALTOS",
    title: "Fondo Global de Liderazgo / Auto / Viajes",
    explanation: "Reserva porcentual de las ventas totales de la compañía que se reparte trimestral o mensualmente entre los líderes de rangos superiores que cumplen metas de volumen y equilibrio.",
    example: "Destinar el 3% del CV global para bonos de auto y viajes internacionales motiva a los líderes a no migrar a otras compañías.",
    formula: "Fondo_Líderes = CV_Total_Empresa × (% Pool_Liderazgo)"
  },
  proyeccion_general: {
    category: "MODELADO FINANCIERO A 36 MESES",
    title: "Proyección Dinámica de Caja y Red",
    explanation: "Simula la evolución real de tu empresa mes a mes durante 3 años, cruzando el crecimiento de nuevos afiliados contra la tasa natural de deserción (Churn Rate) y tus gastos fijos.",
    example: "Permite descubrir en qué mes exacto tu empresa alcanza el punto de equilibrio (Break-Even) y cuánto capital de trabajo necesitas al inicio.",
    formula: "Red(t) = Red(t-1) × (1 + %Crecimiento - %Deserción)"
  },
  initialDistributors: {
    category: "ARRANQUE OPERATIVO",
    title: "Distribuidores Fundadores (Mes 1)",
    explanation: "Cantidad inicial de líderes y vendedores con los que arranca la operación en el primer mes de lanzamiento.",
    example: "Iniciar con un núcleo sólido de 30 a 50 líderes fundadores en Bolivia permite validar la logística y generar los primeros testimonios de cheques.",
    formula: "Red(Mes 1) = Distribuidores_Fundadores"
  },
  monthlyGrowthRate: {
    category: "EXPANSIÓN DE RED",
    title: "Tasa de Crecimiento Mensual (%)",
    explanation: "Porcentaje de nuevos distribuidores activos que se suman cada mes respecto al tamaño de la red del mes anterior.",
    example: "Un crecimiento sostenido del 12% al 18% mensual es realista para un lanzamiento bien ejecutado en Latinoamérica.",
    formula: "Nuevos(t) = Red(t-1) × (% Crecimiento)"
  },
  monthlyChurnRate: {
    category: "DESERCIÓN ACTUARIAL",
    title: "Tasa de Deserción Mensual (Churn Rate %)",
    explanation: "Porcentaje de distribuidores que dejan de recomprar cada mes. Ignorar el Churn Rate es el error más grave de las proyecciones amateur en multinivel.",
    example: "En la industria MLM mundial, una deserción mensual del 7% al 10% es normal; si supera el 15%, indica que el producto es caro o el plan es muy difícil de cobrar.",
    formula: "Crecimiento_Neto = %Crecimiento - %Churn_Rate"
  },
  fixedOpex: {
    category: "GASTOS ESTRUCTURALES",
    title: "Gastos Fijos Operativos Mensuales (OPEX)",
    explanation: "Costos fijos de mantener la empresa abierta cada mes: software MLM, alquiler de oficinas, personal administrativo, contabilidad y marketing corporativo.",
    example: "En Bolivia una operación ágil puede arrancar con 20.000 a 35.000 Bs mensuales de gastos fijos.",
    formula: "EBITDA = Margen_Bruto_Neto_Comisiones - OPEX_Fijo"
  },
  calc_distribuidor: {
    category: "SIMULADOR DE CAMPO",
    title: "Calculadora de Cheque del Distribuidor",
    explanation: "Herramienta comercial para mostrarle a tus prospectos y líderes cuánto dinero real (bruto y después de impuestos) pueden ganar construyendo una red duplicable en tu plan.",
    example: "Si un líder trae 3 directos que a su vez traen a 3 hasta el nivel 5, construye una organización de más de 360 personas activas.",
    formula: "Red_Nivel_n = Directos × (Duplicación ^ (n - 1))"
  },
  fabrica_general: {
    category: "SÍNTESIS Y DISEÑO MAESTRO",
    title: "Fábrica del Plan de Compensación",
    explanation: "Este módulo cruza tus parámetros financieros con el perfil comercial de tu empresa para diseñar una escalera de 8 rangos equilibrados, redactar las formas de ganar, generar el árbol visual de red y justificar cada decisión bajo normas internacionales.",
    example: "Entrega dos documentos listos para imprimir: uno comercial atractivo para tus distribuidores y otro técnico-actuarial para los socios y auditores de la empresa.",
    formula: "Plan_Maestro = Ingeniería_Financiera + Perfil_Comercial + Cumplimiento_WFDSA"
  },
  clientCompanyName: {
    category: "IDENTIDAD CORPORATIVA",
    title: "Nombre Comercial de la Empresa",
    explanation: "Es la marca oficial con la que se emitirá el manual comercial para los distribuidores y el dictamen técnico-legal.",
    example: "Por ejemplo: Vitalis Bolivia S.R.L., Andes Naturals o TechLife Latam.",
    formula: "Encabezado Oficial del Plan de Compensación"
  },
  clientIndustry: {
    category: "RUBRO Y RECOMPRA",
    title: "Categoría de Producto Principal",
    explanation: "El rubro determina la frecuencia natural de recompra y la velocidad con la que un distribuidor puede colocar producto entre clientes finales.",
    example: "Nutrición y cosmética tienen alta recompra mensual (30 días); tecnología o servicios requieren mayor enfoque en bonos de inicio y liderazgo.",
    formula: "Frecuencia_Recompra = f(Categoría_Producto)"
  },
  clientGoal: {
    category: "ESTRATEGIA DE MERCADO",
    title: "Objetivo Estratégico Prioritario",
    explanation: "Define hacia dónde inclinar la balanza de comisiones: velocidad de reclutamiento ético, margen minorista masivo o retención de líderes a largo plazo.",
    example: "Si buscas expansión rápida en Bolivia y Perú, el sistema prioriza bonos de arranque rápido e igualación; si buscas longevidad corporativa, fortalece los niveles profundos.",
    formula: "Asignación_Pool = Ponderación(Arranque vs. Residual vs. Liderazgo)"
  },
  clientTargetProfile: {
    category: "PERFIL DE FUERZA DE VENTAS",
    title: "Tipo de Distribuidor Predominante",
    explanation: "Un plan diseñado para vendedores de catálogo necesita un margen directo alto y rangos fáciles al inicio; uno para líderes networkers exige bonos generacionales y matching profundos.",
    example: "El perfil Mixto equilibra ganancias inmediatas desde la primera venta con bonos de carrera para quienes construyen equipos.",
    formula: "Curva_Dificultad_Rangos = f(Experiencia_Red)"
  },
  rankNamingStyle: {
    category: "CARRERA DE LIDERAZGO",
    title: "Nomenclatura de Escalera de Rangos",
    explanation: "Define los nombres de los 8 niveles de reconocimiento que alcanzarán tus líderes a medida que crezca su volumen grupal.",
    example: "Piedras Preciosas (Bronce a Embajador Corona) es el estándar emocional más aspiracional en Latinoamérica; Corporativo Ejecutivo es ideal para servicios o B2B.",
    formula: "8 Rangos Progresivos (R1 a R8)"
  },
  lifestyleBonusFocus: {
    category: "INCENTIVOS DE RETENCIÓN",
    title: "Bonos de Estilo de Vida para Rangos Altos",
    explanation: "Son premios adicionales financiados desde el Fondo Global de Liderazgo para reconocer a los rangos superiores y evitar que migren a otras compañías.",
    example: "Combinar Bono Auto desde el rango Rubí/Esmeralda con viajes internacionales anuales eleva la retención de líderes por encima del 85%.",
    formula: "Incentivo_Liderazgo <= Fondo_Global_Liderazgo (% CV)"
  }
};

