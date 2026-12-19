export type EvidenceStatus = "approved" | "trial" | "research" | "caution";

export interface MilestoneStat {
  id: string;
  label: string;
  value: string;
  detail: string;
  source: string;
}

export interface SubtypeLine {
  stage: string;
  summary: string;
  options: string[];
}

export interface SubtypeInfo {
  id: string;
  name: string;
  shortName: string;
  share: string;
  accent: string;
  overview: string;
  cureOutlook: string;
  biomarkersRequired: string[];
  lines: SubtypeLine[];
}

export interface TrialRecord {
  id: string;
  name: string;
  phase: string;
  year: string;
  subtype: string;
  setting: string;
  experimentalArm: string;
  controlArm: string;
  medianPfsExp: string;
  medianPfsCtrl: string;
  medianOsExp: string;
  medianOsCtrl: string;
  pfsNumericExp: number | null;
  pfsNumericCtrl: number | null;
  status: EvidenceStatus;
  takeaway: string;
}

export interface TherapyRecord {
  id: string;
  name: string;
  modality: string;
  subtype: string;
  status: EvidenceStatus;
  statusLabel: string;
  target: string;
  keyTrials: string;
  firstTriedYear: string;
  approvalYear?: string;
  originNote?: string;
  summary: string;
}

export interface BiomarkerRecord {
  id: string;
  marker: string;
  category: "Tissue IHC/ISH" | "Somatic NGS / ctDNA" | "Germline Genetic" | "Liquid Biopsy";
  subtypes: string[];
  prevalence: string;
  matchedTherapies: string[];
  summary: string;
}

export interface CurePathway {
  id: string;
  title: string;
  tag: string;
  status: EvidenceStatus;
  summary: string;
  evidencePoints: string[];
}

export interface BiologyBarrier {
  id: string;
  title: string;
  mechanism: string;
  whyItMatters: string;
  activeCounters: string;
}

export interface SideEffectGuide {
  id: string;
  drugClass: string;
  commonEffects: string[];
  urgentSigns: string[];
  monitoringStrategy: string;
}

export interface ChecklistItem {
  id: string;
  category: string;
  text: string;
  why: string;
}

export interface GlossaryTerm {
  term: string;
  category: string;
  definition: string;
}

export interface ResourceLink {
  name: string;
  category: string;
  region: string;
  url: string;
  description: string;
}

export interface MetastaticSiteInfo {
  id: string;
  name: string;
  frequency: string;
  overview: string;
  preferredImaging: string;
  imagingCaveat: string;
  redFlags: string[];
  management: string[];
}

export interface RecistTerm {
  code: string;
  name: string;
  meaning: string;
}

export interface MythFact {
  id: string;
  myth: string;
  reality: string;
  detail: string;
}

export interface TrialPhaseInfo {
  phase: string;
  goal: string;
  summary: string;
  example: string;
}

export type FrontierPillar =
  | "Dormancy & Protective Niches"
  | "Immunotherapy, Cell Therapy & Vaccines"
  | "Outpacing Resistance & Brain Barrier"
  | "Multi-Omics, Organoids, AI & Synthetic Lethality";

export type FrontierStage =
  | "Phase 3 Clinical Trial"
  | "Phase 2 Clinical Trial"
  | "Phase 1 Clinical Trial"
  | "Preclinical / Translational"
  | "AI / Multi-Omics";

export interface FrontierPaper {
  id: string;
  number: number;
  pillar: FrontierPillar;
  title: string;
  authors: string;
  journal: string;
  year: number;
  pmid?: string;
  doi: string;
  finding: string;
  whyItMatters: string;
  stage: FrontierStage;
}

export const UPDATED_DATE = "December 2026";

export const MILESTONE_STATS: MilestoneStat[] = [
  {
    id: "stop-her2",
    label: "STOP-HER2 (SABCS 2026)",
    value: "88.5%",
    detail: "HER2+ exceptional responders still progression-free 1 year after stopping anti-HER2 therapy.",
    source: "Negative ctDNA was 100% predictive of staying disease-free at 1 year.",
  },
  {
    id: "db09",
    label: "DESTINY-Breast09",
    value: "~41 mo",
    detail: "First-line median progression-free survival with T-DXd plus pertuzumab in HER2+ MBC.",
    source: "Roughly 13.8 months longer than the prior THP benchmark (~26 mo).",
  },
  {
    id: "inavo120",
    label: "INAVO120",
    value: "2x PFS",
    detail: "Inavolisib + palbociclib + fulvestrant doubled median PFS (~15.0 vs. 7.3 months).",
    source: "First-line standard for PIK3CA-mutated, endocrine-resistant HR+ MBC.",
  },
  {
    id: "veritac2",
    label: "VERITAC-2 (May 2026)",
    value: "1st PROTAC",
    detail: "Vepdegestrant (Veppanu) earned FDA approval as the first oral PROTAC ER degrader.",
    source: "Approved for ESR1-mutated ER+/HER2- advanced breast cancer.",
  },
];

export const SUBTYPES: SubtypeInfo[] = [
  {
    id: "hr-pos",
    name: "HR-Positive, HER2-Negative",
    shortName: "HR+ / HER2-",
    share: "~65% to 70% of MBC",
    accent: "bg-brand-50 text-brand-700 border-brand-200",
    overview:
      "Driven predominantly by estrogen and progesterone receptor signaling. This group includes tumors classified as HER2-zero, HER2-low (IHC 1+ or 2+/ISH-), and HER2-ultralow (IHC 0 with faint/focal membrane staining).",
    cureOutlook:
      "Typically managed as a sequential chronic condition with multi-year survival for many patients. Research toward functional cure focuses on deep first-line combinations, early molecular interception of ESR1 and PIK3CA resistance, and ctDNA-guided de-escalation protocols.",
    biomarkersRequired: ["ER / PR", "HER2 (incl. low & ultralow)", "PIK3CA", "AKT1 / PTEN", "ESR1", "BRCA1/2"],
    lines: [
      {
        stage: "First-Line Standard of Care",
        summary: "Block estrogen signaling and cell-cycle division together, intensifying upfront if PIK3CA is mutated in endocrine-resistant disease.",
        options: [
          "CDK4/6 inhibitor (ribociclib, abemaciclib, or palbociclib) plus an aromatase inhibitor or fulvestrant (add ovarian suppression if premenopausal).",
          "PIK3CA-mutated, endocrine-resistant: Inavolisib (Itovebi) + palbociclib + fulvestrant (INAVO120).",
        ],
      },
      {
        stage: "Second-Line & Resistance-Targeted Therapy",
        summary: "Choose the next drug based on updated somatic NGS or liquid biopsy (ctDNA) mutations.",
        options: [
          "ESR1 mutation: Elacestrant (Orserdu) or vepdegestrant (Veppanu, oral PROTAC degrader). Next-gen oral SERDs like camizestrant are advancing early-switch strategies.",
          "PIK3CA / AKT1 / PTEN alteration: Capivasertib (Truqap) + fulvestrant, or alpelisib (Piqray) + fulvestrant (for PIK3CA).",
          "mTOR pathway: Everolimus + exemestane or fulvestrant (mutation-independent).",
          "Germline BRCA1/2 (or select PALB2): PARP inhibitors (olaparib or talazoparib).",
        ],
      },
      {
        stage: "Antibody-Drug Conjugates & Chemotherapy",
        summary: "Highly active targeted chemotherapy payloads after endocrine options are exhausted.",
        options: [
          "HER2-low or HER2-ultralow: Fam-trastuzumab deruxtecan (T-DXd / Enhertu) via DESTINY-Breast04 and DESTINY-Breast06.",
          "TROP2 ADCs: Datopotamab deruxtecan (Dato-DXd / Datroway, TROPION-Breast01) and sacituzumab govitecan (Trodelvy).",
          "Single-agent chemotherapies: capecitabine, eribulin, paclitaxel/nab-paclitaxel, liposomal doxorubicin, vinorelbine.",
        ],
      },
    ],
  },
  {
    id: "her2-pos",
    name: "HER2-Positive",
    shortName: "HER2+",
    share: "~15% to 20% of MBC",
    accent: "bg-sky-50 text-sky-800 border-sky-200",
    overview:
      "Defined by HER2 protein overexpression (IHC 3+) or gene amplification (IHC 2+/ISH+). Once the most aggressive subtype, targeted HER2 therapies have transformed it into the leading model for durable complete remissions.",
    cureOutlook:
      "Strongest prospective evidence for treatment-free remission in Stage 4 breast cancer. In the Phase II STOP-HER2 trial (December 2026), 88.5% of carefully selected patients controlled for 3+ years remained progression-free 1 year after stopping anti-HER2 therapy.",
    biomarkersRequired: ["HER2 (IHC 3+ or ISH+)", "ER / PR", "Somatic NGS if progressing"],
    lines: [
      {
        stage: "First-Line Standard",
        summary: "Deep upfront HER2 blockade producing multi-year control for many patients.",
        options: [
          "T-DXd (Enhertu) + pertuzumab: DESTINY-Breast09 reported median PFS of nearly 41 months (~13.8 months longer than prior THP standard).",
          "THP regimen: Taxane + trastuzumab + pertuzumab (CLEOPATRA benchmark, median OS ~57 months), followed by dual anti-HER2 maintenance (plus endocrine therapy if HR+).",
        ],
      },
      {
        stage: "Second-Line & CNS-Active Therapy",
        summary: "Prioritize intracranial activity if brain metastases are present or suspected.",
        options: [
          "T-DXd (Enhertu): DESTINY-Breast03 showed median PFS ~29 months and median OS >52 months vs. T-DM1.",
          "Tucatinib + trastuzumab + capecitabine (HER2CLIMB): Essential CNS-penetrant oral regimen extending survival in brain metastases.",
          "Tucatinib + T-DM1 (HER2CLIMB-02): Sustained PFS benefit in previously treated disease including CNS involvement.",
        ],
      },
      {
        stage: "Later Lines & De-Escalation Trials",
        summary: "Additional HER2-targeted backbones and long-term remission studies.",
        options: [
          "T-DM1 (Kadcyla), margetuximab, neratinib, or lapatinib combinations.",
          "Exceptional responder research: STOP-HER2 protocol using ctDNA to guide safe treatment cessation after years of complete control.",
        ],
      },
    ],
  },
  {
    id: "her2-low",
    name: "HER2-Low & HER2-Ultralow",
    shortName: "HER2-Low / Ultralow",
    share: "Cross-subtype (>50% of HR+)",
    accent: "bg-indigo-50 text-indigo-800 border-indigo-200",
    overview:
      "A transformative diagnostic category unlocked by modern ADCs. HER2-low is IHC 1+ or IHC 2+/ISH-. HER2-ultralow is IHC 0 with faint or focal membrane staining in <=10% of tumor cells.",
    cureOutlook:
      "Expands highly potent targeted ADC treatment to patients historically labeled simply HER2-negative, meaningfully extending survival and broadening curative combination trials.",
    biomarkersRequired: ["Exact HER2 IHC score (0 vs. ultralow vs. 1+ vs. 2+)", "Fresh metastatic biopsy"],
    lines: [
      {
        stage: "Diagnostic Verification",
        summary: "Pathology precision directly changes treatment eligibility.",
        options: [
          "Ask your pathology team for the exact HER2 IHC score and whether faint/focal staining (ultralow) is present.",
          "Re-biopsy a metastatic lesion if only older primary breast tissue has been tested, as HER2 status can shift over time.",
        ],
      },
      {
        stage: "Approved ADC Standard",
        summary: "Leverages a cleavable linker and bystander effect to kill neighboring low-antigen tumor cells.",
        options: [
          "Fam-trastuzumab deruxtecan (T-DXd / Enhertu): Supported by DESTINY-Breast04 (HER2-low) and DESTINY-Breast06 (HER2-low and ultralow).",
          "Requires proactive monitoring for interstitial lung disease (ILD) / pneumonitis.",
        ],
      },
      {
        stage: "Next-Generation Pipeline",
        summary: "Lowering antigen thresholds and reducing off-target toxicity.",
        options: [
          "Bispecific HER2 ADCs and next-generation payload platforms in Phase I/II trials.",
          "ADC plus immunotherapy or endocrine combinations aiming for deeper complete molecular responses.",
        ],
      },
    ],
  },
  {
    id: "tnbc",
    name: "Triple-Negative Breast Cancer",
    shortName: "TNBC",
    share: "~10% to 15% of MBC",
    accent: "bg-amber-50 text-amber-800 border-amber-200",
    overview:
      "Lacks ER, PR, and HER2 overexpression. Biologically heterogeneous and faster growing, but often more immunogenic and sensitive to TROP2 ADCs, checkpoint blockade, and DNA-repair targeting.",
    cureOutlook:
      "Historically faced the toughest prognosis, yet KEYNOTE-355 immunotherapy responders and TROP2 ADCs have shifted survival curves upward. TNBC is a primary proving ground for mRNA neoantigen vaccines, TILs, and CAR-T trials.",
    biomarkersRequired: ["PD-L1 (CPS)", "Germline BRCA1/2", "HER2-low status", "TMB / MSI-H"],
    lines: [
      {
        stage: "First-Line Standard",
        summary: "Stratified first by PD-L1 status and germline BRCA1/2 mutations.",
        options: [
          "PD-L1 positive (CPS >= 10): Pembrolizumab + chemotherapy (KEYNOTE-355: median OS 23.0 vs. 16.1 months).",
          "PD-L1 negative or immunotherapy-ineligible: Chemotherapy or first-line TROP2 ADC datopotamab deruxtecan (Dato-DXd, supported by TROPION-Breast02).",
          "Germline BRCA1/2 mutated: Oral PARP inhibitors (olaparib or talazoparib).",
        ],
      },
      {
        stage: "Second-Line & Later Options",
        summary: "Targeted payloads and tumor-agnostic genomic matches.",
        options: [
          "Sacituzumab govitecan (Trodelvy): ASCENT trial doubled median OS compared to physician-choice chemo (~11.8 to 12.1 vs. 6.7 to 6.9 months).",
          "T-DXd (Enhertu) if tumor qualifies as HER2-low.",
          "Tumor-agnostic approvals: MSI-H/dMMR, TMB-High (>= 10 mut/Mb), or NTRK/RET fusions.",
        ],
      },
      {
        stage: "Curative-Intent Trial Frontier",
        summary: "Highest momentum for immune-based eradication strategies.",
        options: [
          "Personalized mRNA neoantigen vaccines combined with checkpoint inhibitors.",
          "Autologous TIL therapy and solid-tumor CAR-T constructs targeting ROR1 or mesothelin.",
        ],
      },
    ],
  },
];

