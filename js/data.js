/* ==========================================================================
   Verified Scientific Dataset & Bilingual Content (ES / EN)
   Source: /home/ibrahim/PROYECTOS/BALLOTIFLORA (PhD Alejandro Hernández Herrera)
   ========================================================================== */

export const COMPLEXES = [
  {
    id: '5I3Q_C2',
    pdb: '5I3Q',
    file: 'assets/pdb/complex_5I3Q_C2.pdb',
    ligandResn: 'C02',
    ligandChain: 'L',
    ligandColor: '#10b981',
    accent: '#10b981',
    pocketResis: [511, 709, 710, 711, 729, 737, 766, 794, 796, 798],
    keyLabelResis: [729, 737, 766, 794, 796],
    vina: '-6.76 kcal/mol',
    rmsd: '0.396 Å (68E)',
    formula: 'C20H20O6',
    conservation: '11/11 (100%)',
    closest: '3.21 Å (Ser710)',
    tabLabel: { es: 'N-Pocket · C2', en: 'N-Pocket · C2' },
    tabMeta: '5I3Q · -6.76',
    title: {
      es: 'N-Pocket (Interfaz Palma/Pulgar) + C2 (6,7-Anhidroballotiquinona)',
      en: 'N-Pocket (Palm/Thumb Interface) + C2 (6,7-Anhydroballotiquinone)'
    },
    mechanism: {
      es: 'Bloqueo mecánico del priming loop (Thr794, Ser796, Arg729, Arg737); evita polimorfismos H800K/Q802E de DENV-2.',
      en: 'Mechanical blockade of the priming loop (Thr794, Ser796, Arg729, Arg737); bypasses DENV-2 H800K/Q802E polymorphisms.'
    }
  },
  {
    id: '6XD0_C5',
    pdb: '6XD0',
    file: 'assets/pdb/complex_6XD0_C5.pdb',
    ligandResn: 'C05',
    ligandChain: 'L',
    ligandColor: '#38bdf8',
    accent: '#38bdf8',
    pocketResis: [398, 401, 405, 418, 481, 484, 485, 489, 492, 493, 603, 604, 797],
    keyLabelResis: [401, 485, 492, 603, 604],
    vina: '-8.33 kcal/mol',
    rmsd: '0.713 Å (V0M)',
    formula: 'C22H30O5',
    conservation: '13/13 (100%)',
    closest: '2.77 Å (Gly604)',
    tabLabel: { es: 'NITD-434 · C5', en: 'NITD-434 · C5' },
    tabMeta: '6XD0 · -8.33',
    title: {
      es: 'Sitio Inducible NITD-434 + C5 (18-Acetoxi-11-hidroxisugiol)',
      en: 'Inducible NITD-434 Site + C5 (18-Acetoxy-11-hydroxysugiol)'
    },
    mechanism: {
      es: 'Alosterismo negativo inducido (Val603, Gly604, Asn492, Lys401); obstrucción del túnel de salida de ARN y perturbación GDD.',
      en: 'Induced-fit negative allostery (Val603, Gly604, Asn492, Lys401); RNA exit tunnel obstruction and GDD triad perturbation.'
    }
  },
  {
    id: '6XD1_C10',
    pdb: '6XD1',
    file: 'assets/pdb/complex_6XD1_C10.pdb',
    ligandResn: 'C10',
    ligandChain: 'L',
    ligandColor: '#c084fc',
    accent: '#c084fc',
    pocketResis: [420, 456, 457, 458, 464, 465, 470, 473, 474],
    keyLabelResis: [420, 457, 458, 470, 474],
    vina: '-9.03 kcal/mol',
    rmsd: '0.863 Å (V0J)',
    formula: 'C20H26O6',
    conservation: '9/9 (100%)',
    closest: '2.74 Å (Ser470)',
    tabLabel: { es: 'Motivo F · C10', en: 'Motif F · C10' },
    tabMeta: '6XD1 · -9.03',
    title: {
      es: 'Túnel de ARN / Motivo F (NITD-640) + C10 (Conacytona)',
      en: 'RNA Tunnel / Motif F (NITD-640) + C10 (Conacytone)'
    },
    mechanism: {
      es: 'Máxima afinidad global (-9.03 kcal/mol); estabiliza el lazo Met454–Lys469 mediante red polar con Arg457, Glu458, Ser470 y Ser420.',
      en: 'Highest global affinity (-9.03 kcal/mol); stabilizes the Met454–Lys469 loop via polar network with Arg457, Glu458, Ser470, and Ser420.'
    }
  },
  {
    id: '2J7U_C2',
    pdb: '2J7U',
    file: 'assets/pdb/complex_2J7U_C2.pdb',
    ligandResn: 'C02',
    ligandChain: 'L',
    ligandColor: '#fb923c',
    accent: '#fb923c',
    pocketResis: [770, 774, 777, 838, 856, 857, 860, 861, 883],
    keyLabelResis: [770, 777, 838, 856],
    vina: '-6.17 kcal/mol',
    rmsd: 'Apo 1.85 Å',
    formula: 'C20H20O6',
    conservation: '7/9 (77.8%)',
    closest: '2.75 Å (Arg770)',
    tabLabel: { es: 'Cavity B · C2', en: 'Cavity B · C2' },
    tabMeta: '2J7U · -6.17',
    title: {
      es: 'Cavity B (Pulgar Distal / Exploratorio) + C2 (6,7-Anhidroballotiquinona)',
      en: 'Cavity B (Distal Thumb / Exploratory) + C2 (6,7-Anhydroballotiquinone)'
    },
    mechanism: {
      es: 'Evaluación exploratoria en el subdominio pulgar (Arg770, Asn777, Arg856) vinculada a rotación del pulgar e interfaz NS3–NS5.',
      en: 'Exploratory assessment in the thumb subdomain (Arg770, Asn777, Arg856) linked to thumb rotation and NS3–NS5 PPI.'
    }
  }
];

