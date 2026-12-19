export interface FactSheet {
  id: string;
  title: string;
  subtitle: string;
  audience: string;
  keyPoints: { heading: string; text: string }[];
  takeaway: string;
}

export interface ShareSnippet {
  id: string;
  label: string;
  context: string;
  text: string;
}

export interface MultilingualGuide {
  code: "en" | "da" | "es";
  languageName: string;
  nativeLabel: string;
  headline: string;
  intro: string;
  disclaimer: string;
  sections: { heading: string; bullets: string[] }[];
}

export type ActionCategory =
  | "Patient-Powered Research & Data Donation"
  | "Stage 4 & Breast Cancer Research Funds"
  | "Free Clinical Trial Navigation";

export interface ActionOrganization {
  id: string;
  name: string;
  category: ActionCategory;
  region: string;
  url: string;
  statusTag?: string;
  description: string;
  howToHelp: string;
}

export const FACT_SHEETS: FactSheet[] = [
  {
    id: "everyone-should-know",
    title: "What Everyone Should Know About Stage 4 Breast Cancer Today",
    subtitle: "A calm, 1-page myth-free explainer to share with family, friends, or colleagues.",
    audience: "Family, friends & general public",
    keyPoints: [
      {
        heading: "Stage 4 means breast cancer has spread beyond the breast",
        text: "Common sites include bones, liver, lungs, or brain. Even when found in another organ, it is still breast cancer biologically and is treated with breast cancer therapies.",
      },
      {
        heading: "Treatable, evolving, and no longer one single story",
        text: "While Stage 4 is still not universally curable today, targeted therapies, antibody-drug conjugates (ADCs), and immunotherapy help many people live meaningfully for years, and a growing subset achieves multi-year complete remission.",
      },
      {
        heading: "Supportive (palliative) care is not hospice",
        text: "Palliative care focuses on comfort, pain relief, energy, and side-effect management alongside active treatment from day one. Hospice only applies if life-prolonging treatment stops.",
      },
      {
        heading: "Old statistics do not reflect today's medicines",
        text: "Many survival charts online reflect patients treated 5 to 10 years ago before T-DXd, inavolisib, oral PROTACs, TROP2 ADCs, and modern HER2 brain-active regimens existed.",
      },
    ],
    takeaway:
      "Honest support matters most: listen without forcing toxic positivity, help with practical errands, and share evidence-based information rather than miracle-cure rumors.",
  },
  {
    id: "five-essential-tests",
    title: "5 Essential Tests to Ask About at Metastatic Diagnosis",
    subtitle: "A 1-page clinic handout grounded in NCCN, ESMO, and ASCO guidelines.",
    audience: "Patients & caregivers preparing for oncology visits",
    keyPoints: [
      {
        heading: "1. Fresh Metastatic Tissue Biopsy",
        text: "Up to 20% to 40% of metastatic tumors switch ER, PR, or HER2 status compared with the original breast tumor. Confirming receptors on a metastatic site prevents mismatched therapy.",
      },
      {
        heading: "2. Exact HER2 Score (Including HER2-Low & Ultralow)",
        text: "Ask beyond binary negative vs. positive. IHC 1+, IHC 2+/ISH-, and IHC 0 with faint/focal staining (ultralow) can open eligibility for T-DXd.",
      },
      {
        heading: "3. Somatic Tumor Genomics (NGS Tissue and/or Liquid Biopsy)",
        text: "Looks for actionable mutations such as PIK3CA (inavolisib, alpelisib, capivasertib), AKT1/PTEN (capivasertib), ESR1 (elacestrant, vepdegestrant), ERBB2, TMB-High, and MSI-H.",
      },
      {
        heading: "4. Germline (Inherited) Genetic Testing",
        text: "A simple blood or saliva test for BRCA1, BRCA2, PALB2, and related genes unlocks oral PARP inhibitors and informs family screening regardless of family history.",
      },
      {
        heading: "5. PD-L1 (CPS) in Triple-Negative Disease & Repeat ctDNA at Progression",
        text: "PD-L1 CPS >= 10 unlocks first-line immunotherapy in TNBC. Repeating blood ctDNA at progression catches newly emerged mutations like ESR1 without needing another needle biopsy.",
      },
    ],
    takeaway:
      "Bring a copy of your pathology and NGS reports to appointments, and ask whether any recruiting clinical trials match your profile before starting each new line.",
  },
  {
    id: "how-close-to-cure",
    title: "How Close Are We to Curing Stage 4 Breast Cancer?",
    subtitle: "An honest, grounded look at the 2025 to 2026 breakthroughs moving science forward.",
    audience: "Anyone tracking research progress",
    keyPoints: [
      {
        heading: "Three distinct goals: control, functional cure, eradication",
        text: "Chronic control keeps life steady on ongoing therapy. Functional cure means years with no active disease off or on minimal therapy. Eradication clears every last dormant cell.",
      },
      {
        heading: "First clinical proof of safe treatment cessation (STOP-HER2)",
        text: "Presented in December 2026, 88.5% of selected HER2+ metastatic patients controlled for 3+ years remained progression-free 1 year after stopping therapy, with negative ctDNA 100% predictive.",
      },
      {
        heading: "First clinical proof of clearing dormant cells (CLEVER)",
        text: "Published in Nature Medicine (2025), repurposed autophagy/mTOR drugs cleared dormant bone marrow tumor cells in breast cancer survivors and improved recurrence-free survival.",
      },
      {
        heading: "Outpacing resistance & unlocking immunity",
        text: "Blood-guided early switching (SERENA-6), first-in-class oral PROTACs (VERITAC-2), CAR-macrophages (Nature Medicine 2025), and ER-LCOR cold-to-hot switches are actively tackling the final cure barriers.",
      },
    ],
    takeaway:
      "Universal cure is not here yet, but Stage 4 research is moving faster than at any point in history. Higher clinical trial participation and targeted Stage 4 funding directly speed up what comes next.",
  },
];