export const LANDMARK_TRIALS: TrialRecord[] = [
  {
    id: "stop-her2",
    name: "STOP-HER2",
    phase: "Phase II",
    year: "2026",
    subtype: "HER2+",
    setting: "Treatment cessation after >=3 yrs control",
    experimentalArm: "Stopping anti-HER2 therapy",
    controlArm: "Single-arm (ctDNA monitored)",
    medianPfsExp: "88.5% PFS at 1 yr",
    medianPfsCtrl: "N/A",
    medianOsExp: "Ongoing",
    medianOsCtrl: "N/A",
    pfsNumericExp: null,
    pfsNumericCtrl: null,
    status: "trial",
    takeaway: "Proof of concept that select Stage 4 HER2+ exceptional responders can safely stop lifelong infusions; negative ctDNA was 100% predictive of staying disease-free at 1 year.",
  },
  {
    id: "db09",
    name: "DESTINY-Breast09",
    phase: "Phase III",
    year: "2025/26",
    subtype: "HER2+",
    setting: "1st-line HER2+ MBC",
    experimentalArm: "T-DXd + pertuzumab",
    controlArm: "THP (taxane + trastuzumab + pertuzumab)",
    medianPfsExp: "~40.7 mo",
    medianPfsCtrl: "~26.9 mo",
    medianOsExp: "Immature",
    medianOsCtrl: "Immature",
    pfsNumericExp: 40.7,
    pfsNumericCtrl: 26.9,
    status: "approved",
    takeaway: "Redefined first-line HER2+ metastatic benchmarks with roughly 13.8 months additional progression-free survival over the prior decade's standard.",
  },
  {
    id: "db03",
    name: "DESTINY-Breast03",
    phase: "Phase III",
    year: "2021/24",
    subtype: "HER2+",
    setting: "2nd-line HER2+ MBC",
    experimentalArm: "T-DXd (Enhertu)",
    controlArm: "T-DM1 (Kadcyla)",
    medianPfsExp: "29.0 mo",
    medianPfsCtrl: "7.2 mo",
    medianOsExp: "52.6 mo",
    medianOsCtrl: "42.7 mo",
    pfsNumericExp: 29.0,
    pfsNumericCtrl: 7.2,
    status: "approved",
    takeaway: "Quadrupled median PFS over T-DM1 and established T-DXd as a cornerstone second-line ADC.",
  },
  {
    id: "cleopatra",
    name: "CLEOPATRA",
    phase: "Phase III",
    year: "2012/20",
    subtype: "HER2+",
    setting: "1st-line HER2+ MBC",
    experimentalArm: "Pertuzumab + trastuzumab + docetaxel",
    controlArm: "Placebo + trastuzumab + docetaxel",
    medianPfsExp: "18.7 mo",
    medianPfsCtrl: "12.4 mo",
    medianOsExp: "57.1 mo",
    medianOsCtrl: "40.8 mo",
    pfsNumericExp: 18.7,
    pfsNumericCtrl: 12.4,
    status: "approved",
    takeaway: "Historic dual anti-HER2 trial that produced a notable long-term tail of 8+ year survivors.",
  },
  {
    id: "her2climb",
    name: "HER2CLIMB",
    phase: "Phase III",
    year: "2020/22",
    subtype: "HER2+",
    setting: "Pretreated HER2+ (incl. brain mets)",
    experimentalArm: "Tucatinib + trastuzumab + capecitabine",
    controlArm: "Placebo + trastuzumab + capecitabine",
    medianPfsExp: "7.8 mo",
    medianPfsCtrl: "5.6 mo",
    medianOsExp: "24.7 mo",
    medianOsCtrl: "17.4 mo",
    pfsNumericExp: 7.8,
    pfsNumericCtrl: 5.6,
    status: "approved",
    takeaway: "Breakthrough CNS-active regimen extending overall survival in brain metastases (21.6 vs. 12.5 months in brain-met subgroup).",
  },
  {
    id: "inavo120",
    name: "INAVO120",
    phase: "Phase III",
    year: "2024/25",
    subtype: "HR+ / HER2-",
    setting: "1st-line PIK3CA-mut, endocrine-resistant",
    experimentalArm: "Inavolisib + palbociclib + fulvestrant",
    controlArm: "Palbociclib + fulvestrant",
    medianPfsExp: "15.0 mo",
    medianPfsCtrl: "7.3 mo",
    medianOsExp: "Updated OS benefit",
    medianOsCtrl: "Control",
    pfsNumericExp: 15.0,
    pfsNumericCtrl: 7.3,
    status: "approved",
    takeaway: "More than doubled PFS upfront, making early PIK3CA biomarker testing essential at metastatic diagnosis.",
  },
  {
    id: "monaleesa2",
    name: "MONALEESA-2",
    phase: "Phase III",
    year: "2016/22",
    subtype: "HR+ / HER2-",
    setting: "1st-line postmenopausal HR+/HER2-",
    experimentalArm: "Ribociclib + letrozole",
    controlArm: "Placebo + letrozole",
    medianPfsExp: "25.3 mo",
    medianPfsCtrl: "16.0 mo",
    medianOsExp: "63.9 mo",
    medianOsCtrl: "51.4 mo",
    pfsNumericExp: 25.3,
    pfsNumericCtrl: 16.0,
    status: "approved",
    takeaway: "Demonstrated over a full year of added overall survival, cementing CDK4/6 inhibition as the first-line HR+/HER2- backbone.",
  },
  {
    id: "monarch3",
    name: "MONARCH 3",
    phase: "Phase III",
    year: "2017/24",
    subtype: "HR+ / HER2-",
    setting: "1st-line postmenopausal HR+/HER2-",
    experimentalArm: "Abemaciclib + NSAI",
    controlArm: "Placebo + NSAI",
    medianPfsExp: "29.0 mo",
    medianPfsCtrl: "14.8 mo",
    medianOsExp: "66.8 mo",
    medianOsCtrl: "53.7 mo",
    pfsNumericExp: 29.0,
    pfsNumericCtrl: 14.8,
    status: "approved",
    takeaway: "Nearly doubled median PFS upfront with a large numerical OS gain (+13.1 months, p=0.0664).",
  },
  {
    id: "db06",
    name: "DESTINY-Breast06",
    phase: "Phase III",
    year: "2024/25",
    subtype: "HER2-Low",
    setting: "HR+, HER2-low/ultralow, post-endocrine",
    experimentalArm: "T-DXd (Enhertu)",
    controlArm: "Physician-choice chemo",
    medianPfsExp: "13.2 mo",
    medianPfsCtrl: "8.1 mo",
    medianOsExp: "Immature (~87% 12-mo)",
    medianOsCtrl: "~81% 12-mo",
    pfsNumericExp: 13.2,
    pfsNumericCtrl: 8.1,
    status: "approved",
    takeaway: "Expanded T-DXd earlier before chemotherapy and created the HER2-ultralow (IHC 0 faint/focal) category.",
  },
  {
    id: "capitello291",
    name: "CAPItello-291",
    phase: "Phase III",
    year: "2023/25",
    subtype: "HR+ / HER2-",
    setting: "Post-endocrine HR+/HER2- (altered cohort)",
    experimentalArm: "Capivasertib + fulvestrant",
    controlArm: "Placebo + fulvestrant",
    medianPfsExp: "7.3 mo",
    medianPfsCtrl: "3.1 mo",
    medianOsExp: "28.5 mo",
    medianOsCtrl: "30.4 mo",
    pfsNumericExp: 7.3,
    pfsNumericCtrl: 3.1,
    status: "approved",
    takeaway: "Doubled PFS in PIK3CA/AKT1/PTEN-altered tumors; final OS analysis showed no statistically significant OS difference.",
  },
  {
    id: "emerald",
    name: "EMERALD",
    phase: "Phase III",
    year: "2022/23",
    subtype: "HR+ / HER2-",
    setting: "Post-CDK4/6i, ESR1-mutated subgroup",
    experimentalArm: "Elacestrant (oral SERD)",
    controlArm: "Standard endocrine monotherapy",
    medianPfsExp: "3.8 mo (8.6 if >=12m CDK4/6i)",
    medianPfsCtrl: "1.9 mo",
    medianOsExp: "Secondary endpoint",
    medianOsCtrl: "Control",
    pfsNumericExp: 3.8,
    pfsNumericCtrl: 1.9,
    status: "approved",
    takeaway: "First approved oral SERD for ESR1-mutated MBC, strongest in patients with durable prior CDK4/6i response.",
  },
  {
    id: "db04",
    name: "DESTINY-Breast04",
    phase: "Phase III",
    year: "2022/23",
    subtype: "HER2-Low",
    setting: "Pretreated HER2-low MBC (HR+ cohort)",
    experimentalArm: "T-DXd (Enhertu)",
    controlArm: "Physician-choice chemo",
    medianPfsExp: "10.1 mo",
    medianPfsCtrl: "5.4 mo",
    medianOsExp: "23.9 mo",
    medianOsCtrl: "17.5 mo",
    pfsNumericExp: 10.1,
    pfsNumericCtrl: 5.4,
    status: "approved",
    takeaway: "Created the actionable HER2-low treatment category, transforming outcomes for over half of HR+ patients.",
  },
  {
    id: "keynote355",
    name: "KEYNOTE-355",
    phase: "Phase III",
    year: "2022",
    subtype: "TNBC",
    setting: "1st-line mTNBC (PD-L1 CPS >= 10)",
    experimentalArm: "Pembrolizumab + chemo",
    controlArm: "Placebo + chemo",
    medianPfsExp: "9.7 mo",
    medianPfsCtrl: "5.6 mo",
    medianOsExp: "23.0 mo",
    medianOsCtrl: "16.1 mo",
    pfsNumericExp: 9.7,
    pfsNumericCtrl: 5.6,
    status: "approved",
    takeaway: "Established first-line immune checkpoint blockade as standard of care for PD-L1-positive metastatic TNBC.",
  },
  {
    id: "ascent",
    name: "ASCENT",
    phase: "Phase III",
    year: "2021",
    subtype: "TNBC",
    setting: "Relapsed / refractory mTNBC",
    experimentalArm: "Sacituzumab govitecan",
    controlArm: "Physician-choice chemo",
    medianPfsExp: "5.6 mo",
    medianPfsCtrl: "1.7 mo",
    medianOsExp: "12.1 mo",
    medianOsCtrl: "6.7 mo",
    pfsNumericExp: 5.6,
    pfsNumericCtrl: 1.7,
    status: "approved",
    takeaway: "Proved TROP2-directed ADCs markedly improve survival over single-agent chemotherapy in refractory TNBC.",
  },
  {
    id: "veritac2",
    name: "VERITAC-2",
    phase: "Phase III",
    year: "2025/26",
    subtype: "HR+ / HER2-",
    setting: "Post-CDK4/6i, ESR1-mutated ER+/HER2-",
    experimentalArm: "Vepdegestrant (oral PROTAC)",
    controlArm: "Fulvestrant",
    medianPfsExp: "Stat. sig. improvement",
    medianPfsCtrl: "Control",
    medianOsExp: "Ongoing",
    medianOsCtrl: "Ongoing",
    pfsNumericExp: null,
    pfsNumericCtrl: null,
    status: "approved",
    takeaway: "Led to FDA approval (May 2026) of the first oral PROTAC estrogen receptor degrader for ESR1-mutated disease.",
  },
  {
    id: "nrg-br002",
    name: "NRG-BR002",
    phase: "Phase II/III",
    year: "2022/24",
    subtype: "All Subtypes",
    setting: "Newly diagnosed oligometastatic (<=4 sites)",
    experimentalArm: "SBRT/surgery + systemic therapy",
    controlArm: "Systemic therapy alone",
    medianPfsExp: "No PFS advantage",
    medianPfsCtrl: "Comparable",
    medianOsExp: "No OS advantage",
    medianOsCtrl: "Comparable",
    pfsNumericExp: null,
    pfsNumericCtrl: null,
    status: "caution",
    takeaway: "Tempered routine upfront ablation of oligometastases, showing systemic control drives survival; future selection focuses on CTC/ctDNA-negative patients.",
  },
  {
    id: "e2108",
    name: "ECOG-ACRIN E2108",
    phase: "Phase III",
    year: "2020/22",
    subtype: "All Subtypes",
    setting: "De novo Stage 4 with intact breast tumor",
    experimentalArm: "Early breast surgery/RT + systemic",
    controlArm: "Systemic therapy alone",
    medianPfsExp: "No PFS advantage",
    medianPfsCtrl: "Comparable",
    medianOsExp: "54.9 mo",
    medianOsCtrl: "53.1 mo",
    pfsNumericExp: null,
    pfsNumericCtrl: null,
    status: "caution",
    takeaway: "Showed routine early surgical removal of the primary breast tumor does not extend overall survival in de novo Stage 4 (p=0.63); reserved for symptom control or select cases.",
  },
];

