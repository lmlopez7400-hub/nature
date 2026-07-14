/*
 * Base editorial local. Mantener los datos científicos aquí permite reutilizar
 * el mismo contenido en páginas, buscador y componentes sin duplicaciones.
 * A1, A2 y A3 remiten a los tres PDF incluidos en el proyecto.
 */
window.NEURO_DATA = {
  articles: {
    ddc: {
      id: "A1",
      accent: "red",
      title: "A quantitative DOPA decarboxylase biomarker for diagnosis in Lewy body disorders",
      shortTitle: "DDC para trastornos con cuerpos de Lewy",
      translated: "Un biomarcador cuantitativo de DOPA descarboxilasa para el diagnóstico de trastornos con cuerpos de Lewy",
      citation: "Bolsewig, K. et al. Nature Medicine 32, 1073–1084 (2026).",
      doi: "10.1038/s41591-026-04212-0",
      sourceFile: "s41591-026-04212-0.pdf",
      date: "16 febrero 2026",
      dateISO: "2026-02-16",
      authors: "Katharina Bolsewig; Giovanni Bellomo; Yanaika S. Hok-A-Hin; Imane Al Idrissi; Lisa Vermunt; Alberto Lleó; Daniel Alcolea; Anne Sieben; Sebastiaan Engelborghs; Anja Hviid Simonsen; Steen G. Hasselbalch; Sara Bech; Tjado H. J. Morrema; Jeroen J. M. Hoozemans; John G. J. M. Bol; Juliette van Alphen; Lorenzo Gaetani; Davide Chiasserini; Federico Paolini Paoletti; Lucilla Parnetti; Sungwoo Kang; Young-gun Lee; Suhee Jeon; Ahreum Lee; Seun Jeon; Byoung Seok Ye; Marta del Campo Milán; Wiesje M. van der Flier; Wilma D. J. van de Berg; Afina W. Lemstra; Eline A. J. Willemse; Charlotte E. Teunissen.",
      deck: "Dos inmunoensayos cuantitativos sitúan la DDC del líquido cefalorraquídeo como biomarcador de apoyo para DCL y Parkinson; la señal plasmática aislada no fue diagnóstica.",
      sections: [
        { id: "resumen", label: "Resumen", html: `<p class="lead">La DDC en LCR estuvo elevada de forma reproducible en DCL y EP, con alta discriminación frente a controles y EA. La validación combinó seis cohortes, dos plataformas cuantitativas, imagen DaT y tejido confirmado por autopsia.</p><div class="callout callout--evidence"><h3>Hallazgo central</h3><p>Hasta 2,5 veces más DDC que en controles y 1,9 veces más que en EA; los modelos alcanzaron AUC de hasta 0,998 en la cohorte confirmada por autopsia.</p></div>` },
        { id: "objetivos", label: "Objetivo e hipótesis", html: `<h3>Problema</h3><p>La superposición clínica y patológica entre DCL, EP y EA complica el diagnóstico diferencial. DDC era un candidato proteómico, pero faltaban ensayos sensibles que cuantificaran concentraciones absolutas.</p><h3>Objetivo</h3><p>Desarrollar y validar inmunoensayos Ella y Simoa para DDC y estudiar su relación con diagnóstico, tratamiento dopaminérgico, clínica, imagen y patología α-sinucleína.</p><div class="callout"><h4>Hipótesis no formulada</h4><p>El artículo no declara una hipótesis formal. Su hipótesis operativa es que DDC cuantitativa en LCR diferencia DCL/EP y refleja aspectos de la patología Lewy.</p></div>` },
        { id: "metodologia", label: "Metodología", html: `<p>Se estudiaron seis cohortes: tres clínicas (n=740), una biológica αS-SAA (n=253), una con DaT-PET detallado (n=102) y una de autopsia (n=78). Se añadieron 12 cerebros para inmunohistoquímica.</p><ul><li>Ella y Simoa en LCR; Simoa también en plasma y suero.</li><li>Validación de precisión, paralelismo, linealidad, recuperación y estabilidad.</li><li>ANCOVA, regresión, ROC/Youden, metaanálisis y corrección FDR.</li><li>Triple marcaje DDC–tirosina hidroxilasa–α-sinucleína Ser129 fosforilada.</li></ul>` },
        { id: "resultados", label: "Resultados", html: `<h3>Ensayo</h3><p>La detectabilidad fue del 100%. Los CV intraensayo fueron 4,1% (Ella-LCR), 4,3% (Simoa-LCR) y 7,4% (Simoa-plasma); las plataformas correlacionaron fuertemente.</p><h3>Diagnóstico</h3><p>DCL/EP frente a controles: AUC 0,94–0,97 en cohortes clínicas; frente a EA: 0,70–0,94. Metaanálisis: SMD 1,41 frente a controles y 1,00 frente a EA. Los umbrales Simoa se agruparon alrededor de 30 pg ml⁻¹.</p><h3>Clínica y patología</h3><p>DDC se asoció con presencia de parkinsonismo y alucinaciones visuales, no con gravedad UPDRS-III. Aumentó con patología Lewy y colocalizó con α-sinucleína, sin demostrar interacción funcional.</p>` },
        { id: "discusion", label: "Discusión", html: `<p>Los autores plantean sobreproducción compensatoria de DDC en neuronas supervivientes o liberación por neurodegeneración. La señal en neuronas serotoninérgicas indica que podría integrar alteraciones de dopamina y serotonina. La elevación discreta en EA no se explica únicamente por copatología Lewy.</p><div class="callout callout--warning"><h4>No sobreinterpretar</h4><p>DDC se comportó como marcador de apoyo y de presencia, no como medida lineal de gravedad ni como prueba causal del mecanismo α-sinucleína–DDC.</p></div>` },
        { id: "conclusiones", label: "Conclusiones", html: `<p>La DDC cuantificada en LCR es un biomarcador prometedor para apoyar el diagnóstico de DCL y EP. Ella y Simoa acercan la cuantificación a una posible implementación; plasma no resultó diagnóstico. Se requieren estudios prospectivos y longitudinales.</p>` },
        { id: "figuras", label: "Figuras y tablas", html: `<ul><li><strong>Figura 1:</strong> validación analítica.</li><li><strong>Figura 2 y Tabla 1:</strong> concentraciones, ROC y metaanálisis.</li><li><strong>Figura 3:</strong> clínica e imagen DaT.</li><li><strong>Figura 4:</strong> DDC y patología α-sinucleína.</li><li><strong>Figura 5:</strong> colocalización en sustancia negra.</li></ul><p class="small muted">La web explica estas figuras pero no reproduce sus recursos gráficos.</p>` },
        { id: "critica", label: "Fortalezas y límites", html: `<h3>Fortalezas</h3><ul><li>Seis cohortes complementarias.</li><li>Confirmación αS-SAA y neuropatológica.</li><li>Validación en dos plataformas y con PEA.</li><li>Integración de fluido, clínica, imagen y tejido.</li></ul><h3>Limitaciones</h3><ul><li>Posible clasificación clínica errónea y medidas de gravedad incompletas.</li><li>YUHS sin controles sanos y con copatologías.</li><li>Heterogeneidad alta del metaanálisis.</li><li>Inmunohistoquímica cualitativa con n=4 por grupo.</li><li>Falta de validación prospectiva/longitudinal.</li></ul>` },
        { id: "relaciones", label: "Relación con los otros", html: `<p>Con A2 comparte PD, proteómica y proteostasis: A2 ofrece el paisaje plasmático, A1 valida un marcador dirigido en el compartimento central. Con A3 comparte el contraste entre EA y otras trayectorias, pero estudia sustancia negra/LCR en lugar de hipocampo y cromatina.</p>` }
      ]
    },
    proteomics: {
      id: "A2",
      title: "Shared and disease-specific pathways in frontotemporal dementia and Alzheimer’s and Parkinson’s diseases",
      shortTitle: "Proteómica compartida y específica",
      translated: "Vías compartidas y específicas en demencia frontotemporal, Alzheimer y Parkinson",
      citation: "Ali, M. et al. Nature Medicine 31, 2567–2577 (2025).",
      doi: "10.1038/s41591-025-03833-1",
      sourceFile: "s41591-025-03833-1 (1).pdf",
      date: "15 julio 2025",
      dateISO: "2025-07-15",
      authors: "Muhammad Ali; Buddhiprabha Erabadda; Yike Chen; Ying Xu; Katherine Gong; Menghan Liu; Alexa Pichet Binette; Jigyasha Timsina; Daniel Western; Chengran Yang; Gyujin Heo; Jacob W. Vogel; Betty M. Tijms; Varsha Krish; Farhad Imam; Global Neurodegeneration Proteomics Consortium; Oskar Hansson; Laura Winchester; Carlos Cruchaga.",
      deck: "Más de diez mil perfiles plasmáticos revelan procesos comunes —inmunidad, glucólisis y matriz— junto a módulos propios de AD, PD y FTD.",
      sections: [
        { id: "resumen", label: "Resumen", html: `<p class="lead">La comparación de 10.527 plasmas detectó miles de cambios proteicos, 996 compartidos por AD, PD y FTD, y construyó paneles predictivos específicos con AUC de 0,81 a 0,88 frente a controles.</p><div class="callout callout--evidence"><h3>Hallazgo central</h3><p>PD y FTD presentaron la mayor concordancia de tamaños de efecto (r²=0,44); AD y PD, la menor (r²=0,04), aunque compartían numerosos cambios en direcciones opuestas.</p></div>` },
        { id: "objetivos", label: "Objetivo e hipótesis", html: `<h3>Problema</h3><p>Las patologías se solapan y FTD carecía de estudios plasmáticos de gran tamaño. Se necesitaba distinguir convergencias de firmas específicas.</p><h3>Objetivo</h3><p>Mapear proteínas, vías, tipos celulares y reguladores compartidos/específicos y desarrollar paneles predictivos.</p><div class="callout"><h4>Hipótesis no formulada</h4><p>La hipótesis operativa es que cada enfermedad combina cambios sistémicos comunes y propios aprovechables para comprender mecanismos y clasificar casos.</p></div>` },
        { id: "metodologia", label: "Metodología", html: `<p>Estudio transversal GNPC: 1.936 AD, 525 PD, 163 FTD, 1.638 demencia no confirmada y 6.265 controles, procedentes de 16 sitios.</p><ul><li>SomaScan v4.1; tras QC, 7.289 aptámeros.</li><li>Regresión ajustada por edad, sexo y PC1/PC2; FDR &lt;0,05.</li><li>Metaanálisis/sensibilidad por sitio y validación parcial Olink, Alamar y SomaScan.</li><li>Reactome, tipos celulares, redes PPI y perturbación <em>in silico</em>.</li><li>LASSO y firmas de diez proteínas con división 70/30 y balance de clases.</li></ul>` },
        { id: "resultados", label: "Resultados", html: `<h3>Proteínas</h3><p>AD: 5.187 asociaciones; PD: 3.748; FTD: 2.380. Las tres compartieron 996. AD mostró 1.836 señales específicas, PD 673 y FTD 278.</p><h3>Vías</h3><p>Comunes: sistema inmune, glucólisis, activación plaquetaria y matriz extracelular. Específicas: apoptosis/integrinas en AD, ER–fagosoma/proteostasis en PD, interleucinas/degranulación plaquetaria en FTD.</p><h3>Paneles</h3><p>AUC frente a controles: AD 0,81; PD 0,83; FTD 0,88. Su rendimiento descendió al aplicarlos a otras enfermedades, señal de especificidad.</p>` },
        { id: "discusion", label: "Discusión", html: `<p>SMOC1 elevada y NPTXR reducida ilustran convergencia de matriz y sinapsis. RPS27A (AD), IRAK4 (PD) y MAPK1 (FTD) son reguladores priorizados computacionalmente. La arquitectura integra procesos compartidos con módulos propios.</p><div class="callout callout--warning"><h4>No sobreinterpretar</h4><p>Las redes no demuestran causalidad y los paneles no se validaron todavía como diagnóstico diferencial prospectivo en práctica clínica.</p></div>` },
        { id: "conclusiones", label: "Conclusiones", html: `<p>La proteómica plasmática revela heterogeneidad y convergencia, aporta candidatos no invasivos y apoya la medicina de precisión. La replicación ortogonal, diversa y longitudinal sigue siendo necesaria.</p>` },
        { id: "figuras", label: "Figuras y tablas", html: `<ul><li><strong>Figura 1:</strong> diseño GNPC y análisis.</li><li><strong>Figura 2:</strong> volcano plots y mapa de calor.</li><li><strong>Figura 3:</strong> UpSet y correlaciones.</li><li><strong>Figura 4:</strong> vías y redes PPI.</li><li><strong>Figura 5:</strong> paneles predictivos.</li><li><strong>Tabla 1:</strong> demografía.</li></ul>` },
        { id: "critica", label: "Fortalezas y límites", html: `<h3>Fortalezas</h3><ul><li>Gran tamaño y cobertura proteómica.</li><li>Comparación directa de tres enfermedades.</li><li>Análisis de sensibilidad, redes y predicción.</li><li>Validación ortogonal parcial y código disponible.</li></ul><h3>Limitaciones</h3><ul><li>Transversal; no causal ni temporal.</li><li>Menor n en FTD/PD y FTD no subtipada.</li><li>&gt;60% sin raza/etnia; limitada diversidad.</li><li>Validación ortogonal incompleta.</li><li>SomaScan sin Aβ/p-tau específicos.</li><li>Diagnóstico clínico y sin datos de medicación.</li></ul>` },
        { id: "relaciones", label: "Relación con los otros", html: `<p>A1 profundiza en DDC y α-sinucleína para DCL/PD, mientras A2 muestra el contexto sistémico de proteostasis. A3 converge en sinapsis, metabolismo y AD, pero resuelve cromatina y estados celulares hipocampales en vez de proteínas plasmáticas.</p>` }
      ]
    },
    neurogenesis: {
      id: "A3",
      title: "Human hippocampal neurogenesis in adulthood, ageing and Alzheimer’s disease",
      shortTitle: "Neurogénesis, envejecimiento y Alzheimer",
      translated: "Neurogénesis hipocampal humana en la adultez, el envejecimiento y la enfermedad de Alzheimer",
      citation: "Disouky, A. et al. Nature 652, 1264–1273 (2026).",
      doi: "10.1038/s41586-026-10169-4",
      sourceFile: "41586_2026_Article_10169.pdf",
      date: "25 febrero 2026",
      dateISO: "2026-02-25",
      authors: "Ahmed Disouky; Mark A. Sanborn; K. R. Sabitha; Mostafa M. Mostafa; Ivan Alejandro Ayala; David A. Bennett; Yisha Lu; Yi Zhou; C. Dirk Keene; Sandra Weintraub; Tamar Gefen; M.-Marsel Mesulam; Changiz Geula; Mark Maienschein-Cline; Jalees Rehman; Orly Lazarov.",
      deck: "La multi-ómica de 355.997 núcleos identifica una trayectoria neurogénica adulta, cambios epigenéticos precoces en AD y una firma de resiliencia en SuperAgers.",
      sections: [
        { id: "resumen", label: "Resumen", html: `<p class="lead">snRNA-seq y snATAC-seq emparejados cartografiaron NSC, neuroblastos y neuronas inmaduras en cinco fenotipos cognitivos. La accesibilidad de cromatina distinguió mejor deterioro y resiliencia que el RNA por sí solo.</p><div class="callout callout--evidence"><h3>Hallazgo central</h3><p>AD mostró más NSC pero menos neuroblastos/neuronas inmaduras, compatible con neurogénesis disfuncional; SuperAgers presentaron una firma epigenética distinta y más neuronas inmaduras que AD.</p></div>` },
        { id: "objetivos", label: "Objetivo e hipótesis", html: `<h3>Problema</h3><p>La neurogénesis adulta humana era controvertida y se desconocían sus redes epigenéticas, su cambio preclínico y su relación con memoria excepcional.</p><h3>Objetivo</h3><p>Definir trayectoria y regulación neurogénica en adultos jóvenes, mayores sanos, PCI, AD y SuperAgers.</p><div class="callout"><h4>Hipótesis no formulada</h4><p>La hipótesis operativa es que los estados cognitivos se distinguen por abundancia y, especialmente, cromatina/GRN, y que SuperAgers poseen una firma de resiliencia.</p></div>` },
        { id: "metodologia", label: "Metodología", html: `<p>38 hipocampos post mortem: 8 YA, 8 HA, 6 PCI, 10 AD y 6 SA; intervalo &lt;12 h y giro dentado microdisecado. Total: 355.997 núcleos.</p><ul><li>10x Multiome, snRNA-seq y snATAC-seq.</li><li>scVI/scANVI, Seurat, RNA velocity y CytoTrace.</li><li>DEG/DAR pseudo-bulk con edgeR y FDR.</li><li>TF–pico–gen, SCENIC+ y eRegulones.</li><li>CellChat para CA1–astrocito–neurogénesis.</li></ul>` },
        { id: "resultados", label: "Resultados", html: `<h3>Trayectoria</h3><p>La evidencia combinada apoyó NSC → neuroblasto → neurona inmadura → neurona granular madura. Las NSC mostraron potencial multilínea y las inmaduras vías sinápticas/plásticas.</p><h3>Deterioro</h3><p>PCI y AD alteraron primero cromatina en NSC; las DAR reducidas en PCI se intensificaron en AD. AD presentó menos neuroblastos e inmaduras.</p><h3>Resiliencia</h3><p>Tras retirar un valor extremo, SA conservó 2,5 veces más neuronas inmaduras. Se observaron 7.058 DAR aumentadas en inmaduras y 674 en neuroblastos, con redes propias y señales preservadas de sinapsis y metabolismo.</p>` },
        { id: "discusion", label: "Discusión", html: `<p>La cromatina parece una firma más estable que el mRNA y su alteración puede preceder cambios transcriptómicos. La comunicación glutamatérgica entre CA1, astrocitos y neurogénesis separó envejecimiento exitoso de PCI/AD.</p><div class="callout callout--warning"><h4>No sobreinterpretar</h4><p>Es tejido post mortem transversal: no sigue a PCI hasta AD ni prueba que aumentar neurogénesis restaure cognición humana.</p></div>` },
        { id: "conclusiones", label: "Conclusiones", html: `<p>La neurogénesis adulta presenta estados moleculares reconocibles. PCI/AD muestran desorganización epigenética y SA una firma de resiliencia. Las redes propuestas son candidatas para investigación, no terapias demostradas.</p>` },
        { id: "figuras", label: "Figuras y tablas", html: `<ul><li><strong>Figura 1:</strong> redes y trayectoria adulta.</li><li><strong>Figura 2:</strong> DEG/DAR por diagnóstico.</li><li><strong>Figura 3:</strong> eRegulones.</li><li><strong>Figura 4:</strong> resiliencia SuperAger.</li><li><strong>Figura 5:</strong> red hipocampal.</li><li>No hay tabla principal; las cohortes y resultados se detallan en tablas suplementarias.</li></ul>` },
        { id: "critica", label: "Fortalezas y límites", html: `<h3>Fortalezas</h3><ul><li>RNA y cromatina emparejados.</li><li>Cinco perfiles cognitivos.</li><li>Validación por múltiples enfoques y datasets.</li><li>Post mortem rápido y giro dentado verificado.</li></ul><h3>Limitaciones</h3><ul><li>38 donantes; n=6 en SA y PCI.</li><li>Gran variabilidad de abundancia celular.</li><li>Diseño post mortem transversal.</li><li>Anotación de poblaciones raras computacional.</li><li>No se excluye por completo un efecto de edad en SA.</li></ul>` },
        { id: "relaciones", label: "Relación con los otros", html: `<p>A2 converge en AD, sinapsis, metabolismo y redes reguladoras, pero mide plasma. A1 comparte la búsqueda de biomarcadores biológicos, aunque DDC tiene una ruta traslacional más próxima y se centra en DCL/PD.</p>` }
      ]
    }
  },
  concepts: [
    { term: "DOPA descarboxilasa (DDC)", category: "biomarcador", source: "A1", text: "Enzima que cataliza L-DOPA a dopamina y 5-HTP a serotonina. Su concentración en LCR fue elevada en DCL y EP." },
    { term: "α-sinucleína", category: "patologia", source: "A1", text: "Proteína central de cuerpos y neuritas de Lewy; DDC colocalizó con su forma Ser129 fosforilada sin probar interacción causal." },
    { term: "αS-SAA", category: "metodo", source: "A1", text: "Ensayo de amplificación de semillas usado para definir biológicamente patología α-sinucleína." },
    { term: "SomaScan", category: "metodo", source: "A2", text: "Plataforma de aptámeros que cuantificó miles de dianas proteicas plasmáticas." },
    { term: "Proteostasis", category: "proceso", source: "A2", text: "Mantenimiento, plegamiento y degradación de proteínas; alterado de manera destacada en PD y también en AD/FTD." },
    { term: "Matrisoma", category: "proceso", source: "A2", text: "Conjunto de proteínas de matriz extracelular; su organización apareció alterada en las tres enfermedades." },
    { term: "NPTXR", category: "biomarcador", source: "A2", text: "Proteína sináptica reducida de forma consistente en AD, PD y FTD." },
    { term: "NSC", category: "celula", source: "A3", text: "Célula madre neural, estado inicial de la trayectoria neurogénica inferida en el giro dentado." },
    { term: "DAR", category: "metodo", source: "A3", text: "Región de cromatina con accesibilidad diferencial; fue una señal más abundante que los cambios de RNA." },
    { term: "eRegulón", category: "red", source: "A3", text: "Red reguladora guiada por potenciadores que conecta factor de transcripción, cromatina y genes diana." },
    { term: "SuperAger", category: "fenotipo", source: "A3", text: "Persona de ≥80 años con memoria episódica comparable o superior a adultos de 50–60 años." },
    { term: "Resiliencia cognitiva", category: "fenotipo", source: "A3", text: "Perfil molecular asociado con conservación de función cognitiva; no equivale a una intervención demostrada." }
  ],
  pages: [
    ["Inicio", "Síntesis de los tres estudios y contexto", "index.html"],
    ["Análisis comparativo", "Relaciones, diferencias, tablas y visualizaciones", "comparativa.html"],
    ["Conceptos clave", "Glosario y mapa conceptual", "conceptos.html"],
    ["Cronología", "Hitos científicos y publicación del corpus", "cronologia.html"],
    ["Metodología", "Diseños, muestras, matrices y técnicas", "metodologia.html"],
    ["Resultados", "Resultados cuantitativos por escala", "resultados.html"],
    ["Conclusiones", "Síntesis, límites y madurez traslacional", "conclusiones.html"],
    ["Bibliografía", "Artículos fuente y referencias destacadas", "bibliografia.html"]
  ]
};
