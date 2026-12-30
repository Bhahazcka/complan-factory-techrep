# Project Rules: Fábrica de Planes de Compensación

## 1. Identidad del Proyecto y Corporativa
- **Nombre de la Aplicación:** Fábrica de Planes de Compensación
- **Empresa Desarrolladora:** TechRep SRL (NIT / SEPREC: 712953028)
- **Propósito:** Simulador y auditor actuarial/legal de planes de compensación Multinivel (MLM) para empresas en creación o evaluación de empresas existentes en Bolivia y Latinoamérica.
- **Normativa Base:** Estándares globales de la WFDSA (World Federation of Direct Selling Associations), criterios FTC contra esquemas piramidales (Test Koscot, Regla Amway del 70%, Buyback del 90%) y legislación tributaria de Bolivia (IVA 13%, IT 3%, IUE 25%, Retenciones sin NIT 15.5%) + soporte multimoneda internacional.

## 2. Reglas Obligatorias de Diseño y Marca
- **Cabecera (Header):** Incluye logo vectorial SVG minimalista de TechRep SRL + título "Fábrica de Planes de Compensación".
- **Pie de Página (Footer):** Debe decir textualmente: `Copyright 2027. By TechRep SRL. All rights reserved.`
- **Estética Visual:** Estilo Palantir (Foundry/Gotham). Fondo negro puro (`#000000`), paneles `#0A0A0A`, texto blanco (`#FFFFFF`), bordes finos `#262626`, tipografía técnica sans-serif y monoespaciada para datos numéricos. Colores semánticos reservados exclusivamente para alertas de riesgo financiero/legal.
- **Responsividad:** 100% responsive, mobile-first, compatible con Android, iOS, tablets y escritorio.

## 3. Arquitectura de Archivos (Vanilla Stack listo para Vercel)
- `project_rules.md`: Reglas maestras del proyecto y sincronización de contexto.
- `vercel.json`: Configuración de despliegue estático y cabeceras de seguridad en Vercel.
- `index.html`: Interfaz principal modular con pestañas de trabajo, acordeón de matrices y contenedores de telemetría.
- `styles.css`: Hoja de estilos Palantir Dark Mode y diseño adaptable.
- `data.js`: Base de datos pedagógica con explicaciones, fórmulas, ejemplos reales en LATAM y parámetros fiscales por país.
- `voice.js`: Motor de síntesis de voz femenina latina neutral (`es-MX` / `es-419` / `es-US`) integrado en acordeones, botones de ayuda por campo y alertas del sistema.
- `engine.js`: Motor matemático y actuarial (Uninivel, Binario, Matriz Forzada, Breakaway, Híbrido, Compresión Dinámica, Roll-up, Carry-over/Flush, Pool Cap, Breakage, Proyección 36 meses y Escáner WFDSA/FTC).
- `app.js`: Controlador de interfaz, eventos, actualización en tiempo real, modo evaluador de empresas existentes y calculadora del distribuidor.

## 4. Directrices para Futuras Actualizaciones
- Toda modificación debe entregarse en archivos completos, nunca en fragmentos parciales.
- Mantener la asistencia explicativa y por voz en cada nueva variable financiera o legal que se incorpore.
- Conservar intacto el footer corporativo de TechRep SRL.
