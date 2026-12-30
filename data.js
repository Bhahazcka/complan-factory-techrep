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
  }
};