export const THERAPIES: TherapyRecord[] = [
  {
    id: "cdk46",
    name: "CDK4/6 Inhibitors (Ribociclib, Abemaciclib, Palbociclib)",
    modality: "Targeted Inhibitor",
    subtype: "HR+/HER2-",
    status: "approved",
    statusLabel: "FDA Approved",
    target: "CDK4 & CDK6 cell-cycle kinases",
    keyTrials: "MONALEESA-2/3/7, MONARCH 3, PALOMA-2",
    firstTriedYear: "2007",
    approvalYear: "2015",
    originNote: "Palbociclib entered first-in-human trials in 2007 and became the first FDA-approved CDK4/6 inhibitor in 2015.",
    summary: "Standard first-line backbone paired with endocrine therapy. Substantially extends PFS and overall survival (ribociclib) while delaying chemotherapy for years.",
  },
  {
    id: "tdxd",
    name: "Fam-trastuzumab deruxtecan (T-DXd / Enhertu)",
    modality: "ADC",
    subtype: "HER2+ / HER2-low / Ultralow",
    status: "approved",
    statusLabel: "FDA Approved",
    target: "HER2 + Topoisomerase I",
    keyTrials: "DESTINY-Breast03, 04, 06, 09",
    firstTriedYear: "2015",
    approvalYear: "2019",
    originNote: "First tested in humans in 2015 (code DS-8201); builds on trastuzumab, first tried in 1992 and approved in 1998.",
    summary: "Next-generation ADC with strong bystander killing of adjacent low-HER2 cells and meaningful intracranial activity. Requires active ILD/pneumonitis monitoring.",
  },
  {
    id: "vepdegestrant",
    name: "Vepdegestrant (Veppanu)",
    modality: "PROTAC",
    subtype: "HR+/HER2-",
    status: "approved",
    statusLabel: "FDA Approved (May 2026)",
    target: "Estrogen Receptor (ESR1)",
    keyTrials: "VERITAC-2",
    firstTriedYear: "2019",
    approvalYear: "2026",
    originNote: "First PROTAC concept published in 2001; first human PROTAC trials began in 2019 (ARV-110 / ARV-471).",
    summary: "First-in-class oral PROTAC tagging ER for proteasomal destruction, addressing ESR1-driven endocrine resistance post-CDK4/6 inhibitor.",
  },
  {
    id: "inavolisib",
    name: "Inavolisib (Itovebi)",
    modality: "Targeted Inhibitor",
    subtype: "HR+/HER2-",
    status: "approved",
    statusLabel: "FDA Approved",
    target: "PI3K-alpha (PIK3CA)",
    keyTrials: "INAVO120",
    firstTriedYear: "2016/2017",
    approvalYear: "2024",
    originNote: "First-in-human Phase I dosing (NCT03006172) started in late 2016 / early 2017.",
    summary: "Selective PI3K-alpha inhibitor and mutant protein degrader combined with palbociclib + fulvestrant first-line in endocrine-resistant, PIK3CA-mutated disease.",
  },
  {
    id: "dato-dxd",
    name: "Datopotamab deruxtecan (Dato-DXd / Datroway)",
    modality: "ADC",
    subtype: "HR+/HER2- / TNBC",
    status: "approved",
    statusLabel: "FDA Approved",
    target: "TROP2 + Topoisomerase I",
    keyTrials: "TROPION-Breast01, 02",
    firstTriedYear: "2018",
    approvalYear: "2025",
    originNote: "Entered first-in-human testing in the TROPION-PanTumor01 Phase I trial in 2018.",
    summary: "TROP2-directed ADC expanding options in HR+/HER2- post-endocrine/chemo and first-line immunotherapy-ineligible metastatic TNBC.",
  },
  {
    id: "sg",
    name: "Sacituzumab govitecan (Trodelvy)",
    modality: "ADC",
    subtype: "TNBC / HR+/HER2-",
    status: "approved",
    statusLabel: "FDA Approved",
    target: "TROP2 + SN-38",
    keyTrials: "ASCENT, TROPiCS-02",
    firstTriedYear: "2012",
    approvalYear: "2020",
    originNote: "First Phase I/II human trial began in 2012 under developmental code IMMU-132.",
    summary: "Cornerstone TROP2 ADC extending both progression-free and overall survival in metastatic TNBC and pretreated HR+/HER2- MBC.",
  },
  {
    id: "elacestrant",
    name: "Elacestrant (Orserdu)",
    modality: "Oral SERD",
    subtype: "HR+/HER2-",
    status: "approved",
    statusLabel: "FDA Approved",
    target: "Estrogen Receptor (ESR1)",
    keyTrials: "EMERALD",
    firstTriedYear: "2016",
    approvalYear: "2023",
    originNote: "First-in-human Phase I trial (RAD1901-005) began in 2016.",
    summary: "Oral selective estrogen receptor degrader for ESR1-mutated ER+/HER2- disease after progression on endocrine therapy and CDK4/6 inhibition.",
  },
  {
    id: "camizestrant",
    name: "Camizestrant",
    modality: "Oral SERD",
    subtype: "HR+/HER2-",
    status: "trial",
    statusLabel: "Late-Stage Trials",
    target: "Estrogen Receptor / ESR1",
    keyTrials: "SERENA program, SERENA-6",
    firstTriedYear: "2018",
    originNote: "Early clinical evaluation began around 2018 before advancing into the Phase III SERENA program.",
    summary: "Next-generation oral SERD tested in monotherapy, combinations, and early liquid-biopsy switch protocols upon emergent ESR1 detection.",
  },
  {
    id: "tucatinib",
    name: "Tucatinib Combinations",
    modality: "Targeted Inhibitor",
    subtype: "HER2+",
    status: "approved",
    statusLabel: "FDA Approved",
    target: "HER2 (CNS-penetrant)",
    keyTrials: "HER2CLIMB, HER2CLIMB-02",
    firstTriedYear: "2013",
    approvalYear: "2020",
    originNote: "First-in-human Phase I dosing began in 2013 (code ONT-380).",
    summary: "Oral small-molecule TKI crossing the blood-brain barrier, paired with trastuzumab + capecitabine or T-DM1 for strong intracranial and systemic control.",
  },
  {
    id: "capivasertib",
    name: "Capivasertib (Truqap)",
    modality: "Targeted Inhibitor",
    subtype: "HR+/HER2-",
    status: "approved",
    statusLabel: "FDA Approved",
    target: "AKT (PIK3CA / AKT1 / PTEN)",
    keyTrials: "CAPItello-291",
    firstTriedYear: "2011",
    approvalYear: "2023",
    originNote: "First-in-human trials began in the early 2010s (AZD5363) targeting AKT signaling.",
    summary: "Oral AKT inhibitor paired with fulvestrant to block downstream endocrine escape signaling.",
  },
  {
    id: "pembrolizumab",
    name: "Pembrolizumab (Keytruda)",
    modality: "Immunotherapy",
    subtype: "TNBC / TMB-H / MSI-H",
    status: "approved",
    statusLabel: "FDA Approved",
    target: "PD-1 immune checkpoint",
    keyTrials: "KEYNOTE-355",
    firstTriedYear: "2011",
    approvalYear: "2020 (TNBC)",
    originNote: "First-in-human KEYNOTE-001 trial started in 2011 (first approved 2014 in melanoma); breast cancer approval for mTNBC came in 2020/2021 via KEYNOTE-355.",
    summary: "Immune checkpoint inhibitor extending survival in PD-L1-positive (CPS >= 10) first-line metastatic TNBC and tumor-agnostic MSI-H/TMB-H cancers.",
  },
  {
    id: "parp",
    name: "Olaparib / Talazoparib",
    modality: "Targeted Inhibitor",
    subtype: "All Subtypes",
    status: "approved",
    statusLabel: "FDA Approved",
    target: "PARP (germline BRCA1/2)",
    keyTrials: "OlympiAD, EMBRACA",
    firstTriedYear: "2005",
    approvalYear: "2018 (MBC)",
    originNote: "Olaparib entered first-in-human Phase I testing in 2005 (first approved 2014 in ovarian cancer). Metastatic breast cancer approvals followed in 2018.",
    summary: "Oral synthetic-lethality therapies exploiting DNA repair deficiency in inherited BRCA1/2-mutated MBC (with emerging relevance in PALB2).",
  },
  {
    id: "bria-imt",
    name: "Bria-IMT (BRIA-ABC)",
    modality: "Cancer Vaccine",
    subtype: "All Subtypes",
    status: "trial",
    statusLabel: "Phase III Trial",
    target: "Allogeneic immune activation",
    keyTrials: "BRIA-ABC",
    firstTriedYear: "2005",
    originNote: "Early cell-based vaccine concepts entered pilot clinical study in the mid-2000s before expanding to Phase III.",
    summary: "Cell-based therapeutic vaccine combined with checkpoint modulation in heavily pretreated MBC, including patients with brain metastases.",
  },
  {
    id: "mrna-vaccine",
    name: "Personalized mRNA Neoantigen Vaccines",
    modality: "Cancer Vaccine",
    subtype: "TNBC / All Subtypes",
    status: "research",
    statusLabel: "Early / Mid-Phase Trials",
    target: "Patient-specific neoantigens",
    keyTrials: "Multiple academic & biotech trials",
    firstTriedYear: "2013/2014",
    originNote: "First human mRNA cancer vaccine trials began around 2013 to 2014; personalized neoantigen trials grew around 2016 to 2017.",
    summary: "Custom-designed from individual tumor sequencing to generate durable T-cell immunity against metastatic mutations, paired with PD-1 blockade.",
  },
  {
    id: "tils",
    name: "TIL Adoptive Cell Therapy",
    modality: "Cell Therapy",
    subtype: "All Subtypes",
    status: "research",
    statusLabel: "Clinical Trials",
    target: "Expanded autologous T cells",
    keyTrials: "GC101 TIL, NCI programs",
    firstTriedYear: "1986",
    originNote: "Pioneered at the US National Cancer Institute in 1986 in melanoma, now actively adapted to metastatic breast cancer.",
    summary: "Harvests, expands, and re-infuses a patient's own tumor-reactive lymphocytes. Rare but notable complete regressions reported in refractory MBC.",
  },
  {
    id: "car-t",
    name: "CAR-T & TCR-T Constructs",
    modality: "Cell Therapy",
    subtype: "TNBC / HER2+",
    status: "research",
    statusLabel: "Phase I/II Trials",
    target: "ROR1, HER2, Mesothelin, p53",
    keyTrials: "Solid-tumor engineering trials",
    firstTriedYear: "2010",
    originNote: "Modern second-generation CAR-T human trials began in 2010 (blood cancers), now adapted for solid tumors like breast cancer.",
    summary: "Engineered T cells modified to penetrate tumor stroma or target intracellular mutant proteins; regional CNS delivery under active investigation.",
  },
  {
    id: "dormancy",
    name: "Dormancy-Targeting Agents",
    modality: "Translational Research",
    subtype: "All Subtypes",
    status: "research",
    statusLabel: "Preclinical / Early",
    target: "Disseminated tumor cells (DTCs)",
    keyTrials: "Dormancy eradication programs",
    firstTriedYear: "Early 2020s",
    originNote: "Tumor dormancy biology has been studied since the 1990s; dedicated early translational eradication trials are emerging in the 2020s.",
    summary: "Three pathways: wake-and-kill, perpetual dormancy lock (blocking reawakening cues), and kill-while-dormant via autophagy/metabolic vulnerabilities.",
  },
];