export const COMPOUNDS = [
  { id: 'C10', name: 'Conacytone', lead: true, badgeClass: 'c10', npocket: '-6.08', nitd434: '-8.21', motifF: '-9.03', cavityB: '-5.56', qed: '0.615', fsp3: '0.70', hlm: '0.08', herg: '0.03 / 0.01', rules: '0/0/0/0', role: { es: 'Líder global · Motivo F (#1) y NITD-434 (#2)', en: 'Global lead · Motif F (#1) & NITD-434 (#2)' } },
  { id: 'C5', name: '18-Acetoxy-11-hydroxysugiol', lead: true, badgeClass: 'c5', npocket: '-5.90', nitd434: '-8.33', motifF: '-8.63', cavityB: '-5.45', qed: '0.604', fsp3: '0.64', hlm: '0.94', herg: '0.10 / 0.07', rules: '0/0/0/0', role: { es: 'Líder · Sitio inducible NITD-434 (#1)', en: 'Lead · Inducible NITD-434 site (#1)' } },
  { id: 'C2', name: '6,7-Anhydroballotiquinone', lead: true, badgeClass: 'c2', npocket: '-6.76', nitd434: '-7.94', motifF: '-8.17', cavityB: '-6.17', qed: '0.551', fsp3: '0.45', hlm: '0.33', herg: '0.01 / 0.03', rules: '0/0/0/0', role: { es: 'Líder Etapa 1 · N-Pocket (#1) y Cavity B (#1)', en: 'Stage-1 lead · N-Pocket (#1) & Cavity B (#1)' } },
  { id: 'C6', name: 'Anastomosine', lead: false, badgeClass: '', npocket: '-6.69', nitd434: '-8.06', motifF: '-7.79', cavityB: '-5.56', qed: '0.742', fsp3: '0.45', hlm: '0.87', herg: '0.04 / 0.04', rules: '0/0/0/0', role: { es: 'Priorizado Etapa 1 · Sin alertas PAINS', en: 'Stage-1 prioritized · Zero PAINS alerts' } },
  { id: 'C9', name: '1,2-Anhydroballotiquinone', lead: false, badgeClass: '', npocket: '-6.32', nitd434: '-7.46', motifF: '-7.52', cavityB: '-5.34', qed: '0.548', fsp3: '0.45', hlm: '0.53', herg: '0.01 / 0.00', rules: '0/0/0/0', role: { es: 'Priorizado Etapa 1 (#3 en N-Pocket)', en: 'Stage-1 prioritized (#3 in N-Pocket)' } },
  { id: 'C1', name: 'Ballotiquinone', lead: false, badgeClass: '', npocket: '-6.07', nitd434: '-7.30', motifF: '-6.97', cavityB: '-5.34', qed: '0.461', fsp3: '0.55', hlm: '0.02', herg: '0.01 / 0.00', rules: '0/0/0/0', role: { es: 'Priorizado Etapa 1 · Alta estabilidad HLM', en: 'Stage-1 prioritized · High HLM stability' } },
  { id: 'C11', name: '7α-Acetoxy-19-hydroxyroyleanone', lead: false, badgeClass: '', npocket: '-5.40', nitd434: '-7.58', motifF: '-7.30', cavityB: '-5.58', qed: '0.567', fsp3: '0.68', hlm: '0.06', herg: '0.02 / 0.07', rules: '0/0/0/0', role: { es: 'Serie completa · HLM estable (0.06)', en: 'Full series · Stable HLM (0.06)' } },
  { id: 'C7', name: '7,20-Dihydroanastomosine', lead: false, badgeClass: '', npocket: '-5.31', nitd434: '-8.21', motifF: '-8.08', cavityB: '-4.30', qed: '0.450', fsp3: '0.55', hlm: '0.72', herg: '0.01 / 0.00', rules: '0/0/0/0', role: { es: 'Serie completa · Empate #2 en NITD-434', en: 'Full series · Tied #2 in NITD-434' } },
  { id: 'C8', name: 'Icetexone', lead: false, badgeClass: '', npocket: '-4.96', nitd434: '-6.93', motifF: '-7.64', cavityB: '-4.45', qed: '0.585', fsp3: '0.55', hlm: '0.18', herg: '0.02 / 0.00', rules: '0/0/0/0', role: { es: 'Serie completa · Núcleo icetexano', en: 'Full series · Icetexane core' } },
  { id: 'C4', name: '6,7,11,14-Tetrahydro-7-oxo-icetexone', lead: false, badgeClass: '', npocket: '-4.83', nitd434: '-6.89', motifF: '-7.30', cavityB: '-4.28', qed: '0.404', fsp3: '0.60', hlm: '0.82', herg: '0.03 / 0.01', rules: '0/0/0/0', role: { es: 'Serie completa · Baja DILI predicha', en: 'Full series · Low predicted DILI' } },
  { id: 'C3', name: '7α-Acetoxy-6,7-dihydroicetexone', lead: false, badgeClass: '', npocket: '-4.64', nitd434: '-5.91', motifF: '-6.42', cavityB: '-4.29', qed: '0.559', fsp3: '0.64', hlm: '0.59', herg: '0.02 / 0.01', rules: '0/0/1/0', role: { es: 'Serie completa · 1 violación GSK', en: 'Full series · 1 GSK violation' } }
];

