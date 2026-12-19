export type RoadmapPillarId =
  | "frontline-debulking"
  | "ctdna-interception"
  | "dormancy-clearance"
  | "brain-barrier"
  | "immune-activation"
  | "treatment-cessation";

export type TrialRecruitmentStatus =
  | "Recruiting"
  | "Active, not recruiting"
  | "Completed with results";

export interface RoadmapMilestone {
  id: RoadmapPillarId;
  stepNumber: number;
  title: string;
  shortTitle: string;
  plainSummary: string;
  solvedToday: string;
  stillBlocking: string;
  nextBreakthrough: string;
  relatedPaperIds: string[];
}

export interface CurativeTrialRecord {
  id: string;
  nctId: string;
  name: string;
  pillarId: RoadmapPillarId;
  pillarLabel: string;
  phase: string;
  subtype: string;
  status: TrialRecruitmentStatus;
  statusNote?: string;
  whatItTests: string;
  whoItMayFit: string;
}

export const ROADMAP_MILESTONES: RoadmapMilestone[] = [
  {
    id: "frontline-debulking",
    stepNumber: 1,
    title: "Deep Frontline Tumor Reduction",
    shortTitle: "Frontline Debulking",
    plainSummary:
      "Shrinking metastatic disease as deeply and gently as possible at the start so fewer resistant cancer cells ever survive to adapt.",
    solvedToday:
      "Next-generation ADCs (T-DXd + pertuzumab in DESTINY-Breast09, Dato-DXd in TROPION-Breast02) and precision triplets (inavolisib in INAVO120) are delivering multi-year control and doubling complete radiographic responses compared with older standards.",
    stillBlocking:
      "Even when scans look completely clear, tiny pockets of drug-tolerant or antigen-low cells can survive and drive later relapse, and managing cumulative toxicities like ILD or metabolic effects remains essential.",
    nextBreakthrough:
      "Bispecific and dual-payload ADCs paired with targeted small molecules designed to drive deep molecular remissions early.",
    relatedPaperIds: ["tolaney-2026-db09", "campone-2025-veritac2"],
  },
  {
    id: "ctdna-interception",
    stepNumber: 2,
    title: "Real-Time Blood Interception (ctDNA / MRD)",
    shortTitle: "Blood Interception",
    plainSummary:
      "Spotting emerging resistance mutations in a routine blood test months before tumors grow on scans, then switching therapy early.",
    solvedToday:
      "Two Phase 3 trials (PADA-1 and SERENA-6) proved that catching rising ESR1 mutations in blood and switching hormone backbones before scan progression substantially extends disease control.",
    stillBlocking:
      "Not every tumor sheds detectable ctDNA (especially low-burden or bone-only disease), and ultra-sensitive assays are not yet uniformly reimbursed or standardized worldwide.",
    nextBreakthrough:
      "Ultra-sensitive, tumor-informed blood panels intercepting multiple escape pathways (ESR1, PIK3CA, ERBB2, HER3) before polyclonal resistance takes hold.",
    relatedPaperIds: ["bidard-2025-serena6", "bidard-2022-pada1", "wurth-2025-ctc-organoids"],
  },
  {
    id: "dormancy-clearance",
    stepNumber: 3,
    title: "Clearing Dormant Cells in Bone Marrow & Lungs",
    shortTitle: "Dormancy Clearance",
    plainSummary:
      "Eliminating sleeping disseminated tumor cells (DTCs) that hide inside protective organ niches and evade standard chemotherapy.",
    solvedToday:
      "The randomized Phase 2 CLEVER trial (Nature Medicine, 2025) delivered the first clinical proof that dormant bone marrow tumor cells can be detected and cleared using repurposed autophagy/mTOR agents, improving recurrence-free survival.",
    stillBlocking:
      "Finding dormant cells currently requires bone marrow aspiration or specialized research assays, and preventing inflammatory triggers (like severe respiratory viral IL-6 surges) from waking lung DTCs is only beginning clinical translation.",
    nextBreakthrough:
      "Follow-up trials like ABBY and PALAVY, integrin niche disruptors that sensitize dormant cells without waking them, and T-cell therapies built to hunt scarce dormant cells.",
    relatedPaperIds: [
      "demichele-2025-clever",
      "chia-2025-viral-dormancy",
      "goddard-2024-dtc-scarcity",
      "carlson-2019-perivascular-niche",
    ],
  },
  {
    id: "brain-barrier",
    stepNumber: 4,
    title: "Breaching the Blood-Brain Barrier",
    shortTitle: "Brain Barrier",
    plainSummary:
      "Getting effective, gentle medicines and immune cells reliably into brain and leptomeningeal metastases where large drugs historically could not reach.",
    solvedToday:
      "Oral tucatinib regimens (HER2CLIMB / HER2CLIMB-02) and T-DXd (DESTINY-Breast12, 58.9% 12-month CNS PFS) now achieve meaningful intracranial control, while stereotactic radiosurgery (SRS) preserves cognition far better than whole-brain radiation.",
    stillBlocking:
      "Leptomeningeal disease and brain metastases in HR+ and triple-negative breast cancer still have fewer CNS-penetrant options, and microscopic deposits can hide behind an intact blood-brain barrier.",
    nextBreakthrough:
      "Noninvasive MR-guided focused ultrasound (MRgFUS) opening the barrier for antibodies/ADCs, plus regional intraventricular CAR-T delivery directly into cerebrospinal fluid.",
    relatedPaperIds: ["harbeck-2024-db12", "meng-2021-fus-bbb", "priceman-2018-cns-cart"],
  },
  {
    id: "immune-activation",
    stepNumber: 5,
    title: "Turning Cold Tumors Immune-Hot & Building Memory",
    shortTitle: "Immune Activation",
    plainSummary:
      "Helping the body's own immune system recognize metastatic breast cancer across every subtype, especially HR-positive tumors that traditionally hide from T cells.",
    solvedToday:
      "Pembrolizumab extends survival in PD-L1-positive TNBC, neoantigen-reactive TILs have produced rare complete durable regressions even in chemorefractory HR+ MBC, and first-in-human anti-HER2 CAR-macrophages (CT-0508) proved safe and infiltrated solid tumors.",
    stillBlocking:
      "Dense tumor stroma, low antigen presentation in HR+ tumors (driven by the ER-LCOR axis), and complex personalized cell manufacturing limit broad access today.",
    nextBreakthrough:
      "ER-LCOR disruption to heat up HR+ tumors, off-the-shelf vaccines (Bria-IMT, STEMVAC), personalized mRNA/DNA neoantigen vaccines, and engineered CAR-macrophage / TCR-T platforms.",
    relatedPaperIds: [
      "zacharakis-2022-til",
      "reiss-2025-car-macrophage",
      "palomeque-2025-er-lcor",
      "disis-2023-erbb2-vaccine",
      "zhang-2024-tnbc-vaccine",
    ],
  },
  {
    id: "treatment-cessation",
    stepNumber: 6,
    title: "Safe Treatment Cessation & Functional Cure",
    shortTitle: "Treatment Cessation",
    plainSummary:
      "Proving when exceptional long-term responders can safely pause indefinite infusions while staying closely monitored with sensitive blood tests.",
    solvedToday:
      "Early Phase 2 results from STOP-HER2 (SABCS, December 2026) showed 88.5% of selected HER2+ metastatic patients controlled for 3+ years remained progression-free 1 year after stopping therapy, with negative ctDNA 100% predictive.",
    stillBlocking:
      "Longer multi-year follow-up is needed to confirm durability, and clear biomarker rules do not yet exist for safely pausing therapy in HR+/HER2- or TNBC or selecting oligometastatic patients after NRG-BR002.",
    nextBreakthrough:
      "Multi-subtype ctDNA-guided treatment-holiday protocols paired with maintenance vaccines or dormancy locks to turn long remissions into lasting functional cures.",
    relatedPaperIds: ["tolaney-2026-db09", "demichele-2025-clever"],
  },
];