export const BIOMARKERS: BiomarkerRecord[] = [
  {
    id: "er-pr",
    marker: "ER / PR",
    category: "Tissue IHC/ISH",
    subtypes: ["All Subtypes"],
    prevalence: "65% to 75%",
    matchedTherapies: ["Aromatase inhibitors", "Fulvestrant", "CDK4/6 inhibitors", "Oral SERDs", "PROTACs"],
    summary: "Core hormone receptor staining determining endocrine therapy sensitivity. Always re-check on metastatic biopsy due to receptor switching.",
  },
  {
    id: "her2",
    marker: "HER2 (IHC / ISH)",
    category: "Tissue IHC/ISH",
    subtypes: ["All Subtypes"],
    prevalence: "15% to 20% positive; >50% low/ultralow",
    matchedTherapies: ["T-DXd", "Pertuzumab", "Trastuzumab", "Tucatinib", "T-DM1"],
    summary: "Classifies tumors into HER2+, HER2-low (1+ or 2+/ISH-), HER2-ultralow (IHC 0 faint/focal), or HER2-zero. Unlocks targeted anti-HER2 ADCs.",
  },
  {
    id: "pdl1",
    marker: "PD-L1 (CPS)",
    category: "Tissue IHC/ISH",
    subtypes: ["TNBC"],
    prevalence: "~35% to 40% CPS >= 10",
    matchedTherapies: ["Pembrolizumab + chemotherapy"],
    summary: "Combined Positive Score >= 10 unlocks first-line immunotherapy in metastatic triple-negative breast cancer.",
  },
  {
    id: "pik3ca",
    marker: "PIK3CA",
    category: "Somatic NGS / ctDNA",
    subtypes: ["HR+ / HER2-"],
    prevalence: "30% to 40%",
    matchedTherapies: ["Inavolisib triplet", "Alpelisib", "Capivasertib"],
    summary: "Key driver of endocrine resistance. Testing at metastatic diagnosis directly guides first-line INAVO120 eligibility.",
  },
  {
    id: "akt1-pten",
    marker: "AKT1 / PTEN",
    category: "Somatic NGS / ctDNA",
    subtypes: ["HR+ / HER2-"],
    prevalence: "~10% to 15%",
    matchedTherapies: ["Capivasertib (Truqap) + fulvestrant"],
    summary: "Downstream PI3K-pathway alterations sensitizing tumors to AKT inhibition.",
  },
  {
    id: "esr1",
    marker: "ESR1",
    category: "Somatic NGS / ctDNA",
    subtypes: ["HR+ / HER2-"],
    prevalence: "20% to 40% post-AI",
    matchedTherapies: ["Elacestrant", "Vepdegestrant (Veppanu)", "Camizestrant trials"],
    summary: "Frequently acquired during aromatase inhibitor exposure. Keeps estrogen receptor active without estrogen, requiring oral degraders.",
  },
  {
    id: "brca",
    marker: "BRCA1 / BRCA2",
    category: "Germline Genetic",
    subtypes: ["All Subtypes"],
    prevalence: "~5% to 10%",
    matchedTherapies: ["Olaparib", "Talazoparib", "Platinum chemotherapy"],
    summary: "Inherited DNA-repair deficiency enabling oral PARP inhibitors and informing family cancer-risk screening.",
  },
  {
    id: "palb2",
    marker: "PALB2",
    category: "Germline Genetic",
    subtypes: ["All Subtypes"],
    prevalence: "~1% to 2%",
    matchedTherapies: ["PARP inhibitor trials / select guideline use"],
    summary: "Strongly linked to homologous recombination deficiency; important for both trial matching and genetic counseling.",
  },
  {
    id: "erbb2-mut",
    marker: "ERBB2 Mutation",
    category: "Somatic NGS / ctDNA",
    subtypes: ["HR+ / HER2-", "Lobular"],
    prevalence: "~2% to 4%",
    matchedTherapies: ["Neratinib combinations", "Clinical trials"],
    summary: "Activating mutation distinct from HER2 amplification; more common in invasive lobular breast cancer.",
  },
  {
    id: "tmb-msi",
    marker: "TMB-High / MSI-H / dMMR",
    category: "Somatic NGS / ctDNA",
    subtypes: ["All Subtypes"],
    prevalence: "Rare (<5%)",
    matchedTherapies: ["Pembrolizumab (tumor-agnostic)"],
    summary: "Tumor-agnostic genomic signatures indicating high likelihood of benefit from immune checkpoint blockade.",
  },
  {
    id: "ctdna",
    marker: "ctDNA (MRD Tracking)",
    category: "Liquid Biopsy",
    subtypes: ["All Subtypes"],
    prevalence: "Varies by tumor shedding",
    matchedTherapies: ["STOP-HER2 style de-escalation trials", "Early resistance switch trials"],
    summary: "Detects microscopic circulating tumor DNA fragments in blood months before scans reveal growth or confirm molecular remission.",
  },
];

export const CURE_PATHWAYS: CurePathway[] = [
  {
    id: "exceptional-responders",
    title: "Treatment-Free Remission in Exceptional Responders",
    tag: "Proof of Concept",
    status: "approved",
    summary: "Challenging the rule that Stage 4 therapy must always continue indefinitely once complete remission is sustained for years.",
    evidencePoints: [
      "STOP-HER2 (SABCS, December 2026) showed 88.5% of HER2+ patients with 3+ years of disease control stayed progression-free 1 year after stopping anti-HER2 therapy.",
      "Undetectable ctDNA was 100% predictive of remaining disease-free at 1 year.",
      "European and US cooperative groups are now expanding ctDNA-guided de-escalation trials into HR+/HER2- disease.",
    ],
  },
  {
    id: "oligometastatic",
    title: "Oligometastatic Disease & Local Ablation",
    tag: "Nuanced Evidence",
    status: "caution",
    summary: "Limited metastatic burden (1 to 4 spots) remains biologically distinct for some patients, but randomized trials clarified its limits.",
    evidencePoints: [
      "NRG-BR002 showed routine upfront SBRT/surgery added to systemic therapy did not improve overall PFS or OS.",
      "Systemic therapy remains the primary driver of survival against microscopic un-imaged spread.",
      "SBRT excels for local control, painful lesions, oligoprogression (1 to 2 resistant spots), and future CTC/ctDNA-selected trials.",
    ],
  },
  {
    id: "mrd-ctdna",
    title: "MRD Surveillance & Adaptive Switching",
    tag: "Precision Timing",
    status: "trial",
    summary: "Catching evolutionary escape mutations in blood before tumors physically regrow on CT or PET-CT scans.",
    evidencePoints: [
      "Serial liquid biopsies spot emergent ESR1, PIK3CA, or HER2 mutations months earlier than imaging.",
      "Enables switching endocrine backbones at molecular progression (e.g., SERENA-6 concept).",
      "Provides objective safety gates for treatment holidays and reduced dosing.",
    ],
  },
  {
    id: "dormancy",
    title: "Disrupting Tumor Dormancy & Niches",
    tag: "Core Bottleneck",
    status: "research",
    summary: "Eradicating sleeping disseminated tumor cells (DTCs) that hide inside protective bone marrow and lung niches.",
    evidencePoints: [
      "Dormant cells arrest in G0 and survive standard chemotherapy that targets rapidly dividing cells.",
      "Three active strategies: wake-and-kill, perpetual dormancy lock, and kill-while-dormant via autophagy/metabolic blockade.",
      "Targeting tumor microenvironment inflammation aims to prevent late reawakening.",
    ],
  },
  {
    id: "immune-memory",
    title: "Durable Immune Memory (Vaccines, TILs, CAR-T)",
    tag: "Eradication Frontier",
    status: "research",
    summary: "Training the immune system to recognize and eliminate residual subclones across every organ compartment permanently.",
    evidencePoints: [
      "Bria-IMT (Phase III BRIA-ABC) and personalized mRNA neoantigen vaccines target multi-subtype immune activation.",
      "Autologous TIL therapy has produced rare deep complete regressions in heavily pretreated patients.",
      "Armored CAR-T and TCR-T platforms aim to overcome dense tumor stroma and antigen heterogeneity.",
    ],
  },
];

