# Arquitectura de información y diseño UX

## Principios editoriales

1. **La evidencia primero.** Cada cifra o interpretación se vincula al artículo que la respalda mediante etiquetas A1, A2 o A3.
2. **Capas de lectura.** Titular y hallazgo → explicación breve → detalle metodológico → fuente. El lector general puede detenerse pronto; el especialista puede profundizar.
3. **Separar evidencia e inferencia.** Las aplicaciones futuras y los mecanismos no demostrados llevan una advertencia visible.
4. **Comparar magnitudes comparables.** No se representan AUC, número de proteínas y número de núcleos en una misma escala cuantitativa.
5. **Accesibilidad por defecto.** Navegación por teclado, foco visible, contraste AA, regiones semánticas, tablas con cabeceras, SVG con título/desc, reducción de movimiento y tamaños táctiles adecuados.

## Mapa del sitio

```text
Inicio
├── Introducción y contexto científico
├── Resumen conjunto
├── Tres artículos
│   ├── A1 · DDC y cuerpos de Lewy
│   ├── A2 · Proteómica AD–PD–FTD
│   └── A3 · Neurogénesis y resiliencia
├── Análisis comparativo
│   ├── Diagrama de relaciones
│   ├── Comparación metodológica
│   ├── Comparación de resultados
│   └── Matriz de convergencias y diferencias
├── Conceptos clave / mapa conceptual
├── Cronología
├── Metodología
├── Resultados
├── Conclusiones
├── Bibliografía
└── Buscador interno (global, accesible desde cabecera)
```

## Rutas

- `/index.html`: portada, contexto, resumen conjunto y accesos principales.
- `/articles/ddc-lewy.html`: artículo 1.
- `/articles/proteomica-comparada.html`: artículo 2.
- `/articles/neurogenesis.html`: artículo 3.
- `/comparativa.html`: visualizaciones y tablas transversales.
- `/conceptos.html`: glosario, tarjetas y mapa conceptual.
- `/cronologia.html`: hitos bibliográficos y fechas de los tres trabajos.
- `/metodologia.html`: diseños, muestras, matrices y técnicas.
- `/resultados.html`: resultados cuantitativos separados por escala.
- `/conclusiones.html`: conclusiones, grado de madurez y límites.
- `/bibliografia.html`: citas completas y referencias destacadas.

## Anatomía de página

### Cabecera global fija

- Marca editorial propia “NeuroEvidence”.
- Navegación primaria compacta.
- Botón de búsqueda; abre diálogo con resultados por título, concepto y contenido.
- Menú móvil accesible.

### Portada

- Kicker temático, gran titular serif y entradilla.
- Banda de tres métricas que no mezcla escalas: 3 estudios, 3 compartimentos, 2025–2026.
- “Lectura en 90 segundos”: síntesis integradora.
- Tres tarjetas de artículo con pregunta, método, hallazgo y enlace.
- Diagrama transversal original.
- Sección de rigor: qué se sabe / qué no se demuestra.

### Página de artículo

- Breadcrumb, identificador A1–A3, título original, traducción explicativa, autores y cita.
- Resumen estructurado.
- Navegación local lateral en escritorio y horizontal en móvil.
- Secciones: objetivo, problema/hipótesis, metodología, resultados, discusión, conclusiones, figuras explicadas, tablas relevantes, conceptos, fortalezas, límites y relación con otros artículos.
- Caja “Lectura crítica” para evitar sobreinterpretación.

### Comparativa

- Selector accesible de dimensión: evidencia, método, escala y aplicación.
- Diagrama de relaciones en SVG/CSS, sin copiar figuras originales.
- Barras solo para variables homogéneas (por ejemplo AUC entre paneles del mismo artículo).
- Tablas responsivas con versión apilada en móvil.

## Sistema visual original inspirado en una revista científica

La observación de Nature se traduce en cualidades generales, no en copia de código ni recursos:

- Contraste entre una serif editorial para titulares y una sans legible para interfaz/cuerpo.
- Titulares grandes, entradillas sobrias y metadatos pequeños con mayúsculas/espaciado controlado.
- Retícula amplia, columna de lectura de 65–75 caracteres y mucho espacio blanco.
- Negro tinta, blanco cálido y grises; un rojo profundo propio como acento editorial, más azul/petróleo para datos.
- Reglas finas, bordes discretos, tarjetas casi planas y jerarquía por tipografía/espacio antes que por sombras.
- Cabecera densa pero clara; navegación secundaria por contenido.
- Figuras con pie, numeración y nota de procedencia.
- Tablas austeras, alineación numérica y cabeceras persistentes cuando sea útil.

Decisiones deliberadamente propias: marca, paleta exacta, escalas tipográficas, geometría, componentes, iconos, diagramas y microinteracciones se crean desde cero.

## Retícula y responsive

- Contenedor máximo: 1240 px.
- Artículos: 220 px de índice + columna de 720 px + margen contextual flexible.
- Breakpoints de contenido: 1040, 760 y 480 px.
- En ≤1040 px el índice pasa a barra desplazable.
- En ≤760 px navegación en panel, tarjetas a una columna y tablas con desplazamiento anunciado.
- Tipografía fluida con `clamp()`; márgenes laterales mínimos 20 px.

## Componentes reutilizables

- `site-header`, `site-footer`, `search-dialog` inyectados por JS.
- `article-card`, `evidence-tag`, `metric`, `callout`, `figure`, `comparison-table`.
- `article-renderer` alimentado por objetos de datos para las tres páginas.
- `search-index` generado desde datos editoriales locales.

## Interacciones

- Scroll suave solo si el usuario no prefiere movimiento reducido.
- Revelado por IntersectionObserver con degradación limpia.
- Buscador local con normalización de acentos y resultados instantáneos.
- Menú móvil, diálogo nativo y botón “volver arriba”.
- Filtros que nunca ocultan información de forma irreversible y anuncian cambios por `aria-live`.

## SEO y rendimiento

- Título y descripción únicos, canonical relativo omitido en local, Open Graph básico sin URL falsa.
- HTML semántico y JSON-LD `ScholarlyArticle` en páginas de artículo.
- CSS/JS compartidos, sin dependencias ni fuentes externas.
- SVG originales ligeros; `loading="lazy"`, dimensiones explícitas y texto alternativo.
- JS con `defer`; mejoras progresivas; sitio usable sin JavaScript salvo búsqueda/filtros.

## Política de contenido

- Las traducciones son explicativas, manteniendo el título bibliográfico original.
- “Hipótesis” se etiqueta como no formulada cuando corresponde.
- No se reutilizan figuras de los PDF: se crean visualizaciones editoriales originales basadas en cifras publicadas.
- “Aplicación” distingue validado, potencial y no demostrado.
- No se presentan nodos de red computacionales como dianas terapéuticas confirmadas.