export const SHARE_SNIPPETS: ShareSnippet[] = [
  {
    id: "family-update",
    label: "Calm Explainer for Family & Friends",
    context: "For a family group chat or message when people do not understand Stage 4",
    text: "If you want to understand what Stage 4 (metastatic) breast cancer actually looks like today without scary outdated statistics, this calm research guide explains treatments, modern breakthroughs, and supportive care in plain language. Every source links directly to PubMed and ClinicalTrials.gov.",
  },
  {
    id: "awareness-post",
    label: "Grounded Awareness Post (No Toxic Positivity)",
    context: "For social media or community newsletters",
    text: "Stage 4 breast cancer still needs far more dedicated research, yet the science is moving faster than most people realize: blood-guided resistance interception (SERENA-6), dormant cell clearance (CLEVER), CAR-macrophages, and treatment-free remission trials (STOP-HER2). Sharing clear, verified facts helps more patients ask for biomarker testing and clinical trials early.",
  },
  {
    id: "clinic-prep",
    label: "Helpful Note for Someone Newly Diagnosed",
    context: "To send gently to someone facing a new metastatic diagnosis",
    text: "No pressure to read anything today, just keeping this here for whenever you feel ready: it has a quiet 1-minute breathing pause, a printable checklist of biomarker questions for oncology visits, and plain-language explanations of lab reports without overwhelming walls of text.",
  },
];