export const FIGURES = [
  {
    id: 'fig-msa',
    wide: true,
    img: { es: 'assets/img/fig_5panels_es.webp', en: 'assets/img/fig_5panels_en.webp' },
    tag: { es: 'Biología Estructural · Conservación DENV 1–4', en: 'Structural Biology · Pan-Serotype Conservation' },
    title: {
      es: 'Arquitectura 3D y Conservación Evolutiva Pan-Serotipo de los Cuatro Sitios Alostéricos',
      en: '3D Architecture and Pan-Serotype Evolutionary Conservation of the Four Allosteric Sites'
    },
    caption: {
      es: 'Topología 3D de NS5-RdRp (DENV-3) integrada con alineamientos múltiples DENV 1–4 (MAFFT/ConSurf), destacando conservación del 100% en contactos clave de N-Pocket (11/11), NITD-434 (13/13) y Motivo F (9/9).',
      en: '3D surface topology of DENV-3 NS5-RdRp paired with DENV 1–4 multiple sequence alignments (MAFFT/ConSurf), demonstrating 100% contact conservation across N-Pocket (11/11), NITD-434 (13/13), and Motif F (9/9).'
    }
  },
  {
    id: 'fig-3d',
    wide: false,
    img: { es: 'assets/img/fig_interactions_es.webp', en: 'assets/img/fig_interactions_en.webp' },
    tag: { es: 'PyMOL · Interacciones Residuo-Ligando', en: 'PyMOL · Residue-Ligand Interactions' },
    title: {
      es: 'Modos de Unión 3D de los Diterpenos Líder (C2, C5, C10) en los 4 Sitios Alostéricos',
      en: '3D Binding Modes of Lead Diterpenes (C2, C5, C10) Across the 4 Allosteric Sites'
    },
    caption: {
      es: 'Mapas estructurales con distancias medidas de puentes de hidrógeno (2.74–3.77 Å), interacciones catión-π (Arg729, Lys401, Arg457, Arg856) y empaquetamiento hidrofóbico ≤ 4.2 Å.',
      en: 'Publication-ready PyMOL interaction renders detailing H-bond distances (2.74–3.77 Å), cation-π contacts (Arg729, Lys401, Arg457, Arg856), and hydrophobic packing ≤ 4.2 Å.'
    }
  },
  {
    id: 'fig-heatmap',
    wide: false,
    img: { es: 'assets/img/fig_docking_heatmap.webp', en: 'assets/img/fig_docking_heatmap.webp' },
    tag: { es: 'AutoDock Vina 1.2.7 · Ranking Consenso', en: 'AutoDock Vina 1.2.7 · Consensus Ranking' },
    title: {
      es: 'Matriz de Afinidad Multi-Sitio, Controles Cristalográficos y Consistencia de Rango',
      en: 'Multi-Site Affinity Heatmap, Crystal Controls, and Rank Consistency Profile'
    },
    caption: {
      es: 'Evaluación exhaustiva (exhaustiveness = 256) de los 11 diterpenos de S. ballotiflora frente a controles co-cristalizados (68E, V0M, V0J), identificando a C10, C5 y C2 como líderes polifuncionales.',
      en: 'Exhaustive docking matrix (exhaustiveness = 256) of all 11 S. ballotiflora diterpenes alongside native crystal controls (68E, V0M, V0J), highlighting C10, C5, and C2 as polyfunctional leads.'
    }
  },
  {
    id: 'fig-admet1',
    wide: false,
    img: { es: 'assets/img/fig_admet_1_es.webp', en: 'assets/img/fig_admet_1_en.webp' },
    tag: { es: 'Quimioinformática · ADMETlab 3.0 & Deep-PK', en: 'Cheminformatics · ADMETlab 3.0 & Deep-PK' },
    title: {
      es: 'Espacio Fisicoquímico Oral, Complejidad 3D (QED/Fsp³) y Metabolismo CYP450/HLM',
      en: 'Oral Physicochemical Space, 3D Complexity (QED/Fsp³), and CYP450/HLM Metabolism'
    },
    caption: {
      es: 'Concordancia inter-plataforma (LogP vs. LogS), cumplimiento total (11/11) de Lipinski/Pfizer/Golden Triangle y estabilidad microsomal hepática favorable en C10 (0.08) y C2 (0.33).',
      en: 'Cross-platform concordance (LogP vs. LogS), full compliance (11/11) with Lipinski/Pfizer/Golden Triangle rules, and favorable human liver microsomal stability for C10 (0.08) and C2 (0.33).'
    }
  },
  {
    id: 'fig-admet2',
    wide: false,
    img: { es: 'assets/img/fig_admet_2_es.webp', en: 'assets/img/fig_admet_2_en.webp' },
    tag: { es: 'Toxicología Computacional & Alertas PAINS', en: 'Computational Toxicology & PAINS Audit' },
    title: {
      es: 'Consenso Toxicológico Inter-Plataforma, Ventana hERG y Auditoría PAINS',
      en: 'Cross-Platform Toxicity Consensus, hERG Window, and PAINS Interference Audit'
    },
    caption: {
      es: 'Evaluación crítica de seguridad cardíaca (0/11 bloqueadores hERG en ambos servidores), divergencias entre modelos en DILI/carcinogenicidad y auditoría estructural de motivos quinona/catecol.',
      en: 'Critical cardiac safety profile (0/11 hERG blockers across both servers), inter-platform divergence analysis for DILI/carcinogenicity, and structural PAINS audit of quinone/catechol scaffolds.'
    }
  }
];