export const BIOLOGY_BARRIERS: BiologyBarrier[] = [
  {
    id: "barrier-dormancy",
    title: "Tumor Dormancy (DTCs)",
    mechanism: "Microscopic disseminated tumor cells enter G0 hibernation in bone marrow, lungs, or liver niches.",
    whyItMatters: "Conventional chemotherapy and radiation mainly kill dividing cells, leaving dormant cells untouched to reawaken years later.",
    activeCounters: "Dormancy-specific autophagy/metabolic inhibitors, anti-reawakening microenvironmental drugs, and immune surveillance vaccines.",
  },
  {
    id: "heterogeneity",
    title: "Tumor Heterogeneity",
    mechanism: "Primary and metastatic lesions diverge genetically; individual metastases harbor multiple competing subclones.",
    whyItMatters: "A drug wiping out 99% of cells often leaves a pre-existing resistant 1% subclone that repopulates the tumor.",
    activeCounters: "Bystander-effect ADCs, bispecific ADCs, serial liquid biopsies, and fresh metastatic re-biopsies.",
  },
  {
    id: "resistance",
    title: "Acquired Drug Resistance",
    mechanism: "ESR1 ligand-binding mutations, PIK3CA/AKT1/PTEN bypass activation, drug efflux pumps, and stem-like phenotypes.",
    whyItMatters: "Cancer adapts continuously under drug pressure, forcing sequential therapy switches.",
    activeCounters: "First-line triplets (INAVO120), oral SERDs/PROTACs (vepdegestrant, elacestrant), and adaptive ctDNA-guided switching.",
  },
  {
    id: "tme",
    title: "Immunosuppressive Microenvironment",
    mechanism: "Cancer-associated fibroblasts, dense matrix, Tregs, and MDSCs physically and chemically disarm T cells.",
    whyItMatters: "Many breast cancers (especially HR+) are immunologically cold and resist standard checkpoint inhibitors.",
    activeCounters: "ADC + immunotherapy priming, bispecific T-cell engagers, therapeutic vaccines, and armored CAR-T/TILs.",
  },
  {
    id: "bbb",
    title: "Blood-Brain Barrier (BBB)",
    mechanism: "Tight endothelial junctions restrict large-molecule antibodies and chemotherapies from entering CNS deposits.",
    whyItMatters: "Brain metastases occur frequently in HER2+ and TNBC and require specialized penetration strategies.",
    activeCounters: "CNS-active small molecules (tucatinib), intracranial-active ADCs (T-DXd), SRS radiosurgery, and intraventricular cell therapy trials.",
  },
];

export const SIDE_EFFECT_GUIDES: SideEffectGuide[] = [
  {
    id: "adcs",
    drugClass: "ADCs (T-DXd, Dato-DXd, Sacituzumab)",
    commonEffects: ["Nausea and fatigue", "Stomatitis / mouth sores (especially Dato-DXd)", "Hair thinning", "Low blood counts"],
    urgentSigns: ["New or worsening cough", "Shortness of breath", "Fever (possible ILD / pneumonitis)", "Severe persistent diarrhea"],
    monitoringStrategy: "Immediate reporting of lung symptoms, baseline & periodic chest CT vigilance, proactive antiemetics, and dexamethasone mouthwash prophylaxis.",
  },
  {
    id: "cdk46",
    drugClass: "CDK4/6 Inhibitors (Ribociclib, Abemaciclib, Palbociclib)",
    commonEffects: ["Low white blood cells (neutropenia)", "Fatigue", "Diarrhea (more common with abemaciclib)", "Mild hair thinning"],
    urgentSigns: ["Fever >= 38.0 C / 100.4 F (febrile neutropenia)", "Yellowing of skin/eyes", "Severe dehydration or fainting"],
    monitoringStrategy: "Scheduled CBC and liver panel bloodwork, ECG monitoring (ribociclib), and timely dose reductions (which generally maintain efficacy while restoring quality of life).",
  },
  {
    id: "pi3k-akt",
    drugClass: "PI3K / AKT Inhibitors (Inavolisib, Alpelisib, Capivasertib)",
    commonEffects: ["Elevated blood sugar (hyperglycemia)", "Skin rash", "Diarrhea", "Mouth sores"],
    urgentSigns: ["Excessive thirst or urination", "Confusion or fruity breath", "Severe blistering rash"],
    monitoringStrategy: "Baseline HbA1c and fasting glucose monitoring, early metformin or dietary support, and prophylactic antihistamines when prescribed.",
  },
  {
    id: "io",
    drugClass: "Immunotherapy (Pembrolizumab)",
    commonEffects: ["Fatigue", "Mild rash or itching", "Thyroid hormone shifts"],
    urgentSigns: ["Persistent severe diarrhea (colitis)", "Shortness of breath (pneumonitis)", "Severe headache or vision changes", "Extreme weakness"],
    monitoringStrategy: "Routine thyroid, liver, kidney, and adrenal lab panels; early steroid intervention resolves most immune-related adverse events if caught promptly.",
  },
  {
    id: "endocrine",
    drugClass: "Endocrine Therapy, Oral SERDs & PROTACs",
    commonEffects: ["Hot flashes", "Joint/muscle stiffness", "Bone density loss", "Sleep or mood shifts", "Vaginal dryness"],
    urgentSigns: ["Sudden unilateral leg swelling or chest pain (blood clot)", "New focal bone pain or fracture risk"],
    monitoringStrategy: "Regular movement/resistance exercise, bone-health protection, non-hormonal symptom medications, and sexual health support.",
  },
  {
    id: "her2-tki",
    drugClass: "HER2 Antibodies & TKIs (Trastuzumab, Pertuzumab, Tucatinib)",
    commonEffects: ["Diarrhea (more notable with tucatinib/neratinib)", "Fatigue", "Hand-foot syndrome (with capecitabine)"],
    urgentSigns: ["New shortness of breath or ankle swelling (rare heart function drop)", "Uncontrolled diarrhea with dehydration"],
    monitoringStrategy: "Periodic echocardiogram or MUGA scans (LVEF cardiac check) every 3 to 6 months, plus early anti-diarrheal prophylaxis.",
  },
  {
    id: "parp",
    drugClass: "PARP Inhibitors (Olaparib, Talazoparib)",
    commonEffects: ["Fatigue", "Low red blood cells (anemia)", "Low white blood cells or platelets", "Mild nausea"],
    urgentSigns: ["Extreme pallor, dizziness, or unusual bruising/bleeding", "Persistent fevers or unexplained blood-count drops (rare MDS/AML risk)"],
    monitoringStrategy: "Monthly CBC bloodwork initially, dose holds or reductions for anemia, and prompt evaluation of persistent cytopenias.",
  },
];

export const CONSULTATION_CHECKLIST: ChecklistItem[] = [
  { id: "c1", category: "Biomarkers & Pathology", text: "Confirm a fresh metastatic biopsy was tested for ER, PR, HER2 (including low & ultralow), and PD-L1.", why: "Up to 20% to 40% of metastatic tumors switch receptor expression compared to the primary tumor." },
  { id: "c2", category: "Biomarkers & Pathology", text: "Complete somatic NGS testing (tissue and/or ctDNA) covering PIK3CA, AKT1, PTEN, ESR1, ERBB2, TMB, and MSI-H.", why: "Unlocks targeted drugs like inavolisib, capivasertib, elacestrant, and vepdegestrant." },
  { id: "c3", category: "Biomarkers & Pathology", text: "Complete germline genetic testing (blood or saliva) for BRCA1, BRCA2, PALB2, and related genes.", why: "Determines eligibility for oral PARP inhibitors and informs family screening." },
  { id: "c4", category: "Treatment Strategy", text: "Clarify the primary goal of this treatment line (rapid shrinkage, long-term control, symptom relief, or deep remission).", why: "Aligns toxicity tolerance and imaging cadence with what matters most to you." },
  { id: "c5", category: "Treatment Strategy", text: "Map out the next 2 to 3 lines of therapy kept in reserve if the current regimen stops working.", why: "Reduces anxiety and protects future sequencing options." },
  { id: "c6", category: "Treatment Strategy", text: "If only 1 to 2 spots are growing (oligoprogression), ask whether targeted SBRT can extend your current drug.", why: "Focal ablation of resistant clones can preserve effective systemic therapy." },
  { id: "c7", category: "Clinical Trials", text: "Ask about recruiting clinical trials matching your subtype and biomarkers before starting the next line.", why: "Next-gen ADCs, SERDs, vaccines, and TILs are often available earliest in trials." },
  { id: "c8", category: "Clinical Trials", text: "Consider a second opinion from a dedicated metastatic breast cancer specialist at an academic center.", why: "Confirms pathology accuracy and widens access to specialist trials." },
  { id: "c9", category: "Monitoring & Safety", text: "Review warning signs for your specific drug class (e.g., cough/ILD on T-DXd, blood sugar on PI3K/AKT inhibitors).", why: "Early detection prevents serious complications and keeps treatment safer." },
  { id: "c10", category: "Monitoring & Safety", text: "Ask whether serial liquid biopsies (ctDNA) are appropriate to track resistance or remission depth.", why: "Blood-based surveillance can catch molecular shifts earlier than scans." },
  { id: "c11", category: "Supportive Care", text: "Discuss bone-modifying agents (zoledronic acid or denosumab) and dental clearance if bone mets or endocrine therapy apply.", why: "Prevents fractures and spinal cord compression." },
  { id: "c12", category: "Supportive Care", text: "Integrate early supportive/palliative care, safe exercise guidance, and supplement interaction screening.", why: "Improves daily energy, mood, and treatment tolerance." },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  { term: "ADC (Antibody-Drug Conjugate)", category: "Therapy", definition: "A targeted therapy combining a monoclonal antibody with a potent chemotherapy payload connected by a chemical linker. Acts like guided delivery to cancer cells." },
  { term: "Bystander Effect", category: "Biology", definition: "The ability of certain ADC payloads (such as T-DXd) to diffuse into neighboring tumor cells even if those cells express low levels of the target receptor." },
  { term: "ctDNA (Circulating Tumor DNA)", category: "Diagnostics", definition: "Tiny fragments of DNA shed by tumor cells into the bloodstream, measurable via liquid biopsy to detect mutations or minimal residual disease." },
  { term: "De Novo Stage 4", category: "Staging", definition: "Breast cancer that is already metastatic at the very first diagnosis, rather than recurring after earlier treatment." },
  { term: "Dormant Disseminated Tumor Cells (DTCs)", category: "Biology", definition: "Microscopic cancer cells resting in distant organs (like bone marrow) in a non-dividing state, able to evade standard chemotherapy for years." },
  { term: "ESR1 Mutation", category: "Genomics", definition: "A genetic change in the estrogen receptor that often develops after aromatase inhibitor therapy, allowing the receptor to stay turned on without estrogen." },
  { term: "Functional Cure", category: "Outcomes", definition: "Long-term absence of active disease (often off or on minimal therapy) allowing a normal lifespan, even if medicine cannot prove every dormant cell is gone." },
  { term: "HER2-Low & HER2-Ultralow", category: "Subtypes", definition: "Low levels of HER2 protein (IHC 1+, IHC 2+/ISH-, or IHC 0 with faint/focal staining) that are not classically HER2-positive but still respond to T-DXd." },
  { term: "ILD (Interstitial Lung Disease)", category: "Safety", definition: "Inflammation or scarring of lung tissue (pneumonitis). A serious, monitorable risk of certain ADCs like T-DXd and Dato-DXd requiring prompt reporting of new cough or shortness of breath." },
  { term: "Liquid Biopsy", category: "Diagnostics", definition: "A blood test analyzing circulating tumor DNA (ctDNA) or circulating tumor cells (CTCs) across the body without requiring an invasive needle biopsy." },
  { term: "MRD (Minimal Residual Disease)", category: "Diagnostics", definition: "Microscopic cancer cells remaining after treatment that are too small to appear on CT, PET-CT, or MRI scans." },
  { term: "NED (No Evidence of Disease)", category: "Outcomes", definition: "Scans (and sometimes molecular tests) show no detectable signs of active cancer. Distinct from guaranteed permanent eradication, though often long-lasting." },
  { term: "Oligometastatic Disease", category: "Staging", definition: "A limited burden of metastatic spread, commonly defined as 1 to 4 or 5 lesions across 1 to 2 organs." },
  { term: "Oligoprogression", category: "Clinical Management", definition: "A scenario where systemic therapy controls almost all cancer sites, but 1 or 2 resistant spots begin growing." },
  { term: "OS (Overall Survival)", category: "Trial Endpoints", definition: "The length of time patients remain alive from randomization or start of treatment in a clinical trial." },
  { term: "PFS (Progression-Free Survival)", category: "Trial Endpoints", definition: "The length of time a patient lives with cancer without the disease growing or spreading further." },
  { term: "PROTAC", category: "Therapy", definition: "Proteolysis Targeting Chimera. A drug class (such as vepdegestrant) that recruits the cell's natural disposal system to completely destroy a target protein like the estrogen receptor." },
  { term: "SBRT / SABR", category: "Radiation", definition: "Stereotactic Body Radiation Therapy. Highly focused, high-dose radiation delivered in a few sessions to precisely ablate targeted metastases." },
  { term: "SERD", category: "Therapy", definition: "Selective Estrogen Receptor Degrader. Binds to and breaks down estrogen receptors (e.g., fulvestrant, elacestrant, camizestrant)." },
  { term: "TILs (Tumor-Infiltrating Lymphocytes)", category: "Immunotherapy", definition: "Immune T cells found inside a tumor that can be extracted, grown into billions in a lab, and re-infused to attack the cancer." },
];

