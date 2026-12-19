export type SupportedLocale = "en" | "zh" | "hi" | "es" | "ar" | "fr" | "it";

export interface PageHeaderCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export interface SiteDictionary {
  meta: {
    code: SupportedLocale;
    nativeLabel: string;
    englishName: string;
    dir: "ltr" | "rtl";
  };
  shell: {
    skipToContent: string;
    gentleNotePrefix: string;
    gentleNoteBody: string;
    brandSubtitle: string;
    search: string;
    languageLabel: string;
    clinicalEnglishNotice: string;
    nav: {
      overview: string;
      subtypes: string;
      trials: string;
      research: string;
      roadmap: string;
      biomarkers: string;
      support: string;
      share: string;
      takeAction: string;
      glossary: string;
    };
    footerTitle: string;
    footerNote: string;
  };
  comfort: {
    buttonLabel: string;
    textSizeTitle: string;
    standard: string;
    large: string;
    extraLarge: string;
    themeTitle: string;
    daylight: string;
    evening: string;
  };
  home: {
    heroEyebrow: string;
    heroTitle: string;
    heroIntro: string;
    ctaSubtypes: string;
    ctaCureResearch: string;
    ctaSupport: string;
    listenIntro: string;
    startTitle: string;
    startSubtitle: string;
    startPaths: [
      { title: string; desc: string; cta: string },
      { title: string; desc: string; cta: string },
      { title: string; desc: string; cta: string },
    ];
    milestonesTitle: string;
    milestonesSubtitle: string;
    milestones: [
      { detail: string; source: string },
      { detail: string; source: string },
      { detail: string; source: string },
      { detail: string; source: string },
    ];
    hopeTitle: string;
    hopeP1: string;
    hopeP2: string;
    hopeP3: string;
    listenShort: string;
    researchEyebrow: string;
    researchTitle: string;
    researchCta: string;
    exploreTitle: string;
    exploreSubtitle: string;
    portals: [
      { title: string; desc: string },
      { title: string; desc: string },
      { title: string; desc: string },
      { title: string; desc: string },
      { title: string; desc: string },
      { title: string; desc: string },
    ];
    bottomEyebrow: string;
    bottomTitle: string;
    bottomDesc: string;
    bottomRoadmap: string;
    bottomShare: string;
    bottomAction: string;
  };
  pages: {
    subtypes: PageHeaderCopy;
    trials: PageHeaderCopy;
    cureResearch: PageHeaderCopy;
    roadmap: PageHeaderCopy;
    biomarkers: PageHeaderCopy;
    support: PageHeaderCopy;
    share: PageHeaderCopy;
    takeAction: PageHeaderCopy;
    glossary: PageHeaderCopy;
  };
  starterGuide: {
    headline: string;
    intro: string;
    disclaimer: string;
    sections: { heading: string; bullets: string[] }[];
  };
}