export const CURATIVE_TRIALS: CurativeTrialRecord[] = [
  {
    id: "nct-db09",
    nctId: "NCT04784715",
    name: "DESTINY-Breast09",
    pillarId: "frontline-debulking",
    pillarLabel: "1. Frontline Debulking",
    phase: "Phase 3",
    subtype: "HER2+",
    status: "Active, not recruiting",
    statusNote: "Positive NEJM results published",
    whatItTests: "Compares frontline T-DXd alone or with pertuzumab against standard THP to deepen initial tumor shrinkage and complete responses.",
    whoItMayFit: "Patients newly diagnosed with advanced or metastatic HER2-positive breast cancer before first-line systemic therapy.",
  },
  {
    id: "nct-tb02",
    nctId: "NCT05374512",
    name: "TROPION-Breast02",
    pillarId: "frontline-debulking",
    pillarLabel: "1. Frontline Debulking",
    phase: "Phase 3",
    subtype: "TNBC",
    status: "Active, not recruiting",
    statusNote: "Positive frontline results reported",
    whatItTests: "Evaluates whether the TROP2 ADC datopotamab deruxtecan outperforms standard chemotherapy as initial frontline TNBC therapy.",
    whoItMayFit: "Patients with previously untreated metastatic TNBC who are not candidates for PD-1 or PD-L1 immunotherapy.",
  },
  {
    id: "nct-inavo120",
    nctId: "NCT04191499",
    name: "INAVO120",
    pillarId: "frontline-debulking",
    pillarLabel: "1. Frontline Debulking",
    phase: "Phase 3",
    subtype: "HR+ / HER2-",
    status: "Active, not recruiting",
    statusNote: "Led to FDA approval",
    whatItTests: "Adds the PI3K-alpha degrader inavolisib to palbociclib and fulvestrant upfront to block endocrine resistance early.",
    whoItMayFit: "Patients with PIK3CA-mutated, HR+/HER2- metastatic breast cancer relapsing during or within 12 months of adjuvant endocrine therapy.",
  },
  {
    id: "nct-serena6",
    nctId: "NCT04964934",
    name: "SERENA-6",
    pillarId: "ctdna-interception",
    pillarLabel: "2. Blood Interception",
    phase: "Phase 3",
    subtype: "HR+ / HER2-",
    status: "Active, not recruiting",
    statusNote: "Positive NEJM 2025 results",
    whatItTests: "Uses serial blood ctDNA tests to spot emerging ESR1 mutations early and switches patients to camizestrant + CDK4/6i before scans worsen.",
    whoItMayFit: "HR+/HER2- metastatic patients on first-line AI + CDK4/6i who develop a blood ESR1 mutation without radiographic progression.",
  },
  {
    id: "nct-pada1",
    nctId: "NCT03079011",
    name: "PADA-1",
    pillarId: "ctdna-interception",
    pillarLabel: "2. Blood Interception",
    phase: "Phase 3",
    subtype: "HR+ / HER2-",
    status: "Completed with results",
    statusNote: "Published Lancet Oncology 2022",
    whatItTests: "Proved that switching from an aromatase inhibitor to fulvestrant upon rising blood ESR1 mutations roughly doubles progression-free survival.",
    whoItMayFit: "Foundational reference for patients and clinicians discussing liquid-biopsy-guided hormone switching.",
  },
  {
    id: "nct-trak-er",
    nctId: "NCT04985266",
    name: "TRAK-ER",
    pillarId: "ctdna-interception",
    pillarLabel: "2. Blood Interception",
    phase: "Phase 2",
    subtype: "HR+ / HER2-",
    status: "Recruiting",
    statusNote: "UK ctDNA molecular relapse interception",
    whatItTests: "Tracks blood ctDNA to detect molecular relapse early and intercepts with palbociclib plus fulvestrant before overt Stage 4 recurrence.",
    whoItMayFit: "High-risk ER+/HER2- breast cancer patients undergoing routine blood surveillance for microscopic molecular relapse.",
  },
  {
    id: "nct-plasmamatch",
    nctId: "NCT03182634",
    name: "plasmaMATCH",
    pillarId: "ctdna-interception",
    pillarLabel: "2. Blood Interception",
    phase: "Phase 2",
    subtype: "All Subtypes",
    status: "Completed with results",
    whatItTests: "Tested rapid blood-based ctDNA screening to match advanced breast cancer patients to mutation-specific therapies without repeat tissue biopsies.",
    whoItMayFit: "Patients with advanced breast cancer harboring ESR1, HER2, AKT1, PTEN, or BRCA mutations detectable in blood.",
  },
  {
    id: "nct-clever",
    nctId: "NCT03032406",
    name: "CLEVER",
    pillarId: "dormancy-clearance",
    pillarLabel: "3. Dormancy Clearance",
    phase: "Phase 2",
    subtype: "All Subtypes",
    status: "Active, not recruiting",
    statusNote: "Published Nature Medicine 2025",
    whatItTests: "Tested hydroxychloroquine and/or everolimus to clear dormant disseminated tumor cells from the bone marrow before relapse.",
    whoItMayFit: "Breast cancer survivors within 5 years of primary treatment who have detectable bone marrow DTCs without visible scans of spread.",
  },
  {
    id: "nct-abby",
    nctId: "NCT04523857",
    name: "ABBY",
    pillarId: "dormancy-clearance",
    pillarLabel: "3. Dormancy Clearance",
    phase: "Phase 2",
    subtype: "All Subtypes",
    status: "Recruiting",
    statusNote: "Actively enrolling dormancy trial",
    whatItTests: "Evaluates abemaciclib alone or combined with hydroxychloroquine to eliminate dormant minimal residual disease before it awakens.",
    whoItMayFit: "Breast cancer survivors who finished initial therapy and test positive for dormant tumor cells in bone marrow.",
  },
  {
    id: "nct-palavy",
    nctId: "NCT04841148",
    name: "PALAVY",
    pillarId: "dormancy-clearance",
    pillarLabel: "3. Dormancy Clearance",
    phase: "Phase 2",
    subtype: "HR+ / HER2-",
    status: "Active, not recruiting",
    whatItTests: "Combines avelumab (immunotherapy), hydroxychloroquine, and palbociclib to eliminate dormant disseminated tumor cells.",
    whoItMayFit: "ER+/HER2- breast cancer survivors with persistent dormant cells in bone marrow after primary therapy.",
  },
  {
    id: "nct-db12",
    nctId: "NCT04739761",
    name: "DESTINY-Breast12",
    pillarId: "brain-barrier",
    pillarLabel: "4. Brain Barrier",
    phase: "Phase 3b/4",
    subtype: "HER2+",
    status: "Active, not recruiting",
    statusNote: "Published Nature Medicine 2024",
    whatItTests: "Evaluated intracranial and systemic durability of T-DXd in a large cohort of HER2+ MBC patients with stable or active brain metastases.",
    whoItMayFit: "Previously treated HER2+ metastatic patients needing strong central nervous system control.",
  },
  {
    id: "nct-her2climb02",
    nctId: "NCT03975647",
    name: "HER2CLIMB-02",
    pillarId: "brain-barrier",
    pillarLabel: "4. Brain Barrier",
    phase: "Phase 3",
    subtype: "HER2+",
    status: "Active, not recruiting",
    whatItTests: "Combines CNS-penetrant oral tucatinib with T-DM1 vs. T-DM1 alone in previously treated HER2+ disease including brain metastases.",
    whoItMayFit: "Patients with pretreated HER2-positive metastatic breast cancer, including those with active or stable CNS involvement.",
  },
  {
    id: "nct-cns-cart",
    nctId: "NCT03696030",
    name: "Intraventricular HER2-CAR T (City of Hope)",
    pillarId: "brain-barrier",
    pillarLabel: "4. Brain Barrier",
    phase: "Phase 1",
    subtype: "HER2+",
    status: "Active, not recruiting",
    whatItTests: "Delivers engineered HER2 CAR T cells directly into brain fluid ventricles to bypass the blood-brain barrier against CNS and leptomeningeal spread.",
    whoItMayFit: "Heavily pretreated HER2+ patients with recurrent brain or leptomeningeal metastases.",
  },
  {
    id: "nct-mrgfus",
    nctId: "NCT03714243",
    name: "MRgFUS BBB Opening + Trastuzumab",
    pillarId: "brain-barrier",
    pillarLabel: "4. Brain Barrier",
    phase: "Phase 1",
    subtype: "HER2+",
    status: "Completed with results",
    statusNote: "Published Sci Transl Med 2021",
    whatItTests: "Uses noninvasive MRI-guided focused ultrasound to temporarily open the blood-brain barrier and boost trastuzumab delivery into brain lesions.",
    whoItMayFit: "Proof-of-concept acoustic delivery method paving the way for next-gen CNS ADC and antibody trials.",
  },
  {
    id: "nct-ct0508",
    nctId: "NCT04660929",
    name: "CT-0508 Anti-HER2 CAR-Macrophage",
    pillarId: "immune-activation",
    pillarLabel: "5. Immune Activation",
    phase: "Phase 1",
    subtype: "HER2+",
    status: "Completed with results",
    statusNote: "Published Nature Medicine 2025 (registry status unupdated)",
    whatItTests: "First-in-human engineered anti-HER2 CAR-macrophages designed to infiltrate cold solid tumors and stimulate local CD8+ T-cell expansion.",
    whoItMayFit: "Heavily pretreated HER2-overexpressing solid tumor and breast cancer patients.",
  },
  {
    id: "nct-bria-abc",
    nctId: "NCT06072612",
    name: "BRIA-ABC (Bria-IMT + Retifanlimab)",
    pillarId: "immune-activation",
    pillarLabel: "5. Immune Activation",
    phase: "Phase 3",
    subtype: "All Subtypes",
    status: "Recruiting",
    statusNote: "Actively enrolling Phase 3 vaccine",
    whatItTests: "Compares off-the-shelf whole-cell immunotherapy (Bria-IMT) plus PD-1 checkpoint blockade against physician-choice therapy.",
    whoItMayFit: "Adults with heavily pretreated metastatic breast cancer (including select patients with brain metastases) seeking immune-based options.",
  },
  {
    id: "nct-nci-til",
    nctId: "NCT01174121",
    name: "NCI Neoantigen-Reactive TIL Therapy",
    pillarId: "immune-activation",
    pillarLabel: "5. Immune Activation",
    phase: "Phase 2",
    subtype: "All Subtypes",
    status: "Recruiting",
    statusNote: "Actively enrolling at US NCI",
    whatItTests: "Isolates, expands, and re-infuses a patient's own mutation-reactive tumor-infiltrating lymphocytes to drive deep immune regressions.",
    whoItMayFit: "Medically fit patients with refractory metastatic breast cancer who have a resectable lesion for TIL harvesting.",
  },
  {
    id: "nct-stemvac",
    nctId: "NCT07112053",
    name: "STEMVAC Metastatic Breast Cancer Trial",
    pillarId: "immune-activation",
    pillarLabel: "5. Immune Activation",
    phase: "Phase 2",
    subtype: "HR+ / HER2-",
    status: "Recruiting",
    statusNote: "UW multi-antigen DNA vaccine",
    whatItTests: "Pairs a multi-antigen breast cancer stem cell DNA vaccine with standard endocrine therapy or chemotherapy to train lasting immune surveillance.",
    whoItMayFit: "Patients with metastatic HR-positive, HER2-negative breast cancer interested in therapeutic vaccine combinations.",
  },
  {
    id: "nct-stop-her2",
    nctId: "NCT05721248",
    name: "STOP-HER2 (TBCRC 062)",
    pillarId: "treatment-cessation",
    pillarLabel: "6. Treatment Cessation",
    phase: "Phase 2",
    subtype: "HER2+",
    status: "Active, not recruiting",
    statusNote: "SABCS 2026: 88.5% PFS at 1 yr",
    whatItTests: "Evaluates safely stopping indefinite anti-HER2 therapy in exceptional responders while tracking ctDNA to predict durable remission.",
    whoItMayFit: "HER2+ metastatic patients who have stayed progression-free for 3 or more years on first-line anti-HER2 therapy.",
  },
  {
    id: "nct-stereo-sein",
    nctId: "NCT02089100",
    name: "STEREO-SEIN",
    pillarId: "treatment-cessation",
    pillarLabel: "6. Treatment Cessation",
    phase: "Phase 3",
    subtype: "HR+ (Any HER2)",
    status: "Active, not recruiting",
    whatItTests: "Tests whether adding upfront stereotactic body radiation (SBRT) to all visible oligometastases alongside systemic therapy improves control.",
    whoItMayFit: "Patients newly diagnosed with hormone receptor-positive (any HER2 status) oligometastatic breast cancer with up to 5 lesions.",
  },
  {
    id: "nct-nrg-br002",
    nctId: "NCT02364557",
    name: "NRG-BR002",
    pillarId: "treatment-cessation",
    pillarLabel: "6. Treatment Cessation",
    phase: "Phase 2/3",
    subtype: "All Subtypes",
    status: "Completed with results",
    whatItTests: "Evaluated routine upfront SBRT/surgery on 1 to 4 metastases plus systemic therapy; showed systemic control drives survival and sharpened biomarker selection.",
    whoItMayFit: "Key reference for oligometastatic patients weighing upfront focal radiation against systemic therapy alone.",
  },
];