export const GLOBAL_RESOURCES: ResourceLink[] = [
  { name: "ClinicalTrials.gov", category: "Trial Registry", region: "Global / US", url: "https://clinicaltrials.gov/", description: "Primary searchable database of recruiting Stage 4 breast cancer trials worldwide." },
  { name: "EU Clinical Trials Register (CTIS)", category: "Trial Registry", region: "Europe", url: "https://euclinicaltrials.eu/", description: "Official European clinical trial information system including de-escalation and ctDNA protocols." },
  { name: "NCCN Guidelines", category: "Clinical Guidelines", region: "US / Global", url: "https://www.nccn.org/", description: "Continuously updated consensus standards for testing, sequencing, and supportive care." },
  { name: "ESMO Living Guidelines", category: "Clinical Guidelines", region: "Europe / Global", url: "https://www.esmo.org/", description: "Evidence-based European recommendations for metastatic breast cancer management." },
  { name: "ASCO Guidelines", category: "Clinical Guidelines", region: "US / Global", url: "https://www.asco.org/", description: "American Society of Clinical Oncology guidance on biomarkers, systemic therapy, and CNS mets." },
  { name: "Metastatic Breast Cancer Alliance", category: "Research & Advocacy", region: "US / Global", url: "https://www.mbcalliance.org/", description: "Coalition uniting researchers, clinicians, and advocates focused solely on Stage 4 disease." },
  { name: "METAvivor", category: "Research Funding", region: "US", url: "https://metavivor.org/", description: "Non-profit focused exclusively on Stage 4 metastatic breast cancer research, dedicating 90% of individual donations to MBC research grants (effective Jan 2025)." },
  { name: "Breastcancer.org", category: "Patient Education", region: "Global", url: "https://www.breastcancer.org/", description: "Clear, clinician-reviewed guides to FDA approvals, pathology reports, and side effects." },
  { name: "PubMed / NCBI", category: "Primary Literature", region: "Global", url: "https://pubmed.ncbi.nlm.nih.gov/", description: "Peer-reviewed publications for STOP-HER2, DESTINY-Breast09, INAVO120, VERITAC-2, and NRG-BR002." },
  { name: "BreastCancerTrials.org", category: "Trial Matching", region: "US", url: "https://www.breastcancertrials.org/", description: "Non-profit breast-cancer-only trial matching platform tailored to exact subtype and biomarkers." },
  { name: "Living Beyond Breast Cancer (LBBC)", category: "Patient Support", region: "US / Global", url: "https://www.lbbc.org/", description: "Dedicated metastatic breast cancer conferences, peer support, and practical guides." },
  { name: "SHARE Cancer Support", category: "Patient Support", region: "US / Global", url: "https://www.sharecancersupport.org/", description: "Free metastatic breast cancer support groups, helplines, and educational webinars." },
];

export const METASTATIC_SITES: MetastaticSiteInfo[] = [
  {
    id: "bone",
    name: "Bone",
    frequency: "Most common (~65% to 75% of MBC)",
    overview: "Frequent across all subtypes, especially HR+/HER2-. Often behaves more indolently than visceral spread and is managed with systemic therapy plus bone-modifying agents.",
    preferredImaging: "CT chest/abdomen/pelvis + bone scan, or FDG-PET/CT. MRI spine if neurologic symptoms arise.",
    imagingCaveat: "Bone flare phenomenon: healing bone lesions can look temporarily brighter on bone scans or sclerotic on CT after effective treatment. Do not confuse healing with progression.",
    redFlags: ["New focal severe back or neck pain", "Leg weakness, numbness, or loss of bowel/bladder control (spinal cord compression emergency)", "Nausea, confusion, or extreme thirst (hypercalcemia)"],
    management: ["Zoledronic acid or denosumab (complete dental checkup first)", "Focused radiation (including SBRT) for pain or mechanical stability", "Orthopedic consultation if impending weight-bearing fracture"],
  },
  {
    id: "liver",
    name: "Liver",
    frequency: "Common (~30% to 40% of MBC)",
    overview: "More common in HER2+ and aggressive HR+/TNBC tumors. Usually asymptomatic early on, detected via routine scans or rising liver enzymes.",
    preferredImaging: "Contrast CT abdomen or liver MRI (preferred for small indeterminate lesions).",
    imagingCaveat: "Some chemotherapies cause fatty liver changes that mimic or mask small lesions on CT; MRI resolves ambiguity.",
    redFlags: ["Yellowing of skin or eyes (jaundice)", "Persistent right-upper abdominal pain or swelling", "Rapidly worsening bilirubin or AST/ALT (potential visceral crisis)"],
    management: ["Prioritize fast-acting systemic therapy if visceral crisis threatens organ function", "Dose adjustments for drugs cleared by the liver", "SBRT or interventional ablation considered selectively for oligoprogression"],
  },
  {
    id: "lung",
    name: "Lung & Pleura",
    frequency: "Common (~30% of MBC)",
    overview: "Can present as small pulmonary nodules or pleural effusion (fluid around the lung). Often responds well to systemic therapy.",
    preferredImaging: "Chest CT with contrast.",
    imagingCaveat: "Drug-induced pneumonitis/ILD (especially from T-DXd or immunotherapy) can resemble infection or progression on CT and must be evaluated promptly.",
    redFlags: ["New or worsening shortness of breath", "Persistent dry cough or chest discomfort", "Coughing up blood or new fever"],
    management: ["Thoracentesis or indwelling pleural catheter if symptomatic fluid builds up", "Careful distinction between tumor progression, infection, and ILD", "Systemic therapy remains the cornerstone"],
  },
  {
    id: "brain",
    name: "Brain & Leptomeningeal (LMD)",
    frequency: "Higher in HER2+ & TNBC",
    overview: "Parenchymal brain metastases and rarer leptomeningeal disease (spread along CSF membranes) require specialized multidisciplinary care balancing tumor control and cognition.",
    preferredImaging: "Contrast-enhanced Brain MRI (gold standard). Spine MRI and CSF cytology if LMD is suspected.",
    imagingCaveat: "Standard CT scans miss small brain deposits. Radiation necrosis after SRS can temporarily mimic tumor growth on MRI.",
    redFlags: ["New persistent or worsening morning headache", "Weakness, dizziness, balance loss, or speech changes", "Seizure, vision changes, or unexplained nausea/vomiting"],
    management: ["Stereotactic radiosurgery (SRS) preferred over whole-brain radiation when feasible", "CNS-penetrant drugs: tucatinib combinations and T-DXd in HER2+ disease", "Dedicated clinical trials for parenchymal and LMD disease"],
  },
  {
    id: "special",
    name: "De Novo & Special Histologies",
    frequency: "ILC ~10% to 15%, De Novo ~6% to 10%",
    overview: "Invasive lobular carcinoma (ILC), inflammatory breast cancer (IBC), and male Stage 4 breast cancer carry distinct spread patterns and imaging nuances.",
    preferredImaging: "Lobular tumors often hide from standard FDG-PET; contrast CT, MRI, or FES-PET (for ER+) may provide better visibility.",
    imagingCaveat: "ILC spreads to unusual sites such as the GI tract, peritoneum, ovaries, and orbital tissue. Routine breast surgery in de novo Stage 4 did not extend OS in ECOG-ACRIN E2108.",
    redFlags: ["Early satiety, bloating, or bowel habit changes in ILC", "Rapidly spreading breast redness/swelling in IBC"],
    management: ["Tailor imaging specifically to lobular histology", "Confirm fresh receptor testing and ERBB2/CDH1 genomic profiling", "Focus on systemic control first before considering local breast surgery"],
  },
];

export const RECIST_TERMS: RecistTerm[] = [
  { code: "CR / NED", name: "Complete Response / No Evidence of Disease", meaning: "All measurable lesions have disappeared on current scans. Does not guarantee zero dormant cells, but indicates an excellent deep response." },
  { code: "PR", name: "Partial Response", meaning: "Sum of target tumor diameters has shrunk by at least 30% compared to baseline." },
  { code: "SD", name: "Stable Disease", meaning: "Tumors have neither shrunk enough for PR nor grown enough for PD. Staying stable for years is a major clinical win." },
  { code: "PD", name: "Progressive Disease", meaning: "Target lesions grew by >=20% (and at least 5 mm) or a new lesion appeared. Triggers discussion of switching or focal SBRT (if oligoprogression)." },
  { code: "CA 15-3 / 27-29", name: "Blood Tumor Markers", meaning: "Useful trend clues in some patients, but unreliable alone because inflammation, liver shifts, or tumor die-off can cause temporary spikes." },
];