export const MULTILINGUAL_STARTERS: MultilingualGuide[] = [
  {
    code: "en",
    languageName: "English",
    nativeLabel: "English",
    headline: "Stage 4 Breast Cancer: Plain-Language Starter Guide",
    intro:
      "A diagnosis of Stage 4 (metastatic) breast cancer is heavy, and you do not need to learn everything in one day. Modern treatments are much more targeted than they were even five years ago, and many people live full, meaningful years while science continues advancing toward lasting remissions.",
    disclaimer:
      "Educational guide only, not medical advice. Always discuss testing and treatment decisions with your oncology team.",
    sections: [
      {
        heading: "First Steps to Confirm With Your Doctor",
        bullets: [
          "Confirm a fresh metastatic biopsy was tested for ER, PR, HER2 (including HER2-low and ultralow), and PD-L1 (in triple-negative disease).",
          "Ask about tumor genomic testing (tissue or ctDNA blood test for PIK3CA, ESR1, AKT1, PTEN) and inherited genetic testing (BRCA1/2, PALB2).",
          "Ask for supportive (palliative) care early for comfort and side-effect relief; it works alongside active treatment and is not hospice.",
        ],
      },
      {
        heading: "Why There Is Grounded Hope Today",
        bullets: [
          "Targeted antibody-drug conjugates (T-DXd, Dato-DXd, sacituzumab govitecan) and oral degraders (vepdegestrant, elacestrant) have opened new multi-year options across subtypes.",
          "Trials like STOP-HER2, SERENA-6, and CLEVER are showing that deep remissions, early blood-based resistance interception, and clearing dormant cells are achievable scientific targets.",
          "Clinical trials are worth asking about before each new line of treatment, not only as a last resort.",
        ],
      },
    ],
  },
  {
    code: "da",
    languageName: "Danish",
    nativeLabel: "Dansk",
    headline: "Stadie 4 brystkræft (metastatisk): Rolig introduktion på dansk",
    intro:
      "At få besked om stadie 4 (metastatisk) brystkræft er overvældende, og du behøver ikke forstå det hele på én dag. Moderne behandlinger er langt mere målrettede end for blot fem år siden, og mange lever gode år med sygdommen, mens forskningen bevæger sig tættere på langvarige remissioner.",
    disclaimer:
      "Kun til information og læring, ikke lægelig rådgivning. Tal altid med din onkologiske afdeling om prøver, behandling og forsøg.",
    sections: [
      {
        heading: "Vigtige spørgsmål at drøfte med din onkolog",
        bullets: [
          "Er der taget en ny biopsi fra en metastase for at tjekke ER, PR, HER2 (inkl. HER2-low og ultralow) samt PD-L1 (ved triple-negativ sygdom)?",
          "Er der lavet genprofil (vævsprøve eller ctDNA-blodprøve for bl.a. PIK3CA, ESR1, AKT1, PTEN) og arvelig gentest (BRCA1/2, PALB2)?",
          "Kan vi tidligt koble palliativ / lindrende støtte på? Lindrende behandling handler om livskvalitet og bivirkninger under aktiv behandling og er ikke det samme som hospice.",
        ],
      },
      {
        heading: "Hvorfor der er velbegrundet håb i forskningen",
        bullets: [
          "Nye antistof-lægemiddelkonjugater (som T-DXd og Dato-DXd) samt målrettede piller har forlænget sygdomskontrollen markant på tværs af undertyper.",
          "Forskning som STOP-HER2, SERENA-6 og CLEVER viser konkret fremgang mod behandlingspauser, tidlig opsporing i blodet og fjernelse af hvilende kræftceller.",
          "I Danmark kan du desuden finde rådgivning via Kræftens Bekæmpelse (Kræftlinjen) og følge danske retningslinjer og forsøg via DBCG og EU CTIS.",
        ],
      },
    ],
  },
  {
    code: "es",
    languageName: "Spanish",
    nativeLabel: "Español",
    headline: "Cáncer de mama en estadio 4 (metastásico): Guía clara inicial",
    intro:
      "Recibir un diagnóstico de cáncer de mama en estadio 4 (metastásico) es muy difícil, y no necesitas aprender todo en un solo día. Los tratamientos actuales son mucho más dirigidos que hace cinco años, y muchas personas viven años con buena calidad de vida mientras la investigación avanza hacia remisiones duraderas.",
    disclaimer:
      "Guía educativa únicamente, no sustituye el consejo médico. Consulta siempre con tu equipo de oncología sobre pruebas y tratamientos.",
    sections: [
      {
        heading: "Primeros pasos para confirmar con tu oncólogo",
        bullets: [
          "Confirmar una biopsia reciente de una metástasis para revisar ER, PR, HER2 (incluyendo HER2-low y ultralow) y PD-L1 (en cáncer triple negativo).",
          "Preguntar por pruebas genómicas del tumor (tejido o biopsia líquida ctDNA para PIK3CA, ESR1, AKT1, PTEN) y pruebas genéticas hereditarias (BRCA1/2, PALB2).",
          "Solicitar cuidados paliativos o de soporte desde el inicio para aliviar síntomas y efectos secundarios; acompañan al tratamiento activo y no son lo mismo que hospicio.",
        ],
      },
      {
        heading: "Por qué existe esperanza real y fundamentada",
        bullets: [
          "Los conjugados anticuerpo-fármaco (T-DXd, Dato-DXd, sacituzumab govitecán) y nuevos degradadores orales han ampliado notablemente las opciones en todos los subtipos.",
          "Estudios recientes como STOP-HER2, SERENA-6 y CLEVER muestran avances reales en pausas seguras de tratamiento, detección temprana en sangre y eliminación de células latentes.",
          "Vale la pena preguntar por ensayos clínicos antes de iniciar cada nueva línea de tratamiento, no solo como último recurso.",
        ],
      },
    ],
  },
];