export const I18N = {
  es: {
    brandSub: 'Quimioinformática · Bioinformática Estructural',
    navProject: 'Proyecto Destacado',
    navGaa: 'Caso GAA (3D)',
    navGalph: 'Caso Red (G. glauca)',
    navServices: 'Servicios',
    navCourses: 'Cursos',
    navOutreach: 'Divulgación',
    navContact: 'Contacto',
    navCta: 'Cotizar proyecto',

    heroEyebrow: 'Investigación Computacional · Artículos Originales · Formación',
    heroRole: 'Quimioinformática, Descubrimiento de Fármacos in silico y Predicción Estructural de Mutaciones',
    heroLead: 'Ayudo a investigadores, grupos académicos y tesistas a generar estudios computacionales reproducibles listos para publicación (Docking, ADMET, Machine Learning y análisis estructural de proteínas), además de impartir formación práctica en herramientas bioinformáticas.',
    ctaQuote: 'Solicitar cotización de estudio',
    ctaGaa: 'Caso 3D: GAA (Pompe) →',
    ctaGalph: 'Caso Red: G. glauca →',
    ctaCourses: 'Explorar cursos aplicados',
    metric1Val: '4 Sitios',
    metric1Lbl: 'Alostéricos NS5-RdRp',
    metric2Val: '0.396 Å',
    metric2Lbl: 'RMSD redocking 5I3Q',
    metric3Val: '100%',
    metric3Lbl: 'Conservación DENV 1–4',
    metric4Val: '2 Motores',
    metric4Lbl: 'Consenso ADMET + RDKit',

    labHeaderTitle: 'Visor 3D Interactivo · NS5-RdRp (DENV-3)',
    labLoading: 'Cargando complejo 3D verificado...',
    labHint: 'Arrastra para rotar · Rueda para zoom',
    legLigand: 'Diterpeno líder',
    legPocket: 'Residuos de contacto (≤ 4 Å)',
    legZinc: 'Iones estructurales Zn²⁺',
    btnZoomPocket: 'Zoom bolsillo',
    btnFullView: 'Proteína completa',
    btnSurface: 'Superficie',
    btnLabels: 'Etiquetas',
    btnSpin: 'Rotar',
    statAffinity: 'Afinidad Vina / Redocking',
    statConservation: 'Conservación DENV 1–4',
    statClosest: 'Fórmula · Contacto mín.',

    caseKicker: 'Caso de Estudio Destacado · BALLOTIFLORA',
    caseSectionTitle: 'Evidencia de rigor científico y flujo listo para publicación',
    caseSectionDesc: 'Ejemplo real de protocolo reproducible integrando biología estructural, cribado multi-sitio, quimioinformática ADMET y preparación de sistemas para dinámica molecular.',
    badgeStatus: 'Manuscrito en preparación · Protocolo validado',
    badgeDomain: 'Antivirales DENV · Productos Naturales',
    caseTitle: 'Inhibición Multi-Alostérica Pan-Serotipo de la Polimerasa NS5-RdRp del Virus del Dengue mediante Diterpenos de Salvia ballotiflora',
    caseSummary: 'Estrategia jerarquizada en dos etapas sobre cuatro cavidades alostéricas de la polimerasa viral NS5-RdRp (N-Pocket 5I3Q, sitio inducible NITD-434 6XD0, túnel de ARN / Motivo F 6XD1 y Cavity B 2J7U) evaluando 11 diterpenos (icetexanos y abietanos), su conservación pan-serotipo DENV 1–4 y su perfil ADMET/PAINS en consenso.',

    pipe1Title: 'Modelado y Conservación',
    pipe1Desc: 'Curación de secuencias DENV 1–4, modelado por homología (SWISS-MODEL), MAFFT/ConSurf y preservación de dedos de Zn²⁺.',
    pipe2Title: 'Docking en 2 Etapas',
    pipe2Desc: 'AutoDock Vina 1.2.7 (exhaustiveness = 256) validado por redocking cristalográfico (RMSD 0.396–0.863 Å) sobre 4 cavidades.',
    pipe3Title: 'ADMET Consenso y MedChem',
    pipe3Desc: 'Evaluación dual (ADMETlab 3.0 + Deep-PK) y auditoría RDKit: Lipinski/Pfizer/GSK, CYP450, HLM, hERG y alertas PAINS.',
    pipe4Title: 'Paquete QC para DM',
    pipe4Desc: '4 complejos verificados a pH 7.4 con estereoquímica auditada, cero choques estéricos (2.74–3.21 Å) listos para dinámica molecular.',

    tableTitle: 'Resultados Cuantitativos: Afinidad Multi-Sitio (kcal/mol) y Perfil ADMET',
    tableSubtitle: 'Datos extraídos directamente de AutoDock Vina 1.2.7, ADMETlab 3.0 y Deep-PK (11 diterpenos de S. ballotiflora).',
    segLeads: '3 Líderes Polifuncionales',
    segAll: 'Serie Completa (C1–C11)',
    thCompound: 'Compuesto',
    thRole: 'Rol Multi-Alostérico',
    thRules: 'Reglas L/P/G/GT',
    tableNote: 'Controles nativos cristalográficos: 68E en 5I3Q (-9.85 kcal/mol), V0M en 6XD0 (-11.09 kcal/mol) y V0J en 6XD1 (-12.98 kcal/mol). Reglas = violaciones Lipinski / Pfizer / GSK / Golden Triangle. HLM < 0.50 indica estabilidad microsomal favorable.',
    zoomLabel: 'Ampliar figura',

    gaaBadge1: 'Caso Interactivo 3D · Estándar Q1/Q2',
    gaaBadge2: 'Enfermedad de Pompe · Chaperonas Farmacológicas',
    gaaTitle: 'Priorización Estructural de 2,164 Variantes Missense en α-Glucosidasa Ácida Lisosomal (GAA)',
    gaaSummary: 'Caso demostrativo público con trazabilidad SHA-256: calibración ClinGen SVI sin votación circular (AlphaMissense AUROC 0.9773 / PR-AUC 0.9966 vs. REVEL 0.9719 sobre 254 P/LP y 38 B/LB; 936 ClinVar VUS), auditoría de pH lisosomal PROPKA3 (22 cambios pH 4.8↔7.0), estabilidad ΔΔG antisimétrica (DDGun3D, error 0.000 kcal/mol) y visor interactivo 3Dmol.js en complejo con 1-deoxynojirimycin (NOJ).',
    gaaBtnOpen: 'Explorar caso interactivo 3D (GAA) →',
    gaaBtnPdf: 'Descargar Dossier de Consultoría (PDF)',
    srv3Demo: 'Ver caso 3D (GAA) →',

    galphBadge1: 'Red Interactiva + 3D · Estándar Q1/Q2',
    galphBadge2: 'Farmacología de Redes · Productos Naturales',
    galphTitle: 'Auditoría Q1 de Farmacología de Redes y Falsificación Estructural en Galphimia glauca (Ansiedad / NR3C1)',
    galphSummary: 'Caso demostrativo con grafo interactivo Cytoscape.js y bolsillo 3Dmol.js: curación de 34 fitoquímicos (24 PubChem+RDKit; 9/9 galphiminas 0 PAINS), demostración empírica de asimetría ChEMBL 37 (0 vs. 85 dianas en quercetina) y Flavonoid Centrality (PIK3R1 hub #1 sin textmining), sensibilidad STRING (-78.3 % aristas sin textmining), ORA a nivel génico (hsa04080, GO:0007610) y validación/falsificación rígida en NR3C1 wild-type (7PRX, redocking 0.209 Å) + ProLIF 2.2.3.',
    galphBtnOpen: 'Explorar red interactiva y Docking 3D (G. glauca) →',
    galphBtnRepo: 'Ver repositorio reproducible (GitHub) ↗',
    srv4Demo: 'Ver caso Red (G. glauca) →',

    servicesKicker: 'Servicios de Investigación Computacional',
    servicesTitle: 'Análisis in silico de alto rigor para artículos originales y tesis',
    servicesDesc: 'Colaboración directa con grupos experimentales, médicos, químicos y estudiantes de posgrado. Entrego resultados reproducibles, interpretación mecanística y figuras listas para revistas indexadas.',
    srv1Title: 'Docking Molecular y Cribado Virtual Multi-Sitio',
    srv1Desc: 'Identificación y priorización de candidatos terapéuticos frente a dianas proteicas con validación geométrica rigurosa.',
    srv1Items: [
      'Preparación de receptores y ligandos a pH fisiológico con preservación de cofactores',
      'Validación por redocking (RMSD) y cribado con AutoDock Vina / smina',
      'Mapas 2D/3D de interacciones (PyMOL) con distancias exactas',
      'Empaquetado QC de complejos listos para Dinámica Molecular'
    ],
    srv2Title: 'Quimioinformática, ADMET Consenso y Machine Learning',
    srv2Desc: 'Caracterización farmacocinética, toxicológica y modelado predictivo SAR/QSAR para series químicas y productos naturales.',
    srv2Items: [
      'Descriptores fisicoquímicos, QED, Fsp³, SA score y reglas de química medicinal (RDKit)',
      'Consenso multi-plataforma ADMET (CYP450, HLM, hERG, DILI, AMES) y auditoría PAINS',
      'Modelos QSAR/ML con validación cruzada rigurosa y análisis de aplicabilidad',
      'Tablas maestras y paneles gráficos listos para publicación'
    ],
    srv3Title: 'Efecto de Mutaciones, Modelado y Conservación',
    srv3Desc: 'Predicción del impacto estructural y funcional de variantes genéticas o polimorfismos en proteínas de interés clínico o viral.',
    srv3Items: [
      'Integración de UniProt, InterPro, PolyPhen-2 y anotación de dominios funcionales',
      'Modelado estructural por homología / AlphaFold y validación de calidad',
      'Alineamientos múltiples (MAFFT) y mapeo evolutivo de conservación (ConSurf)',
      'Interpretación estructural de resistencia a fármacos y estabilidad proteica'
    ],
    srv4Title: 'Farmacología de Redes y Etnofarmacología Q1',
    srv4Desc: 'Diseño reproducible anti-desk-rejection para productos naturales, extractos y polifarmacología con validación estructural.',
    srv4Items: [
      'Curación fitoquímica real (HPLC/LC-MS) con mitigación de Flavonoid Centrality y PAINS',
      'Sensibilidad STRING v12.0 (0.4/0.7/0.9, sin textmining y subred física) + ORA génico',
      'Redes heterogéneas Compuesto–Diana–Vía (C–T–P) auditables con Open Targets y ChEMBL',
      'Validación estructural Vina 1.2.7 + ProLIF (redocking ≤ 2 Å) y auditoría adversaria Q1'
    ],
    srvCta: 'Cotizar este servicio',
    deliv1T: 'Figuras a 300 dpi (PNG/SVG)',
    deliv1D: 'Editables y maquetadas al estilo de revista científica.',
    deliv2T: 'Tablas y datos trazables',
    deliv2D: 'CSV/Markdown con métricas exactas y controles validados.',
    deliv3T: 'Sección de Métodos reproducible',
    deliv3D: 'Borrador técnico con versiones de software y parámetros.',
    deliv4T: 'Confidencialidad y soporte',
    deliv4D: 'Acompañamiento para responder observaciones de revisores.',

    coursesKicker: 'Academia y Formación Práctica',
    coursesTitle: 'Cursos y talleres aplicados en bioinformática y quimioinformática',
    coursesDesc: 'Aprende paso a paso a utilizar las mismas bases de datos y protocolos computacionales empleados en investigación publicable, desde fundamentos hasta flujos avanzados.',
    c1Level: 'Nivel 1 · Fundamentos',
    c1Title: 'Bases de Datos Biológicas y Predicción Funcional',
    c1Desc: 'Domina la minería de secuencias, anotación de dominios y evaluación del efecto de mutaciones con criterios de investigación.',
    c2Level: 'Nivel 2 · Estructural',
    c2Title: 'Modelado de Proteínas y Análisis de Mutaciones',
    c2Desc: 'Construye, valida y visualiza modelos 3D proteicos evaluando conservación evolutiva e impacto estructural de variantes.',
    c3Level: 'Nivel 3 · Interacciones',
    c3Title: 'Docking Molecular y Cribado Virtual Riguroso',
    c3Desc: 'Aprende preparación de complejos, definición de gridbox, validación de redocking (RMSD) y renderizado de figuras 3D.',
    c4Level: 'Nivel 4 · Avanzado',
    c4Title: 'Quimioinformática, ADMET y Machine Learning',
    c4Desc: 'Evalúa druglikeness, alertas PAINS, metabolismo CYP450 y construye modelos predictivos QSAR reproducibles.',
    courseBannerTitle: '¿Buscas una próxima edición en vivo o un taller para tu laboratorio / universidad?',
    courseBannerDesc: 'Imparto cursos en vivo con práctica guiada, asesorías individuales y capacitaciones institucionales a medida.',
    courseBannerBtn: 'Consultar próximas fechas',

    outreachKicker: 'Divulgación Científica y Ecosistema Digital',
    outreachTitle: 'Ciencia computacional clara, visual y aplicable',
    outreachDesc: 'Comparto micro-cápsulas, casos de análisis molecular y recursos prácticos para acercar la quimioinformática y la biología estructural a estudiantes e investigadores.',
    ch1Title: 'Divulgación en Video Corto',
    ch1Desc: 'Cápsulas visuales sobre descubrimiento de fármacos, docking molecular, proteínas y herramientas computacionales aplicadas.',
    ch1Link: 'Seguir en Instagram →',
    ch2Title: 'Red Académica y Colaboraciones',
    ch2Desc: 'Trayectoria científica, alianzas de investigación, seminarios y contacto directo para proyectos interinstitucionales.',
    ch2Link: 'Conectar en LinkedIn →',
    ch3Title: 'Código y Portafolio Técnico',
    ch3Desc: 'Repositorios abiertos, scripts reproducibles y despliegue continuo de casos de estudio computacionales.',
    ch3Link: 'Ver perfil en GitHub →',

    contactKicker: 'Contacto Directo',
    contactTitle: 'Iniciemos tu próximo estudio o capacitación',
    contactDesc: 'Cuéntame brevemente tu objetivo científico o el curso que te interesa y te responderé con una propuesta clara de alcance, tiempos y entregables.',
    contactBoxTitle: 'Canales directos',
    contactBoxDesc: 'Atiendo consultas para proyectos de investigación en español e inglés, asesorías de tesis y talleres para grupos académicos.',
    lblEmail: 'Correo electrónico',
    lblLinkedin: 'Perfil profesional',
    lblInstagram: 'Divulgación científica',
    lblGithub: 'Repositorios técnicos',
    formTitle: 'Generar solicitud rápida',
    fTypeLbl: 'Tipo de solicitud',
    fTypeOpt1: 'Servicio de investigación (Docking / ADMET / ML / Mutaciones / Farmacología de Redes)',
    fTypeOpt2: 'Información de cursos y talleres en vivo',
    fTypeOpt3: 'Colaboración académica / coautoría / ponencia',
    fNameLbl: 'Tu nombre / institución',
    fNamePh: 'Ej. Dra. María López — UNAM',
    fTopicLbl: 'Tema o blanco molecular / curso de interés',
    fTopicPh: 'Ej. Docking y perfil ADMET de 20 derivados frente a proteína X',
    fMsgLbl: 'Detalles clave (plazo estimado, datos disponibles)',
    fMsgPh: 'Comparte brevemente qué necesitas lograr para tu artículo, tesis o curso...',
    btnSendMail: 'Abrir correo prellenado',
    btnCopyBrief: 'Copiar resumen',
    copiedOk: '✓ Resumen copiado al portapapeles. Puedes pegarlo en LinkedIn, Instagram o correo.',
    mailOpened: '✓ Se abrió tu cliente de correo con la solicitud lista para enviar.',

    footerNote: 'Portafolio Científico Computacional · Publicado en GitHub Pages.'
  },
  en: {
    brandSub: 'Cheminformatics · Structural Bioinformatics',
    navProject: 'Featured Project',
    navGaa: 'GAA 3D Case',
    navGalph: 'G. glauca Network',
    navServices: 'Services',
    navCourses: 'Courses',
    navOutreach: 'Outreach',
    navContact: 'Contact',
    navCta: 'Request a Quote',

    heroEyebrow: 'Computational Research · Original Articles · Training',
    heroRole: 'Cheminformatics, In Silico Drug Discovery & Structural Variant Effect Prediction',
    heroLead: 'I partner with researchers, academic labs, and biotech teams to deliver reproducible, publication-ready computational studies (Molecular Docking, ADMET, Machine Learning, and protein mutation analysis), alongside hands-on bioinformatics training.',
    ctaQuote: 'Request a research quote',
    ctaGaa: '3D Case: GAA (Pompe) →',
    ctaGalph: 'Network Case: G. glauca →',
    ctaCourses: 'Explore applied courses',
    metric1Val: '4 Sites',
    metric1Lbl: 'NS5-RdRp Allosteric',
    metric2Val: '0.396 Å',
    metric2Lbl: '5I3Q Redocking RMSD',
    metric3Val: '100%',
    metric3Lbl: 'DENV 1–4 Conservation',
    metric4Val: 'Dual-Engine',
    metric4Lbl: 'ADMET + RDKit Audit',

    labHeaderTitle: 'Interactive 3D Viewer · NS5-RdRp (DENV-3)',
    labLoading: 'Loading QC-verified 3D complex...',
    labHint: 'Drag to rotate · Scroll to zoom',
    legLigand: 'Lead diterpene',
    legPocket: 'Contact residues (≤ 4 Å)',
    legZinc: 'Structural Zn²⁺ ions',
    btnZoomPocket: 'Zoom pocket',
    btnFullView: 'Full protein',
    btnSurface: 'Surface',
    btnLabels: 'Labels',
    btnSpin: 'Spin',
    statAffinity: 'Vina Affinity / Redocking',
    statConservation: 'DENV 1–4 Conservation',
    statClosest: 'Formula · Min. Contact',

    caseKicker: 'Featured Case Study · BALLOTIFLORA',
    caseSectionTitle: 'Scientific rigor and publication-ready computational pipelines',
    caseSectionDesc: 'A real-world reproducible workflow integrating structural biology, multi-site virtual screening, dual-platform ADMET profiling, and MD-ready system curation.',
    badgeStatus: 'Manuscript in preparation · Validated protocol',
    badgeDomain: 'DENV Antivirals · Natural Products',
    caseTitle: 'Multi-Allosteric Pan-Serotype Inhibition of Dengue Virus NS5-RdRp Polymerase by Diterpenes from Salvia ballotiflora',
    caseSummary: 'Two-stage hierarchical screening strategy across four allosteric pockets of viral NS5-RdRp (N-Pocket 5I3Q, inducible NITD-434 6XD0, RNA tunnel / Motif F 6XD1, and Cavity B 2J7U) evaluating 11 diterpenes (icetexanes & abietanes), pan-serotype DENV 1–4 conservation, and consensus ADMET/PAINS safety.',

    pipe1Title: 'Modeling & Conservation',
    pipe1Desc: 'DENV 1–4 sequence curation, homology modeling (SWISS-MODEL), MAFFT/ConSurf mapping, and structural Zn²⁺ retention.',
    pipe2Title: 'Two-Stage Docking',
    pipe2Desc: 'AutoDock Vina 1.2.7 (exhaustiveness = 256) validated via crystal redocking (RMSD 0.396–0.863 Å) across 4 pockets.',
    pipe3Title: 'Consensus ADMET & MedChem',
    pipe3Desc: 'Dual-platform profiling (ADMETlab 3.0 + Deep-PK) and RDKit audit: Lipinski/Pfizer/GSK, CYP450, HLM, hERG, and PAINS.',
    pipe4Title: 'MD-Ready QC Package',
    pipe4Desc: '4 curated complexes at pH 7.4 with verified stereochemistry and zero steric clashes (2.74–3.21 Å) ready for MD.',

    tableTitle: 'Quantitative Results: Multi-Site Affinity (kcal/mol) & ADMET Profile',
    tableSubtitle: 'Verified metrics from AutoDock Vina 1.2.7, ADMETlab 3.0, and Deep-PK across all 11 S. ballotiflora diterpenes.',
    segLeads: 'Top 3 Polyfunctional Leads',
    segAll: 'Full Series (C1–C11)',
    thCompound: 'Compound',
    thRole: 'Multi-Allosteric Role',
    thRules: 'L/P/G/GT Rules',
    tableNote: 'Native crystal controls: 68E in 5I3Q (-9.85 kcal/mol), V0M in 6XD0 (-11.09 kcal/mol), and V0J in 6XD1 (-12.98 kcal/mol). Rules = violations across Lipinski / Pfizer / GSK / Golden Triangle. HLM < 0.50 denotes favorable microsomal stability.',
    zoomLabel: 'Expand figure',

    gaaBadge1: 'Interactive 3D Case · Q1/Q2 Standard',
    gaaBadge2: 'Pompe Disease · Pharmacological Chaperones',
    gaaTitle: 'Structural Prioritization of 2,164 Missense Variants in Lysosomal Acid α-Glucosidase (GAA)',
    gaaSummary: 'Public SHA-256 traceable showcase: ClinGen SVI calibration without circular voting (AlphaMissense AUROC 0.9773 / PR-AUC 0.9966 vs. REVEL 0.9719 across 254 P/LP & 38 B/LB; 936 ClinVar VUS), PROPKA3 lysosomal pH audit (22 flips pH 4.8↔7.0), antisymmetric DDGun3D ΔΔG (0.000 kcal/mol error), and live 3Dmol.js viewer bound to 1-deoxynojirimycin (NOJ).',
    gaaBtnOpen: 'Explore interactive 3D case (GAA) →',
    gaaBtnPdf: 'Download Consulting Dossier (PDF)',
    srv3Demo: 'View GAA 3D case →',

    galphBadge1: 'Interactive Network + 3D · Q1/Q2 Standard',
    galphBadge2: 'Network Pharmacology · Natural Products',
    galphTitle: 'Q1 Network Pharmacology Audit & Structural Falsification in Galphimia glauca (Anxiety / NR3C1)',
    galphSummary: 'Interactive Cytoscape.js & 3Dmol.js showcase: 34 curated phytochemicals (24 PubChem+RDKit; 9/9 galphimines 0 PAINS), empirical ChEMBL 37 asymmetry (0 vs. 85 targets for quercetin) & Flavonoid Centrality (PIK3R1 #1 hub w/o textmining), STRING v12.0 sensitivity (-78.3% edges w/o textmining), gene-level ORA (hsa04080, GO:0007610), and validated rigid-pocket falsification in wild-type NR3C1 (7PRX, redocking 0.209 Å) + ProLIF 2.2.3.',
    galphBtnOpen: 'Explore interactive network & 3D Docking (G. glauca) →',
    galphBtnRepo: 'View Reproducible Repo (GitHub) ↗',
    srv4Demo: 'View G. glauca case →',

    servicesKicker: 'Computational Research Services',
    servicesTitle: 'Rigorous in silico studies for original manuscripts and theses',
    servicesDesc: 'Direct collaboration with wet-lab groups, medicinal chemists, clinicians, and graduate researchers. Reproducible workflows, mechanistic insights, and journal-grade figures.',
    srv1Title: 'Molecular Docking & Multi-Site Virtual Screening',
    srv1Desc: 'Hit identification and lead prioritization against protein targets with strict crystallographic validation.',
    srv1Items: [
      'Receptor & ligand curation at physiological pH preserving structural cofactors',
      'Redocking validation (RMSD) and screening via AutoDock Vina / smina',
      'Publication-grade 2D/3D interaction maps (PyMOL) with exact distances',
      'QC-verified complex packaging ready for Molecular Dynamics'
    ],
    srv2Title: 'Cheminformatics, Consensus ADMET & Machine Learning',
    srv2Desc: 'Pharmacokinetic/toxicology profiling and predictive SAR/QSAR modeling for chemical series and natural products.',
    srv2Items: [
      'Physicochemical descriptors, QED, Fsp³, SA score, and MedChem rules (RDKit)',
      'Dual-platform ADMET consensus (CYP450, HLM, hERG, DILI, AMES) & PAINS audit',
      'Validated QSAR/ML pipelines with rigorous cross-validation and applicability domain',
      'Master summary tables and multi-panel figures formatted for journals'
    ],
    srv3Title: 'Variant Effect Prediction, Modeling & Conservation',
    srv3Desc: 'Structural and functional impact assessment of clinical mutations or viral polymorphisms on protein targets.',
    srv3Items: [
      'Integrated UniProt, InterPro, PolyPhen-2, and functional domain mapping',
      'Homology modeling / AlphaFold structural assessment and quality validation',
      'Multiple sequence alignments (MAFFT) and evolutionary conservation (ConSurf)',
      'Mechanistic interpretation of drug resistance and stability shifts'
    ],
    srv4Title: 'Q1 Network Pharmacology & Ethnopharmacology',
    srv4Desc: 'Anti-desk-rejection reproducible pipelines for natural products, extracts, and polypharmacology with 3D validation.',
    srv4Items: [
      'Analytical phytochemical curation (HPLC/LC-MS) with Flavonoid Centrality & PAINS controls',
      'STRING v12.0 sensitivity (0.4/0.7/0.9, no-textmining & physical) + gene-level ORA',
      'Traceable Compound–Target–Pathway (C–T–P) graphs integrated with Open Targets & ChEMBL',
      'Validated Vina 1.2.7 + ProLIF docking (redocking ≤ 2 Å) & adversarial Q1 pre-review audit'
    ],
    srvCta: 'Request a quote',
    deliv1T: '300-dpi Figures (PNG/SVG)',
    deliv1D: 'Clean vector/raster multi-panel figures ready for submission.',
    deliv2T: 'Traceable Tables & Data',
    deliv2D: 'CSV/Markdown tables with verified metrics and positive controls.',
    deliv3T: 'Reproducible Methods Draft',
    deliv3D: 'Exact software versions, protocols, and parameterization notes.',
    deliv4T: 'Confidentiality & Revisions',
    deliv4D: 'Support during peer-review and reviewer response rounds.',

    coursesKicker: 'Academy & Applied Training',
    coursesTitle: 'Hands-on courses in bioinformatics and cheminformatics',
    coursesDesc: 'Step-by-step training on the exact biological databases and computational protocols used in peer-reviewed research, from fundamentals to advanced pipelines.',
    c1Level: 'Level 1 · Fundamentals',
    c1Title: 'Biological Databases & Functional Annotation',
    c1Desc: 'Master sequence mining, domain architecture analysis, and mutation pathogenicity assessment with research standards.',
    c2Level: 'Level 2 · Structural',
    c2Title: 'Protein Modeling & Structural Variant Analysis',
    c2Desc: 'Build, validate, and visualize 3D protein models while mapping evolutionary conservation and variant impact.',
    c3Level: 'Level 3 · Interactions',
    c3Title: 'Rigorous Molecular Docking & Virtual Screening',
    c3Desc: 'Learn receptor/ligand curation, gridbox design, redocking validation (RMSD), and high-impact PyMOL visuals.',
    c4Level: 'Level 4 · Advanced',
    c4Title: 'Cheminformatics, ADMET & Applied ML',
    c4Desc: 'Evaluate druglikeness, PAINS alerts, CYP450 liabilities, and train reproducible predictive QSAR models.',
    courseBannerTitle: 'Looking for an upcoming live cohort or a workshop for your university/lab?',
    courseBannerDesc: 'Live guided courses, 1-on-1 research mentoring, and tailored institutional workshops available in Spanish and English.',
    courseBannerBtn: 'Inquire about upcoming dates',

    outreachKicker: 'Science Communication & Digital Ecosystem',
    outreachTitle: 'Clear, visual, and actionable computational science',
    outreachDesc: 'Sharing short-form educational videos, molecular case studies, and practical resources to bridge cheminformatics and structural biology for students and researchers.',
    ch1Title: 'Short-Form Science Videos',
    ch1Desc: 'Visual micro-capsules on drug discovery, molecular docking, protein structure, and applied computational tools.',
    ch1Link: 'Follow on Instagram →',
    ch2Title: 'Academic Network & Collaborations',
    ch2Desc: 'Scientific profile, inter-institutional collaborations, seminars, and direct B2B research inquiries.',
    ch2Link: 'Connect on LinkedIn →',
    ch3Title: 'Code & Technical Portfolio',
    ch3Desc: 'Open repositories, reproducible workflows, and continuous deployment of computational case studies.',
    ch3Link: 'View GitHub Profile →',

    contactKicker: 'Direct Contact',
    contactTitle: 'Let’s start your next study or training program',
    contactDesc: 'Share your research objective or course interest and I will reply with a clear scope, timeline, and deliverables proposal.',
    contactBoxTitle: 'Direct channels',
    contactBoxDesc: 'Available for computational research projects in English and Spanish, thesis advisory, and institutional workshops.',
    lblEmail: 'Email',
    lblLinkedin: 'Professional profile',
    lblInstagram: 'Science outreach',
    lblGithub: 'Technical repositories',
    formTitle: 'Quick inquiry builder',
    fTypeLbl: 'Inquiry type',
    fTypeOpt1: 'Research service (Docking / ADMET / ML / Mutations / Network Pharmacology)',
    fTypeOpt2: 'Live courses & institutional workshops',
    fTypeOpt3: 'Academic collaboration / co-authorship / speaking',
    fNameLbl: 'Your name / institution',
    fNamePh: 'e.g. Dr. Maria Lopez — University Lab',
    fTopicLbl: 'Molecular target / topic / course of interest',
    fTopicPh: 'e.g. Multi-site docking & ADMET profiling of 20 compounds',
    fMsgLbl: 'Key details (timeline, available data)',
    fMsgPh: 'Briefly describe what you need for your manuscript, thesis, or training...',
    btnSendMail: 'Open pre-filled email',
    btnCopyBrief: 'Copy brief',
    copiedOk: '✓ Brief copied to clipboard. Paste it into LinkedIn, Instagram, or email.',
    mailOpened: '✓ Your email client opened with the inquiry ready to send.',

    footerNote: 'Computational Science Portfolio · Hosted on GitHub Pages.'
  }
};