export const MYTHS_VS_FACTS: MythFact[] = [
  {
    id: "sugar",
    myth: "Does eating sugar directly feed and accelerate breast cancer?",
    reality: "No single food cures or selectively starves Stage 4 breast cancer.",
    detail: "Every healthy cell in your body runs on glucose. Extreme restrictive diets can cause muscle loss, fatigue, and lower tolerance for treatment. Balanced nutrition with adequate protein, fiber, and steady energy is far better supported by oncology evidence.",
  },
  {
    id: "palliative",
    myth: "Does palliative care mean giving up on treatment or entering hospice?",
    reality: "No. Palliative (supportive) care is symptom and quality-of-life care given alongside active treatment.",
    detail: "Hospice is end-of-life care when life-prolonging therapy stops. Early palliative care helps manage pain, nausea, sleep, and anxiety from day one and has been shown in oncology trials to improve both quality of life and sometimes survival.",
  },
  {
    id: "surgery",
    myth: "Should the breast tumor always be surgically removed in de novo Stage 4?",
    reality: "Not routinely. Systemic therapy controls cancer throughout the body first.",
    detail: "The randomized Phase III ECOG-ACRIN E2108 trial showed that early surgical removal of the primary breast tumor did not improve overall survival (54.9 vs. 53.1 months, p=0.63). Surgery is still considered selectively for bleeding/pain control or unique cases.",
  },
  {
    id: "placebo",
    myth: "Do Stage 4 clinical trials leave patients untreated with just a placebo?",
    reality: "No. Denying active standard therapy in Stage 4 trials is unethical.",
    detail: "Oncology trials compare a new drug against the best current standard of care, or add the new drug on top of standard therapy vs. standard therapy plus placebo. You are always offered proven baseline treatment.",
  },
  {
    id: "stats",
    myth: "Do published median survival statistics predict how long an individual will live?",
    reality: "No. Medians are historical midpoints, not personal expiration dates.",
    detail: "Many survival numbers reflect patients treated 5 to 10 years ago before T-DXd, oral PROTACs, inavolisib, and immunotherapy. Individual trajectories depend heavily on subtype, genomics, organ burden, and treatment response.",
  },
];

export const TRIAL_PHASES: TrialPhaseInfo[] = [
  {
    phase: "Phase I",
    goal: "Safety, dosing & early signals",
    summary: "Small studies finding the safest effective dose. Modern Phase I trials often enroll biomarker-selected expansion cohorts with strong preliminary responses.",
    example: "Armored CAR-T, novel bispecific ADCs, early mRNA vaccines",
  },
  {
    phase: "Phase II",
    goal: "Efficacy in a defined subtype",
    summary: "Tests how well a treatment shrinks or controls disease in a specific group (e.g., HER2+ exceptional responders or ESR1-mutated HR+).",
    example: "STOP-HER2 treatment cessation trial",
  },
  {
    phase: "Phase III",
    goal: "Compare against standard of care",
    summary: "Large randomized trials proving whether a new approach beats the existing standard to support FDA/EMA regulatory approval.",
    example: "DESTINY-Breast09, INAVO120, VERITAC-2, KEYNOTE-355",
  },
  {
    phase: "Expanded Access",
    goal: "Compassionate pre-approval use",
    summary: "Pathway allowing physicians to request an investigational drug outside a trial for patients with serious disease who have exhausted approved options.",
    example: "FDA Expanded Access / EU compassionate use programs",
  },
];

