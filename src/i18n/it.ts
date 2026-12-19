import type { SiteDictionary } from "./types";

export const IT_DICT: SiteDictionary = {
  meta: {
    code: "it",
    nativeLabel: "Italiano",
    englishName: "Italian",
    dir: "ltr",
  },
  shell: {
    skipToContent: "Vai al contenuto principale",
    gentleNotePrefix: "Una nota importante:",
    gentleNoteBody:
      "Questa guida è un compagno di ricerca a scopo informativo (aggiornato a dicembre 2026) e non sostituisce il parere medico. Prendi ciò che ti è utile e porta le tue domande al team oncologico.",
    brandSubtitle: "Guida al tumore al seno al quarto stadio",
    search: "Cerca",
    languageLabel: "Lingua",
    clinicalEnglishNotice:
      "Nota: le tabelle dettagliate degli studi clinici, gli elenchi dei farmaci e le schede NCT restano in inglese per preservare l'esatta terminologia oncologica internazionale.",
    nav: {
      overview: "Panoramica",
      subtypes: "Sottotipi",
      trials: "Studi clinici",
      research: "Ricerca",
      roadmap: "Verso la guarigione",
      biomarkers: "Biomarcatori",
      support: "Supporto",
      share: "Condividi",
      takeAction: "Partecipa",
      glossary: "Glossario",
    },
    footerTitle:
      "MBC Atlas: Guida alla ricerca e alla comprensione del tumore al seno al quarto stadio",
    footerNote:
      "Procedi un passo alla volta. Contenuti raccolti da studi clinici e linee guida pubbliche (aggiornato a dicembre 2026).",
  },
  comfort: {
    buttonLabel: "Comfort",
    textSizeTitle: "Dimensione testo",
    standard: "Standard",
    large: "Grande",
    extraLarge: "Molto grande",
    themeTitle: "Illuminazione",
    daylight: "Giorno",
    evening: "Sera",
  },
  home: {
    heroEyebrow: "Guida alla ricerca basata sulle evidenze",
    heroTitle:
      "Tumore al seno al quarto stadio: scienza chiara, progressi concreti e un passo alla volta",
    heroIntro:
      "Non devi ricostruire tutto in solitudine a tarda notte. Questa guida chiara e ordinata raccoglie ciò che la medicina sa oggi sul tumore al seno al quarto stadio, come le terapie moderne stanno prolungando la vita e aprendo percorsi verso remissioni durature, insieme a strumenti pratici per la tua prossima visita.",
    ctaSubtypes: "Esplora sottotipi e terapie",
    ctaCureResearch: "Leggi la ricerca sulla guarigione",
    ctaSupport: "Scheda visita e supporto",
    listenIntro: "Ascolta l'introduzione",
    startTitle: "Inizia da dove ti trovi",
    startSubtitle:
      "Prendi solo ciò che ti serve in questo momento. Ogni sezione è pensata per essere riletta con calma, al tuo ritmo.",
    startPaths: [
      {
        title: "Diagnosi recente o momento di smarrimento",
        desc: "Inizia con una lista semplice per la visita, risposte chiare ai dubbi più comuni e una spiegazione di come funzionano le cure di supporto orientate al benessere.",
        cta: "Apri scheda visita e supporto",
      },
      {
        title: "Leggere un referto istologico o radiologico",
        desc: "Decodifica ER, PR, HER2 e i termini genomici in linguaggio semplice, poi scopri come orientano scelte terapeutiche personalizzate.",
        cta: "Decodifica il mio referto",
      },
      {
        title: "Esplorare i progressi più recenti",
        desc: "Scopri come i farmaci più nuovi, le remissioni a lungo termine e gli studi clinici attivi stanno ampliando ciò che è possibile.",
        cta: "Vedi la ricerca sulla guarigione",
      },
    ],
    milestonesTitle: "Perché oggi le cure sono diverse",
    milestonesSubtitle:
      "Quattro recenti traguardi clinici che mostrano come le terapie si stiano ampliando, personalizzando e aprendo a remissioni più lunghe.",
    milestones: [
      {
        detail:
          "Pazienti HER2+ con risposta eccezionale ancora senza progressione a 1 anno dalla sospensione della terapia anti-HER2.",
        source:
          "Il ctDNA negativo è risultato predittivo al 100% del mantenimento dell'assenza di malattia a 1 anno.",
      },
      {
        detail:
          "Sopravvivenza mediana libera da progressione in prima linea con T-DXd più pertuzumab nel MBC HER2+.",
        source:
          "Circa 13,8 mesi in più rispetto al precedente riferimento THP (~26 mesi).",
      },
      {
        detail:
          "Inavolisib + palbociclib + fulvestrant ha raddoppiato la PFS mediana (~15,0 rispetto a 7,3 mesi).",
        source:
          "Standard di prima linea nel MBC HR+ con mutazione PIK3CA ed endocrino-resistente.",
      },
      {
        detail:
          "Vepdegestrant (Veppanu) ha ottenuto l'approvazione FDA come primo degradatore orale PROTAC del recettore ER.",
        source:
          "Approvato per il tumore al seno avanzato ER+/HER2- con mutazione ESR1.",
      },
    ],
    hopeTitle: "Speranza fondata e scienza onesta",
    hopeP1:
      "L'oncologia moderna aiuta un numero crescente di persone a vivere bene e più a lungo con il tumore al seno al quarto stadio, grazie a sequenze personalizzate di terapie più mirate e tollerabili e a un gruppo sempre più ampio di pazienti che raggiungono remissioni pluriennali.",
    hopeP2:
      "Poiché l'onestà costruisce vera fiducia, i ricercatori distinguono tre obiettivi precisi: il controllo cronico della malattia (una vita stabile e significativa con terapie gestibili), la guarigione funzionale (una remissione duratura senza terapia e senza ritorno di malattia attiva) e la vera eradicazione biologica (l'eliminazione di ogni singola cellula dormiente).",
    hopeP3:
      "Sebbene oggi il quarto stadio non sia ancora guaribile in tutti i casi, gli anticorpi farmaco-coniugati mirati, i degradatori orali e gli studi guidati da esami del sangue come STOP-HER2 stanno avvicinando sempre più pazienti a una remissione duratura, mentre la ricerca globale punta alla piena eradicazione.",
    listenShort: "Ascolta",
    researchEyebrow: "Come risponde la scienza",
    researchTitle: "Direzioni attive della ricerca",
    researchCta: "Vedi tutte e cinque le sfide e soluzioni",
    exploreTitle: "Esplora la guida",
    exploreSubtitle:
      "Sei sezioni chiare e ordinate dedicate a terapie, ricerca e supporto pratico.",
    portals: [
      {
        title: "Sottotipi e percorsi terapeutici",
        desc: "Confronta i quattro principali tipi di tumore al seno, le linee di terapia abituali e come migliorano le prospettive a lungo termine.",
      },
      {
        title: "Studi clinici chiave e terapie",
        desc: "Confronta i principali studi clinici, esplora i farmaci più recenti e imposta una ricerca mirata di studi clinici aperti.",
      },
      {
        title: "Percorsi verso la guarigione",
        desc: "Approfondisci le remissioni senza terapia, la malattia a diffusione limitata, il monitoraggio su sangue e la ricerca immunologica.",
      },
      {
        title: "Biomarcatori e guida al referto",
        desc: "Trasforma i termini complessi di laboratorio in indicazioni terapeutiche chiare grazie a una guida passo dopo passo.",
      },
      {
        title: "Scheda visita e cure di supporto",
        desc: "Prepara le domande per l'oncologo, verifica quando contattare il reparto e leggi consigli pratici per la vita quotidiana.",
      },
      {
        title: "Glossario e fonti internazionali",
        desc: "Consulta i termini medici in linguaggio semplice e trova linee guida internazionali affidabili e gruppi di supporto.",
      },
    ],
    bottomEyebrow: "Aiuta a diffondere chiarezza e accelerare la ricerca",
    bottomTitle:
      "Esplora il percorso verso la guarigione, condividi le schede o partecipa",
    bottomDesc:
      "Scopri i 6 traguardi e i 21 studi clinici NCT verificati orientati alla guarigione, stampa schede in linguaggio semplice nelle lingue più parlate al mondo o trova registri pazienti e fondi verificati dedicati alla ricerca sul quarto stadio.",
    bottomRoadmap: "Percorso e studi NCT",
    bottomShare: "Schede e lingue",
    bottomAction: "Partecipa",
  },
  pages: {
    subtypes: {
      eyebrow: "Architettura delle terapie",
      title: "Sottotipi e sequenze terapeutiche",
      subtitle:
        "Il tumore al seno al quarto stadio non è un'unica malattia. Seleziona un sottotipo biologico qui sotto per vedere i test sui biomarcatori necessari, le linee di terapia abituali e la ricerca attuale sulla remissione.",
    },
    trials: {
      eyebrow: "Terapie e storia della ricerca",
      title: "Studi clinici, terapie e quando sono nati",
      subtitle:
        "Inizia dalla panoramica essenziale e dagli anni di origine qui sotto. Le statistiche più approfondite degli studi, le guide alle fasi e gli strumenti di ricerca sono raccolti discretamente più in basso, così puoi esplorare solo ciò che ti è utile oggi.",
    },
    cureResearch: {
      eyebrow: "Frontiera scientifica",
      title: "Percorsi verso la guarigione e remissioni durature",
      subtitle:
        "Inizia dalle cinque direzioni principali seguite oggi dai ricercatori. Le sezioni più approfondite sulle singole sedi d'organo, sui referti radiologici, sui 24 articoli verificati e sulla biologia tumorale sono raccolte con ordine più in basso.",
    },
    roadmap: {
      eyebrow: "Architettura della guarigione",
      title: "Il percorso in 6 passi verso la guarigione funzionale",
      subtitle:
        "Trasformare il tumore al seno al quarto stadio in una remissione duratura senza terapia non dipende da un solo farmaco. È una sequenza collegata di sei passi affiancata da 21 studi clinici NCT verificati.",
    },
    biomarkers: {
      eyebrow: "Diagnostica di precisione",
      title: "Biomarcatori e guida al referto",
      subtitle:
        "I referti di laboratorio possono sembrare complessi a prima vista. Inizia dal riepilogo guidato qui sotto e apri il catalogo completo dei biomarcatori solo quando desideri maggiori dettagli.",
    },
    support: {
      eyebrow: "Vita quotidiana e preparazione alla visita",
      title: "Scheda visita, lista di controllo e cure di supporto",
      subtitle:
        "Le cure di supporto (chiamate anche cure palliative precoci o simultanee) si concentrano sul benessere, sul sollievo dagli effetti collaterali e sulla stabilità durante il trattamento, in qualsiasi fase della malattia. Non coincidono con l'hospice (cure di fine vita) e richiederle presto aiuta a vivere meglio giorno per giorno.",
    },
    share: {
      eyebrow: "Sensibilizzazione e kit multilingue",
      title: "Condividi e diffondi conoscenza chiara",
      subtitle:
        "Stampa schede chiare di una pagina per familiari o visite cliniche, passa da una all'altra tra le lingue più parlate al mondo e copia messaggi sereni e verificati da condividere ovunque.",
    },
    takeAction: {
      eyebrow: "Accelerare insieme il progresso",
      title: "Come chiunque può aiutare a far avanzare la ricerca",
      subtitle:
        "La partecipazione agli studi clinici, la donazione di dati guidata dai pazienti e il finanziamento dedicato alla ricerca sul quarto stadio sono le leve più rapide per trasformare scoperte promettenti in guarigioni durature.",
    },
    glossary: {
      eyebrow: "Repertorio di riferimento",
      title: "Glossario e risorse internazionali",
      subtitle:
        "Spiegazioni in linguaggio chiaro della terminologia oncologica insieme a collegamenti diretti a registri globali di studi clinici, linee guida basate sulle evidenze e banche dati di ricerca peer-reviewed.",
    },
  },
  starterGuide: {
    headline:
      "Tumore al seno al quarto stadio: guida introduttiva in linguaggio semplice",
    intro:
      "Una diagnosi di tumore al seno al quarto stadio (metastatico) pesa molto, e non è necessario imparare tutto in un solo giorno. Le terapie moderne sono molto più mirate rispetto a soli cinque anni fa, e molte persone vivono anni pieni e significativi mentre la scienza continua ad avanzare verso remissioni durature.",
    disclaimer:
      "Guida esclusivamente informativa, non costituisce parere medico. Discuti sempre gli esami e le scelte terapeutiche con il tuo team oncologico.",
    sections: [
      {
        heading: "Primi passi da confermare con l'oncologo",
        bullets: [
          "Conferma che una biopsia recente di una sede metastatica sia stata analizzata per ER, PR, HER2 (inclusi HER2-low e ultralow) e PD-L1 (nella malattia triplo negativa).",
          "Chiedi informazioni sulla profilazione genomica del tumore (su tessuto o tramite test del sangue ctDNA per PIK3CA, ESR1, AKT1, PTEN) e sul test genetico ereditario (BRCA1/2, PALB2).",
          "Richiedi presto le cure di supporto (cure palliative precoci) per il benessere e il sollievo dagli effetti collaterali: si affiancano alle terapie attive e non corrispondono all'hospice (cure di fine vita).",
        ],
      },
      {
        heading: "Perché oggi esiste una speranza fondata",
        bullets: [
          "Gli anticorpi farmaco-coniugati mirati (T-DXd, Dato-DXd, sacituzumab govitecan) e i degradatori orali (vepdegestrant, elacestrant) hanno aperto nuove opzioni pluriennali nei diversi sottotipi.",
          "Studi come STOP-HER2, SERENA-6 e CLEVER dimostrano che remissioni profonde, intercettazione precoce della resistenza tramite esami del sangue ed eliminazione delle cellule dormienti sono obiettivi scientifici raggiungibili.",
          "Vale la pena informarsi sugli studi clinici prima di ogni nuova linea di terapia, non soltanto come ultima opzione.",
        ],
      },
    ],
  },
};