export const ACTION_ORGANIZATIONS: ActionOrganization[] = [
  {
    id: "shareforcures",
    name: "ShareForCures (Susan G. Komen)",
    category: "Patient-Powered Research & Data Donation",
    region: "US",
    url: "https://www.shareforcures.org/",
    statusTag: "Actively Enrolling",
    description:
      "Patient-powered breast cancer research registry where people who have or have had breast cancer enroll online to share de-identified medical records, genomic data, and health surveys.",
    howToHelp: "Patients can contribute real-world clinical data online to help researchers uncover patterns across diverse populations.",
  },
  {
    id: "tower-love-army",
    name: "Tower Cancer Research Foundation (Love Research Army)",
    category: "Patient-Powered Research & Data Donation",
    region: "US",
    url: "https://www.towercancer.org/",
    statusTag: "Actively Enrolling",
    description:
      "Stewards the Dr. Susan Love Fund and Love Research Army (following the 2024 integration), connecting adult patients, survivors, and healthy volunteers with recruiting breast cancer researchers.",
    howToHelp: "Both patients and healthy allies can register to be notified about research studies needing participants.",
  },
  {
    id: "komen-tissue-bank",
    name: "Susan G. Komen Tissue Bank (IU Simon Cancer Center)",
    category: "Patient-Powered Research & Data Donation",
    region: "US",
    url: "https://komentissuebank.iu.edu/",
    statusTag: "Healthy Allies Welcome",
    description:
      "Unique biobank collecting normal breast tissue and matched blood samples from healthy volunteers to serve as vital biological controls for global breast cancer researchers.",
    howToHelp: "Caregivers, family members, and healthy volunteers without breast cancer can donate control tissue.",
  },
  {
    id: "cancer-experience-registry",
    name: "Cancer Experience Registry (Cancer Support Community)",
    category: "Patient-Powered Research & Data Donation",
    region: "US",
    url: "https://www.cancersupportcommunity.org/registry",
    statusTag: "Actively Enrolling",
    description:
      "Online patient and caregiver survey registry with dedicated modules for metastatic and triple-negative breast cancer, capturing physical, emotional, and financial realities.",
    howToHelp: "Patients and caregivers share lived experience data that directly shapes supportive care and research policy.",
  },
  {
    id: "count-me-in",
    name: "Count Me In / Metastatic Breast Cancer Project",
    category: "Patient-Powered Research & Data Donation",
    region: "Global Data Access",
    url: "https://joincountmein.org/",
    statusTag: "Enrollment Closed; Open Data",
    description:
      "Pioneering Broad Institute and Dana-Farber project that gathered clinical and genomic data from MBC patients. General enrollment has closed (stewarded by Broad Clinical Labs), while datasets remain open to researchers globally.",
    howToHelp: "Researchers worldwide can access its open de-identified datasets via cBioPortal and the NCI Genomic Data Commons.",
  },
  {
    id: "metavivor",
    name: "METAvivor Research and Support",
    category: "Stage 4 & Breast Cancer Research Funds",
    region: "US",
    url: "https://metavivor.org/",
    statusTag: "Stage 4 Dedicated",
    description:
      "Nonprofit dedicated exclusively to Stage 4 metastatic breast cancer research, awareness, and peer support. Effective January 2025, 90% of individual donations fund MBC research grants (10% operations).",
    howToHelp: "Fund grants awarded solely to Stage 4 metastatic breast cancer researchers.",
  },
  {
    id: "bcrf",
    name: "Breast Cancer Research Foundation (BCRF)",
    category: "Stage 4 & Breast Cancer Research Funds",
    region: "Global (US-based)",
    url: "https://www.bcrf.org/",
    statusTag: "Global Research Funder",
    description:
      "Major private breast cancer research funder dedicating roughly one-third of annual research funding to metastatic breast cancer, including the Evelyn H. Lauder Founder's Fund.",
    howToHelp: "Support international translational and clinical breast cancer investigators.",
  },
  {
    id: "mbc-alliance",
    name: "Metastatic Breast Cancer Alliance",
    category: "Stage 4 & Breast Cancer Research Funds",
    region: "US / Global",
    url: "https://www.mbcalliance.org/",
    statusTag: "Stage 4 Coalition",
    description:
      "Coalition uniting nonprofits, researchers, and patient advocates specifically to advance Stage 4 breast cancer research funding, education, and clinical trial access.",
    howToHelp: "Explore member organizations, research landscape reports, and advocacy campaigns.",
  },
  {
    id: "abc-global",
    name: "ABC Global Alliance",
    category: "Stage 4 & Breast Cancer Research Funds",
    region: "Global",
    url: "https://www.abcglobalalliance.org/",
    statusTag: "International Consensus",
    description:
      "International multistakeholder alliance dedicated to improving and extending the lives of women and men living with advanced (metastatic) breast cancer worldwide.",
    howToHelp: "Access global ABC consensus guidelines and international metastatic advocacy initiatives.",
  },
  {
    id: "eortc",
    name: "EORTC Breast Cancer Group",
    category: "Stage 4 & Breast Cancer Research Funds",
    region: "Europe",
    url: "https://www.eortc.org/research_field/breast/",
    statusTag: "Academic Trials",
    description:
      "Independent European academic clinical research organization designing collaborative multidisciplinary breast cancer trials across European hospitals.",
    howToHelp: "Follow independent European academic trials focused on survival and quality of life.",
  },
  {
    id: "cancer-dk",
    name: "Kræftens Bekæmpelse (Danish Cancer Society)",
    category: "Stage 4 & Breast Cancer Research Funds",
    region: "Denmark",
    url: "https://www.cancer.dk/",
    statusTag: "Research & Support",
    description:
      "Denmark's primary cancer organization, operating the Danish Cancer Institute in Copenhagen, funding breast cancer grants (Støt Brysterne / Knæk Cancer), and offering free counseling via Kræftlinjen.",
    howToHelp: "Donate to Danish cancer research or call Kræftlinjen for free patient and family guidance.",
  },
  {
    id: "dbcg",
    name: "Danish Breast Cancer Group (DBCG)",
    category: "Stage 4 & Breast Cancer Research Funds",
    region: "Denmark",
    url: "https://www.dbcg.dk/",
    statusTag: "National Cooperative",
    description:
      "Established in 1976, Denmark's nationwide scientific group coordinating national breast cancer guidelines, quality databases, and clinical trials across Danish hospitals.",
    howToHelp: "Review Danish clinical guidelines and active national breast cancer protocols.",
  },
  {
    id: "cruk",
    name: "Cancer Research UK (CRUK)",
    category: "Stage 4 & Breast Cancer Research Funds",
    region: "Europe (UK)",
    url: "https://www.cancerresearchuk.org/our-research/cancer-topics/breast-cancer-research",
    statusTag: "Research & UK Trials",
    description:
      "The UK's largest independent cancer research charity, funding laboratory and clinical breast cancer breakthroughs alongside a free public UK trials finder.",
    howToHelp: "Support UK breast cancer research or search recruiting UK trials.",
  },
  {
    id: "metastatic-trial-search",
    name: "Metastatic Trial Search",
    category: "Free Clinical Trial Navigation",
    region: "US",
    url: "https://www.metastatictrialsearch.org/",
    statusTag: "Stage 4 Specific",
    description:
      "Free clinical trial search tool built specifically for Stage 4 metastatic breast cancer by BreastCancerTrials.org and the Metastatic Breast Cancer Alliance.",
    howToHelp: "Filter open US metastatic trials privately by subtype, biomarkers, and prior treatments.",
  },
  {
    id: "komen-helpline",
    name: "Susan G. Komen Clinical Trial Information Helpline",
    category: "Free Clinical Trial Navigation",
    region: "US",
    url: "https://www.komen.org/clinical-trials/",
    statusTag: "Free Phone & Email",
    description:
      "Free navigation helpline (1-877-465-6636; clinicaltrialinfo@komen.org) staffed by oncology specialists helping patients prepare trial questions and understand matching.",
    howToHelp: "Speak directly with a trial navigator at no cost when evaluating studies.",
  },
  {
    id: "eu-ctis",
    name: "EU Clinical Trials Information System (CTIS)",
    category: "Free Clinical Trial Navigation",
    region: "Europe (EU/EEA)",
    url: "https://euclinicaltrials.eu/",
    statusTag: "Official EMA Registry",
    description:
      "Official European Medicines Agency public registry listing active clinical trials across the EU and EEA, searchable by condition, country, phase, and recruitment status.",
    howToHelp: "Search European recruiting breast cancer trials directly for free.",
  },
];