export const FRONTIER_PAPERS: FrontierPaper[] = [
  {
    id: "demichele-2025-clever",
    number: 1,
    pillar: "Dormancy & Protective Niches",
    title: "Targeting dormant tumor cells to prevent recurrent breast cancer: a randomized phase 2 trial",
    authors: "Angela DeMichele, Lewis A. Chodosh, et al.",
    journal: "Nature Medicine",
    year: 2025,
    pmid: "40897974",
    doi: "10.1038/s41591-025-03877-3",
    finding: "In the randomized Phase 2 CLEVER trial, breast cancer survivors with bone marrow DTCs received repurposed dormancy-targeting agents (hydroxychloroquine and/or everolimus), safely clearing dormant bone marrow cells in a high proportion of patients and linking DTC clearance to improved recurrence-free survival.",
    whyItMatters: "First randomized clinical proof-of-concept that dormant minimal residual disease can be detected and cleared before awakening into drug-resistant Stage 4 metastasis.",
    stage: "Phase 2 Clinical Trial",
  },
  {
    id: "chia-2025-viral-dormancy",
    number: 2,
    pillar: "Dormancy & Protective Niches",
    title: "Respiratory viral infections awaken metastatic breast cancer cells in lungs",
    authors: "Shi B. Chia, Julio A. Aguirre-Ghiso, Mercedes Rincon, James DeGregori, et al.",
    journal: "Nature",
    year: 2025,
    pmid: "40739350",
    doi: "10.1038/s41586-025-09332-0",
    finding: "Influenza and SARS-CoV-2 infections trigger pulmonary IL-6 surges that awaken dormant lung DTCs, while recruited CD4+ T cells blunt cytotoxic CD8+ clearance.",
    whyItMatters: "Identifies concrete, preventable inflammatory triggers (pointing toward targeted vaccination or short-course IL-6 blockade during severe respiratory infections) to keep dormant lung seeds asleep.",
    stage: "Preclinical / Translational",
  },
  {
    id: "goddard-2024-dtc-scarcity",
    number: 3,
    pillar: "Dormancy & Protective Niches",
    title: "Immune evasion of dormant disseminated tumor cells is due to their scarcity and can be overcome by T cell immunotherapies",
    authors: "Erica T. Goddard, Cyrus M. Ghajar, et al.",
    journal: "Cancer Cell",
    year: 2024,
    pmid: "38194912",
    doi: "10.1016/j.ccell.2023.12.011",
    finding: "Dormant breast cancer DTCs evade natural immunity mainly due to extreme spatial scarcity rather than invisibility; boosting tumor-specific T cells via vaccines, TCR-T, or HER2 CAR-T eliminates both dormant and dividing DTCs.",
    whyItMatters: "Reframes dormancy immune evasion as a solvable spatial numbers problem addressable with cellular immunotherapy during minimal residual disease windows.",
    stage: "Preclinical / Translational",
  },
  {
    id: "dimartino-2022-collagen-niche",
    number: 4,
    pillar: "Dormancy & Protective Niches",
    title: "A tumor-derived type III collagen-rich ECM niche regulates tumor cell dormancy",
    authors: "Julie S. Di Martino, Julio A. Aguirre-Ghiso, Jose Javier Bravo-Cordero, et al.",
    journal: "Nature Cancer",
    year: 2022,
    pmid: "35121989",
    doi: "10.1038/s43018-021-00291-9",
    finding: "Dormant cells build a type III collagen matrix engaging DDR1/STAT1 signaling to stay quiescent; breaking this matrix triggers metastatic proliferation.",
    whyItMatters: "Offers a blueprint for locking residual cells in permanent dormancy and detecting early niche breakdown.",
    stage: "Preclinical / Translational",
  },
  {
    id: "carlson-2019-perivascular-niche",
    number: 5,
    pillar: "Dormancy & Protective Niches",
    title: "Targeting the perivascular niche sensitizes disseminated tumour cells to chemotherapy",
    authors: "Patrick Carlson, Cyrus M. Ghajar, et al.",
    journal: "Nature Cell Biology",
    year: 2019,
    pmid: "30664790",
    doi: "10.1038/s41556-018-0267-0",
    finding: "Bone marrow blood-vessel cells actively shield dormant DTCs from chemotherapy via integrin adhesion (vWF/VCAM-1); blocking these integrins sensitizes DTCs to chemotherapy without waking them up.",
    whyItMatters: "Shows dormant cells can be eradicated safely without risking proliferation first.",
    stage: "Preclinical / Translational",
  },
  {
    id: "albrengues-2018-nets",
    number: 6,
    pillar: "Dormancy & Protective Niches",
    title: "Neutrophil extracellular traps produced during inflammation awaken dormant cancer cells in mice",
    authors: "Jean Albrengues, Mikala Egeblad, et al.",
    journal: "Science",
    year: 2018,
    pmid: "30262472",
    doi: "10.1126/science.aao4227",
    finding: "Sustained lung inflammation triggers neutrophil extracellular traps (NETs) whose proteases cleave laminin, exposing a hidden epitope that awakens dormant cells via integrin alpha3beta1.",
    whyItMatters: "Antibodies masking NET-remodeled laminin prevented awakening in models, demonstrating a pharmacologic strategy against inflammation-driven relapse.",
    stage: "Preclinical / Translational",
  },
  {
    id: "zacharakis-2022-til",
    number: 7,
    pillar: "Immunotherapy, Cell Therapy & Vaccines",
    title: "Breast Cancers Are Immunogenic: Immunologic Analyses and a Phase II Pilot Clinical Trial Using Mutation-Reactive Autologous Lymphocytes",
    authors: "Nikolaos Zacharakis, Steven A. Rosenberg, et al.",
    journal: "Journal of Clinical Oncology",
    year: 2022,
    pmid: "35104158",
    doi: "10.1200/JCO.21.02170",
    finding: "Following a complete durable regression in chemorefractory HR+ MBC using neoantigen-reactive TILs, 67% (28/42) of heavily pretreated MBC patients showed spontaneous T-cell reactivity to tumor mutations, and 3 of 6 treated patients achieved objective tumor shrinkage.",
    whyItMatters: "Proves common HR+ metastatic breast cancers are immunologically recognizable and can undergo complete regression with personalized cellular therapy.",
    stage: "Phase 2 Clinical Trial",
  },
  {
    id: "disis-2023-erbb2-vaccine",
    number: 8,
    pillar: "Immunotherapy, Cell Therapy & Vaccines",
    title: "Safety and Outcomes of a Plasmid DNA Vaccine Encoding the ERBB2 Intracellular Domain in Patients With Advanced-Stage ERBB2-Positive Breast Cancer",
    authors: "Mary L. (Nora) Disis, et al.",
    journal: "JAMA Oncology",
    year: 2023,
    pmid: "36326756",
    doi: "10.1001/jamaoncol.2022.5143",
    finding: "A well-tolerated ERBB2 plasmid DNA vaccine generated robust HER2-specific Th1 immune responses at 100 ug and 500 ug doses with encouraging long-term survival in advanced HER2+ breast cancer.",
    whyItMatters: "Trains lasting endogenous immune surveillance that persists even after passive infusions stop.",
    stage: "Phase 1 Clinical Trial",
  },
  {
    id: "zhang-2024-tnbc-vaccine",
    number: 9,
    pillar: "Immunotherapy, Cell Therapy & Vaccines",
    title: "Neoantigen DNA vaccines are safe, feasible, and induce neoantigen-specific immune responses in triple-negative breast cancer patients",
    authors: "Xiuli Zhang, William E. Gillanders, et al.",
    journal: "Genome Medicine",
    year: 2024,
    pmid: "39538331",
    doi: "10.1186/s13073-024-01388-3",
    finding: "Custom polyepitope neoantigen DNA vaccines induced neoantigen-specific T cells in 78% (14/18) of high-risk residual TNBC patients, with 87.5% recurrence-free survival at 36 months median follow-up.",
    whyItMatters: "Demonstrates scalable personalized vaccination capable of clearing micrometastases and priming T-cell attack in aggressive TNBC.",
    stage: "Phase 1 Clinical Trial",
  },
  {
    id: "priceman-2018-cns-cart",
    number: 10,
    pillar: "Immunotherapy, Cell Therapy & Vaccines",
    title: "Regional Delivery of Chimeric Antigen Receptor-Engineered T Cells Effectively Targets HER2+ Breast Cancer Metastasis to the Brain",
    authors: "Saul J. Priceman, Christine E. Brown, et al.",
    journal: "Clinical Cancer Research",
    year: 2018,
    pmid: "29061641",
    doi: "10.1158/1078-0432.CCR-17-2041",
    finding: "Delivering 4-1BB HER2 CAR-T cells directly into cerebrospinal fluid (intraventricularly) eradicated multifocal and leptomeningeal HER2+ brain metastases in models far better than IV delivery, launching human Phase 1 testing (NCT03696030).",
    whyItMatters: "Creates a direct curative-intent cellular strategy for lethal CNS and leptomeningeal sanctuary sites.",
    stage: "Preclinical / Translational",
  },
  {
    id: "reiss-2025-car-macrophage",
    number: 11,
    pillar: "Immunotherapy, Cell Therapy & Vaccines",
    title: "CAR-macrophage therapy for HER2-overexpressing advanced solid tumors: a phase 1 trial",
    authors: "Kim A. Reiss, Yara Abdou, Saar Gill, Michael Klichinsky, et al.",
    journal: "Nature Medicine",
    year: 2025,
    pmid: "39920391",
    doi: "10.1038/s41591-025-03495-z",
    finding: "First-in-human Phase 1 trial of anti-HER2 CAR-macrophages (CT-0508) met safety endpoints with no severe CRS or neurotoxicity, while biopsies confirmed tumor trafficking, microenvironment remodeling, and local CD8+ T-cell expansion.",
    whyItMatters: "Macrophages naturally infiltrate dense solid tumors where CAR-T cells stall, opening a new cell-therapy class to reprogram metastatic niches.",
    stage: "Phase 1 Clinical Trial",
  },
  {
    id: "palomeque-2025-er-lcor",
    number: 12,
    pillar: "Immunotherapy, Cell Therapy & Vaccines",
    title: "Estrogen receptor signaling drives immune evasion and immunotherapy resistance in HR+ breast cancer",
    authors: "Jose Angel Palomeque, Joan Albanell, Toni Celia-Terrassa, et al.",
    journal: "Journal of Clinical Investigation",
    year: 2026,
    pmid: "41289011",
    doi: "10.1172/JCI193153",
    finding: "ER-alpha makes HR+ breast cancer immunologically cold by sequestering LCOR and suppressing antigen presentation; disrupting the ER-LCOR interaction converts cold HR+ tumors into immune-hot, checkpoint-sensitive tumors.",
    whyItMatters: "Provides a specific molecular lever to unlock immunotherapy across the ~70% of metastatic breast cancers that are HR-positive.",
    stage: "Preclinical / Translational",
  },
  {
    id: "bidard-2025-serena6",
    number: 13,
    pillar: "Outpacing Resistance & Brain Barrier",
    title: "First-Line Camizestrant for Emerging ESR1-Mutated Advanced Breast Cancer (SERENA-6)",
    authors: "Francois-Clement Bidard, Nicholas C. Turner, et al.",
    journal: "New England Journal of Medicine",
    year: 2025,
    pmid: "40454637",
    doi: "10.1056/NEJMoa2502929",
    finding: "Switching to oral SERD camizestrant upon emergent blood ESR1 mutation before radiographic progression extended median PFS to 16.0 vs. 9.2 months (HR 0.44, P < 0.0001).",
    whyItMatters: "Proves real-time liquid-biopsy interception can outpace tumor evolution while resistant subclones are still small.",
    stage: "Phase 3 Clinical Trial",
  },
  {
    id: "bidard-2022-pada1",
    number: 14,
    pillar: "Outpacing Resistance & Brain Barrier",
    title: "Switch to fulvestrant and palbociclib versus no switch in advanced breast cancer with rising ESR1 mutation (PADA-1)",
    authors: "Francois-Clement Bidard, et al.",
    journal: "The Lancet Oncology",
    year: 2022,
    pmid: "36183733",
    doi: "10.1016/S1470-2045(22)00555-1",
    finding: "First randomized Phase 3 trial showing blood-guided early switching upon rising ESR1 mutations roughly doubled PFS (11.9 vs. 5.7 months).",
    whyItMatters: "Established the clinical blueprint for treating molecular progression rather than waiting for visible anatomical relapse.",
    stage: "Phase 3 Clinical Trial",
  },
  {
    id: "tolaney-2026-db09",
    number: 15,
    pillar: "Outpacing Resistance & Brain Barrier",
    title: "Trastuzumab Deruxtecan plus Pertuzumab for HER2-Positive Metastatic Breast Cancer (DESTINY-Breast09)",
    authors: "Sara M. Tolaney, Sibylle Loibl, et al.",
    journal: "New England Journal of Medicine",
    year: 2026,
    pmid: "41160818",
    doi: "10.1056/NEJMoa2508668",
    finding: "First-line T-DXd + pertuzumab delivered median PFS of 40.7 vs. 26.9 months over THP and nearly doubled complete responses (15.1% vs. 8.5%).",
    whyItMatters: "Expands the pool of exceptional complete responders eligible for ctDNA-monitored treatment-cessation protocols like STOP-HER2 (TBCRC 062, NCT05721248).",
    stage: "Phase 3 Clinical Trial",
  },
  {
    id: "campone-2025-veritac2",
    number: 16,
    pillar: "Outpacing Resistance & Brain Barrier",
    title: "Vepdegestrant, a PROTAC Estrogen Receptor Degrader, in Advanced Breast Cancer (VERITAC-2)",
    authors: "Mario Campone, Erika P. Hamilton, et al.",
    journal: "New England Journal of Medicine",
    year: 2025,
    pmid: "40454645",
    doi: "10.1056/NEJMoa2505725",
    finding: "First Phase 3 validation of an oral PROTAC protein degrader in breast cancer, extending median PFS in ESR1-mutated disease to 5.0 vs. 2.1 months over fulvestrant.",
    whyItMatters: "Opens catalytic protein degradation against resistance drivers and scaffolding proteins unreachable by conventional inhibitors.",
    stage: "Phase 3 Clinical Trial",
  },
  {
    id: "harbeck-2024-db12",
    number: 17,
    pillar: "Outpacing Resistance & Brain Barrier",
    title: "Trastuzumab deruxtecan in HER2-positive advanced breast cancer with or without brain metastases (DESTINY-Breast12)",
    authors: "Nadia Harbeck, Nancy U. Lin, et al.",
    journal: "Nature Medicine",
    year: 2024,
    pmid: "39271844",
    doi: "10.1038/s41591-024-03261-7",
    finding: "In 263 HER2+ MBC patients with brain metastases, T-DXd achieved a 12-month PFS rate of 61.6% and 12-month CNS PFS rate of 58.9% across both stable and active brain metastases.",
    whyItMatters: "Demonstrates durable intracranial control with modern ADC linker-payload chemistry in a historic sanctuary site.",
    stage: "Phase 3 Clinical Trial",
  },
  {
    id: "meng-2021-fus-bbb",
    number: 18,
    pillar: "Outpacing Resistance & Brain Barrier",
    title: "MR-guided focused ultrasound enhances delivery of trastuzumab to Her2-positive brain metastases",
    authors: "Ying Meng, Nir Lipsman, et al.",
    journal: "Science Translational Medicine",
    year: 2021,
    pmid: "34644145",
    doi: "10.1126/scitranslmed.abj4011",
    finding: "Noninvasive MR-guided focused ultrasound safely opened the blood-brain barrier in humans, boosting trastuzumab delivery into sonicated brain metastases by a mean 101% with tumor shrinkage.",
    whyItMatters: "Provides a platform-agnostic physical method to deliver ADCs, bispecifics, and immunotherapies reliably across the BBB.",
    stage: "Phase 1 Clinical Trial",
  },
  {
    id: "klughammer-2024-htan",
    number: 19,
    pillar: "Multi-Omics, Organoids, AI & Synthetic Lethality",
    title: "A multi-modal single-cell and spatial expression map of metastatic breast cancer biopsies across clinicopathological features",
    authors: "Johanna Klughammer, Daniel L. Abravanel, Aviv Regev, Nikhil Wagle, et al.",
    journal: "Nature Medicine",
    year: 2024,
    pmid: "39478111",
    doi: "10.1038/s41591-024-03215-z",
    finding: "HTAN atlas profiling 67 metastatic breast cancer biopsies across 9 organs with single-cell RNA-seq and four spatial technologies (Slide-seq, MERFISH, ExSeq, CODEX).",
    whyItMatters: "Maps organ-specific resistant niches and immune-evading neighborhoods to guide site-tailored combination therapies.",
    stage: "AI / Multi-Omics",
  },
  {
    id: "sachs-2018-organoids",
    number: 20,
    pillar: "Multi-Omics, Organoids, AI & Synthetic Lethality",
    title: "A Living Biobank of Breast Cancer Organoids Captures Disease Heterogeneity",
    authors: "Norman Sachs, Hans Clevers, et al.",
    journal: "Cell",
    year: 2018,
    pmid: "29224780",
    doi: "10.1016/j.cell.2017.11.010",
    finding: "Created a large living biobank of patient-derived breast cancer organoids preserving real tumor heterogeneity and predicting patient drug sensitivities.",
    whyItMatters: "Enables functional precision oncology, testing drug combinations on a patient's living cells before administration.",
    stage: "Preclinical / Translational",
  },
  {
    id: "wurth-2025-ctc-organoids",
    number: 21,
    pillar: "Multi-Omics, Organoids, AI & Synthetic Lethality",
    title: "Circulating tumor cell plasticity determines breast cancer therapy resistance via neuregulin 1/HER3 signaling",
    authors: "Roberto Wurth, Elisa Donato, Martin R. Sprick, Andreas Trumpp, et al.",
    journal: "Nature Cancer",
    year: 2025,
    pmid: "39753722",
    doi: "10.1038/s43018-024-00882-2",
    finding: "Grew long-term organoids directly from blood circulating tumor cells (CTCs), uncovering NRG1/HER3 plasticity and FGFR1 bypass signaling as key resistance drivers.",
    whyItMatters: "Enables longitudinal functional drug testing from blood draws without invasive biopsies and identifies concrete dual-pathway targets to block adaptive escape.",
    stage: "Preclinical / Translational",
  },
  {
    id: "sammut-2022-multiomic-ml",
    number: 22,
    pillar: "Multi-Omics, Organoids, AI & Synthetic Lethality",
    title: "Multi-omic machine learning predictor of breast cancer therapy response",
    authors: "Stephen-John Sammut, Carlos Caldas, et al.",
    journal: "Nature",
    year: 2022,
    pmid: "34875674",
    doi: "10.1038/s41586-021-04278-5",
    finding: "Integrative ML combining pathology, genomics, transcriptomics, and immune ecosystem context outperformed single biomarkers in predicting treatment response and resistance.",
    whyItMatters: "Moves precision oncology beyond single mutations to match combinations to the whole tumor ecosystem.",
    stage: "AI / Multi-Omics",
  },
  {
    id: "xu-2024-prov-gigapath",
    number: 23,
    pillar: "Multi-Omics, Organoids, AI & Synthetic Lethality",
    title: "A whole-slide foundation model for digital pathology from real-world data (Prov-GigaPath)",
    authors: "Hanwen Xu, Hoifung Poon, Sheng Wang, et al.",
    journal: "Nature",
    year: 2024,
    pmid: "38778098",
    doi: "10.1038/s41586-024-07441-w",
    finding: "Open-weight digital pathology foundation model pretrained on 1.3 billion image tiles across 171,000+ whole-slide images, predicting mutations and spatial tumor traits directly from standard H&E slides.",
    whyItMatters: "Democratizes rapid mutation and immune-phenotype stratification from routine biopsy slides worldwide.",
    stage: "AI / Multi-Omics",
  },
  {
    id: "fielden-2025-ddr-synthetic-lethality",
    number: 24,
    pillar: "Multi-Omics, Organoids, AI & Synthetic Lethality",
    title: "Comprehensive interrogation of synthetic lethality in the DNA damage response",
    authors: "John Fielden, Sebastian M. Siegner, Jacob E. Corn, Stephen P. Jackson, et al.",
    journal: "Nature",
    year: 2025,
    pmid: "40205037",
    doi: "10.1038/s41586-025-08815-4",
    finding: "Systematic combinatorial CRISPRi screens mapped thousands of backup DNA damage response (DDR) dependencies (released via SPIDRweb), uncovering new synthetic lethal pairs such as WDR48/USP1 and SMARCAL1/FANCM.",
    whyItMatters: "Provides a deep pipeline of next-generation synthetic lethal drug targets to destroy BRCA-deficient and PARP-resistant metastatic clones selectively.",
    stage: "Preclinical / Translational",
  },
];
