export type Locale = "en" | "am" | "or" | "ti" | "so";

export const LOCALE_OPTIONS: { code: Locale; label: string; name: string; ethiopic?: boolean }[] = [
  { code: "en", label: "EN", name: "English" },
  { code: "am", label: "አማ", name: "አማርኛ", ethiopic: true },
  { code: "or", label: "OR", name: "Afaan Oromoo" },
  { code: "ti", label: "ትግ", name: "ትግርኛ", ethiopic: true },
  { code: "so", label: "SO", name: "Af-Soomaali" },
];

export const LANGUAGES_BADGE =
  "Available in English · አማርኛ · Afaan Oromoo · ትግርኛ · Af-Soomaali";

/** Live download URLs */
export const DOWNLOAD_LINKS = {
  androidUrl: "https://github.com/jafK12/pick/releases/download/pick/base.apk",
} as const;

export interface LocalizedContent {
  navCta: string;
  hero: {
    headline: string;
    subtitle: string;
    primaryCta: string;
    caption: string;
  };
  network: {
    eyebrow: string;
    title: string;
    items: [
      { title: string; description: string },
      { title: string; description: string },
      { title: string; description: string },
    ];
  };
  hub: {
    eyebrow: string;
    title: string;
    subtitle: string;
    center: string;
    spokes: [string, string, string, string, string];
  };
  manifesto: {
    title: string;
    paragraphs: [string, string, string];
    closerLine1: string;
    closerLine2: string;
  };
  workflow: {
    title: string;
    start: string;
    pills: [string, string, string, string, string];
    end: string;
  };
  features: [
    { id: string; title: string; description: string },
    { id: string; title: string; description: string },
    { id: string; title: string; description: string },
  ];
  useCases: {
    title: string;
    items: [
      {
        num: string;
        title: string;
        description: string;
        nodes: [string, string, string, string];
      },
      {
        num: string;
        title: string;
        description: string;
        center: string;
        spokes: [string, string, string, string];
      },
      {
        num: string;
        title: string;
        description: string;
        sources: [string, string, string];
        target: string;
      },
    ];
  };
  audience: {
    headline: string;
    lines: [string, string, string, string, string];
    closing: string;
  };
  closingCta: {
    title: string;
    subtitle: string;
    button: string;
    helper: string;
    tagline: string;
  };
  footer: {
    description: string;
    howItWorks: string;
    download: string;
    privacy: string;
    forInsurers: string;
    copyright: string;
  };
  modals: {
    privacyTitle: string;
    privacyBody: string;
    insurersTitle: string;
    insurersBody: string;
    close: string;
  };
}

export const CONTENT: Record<Locale, LocalizedContent> = {
  en: {
    navCta: "Download App",
    hero: {
      headline: "One verified flow from incident to approved repair.",
      subtitle:
        "Ethiopia's end-to-end digital claims platform connecting policyholders, insurance companies, and approved repair partners—with live photo and video evidence from minute one.",
      primaryCta: "Download for Android",
      caption: "ETB 0 for policyholders · Works offline · Live claim & repair tracking",
    },
    network: {
      eyebrow: "PLATFORM ARCHITECTURE",
      title: "One Connected Claims Network",
      items: [
        {
          title: "Policyholder App",
          description:
            "Capture geo-tagged, time-stamped damage photos/videos in 5 Ethiopian languages and track live approval status.",
        },
        {
          title: "Insurer Portal",
          description:
            "Review structured, tamper-evident claim packets, assign officers, and push live status updates back to the claimant.",
        },
        {
          title: "Approved Repair Network",
          description:
            "Route verified claims straight to insurer-approved garages and service centers for faster turnaround.",
        },
      ],
    },
    hub: {
      eyebrow: "VERIFIED CLAIM RECORD",
      title: "Every party working from one tamper-evident file.",
      subtitle:
        "PICK captures rich scene evidence in the first minutes after a loss and connects policyholders, insurers, and approved garages without fragmentation.",
      center: "Verified Claim Record",
      spokes: [
        "Photo & Video",
        "GPS & Woreda",
        "EXIF Timestamp",
        "Insurer Portal",
        "Approved Garage",
      ],
    },
    manifesto: {
      title: "Claims move faster when every participant shares one trusted record.",
      paragraphs: [
        "After a collision or commercial loss in Ethiopia, delays rarely come from repair work alone. They start when scene evidence, insurer review, and garage handoff sit in disconnected channels.",
        "Without a shared, verified claim record, drivers wait for status updates, claims teams sort through unstructured media, and approved workshops sit idle waiting for authorization.",
        "PICK bridges all three sides in one calm digital platform. Policyholders capture verified evidence in minutes, insurers review structured claim packets inside the Insurance Portal, and approved repair partners move straight to authorized restoration.",
      ],
      closerLine1: "One verified record.",
      closerLine2: "Built for Ethiopia's insurance ecosystem.",
    },
    workflow: {
      title: "From incident to authorized repair in one guided flow.",
      start: "Start Claim",
      pills: [
        "Incident & Subcity/Woreda",
        "Geo-Tagged Photo & Video",
        "Insurer Portal Review",
        "Approval & Live Status",
        "Garage Handoff",
      ],
      end: "Approved Repair",
    },
    features: [
      {
        id: "evidence",
        title: "Tamper-Evident Evidence",
        description:
          "Live camera photo and video capture with GPS, server timestamps, and duplicate checks establishes trust from the moment damage occurs.",
      },
      {
        id: "tracking",
        title: "Live Milestone Tracking",
        description:
          "Insurers push every review, approval, and authorization update straight back to the policyholder app—no branch visits needed to check status.",
      },
      {
        id: "local",
        title: "Built for Local Networks",
        description:
          "Available in 5 Ethiopian languages, saves drafts offline when signal drops, and compresses heavy media automatically for mobile data.",
      },
    ],
    useCases: {
      title: "From the road to authorized repair.",
      items: [
        {
          num: "01",
          title: "Drivers & Fleet Operators",
          description:
            "Capture verified vehicle damage, scene video, and exact city/subcity/woreda coordinates at the roadside—and route approved claims directly to authorized garages.",
          nodes: ["Incident", "Live Media", "Portal", "Repair"],
        },
        {
          num: "02",
          title: "Businesses & Commercial Assets",
          description:
            "Retail shops, cafés, workshops, and warehouses submit structured property and equipment loss evidence quickly so insurer assessment and recovery stay on schedule.",
          center: "Claim Record",
          spokes: ["Premises", "Equipment", "Video", "Assessment"],
        },
        {
          num: "03",
          title: "Connected Ecosystem Handoff",
          description:
            "Policyholders, insurer claims officers, and insurer-approved repair partners operate on one shared timeline from first notice through completed repair.",
          sources: ["Policyholder", "Insurer Portal", "Repair Garage"],
          target: "Approved Repair",
        },
      ],
    },
    audience: {
      headline: "Built to move every claim from incident to approved repair.",
      lines: [
        "For the driver on the roadside sending verified evidence to their insurer in minutes.",
        "For the fleet operator routing damaged vehicles straight to insurer-approved garages.",
        "For the business owner securing a fast assessment so operations stay open.",
        "For the policyholder tracking every review, approval, and repair milestone live—without chasing branches.",
        "For Ethiopian insurers and approved repair partners working off one tamper-evident claim record.",
      ],
      closing: "From the scene to settlement—one verified flow.",
    },
    closingCta: {
      title: "Be ready before an incident happens.",
      subtitle:
        "Download PICK free today to report verified evidence and track claims live.",
      button: "Download for Android",
      helper: "ETB 0 for policyholders · Android APK · 5 Ethiopian languages",
      tagline: "One verified flow from incident to approved repair.",
    },
    footer: {
      description:
        "Ethiopia's end-to-end digital claims platform connecting policyholders, insurers, and approved repair partners. PICK is a software platform, not a licensed insurance company.",
      howItWorks: "How It Works",
      download: "Download",
      privacy: "Privacy",
      forInsurers: "For Insurers",
      copyright: "© 2027 PICK. All rights reserved.",
    },
    modals: {
      privacyTitle: "Privacy & Platform Boundary",
      privacyBody:
        "PICK transmits only the geo-tagged photos, videos, location, and incident details you submit for your claim. PICK is a digital claims platform—not a licensed insurance company. Licensed insurers retain sole authority over review, approval, and settlement.",
      insurersTitle: "Insurer Portal & Repair Network",
      insurersBody:
        "PICK delivers structured, tamper-evident claim packets directly into the Insurance Portal so claims officers can review evidence, push live milestone updates to policyholders, and route approved claims to authorized repair partners. Licensed insurers retain full underwriting and adjudication authority.",
      close: "Close",
    },
  },

  am: {
    navCta: "መተግበሪያ ያውርዱ",
    hero: {
      headline: "ከአደጋው ቦታ እስከ ጸደቀ ጥገና — አንድ የተረጋገጠ ሂደት።",
      subtitle:
        "መድን ገቢዎችን፣ የመድን ድርጅቶችን እና የተፈቀዱ የጥገና አጋሮችን የሚያገናኝ የኢትዮጵያ ሁለገብ ዲጂታል የካሳ መድረክ—ከመጀመሪያው ደቂቃ ጀምሮ በፎቶና ቪዲዮ ማስረጃ።",
      primaryCta: "ለአንድሮይድ ያውርዱ",
      caption: "ለመድን ገቢዎች ETB 0 · ያለ ኢንተርኔት ይሰራል · የቀጥታ የጥያቄና ጥገና ክትትል",
    },
    network: {
      eyebrow: "የመድረኩ አወቃቀር",
      title: "አንድ የተገናኘ የካሳ አውታረ መረብ",
      items: [
        {
          title: "የመድን ገቢ መተግበሪያ",
          description:
            "በቦታና በጊዜ የተረጋገጡ የጉዳት ፎቶዎችንና ቪዲዮዎችን በ5 የኢትዮጵያ ቋንቋዎች ይቅረጹና የጸደቀበትን ደረጃ በቀጥታ ይከታተሉ።",
        },
        {
          title: "የመድን ድርጅት ፖርታል",
          description:
            "የተደራጁና ሊቀየሩ የማይችሉ የካሳ ፋይሎችን ይገምግሙ፣ ባለሙያዎችን ይመድቡና የቀጥታ ሁኔታን ለደንበኛው ይላኩ።",
        },
        {
          title: "የተፈቀደ የጥገና አውታረ መረብ",
          description:
            "የተረጋገጡ የካሳ ጥያቄዎችን በቀጥታ በመድን ድርጅቱ ወደ ጸደቁ ጋራዦችና የጥገና ማዕከላት በማስተላለፍ ፈጣን አገልግሎት ያግኙ።",
        },
      ],
    },
    hub: {
      eyebrow: "የተረጋገጠ የካሳ መረጃ",
      title: "ሁሉም አካላት በአንድ ሊቀየር በማይችል መረጃ ላይ ይሰራሉ።",
      subtitle:
        "PICK ከአደጋው በኋላ ባሉት የመጀመሪያ ደቂቃዎች ውስጥ የተረጋገጠ ማስረጃ በመሰብሰብ መድን ገቢዎችን፣ መድን ድርጅቶችን እና ጋራዦችን ያለ መቆራረጥ ያገናኛል።",
      center: "የተረጋገጠ ፋይል",
      spokes: [
        "ፎቶና ቪዲዮ",
        "GPS እና ወረዳ",
        "EXIF ሰዓት",
        "የመድን ፖርታል",
        "የተፈቀደ ጋራዥ",
      ],
    },
    manifesto: {
      title: "ሁሉም አካላት አንድ የታመነ መረጃ ሲጋሩ የካሳ ሂደት ይፈጥናል።",
      paragraphs: [
        "በኢትዮጵያ ከተሽከርካሪ ወይም ከንግድ አደጋ በኋላ መዘግየት የሚፈጠረው በጥገናው ብቻ አይደለም። ማስረጃ፣ የመድን ግምገማና የጋራዥ ርክክብ በተለያዩ ያልተገናኙ መንገዶች ሲሄዱ ነው።",
        "አንድ የጋራና የተረጋገጠ የካሳ መረጃ ሲጠፋ አሽከርካሪዎች መልስ ይጠብቃሉ፣ የካሳ ቡድኖች ያልተደራጁ ፎቶዎችን ይለያሉ፣ የተፈቀዱ ጋራዦችም ፈቃድ ይጠብቃሉ።",
        "PICK ሦስቱንም አካላት በአንድ ዲጂታል መድረክ ያገናኛል። መድን ገቢዎች የተረጋገጠ ማስረጃ ይልካሉ፣ መድን ድርጅቶች በፖርታላቸው ይገመግማሉ፣ የተፈቀዱ የጥገና አጋሮችም በቀጥታ ወደ ስራ ይገባሉ።",
      ],
      closerLine1: "አንድ የተረጋገጠ መረጃ።",
      closerLine2: "ለኢትዮጵያ የመድን ስርዓት የተገነባ።",
    },
    workflow: {
      title: "ከአደጋው ቦታ እስከ ጸደቀ ጥገና በአንድ የሚመራ ሂደት።",
      start: "ጥያቄ ጀምር",
      pills: [
        "አደጋና ክፍለ ከተማ/ወረዳ",
        "በቦታ የተረጋገጠ ፎቶ/ቪዲዮ",
        "የመድን ፖርታል ግምገማ",
        "ማረጋገጫና የቀጥታ ሁኔታ",
        "የጋራዥ ርክክብ",
      ],
      end: "የጸደቀ ጥገና",
    },
    features: [
      {
        id: "evidence",
        title: "ሊቀየር የማይችል ማስረጃ",
        description:
          "በቀጥታ ካሜራ የሚነሱ ፎቶና ቪዲዮዎች በGPS፣ በሰርቨር ሰዓትና በተደጋጋሚነት ፍተሻ እምነትን ከጅምሩ ያረጋግጣሉ።",
      },
      {
        id: "tracking",
        title: "የቀጥታ ደረጃ ክትትል",
        description:
          "የመድን ድርጅቶች እያንዳንዱን የግምገማና ማረጋገጫ ለውጥ በቀጥታ ወደ መተግበሪያው ይልካሉ—ቅርንጫፍ መሄድ አያስፈልግም።",
      },
      {
        id: "local",
        title: "ለሀገር ውስጥ ኔትወርክ የተገነባ",
        description:
          "በ5 የኢትዮጵያ ቋንቋዎች ይሰራል፣ ኔትወርክ ሲቋረጥ ረቂቅ ያስቀምጣል፣ ፎቶና ቪዲዮንም ዳታ ለመቆጠብ ያጠቃልላል።",
      },
    ],
    useCases: {
      title: "ከመንገድ እስከ ተፈቀደ ጥገና።",
      items: [
        {
          num: "01",
          title: "አሽከርካሪዎች እና የፍሊት አስተዳዳሪዎች",
          description:
            "የተሽከርካሪ ጉዳትን፣ ቪዲዮን እና ትክክለኛ የክፍለ ከተማ/ወረዳ ቦታን ከአደጋው ቦታ ይላኩ—የጸደቁ ጥያቄዎችንም በቀጥታ ወደ ተፈቀዱ ጋራዦች ያስተላልፉ።",
          nodes: ["አደጋ", "ቀጥታ ማስረጃ", "ፖርታል", "ጥገና"],
        },
        {
          num: "02",
          title: "ንግዶች እና የድርጅት ንብረቶች",
          description:
            "ሱቆች፣ ካፌዎች፣ ዎርክሾፖች እና መጋዘኖች የንብረትና የመሳሪያ ጉዳት ማስረጃን በፍጥነት በማቅረብ ሥራቸው እንዳይቋረጥ ያደርጋሉ።",
          center: "የካሳ መረጃ",
          spokes: ["ቦታ", "መሳሪያ", "ቪዲዮ", "ግምገማ"],
        },
        {
          num: "03",
          title: "የተገናኘ የሥርዓት ርክክብ",
          description:
            "መድን ገቢዎች፣ የካሳ ባለሙያዎች እና የተፈቀዱ የጥገና አጋሮች ከመጀመሪያው ሪፖርት እስከ ጥገና ማጠናቀቅ በአንድ የጋራ ጊዜ መስመር ይሠራሉ።",
          sources: ["መድን ገቢ", "የመድን ፖርታል", "ጋራዥ"],
          target: "የጸደቀ ጥገና",
        },
      ],
    },
    audience: {
      headline: "እያንዳንዱን የካሳ ጥያቄ ከአደጋው ቦታ እስከ ጸደቀ ጥገና ለማድረስ የተገነባ።",
      lines: [
        "በመንገድ ዳር ሆኖ የተረጋገጠ ማስረጃን በደቂቃዎች ውስጥ ለመድን ድርጅቱ ለሚልክ አሽከርካሪ።",
        "የተጎዱ ተሽከርካሪዎችን በቀጥታ በመድን ድርጅቱ ወደ ጸደቁ ጋራዦች ለሚመራ የፍሊት አስተዳዳሪ።",
        "ሥራው እንዳይቆም ፈጣን ግምገማ ለሚያስፈልገው የንግድ ባለቤት።",
        "ቅርንጫፍ ሳይዞር እያንዳንዱን ግምገማ፣ ማረጋገጫ እና የጥገና ደረጃ በቀጥታ ለሚከታተል ደንበኛ።",
        "በአንድ ሊቀየር በማይችል የተረጋገጠ መረጃ ላይ ለሚሠሩ የኢትዮጵያ መድን ድርጅቶች እና የተፈቀዱ የጥገና አጋሮች።",
      ],
      closing: "ከአደጋው ቦታ እስከ ውሳኔ — አንድ የተረጋገጠ ሂደት።",
    },
    closingCta: {
      title: "አደጋ ከመከሰቱ በፊት ዝግጁ ይሁኑ።",
      subtitle: "የተረጋገጠ ማስረጃ ለመላክና የካሳ ሂደትን በቀጥታ ለመከታተል PICKን በነፃ ያውርዱ።",
      button: "ለአንድሮይድ ያውርዱ",
      helper: "ለመድን ገቢዎች ETB 0 · Android APK · 5 የኢትዮጵያ ቋንቋዎች",
      tagline: "ከአደጋው ቦታ እስከ ጸደቀ ጥገና — አንድ የተረጋገጠ ሂደት።",
    },
    footer: {
      description:
        "መድን ገቢዎችን፣ የመድን ድርጅቶችን እና የተፈቀዱ የጥገና አጋሮችን የሚያገናኝ የኢትዮጵያ ዲጂታል የካሳ መድረክ። PICK ሶፍትዌር መድረክ ነው፣ ፈቃድ ያለው የመድን ድርጅት አይደለም።",
      howItWorks: "እንዴት ይሰራል",
      download: "አውርድ",
      privacy: "ግላዊነት",
      forInsurers: "ለመድን ድርጅቶች",
      copyright: "© 2027 PICK። መብቱ በሕግ የተጠበቀ ነው።",
    },
    modals: {
      privacyTitle: "ግላዊነት እና የመድረኩ ወሰን",
      privacyBody:
        "PICK ለካሳ ጥያቄዎ የመረጧቸውን ፎቶዎች፣ ቪዲዮዎች፣ ቦታ እና የአደጋ ዝርዝሮች ብቻ ያስተላልፋል። PICK ዲጂታል መድረክ ነው እንጂ ፈቃድ ያለው የመድን ድርጅት አይደለም። የግምገማና የክፍያ ውሳኔ ሙሉ በሙሉ የፈቃድ ባለቤት መድን ድርጅት ነው።",
      insurersTitle: "የመድን ፖርታል እና የጥገና አውታረ መረብ",
      insurersBody:
        "PICK የተደራጁና የተረጋገጡ የካሳ መረጃዎችን በቀጥታ ወደ የመድን ፖርታሉ ያቀርባል፤ ባለሙያዎች መረጃ እንዲገመግሙ፣ የቀጥታ ሁኔታ እንዲልኩና የጸደቁ ጥያቄዎችን ወደ ተፈቀዱ ጋራዦች እንዲመሩ ያስችላል።",
      close: "ዝጋ",
    },
  },

  or: {
    navCta: "Appii Buufadhu",
    hero: {
      headline: "Bakka balaa irraa gara suphaa mirkanaa'eetti — adeemsa tokko.",
      subtitle:
        "Waltajjii beenyaa dijitaalaa Itoophiyaa kan maamiltoota, dhaabbilee inshuraansii fi gaaraajota mirkanaa'an walitti hidhu—ragaa suuraa fi viidiyoo daqiiqaa jalqabaa irraa eegalee.",
      primaryCta: "Android'f Buufadhu",
      caption: "Maamiltootaaf ETB 0 · Intarneetii malee ni hojjeta · Hordoffii kallattii",
    },
    network: {
      eyebrow: "CAASAA WALTAJJII",
      title: "Networkii Beenyaa Tokko Kan Walqabate",
      items: [
        {
          title: "Appii Maamilaa",
          description:
            "Suuraa fi viidiyoo miidhaa bakkaa fi sa'aatiin mirkanaa'an afaanota Itoophiyaa 5n qabadhu; sadarkaa mirkaneessaa kallattiin hordofi.",
        },
        {
          title: "Poortaalii Inshuraansii",
          description:
            "Galmee beenyaa qindaa'aa fi amanamaa gamaaggami, ogeessa ramadi, fi odeeffannoo kallattii maamilaatti deebisi.",
        },
        {
          title: "Networkii Suphaa Mirkanaa'e",
          description:
            "Gaaffii mirkanaa'e kallattiin gara gaaraajii fi giddugala suphaa inshuraansiin mirkaneesseetti qajeelchi.",
        },
      ],
    },
    hub: {
      eyebrow: "GALMEE RAGAA MIRKANAA'E",
      title: "Qaamni hundi galmee amanamaa tokko irratti hojjeta.",
      subtitle:
        "PICK daqiiqaa jalqabaa balaa booda ragaa qindaa'aa walitti qabuun maamiltoota, inshuraansii fi gaaraajota mirkanaa'an walitti hidha.",
      center: "Galmee Mirkanaa'e",
      spokes: [
        "Suuraa & Viidiyoo",
        "GPS & Woredaa",
        "Sa'aatii EXIF",
        "Poortaalii",
        "Gaaraajii",
      ],
    },
    manifesto: {
      title: "Qaamni hundi galmee amanamaa tokko yeroo qooddatu beenyaan ni saffisa.",
      paragraphs: [
        "Balaa konkolaataa yookaan daldalaa booda Itoophiyaatti harkifannaan hojii suphaa qofa irraa hin dhufu. Ragaan bakka balaa, qorannoon inshuraansii fi walharkaa fuudhiinsi gaaraajii yeroo addaan faffaca'an eegala.",
        "Galmeen ragaa waliinii yoo hin jiraanne, konkolachistoonni deebii eegu, gareewwan beenyaa suuraa hin qindaa'in qulqulleessu, gaaraajonnis hayyama eegu.",
        "PICK qaamota sadanuu waltajjii dijitaalaa tokko irratti walitti fida. Maamiltoonni ragaa mirkanaa'e ergu, dhaabbileen inshuraansii poortaalii isaanii keessatti gamaaggamu, gaaraajonni mirkanaa'anis kallattiin gara suphaatti seenu.",
      ],
      closerLine1: "Galmee mirkanaa'aa tokko.",
      closerLine2: "Sirna inshuraansii Itoophiyaatiif ijaarame.",
    },
    workflow: {
      title: "Bakka balaa irraa gara suphaa hayyamameetti adeemsa tokko.",
      start: "Gaaffii Eegali",
      pills: [
        "Balaa & Aanaa/Woredaa",
        "Suuraa & Viidiyoo GPS",
        "Gamaaggama Poortaalii",
        "Mirkaneessa & Hordoffii",
        "Qajeelcha Gaaraajii",
      ],
      end: "Suphaa Mirkanaa'e",
    },
    features: [
      {
        id: "evidence",
        title: "Ragaa Hin Jijjiiramne",
        description:
            "Kaameeraa kallattiitiin suuraa fi viidiyoo GPS, sa'aatii sarvarii fi qorannoo irra-deebiin mirkanaa'e jalqaba irraa amantaa ijaara.",
      },
      {
        id: "tracking",
        title: "Hordoffii Kallattii",
        description:
            "Dhaabbileen inshuraansii jijjiirama qorannoo fi mirkaneessaa hunda kallattiin appii keessatti mul'isu—damee deemuu hin barbaachisu.",
      },
      {
        id: "local",
        title: "Networkii Naannootiif Ijaarame",
        description:
            "Afaanota Itoophiyaa 5n hojjeta, intarneetiin yoo cite wixinee olkaa'a, daataa qusachuufis suuraa fi viidiyoo ni xiqqaasa.",
      },
    ],
    useCases: {
      title: "Daandii irraa gara suphaa mirkanaa'eetti.",
      items: [
        {
          num: "01",
          title: "Konkolaachistootaa fi Bulchaa Fleet",
          description:
            "Miidhaa konkolaataa, viidiyoo fi bakka GPS/woredaa daandii irratti qabadhu—gaaffii mirkanaa'e kallattiin gara gaaraajii hayyamameetti ergi.",
          nodes: ["Balaa", "Ragaa", "Poortaalii", "Suphaa"],
        },
        {
          num: "02",
          title: "Daldalaa fi Qabeenya",
          description:
            "Suuqoonni, kaafeen, workshooppiin fi mankuusaan ragaa miidhaa qabeenyaa saffisaan erguun hojiin akka hin dhaabbanne eegu.",
          center: "Galmee",
          spokes: ["Bakka", "Meeshaa", "Viidiyoo", "Madaallii"],
        },
        {
          num: "03",
          title: "Walharkaa Fuudhiinsa Walqabate",
          description:
            "Maamiltoonni, ogeessonni inshuraansii fi gaaraajonni mirkanaa'an yeroo tokko irratti jalqaba irraa hanga suphaan xumuramuutti hojjetu.",
          sources: ["Maamila", "Poortaalii", "Gaaraajii"],
          target: "Suphaa Mirkanaa'e",
        },
      ],
    },
    audience: {
      headline: "Gaaffii beenyaa hundaa bakka balaa irraa gara suphaa mirkanaa'eetti saffisaan ceesisuuf kan ijaarame.",
      lines: [
        "Konkolaachisaa daandii irratti ragaa mirkanaa'e daqiiqaa muraasa keessatti dhaabbata inshuraansii isaatti erguuf.",
        "Bulchaa konkolaattotaa (fleet) konkolaattota miidhaman kallattiin gara gaaraajii inshuraansiin mirkaneessetti qajeelchuuf.",
        "Abbaa qabeenyaa daldalaa hojiin isaa osoo hin dhaabbatin madaallii ariifataa argachuu barbaaduuf.",
        "Maamila damee irra osoo hin deemin qorannoo, mirkaneessaa fi sadarkaa suphaa hunda kallattiin hordofuuf.",
        "Dhaabbilee inshuraansii Itoophiyaa fi gaaraajota suphaa mirkanaa'an galmee ragaa amanamaa tokko irratti waliin hojjetaniif.",
      ],
      closing: "Bakka balaa irraa gara furmaataatti — adeemsa mirkanaa'aa tokko.",
    },
    closingCta: {
      title: "Balaa dura qophaa'aa ta'i.",
      subtitle:
        "Ragaa mirkanaa'e erguu fi gaaffii beenyaa kallattiin hordofuuf PICK bilisaan buufadhu.",
      button: "Android'f Buufadhu",
      helper: "Maamiltootaaf ETB 0 · Android APK · Afaanota Itoophiyaa 5",
      tagline: "Bakka balaa irraa gara suphaa mirkanaa'eetti — adeemsa tokko.",
    },
    footer: {
      description:
        "Waltajjii beenyaa dijitaalaa Itoophiyaa kan maamiltoota, dhaabbilee inshuraansii fi gaaraajota mirkanaa'an walitti hidhu. PICK waltajjii sooftiweerii ti malee dhaabbata inshuraansii miti.",
      howItWorks: "Akkaataa Hojii",
      download: "Buufadhu",
      privacy: "Iccitii",
      forInsurers: "Inshuraansiidhaaf",
      copyright: "© 2027 PICK. Mirgi hundi eegamaa dha.",
    },
    modals: {
      privacyTitle: "Iccitii fi Daangaa Waltajjii",
      privacyBody:
        "PICK suuraa, viidiyoo, bakka fi odeeffannoo balaa ati gaaffii beenyaatiif filatte qofa dabarsa. PICK waltajjii sooftiweerii ti malee dhaabbata inshuraansii hayyama qabu miti.",
      insurersTitle: "Poortaalii Inshuraansii fi Gaaraajota",
      insurersBody:
        "PICK galmee beenyaa qindaa'aa fi amanamaa kallattiin gara Poortaalii Inshuraansiitti dhiyeessa; gamaaggama, odeeffannoo kallattii fi qajeelcha gaaraajota mirkanaa'aniif gargaara.",
      close: "Cufi",
    },
  },

  ti: {
    navCta: "ኣፕ ኣውርድ",
    hero: {
      headline: "ካብ ቦታ ሓደጋ ክሳብ ዝጸደቐ ጽገና — ሓደ ዝተረጋገጸ መስርሕ።",
      subtitle:
        "ዓማዊል፣ ትካላት መድሕንን ዝጸደቑ መሻርኽቲ ጽገናን ዘራኽብ ናይ ኢትዮጵያ ምሉእ ዲጂታላዊ መድረኽ ካሕሳ—ካብ ቀዳመይቲ ደቒቕ ብስእልን ቪድዮን መርትዖ።",
      primaryCta: "ንኣንድሮይድ ኣውርድ",
      caption: "ንዓማዊል ETB 0 · ብዘይ ኢንተርኔት ይሰርሕ · ቀጥታዊ ክትትል ካሕሳን ጽገናን",
    },
    network: {
      eyebrow: "ኣቃውማ መድረኽ",
      title: "ሓደ ዝተራኸበ መርበብ ካሕሳ",
      items: [
        {
          title: "ናይ ዓሚል ኣፕ",
          description:
            "ብቦታን ሰዓትን ዝተረጋገጹ ስእልታትን ቪድዮታትን ጉድኣት ብ5 ቋንቋታት ኢትዮጵያ ኣልዕሉ፣ ደረጃ ምጽዳቕ ብቐጥታ ተኸታተሉ።",
        },
        {
          title: "ፖርታል ትካል መድሕን",
          description:
            "ዝተወደቡን ዘይቅየሩን ሰነዳት ካሕሳ ገምግሙ፣ ክኢላታት መድቡ፣ ቀጥታዊ ሓበሬታ ናብ ዓሚል ልኣኹ።",
        },
        {
          title: "ዝጸደቐ መርበብ ጽገና",
          description:
            "ዝተረጋገጹ ሕቶታት ካሕሳ ብቐጥታ ናብ ብትካል መድሕን ዝጸደቑ ጋራጃትን ማእከላት ጽገናን ኣመሓላልፉ።",
        },
      ],
    },
    hub: {
      eyebrow: "ዝተረጋገጸ ሰነድ ካሕሳ",
      title: "ኩሎም ኣካላት ኣብ ሓደ ዘይቅየር ሰነድ ይሰርሑ።",
      subtitle:
        "PICK ድሕሪ ሓደጋ ኣብ ቀዳሞት ደቓይቕ ዝተረጋገጸ መርትዖ ብምእካብ ዓማዊል፣ ትካላት መድሕንን ጋራጃትን የራኽብ።",
      center: "ዝተረጋገጸ ሰነድ",
      spokes: [
        "ስእልን ቪድዮን",
        "GPS እና ወረዳ",
        "EXIF ሰዓት",
        "ፖርታል መድሕን",
        "ዝጸደቐ ጋራዥ",
      ],
    },
    manifesto: {
      title: "ኩሎም ኣካላት ሓደ እሙን ሰነድ ክካፈሉ እንከለዉ ካሕሳ ይቐላጠፍ።",
      paragraphs: [
        "ድሕሪ ሓደጋ መኪና ወይ ንግዲ ኣብ ኢትዮጵያ ምድንጓይ ዝፍጠር ብጽገና ጥራይ ኣይኮነን። መርትዖ፣ ገምጋም መድሕንን ምርኽኻብ ጋራዥን ኣብ ዝተፈላለዩ ዘይተራኸቡ መንገድታት ክኸዱ እንከለዉ እዩ።",
        "ሓባራዊ ዝተረጋገጸ ሰነድ እንተዘይሃልዩ ዘወርቲ መልሲ ይጽበዩ፣ ጉጅለታት ካሕሳ ዘይተወደበ ሚድያ ይመርጹ፣ ዝጸደቑ ጋራጃት እውን ፍቓድ ይጽበዩ።",
        "PICK ንሰለስቲኦም ኣካላት ኣብ ሓደ ዲጂታላዊ መድረኽ የራኽቦም። ዓማዊል ዝተረጋገጸ መርትዖ ይልእኹ፣ ትካላት መድሕን ኣብ ፖርታሎም ይገምግሙ፣ ዝጸደቑ መሻርኽቲ ጽገና ድማ ብቐጥታ ናብ ስራሕ ይኣትዉ።",
      ],
      closerLine1: "ሓደ ዝተረጋገጸ ሰነድ።",
      closerLine2: "ንስርዓት መድሕን ኢትዮጵያ ዝተሃንጸ።",
    },
    workflow: {
      title: "ካብ ቦታ ሓደጋ ክሳብ ዝጸደቐ ጽገና ብሓደ መስርሕ።",
      start: "ሕቶ ጀምር",
      pills: [
        "ሓደጋን ክፍለ ከተማ/ወረዳን",
        "ብቦታ ዝተረጋገጸ ስእሊ/ቪድዮ",
        "ገምጋም ፖርታል መድሕን",
        "ምጽዳቕን ቀጥታዊ ክትትልን",
        "ምርኽኻብ ጋራዥ",
      ],
      end: "ዝጸደቐ ጽገና",
    },
    features: [
      {
        id: "evidence",
        title: "ዘይቅየር መርትዖ",
        description:
          "ብቐጥታ ካሜራ ዝልዓሉ ስእልታትን ቪድዮታትን ብGPS፣ ብሰርቨር ሰዓትን ምርግጋጽ ድግግምን ካብ ፈለማ እምነት ይፈጥሩ።",
      },
      {
        id: "tracking",
        title: "ቀጥታዊ ክትትል ደረጃታት",
        description:
          "ትካላት መድሕን ንነፍሲ ወከፍ ለውጢ ገምጋምን ምጽዳቕን ብቐጥታ ናብ ኣፕ ይልእኹ—ጨንፈር ምኻድ ኣየድልን።",
      },
      {
        id: "local",
        title: "ንውሽጣዊ ኔትወርክ ዝተሃንጸ",
        description:
          "ብ5 ቋንቋታት ኢትዮጵያ ይሰርሕ፣ ኔትወርክ እንተተቋሪጹ ረቂቕ ይዕቅብ፣ ዳታ ንምቑጣብ ድማ ሚድያ ይጸምቕ።",
      },
    ],
    useCases: {
      title: "ካብ ጎደና ክሳብ ዝጸደቐ ጽገና።",
      items: [
        {
          num: "01",
          title: "ዘወርትን ኣመሓደርቲ ፍሊትን",
          description:
            "ጉድኣት መኪና፣ ቪድዮን ትክክለኛ ቦታ ክፍለ ከተማ/ወረዳን ካብ ቦታ ሓደጋ ልኣኹ—ዝጸደቑ ሕቶታት ድማ ብቐጥታ ናብ ዝጸደቑ ጋራጃት ኣመሓላልፉ።",
          nodes: ["ሓደጋ", "መርትዖ", "ፖርታል", "ጽገና"],
        },
        {
          num: "02",
          title: "ንግድታትን ንብረትን",
          description:
            "ድኳናት፣ ካፌታት፣ ዎርክሾፓትን መኽዘናትን መርትዖ ጉድኣት ንብረት ብቕልጡፍ ብምልኣኽ ስርሖም ከይተቋረጸ የቐጽሉ።",
          center: "ሰነድ ካሕሳ",
          spokes: ["ቦታ", "መሳርሒ", "ቪድዮ", "ገምጋም"],
        },
        {
          num: "03",
          title: "ዝተራኸበ ምርኽኻብ",
          description:
            "ዓማዊል፣ ክኢላታት መድሕንን ዝጸደቑ መሻርኽቲ ጽገናን ካብ ፈላማይ ሪፖርት ክሳብ ምዝዛም ጽገና ብሓደ ሰሌዳ ግዜ ይሰርሑ።",
          sources: ["ዓሚል", "ፖርታል", "ጋራዥ"],
          target: "ዝጸደቐ ጽገና",
        },
      ],
    },
    audience: {
      headline: "ንነፍሲ ወከፍ ሕቶ ካሕሳ ካብ ቦታ ሓደጋ ክሳብ ዝጸደቐ ጽገና ንምብጻሕ ዝተሃንጸ።",
      lines: [
        "ኣብ ጎደና ኮይኑ ዝተረጋገጸ መርትዖ ኣብ ውሽጢ ደቓይቕ ናብ ትካል መድሕኑ ንዝልእኽ ዘዋሪ።",
        "ዝተጎድኣ መኻይን ብቐጥታ ናብ ብትካል መድሕን ዝጸደቑ ጋራጃት ንዝመርሕ ኣመሓዳሪ ፍሊት።",
        "ስራሑ ከይተቋረጸ ቅልጡፍ ገምጋም ንዝደሊ ወናኒ ንግዲ።",
        "ጨንፈር ከይዘረ ንነፍሲ ወከፍ ገምጋም፣ ምጽዳቕን ደረጃ ጽገናን ብቐጥታ ንዝከታተል ዓሚል።",
        "ኣብ ሓደ ዘይቅየር ዝተረጋገጸ ሰነድ ንዝሰርሑ ትካላት መድሕን ኢትዮጵያን ዝጸደቑ መሻርኽቲ ጽገናን።",
      ],
      closing: "ካብ ቦታ ሓደጋ ክሳብ መዕለቢ — ሓደ ዝተረጋገጸ መስርሕ።",
    },
    closingCta: {
      title: "ሓደጋ ከይተፈጥረ ድሉው ኩን።",
      subtitle: "ዝተረጋገጸ መርትዖ ንምልኣኽን ካሕሳ ብቐጥታ ንምክትታልን PICK ብነጻ ኣውርድ።",
      button: "ንኣንድሮይድ ኣውርድ",
      helper: "ንዓማዊል ETB 0 · Android APK · 5 ቋንቋታት ኢትዮጵያ",
      tagline: "ካብ ቦታ ሓደጋ ክሳብ ዝጸደቐ ጽገና — ሓደ ዝተረጋገጸ መስርሕ።",
    },
    footer: {
      description:
        "ዓማዊል፣ ትካላት መድሕንን ዝጸደቑ መሻርኽቲ ጽገናን ዘራኽብ ዲጂታላዊ መድረኽ ካሕሳ ኢትዮጵያ። PICK መድረኽ ሶፍትዌር እዩ፣ ፍቓድ ዘለዎ ትካል መድሕን ኣይኮነን።",
      howItWorks: "ከመይ ይሰርሕ",
      download: "ኣውርድ",
      privacy: "ብሕትውና",
      forInsurers: "ንትካላት መድሕን",
      copyright: "© 2027 PICK። መሰሉ ዝተሓለወ እዩ።",
    },
    modals: {
      privacyTitle: "ብሕትውናን ደረት መድረኽን",
      privacyBody:
        "PICK ነቶም ንሕቶ ካሕሳኹም ዝመረጽኩምዎም ስእልታት፣ ቪድዮታት፣ ቦታን ዝርዝር ሓደጋን ጥራይ የመሓላልፍ። PICK መድረኽ ሶፍትዌር እምበር ፍቓድ ዘለዎ ትካል መድሕን ኣይኮነን።",
      insurersTitle: "ፖርታል መድሕንን መርበብ ጽገናን",
      insurersBody:
        "PICK ዝተወደቡን ዝተረጋገጹን ሰነዳት ካሕሳ ብቐጥታ ናብ ፖርታል መድሕን የቕርብ፤ ገምጋም፣ ቀጥታዊ ሓበሬታን ምምሕልላፍ ናብ ዝጸደቑ ጋራጃትን የኽእል።",
      close: "ዕጾ",
    },
  },

  so: {
    navCta: "Soo Dego App-ka",
    hero: {
      headline: "Goobta shilka ilaa dayactir la ansixiyey — hal hannaan.",
      subtitle:
        "Madal dijitaal ah oo Itoobiya leedahay taas oo isku xirta macaamiisha caymiska, shirkadaha caymiska, iyo xarumaha dayactirka ee la ansixiyey—iyadoo leh caddayn sawir iyo muuqaal oo degdeg ah.",
      primaryCta: "Android Ka Soo Dego",
      caption: "Macaamiisha ETB 0 · Offline ayuu u shaqeeyaa · La socodka tooska ah",
    },
    network: {
      eyebrow: "QAAB-DHISMEEDKA MADASHA",
      title: "Hal Shabakad Sheegasho oo Isku Xiran",
      items: [
        {
          title: "App-ka Macmiilka",
          description:
            "Qaad sawirro iyo muuqaallo goob iyo waqti ku suntan oo ku baxa 5 luqadood oo Itoobiyaan ah, si toos ahna ula soco ansixinta.",
        },
        {
          title: "Barta Shirkadda Caymiska",
          description:
            "Dib u eeg diiwaannada sheegashada ee habaysan oo aan la beddeli karin, u xilsaar saraakiil, una dir cusboonaysiin toos ah macmiilka.",
        },
        {
          title: "Shabakadda Dayactirka",
          description:
            "U gudbi sheegashooyinka la hubiyey si toos ah garaashyada iyo xarumaha dayactirka ee uu caymisku ansixiyey.",
        },
      ],
    },
    hub: {
      eyebrow: "DIIWAAN LA HUBIYEY",
      title: "Dhinac kasta wuxuu ku shaqeeyaa hal diiwaan oo aan la beddeli karin.",
      subtitle:
        "PICK wuxuu daqiiqadaha ugu horreeya ee shilka kadib ururiyaa caddayn la hubiyey, wuxuuna isku xiraa macaamiisha, caymiska, iyo garaashyada la ansixiyey.",
      center: "Diiwaan La Hubiyey",
      spokes: [
        "Sawir & Muuqaal",
        "GPS & Woreda",
        "Waqtiga EXIF",
        "Barta Caymiska",
        "Garaash Ansax ah",
      ],
    },
    manifesto: {
      title: "Sheegashooyinku way dhaqso badan yihiin marka dhinac kasta wadaago hal diiwaan.",
      paragraphs: [
        "Shil gaari ama khasaare ganacsi kadib, dib-u-dhacu Itoobiya kama yimaado dayactirka oo keliya. Wuxuu bilowdaa marka caddaynta goobta, dib-u-eegista caymiska, iyo wareejinta garaashku ku kala jiraan kanaallo aan isku xirnayn.",
        "Haddii aanu jirin diiwaan wadaag ah oo la hubiyey, darawalladu waxay sugaan jawaab, kooxaha caymisku waxay kala saaraan sawirro aan habaysnayn, garaashyaduna waxay sugaan oggolaansho.",
        "PICK wuxuu saddexda dhinacba ku kulmiyaa hal madal oo deggan. Macaamiishu waxay diraan caddayn la hubiyey, shirkadaha caymisku waxay ku eegaan Barta Caymiska, xarumaha dayactirkuna waxay si toos ah u galaan hawsha.",
      ],
      closerLine1: "Hal diiwaan oo la hubiyey.",
      closerLine2: "Loogu dhisay nidaamka caymiska Itoobiya.",
    },
    workflow: {
      title: "Goobta shilka ilaa dayactir la ansixiyey hal socod gudahood.",
      start: "Bilow Sheegasho",
      pills: [
        "Shilka & Subcity/Woreda",
        "Sawir & Muuqaal GPS",
        "Dib-u-eegista Barta",
        "Ansixin & La-socod",
        "Wareejinta Garaashka",
      ],
      end: "Dayactir Ansax ah",
    },
    features: [
      {
        id: "evidence",
        title: "Caddayn Aan La Beddeli Karin",
        description:
          "Sawirro iyo muuqaallo toos looga qaado kamaradda oo leh GPS, waqtiga server-ka, iyo hubinta nuqullada ayaa kalsooni abuura.",
      },
      {
        id: "tracking",
        title: "La-socodka Marxaladaha",
        description:
          "Shirkadaha caymisku waxay si toos ah app-ka ugu soo diraan marxalad kasta oo dib-u-eegis iyo ansixin ah—uma baahnid inaad laamaha tagto.",
      },
      {
        id: "local",
        title: "Loogu Dhisay Shabakadaha Maxalliga ah",
        description:
          "Wuxuu ku shaqeeyaa 5 luqadood oo Itoobiyaan ah, qabyo ayuu kaydiyaa marka khadku go'o, wuxuuna yareeyaa cabbirka xogta.",
      },
    ],
    useCases: {
      title: "Wadada ilaa dayactir la ansixiyey.",
      items: [
        {
          num: "01",
          title: "Darawallada & Maamulayaasha Fleet",
          description:
            "Ka qaad sawirrada waxyeellada, muuqaalka, iyo goobta GPS/woreda wadada—sheegashada la ansixiyeyna si toos ah ugu gudbi garaashyada.",
          nodes: ["Shil", "Caddayn", "Barta", "Dayactir"],
        },
        {
          num: "02",
          title: "Ganacsiyada & Hantida",
          description:
            "Dukaamada, maqaayadaha, warshadaha yaryar, iyo bakhaarradu si degdeg ah ayey u soo gudbiyaan caddaynta khasaaraha si shaqadu u sii socoto.",
          center: "Diiwaan",
          spokes: ["Goob", "Qalab", "Muuqaal", "Qiimeyn"],
        },
        {
          num: "03",
          title: "Wareejin Isku Xiran",
          description:
            "Macaamiisha, saraakiisha caymiska, iyo xarumaha dayactirka ee la ansixiyey waxay ku wada shaqeeyaan hal jadwal min bilow ilaa dhammaad.",
          sources: ["Macmiil", "Barta Caymiska", "Garaash"],
          target: "Dayactir Ansax ah",
        },
      ],
    },
    audience: {
      headline: "Waxaa loo dhisay in sheegasho kasta oo caymis ah laga dhaqaajiyo goobta shilka ilaa dayactir la ansixiyey.",
      lines: [
        "Darawalka wadada taagan ee caddayn la hubiyey daqiiqado gudahood ugu diraya shirkaddiisa caymiska.",
        "Maamulaha gaadiidka ee baabuurta waxyeelloobay si toos ah ugu hagaya garaashyada uu caymisku ansixiyey.",
        "Ganacsadaha u baahan qiimeyn degdeg ah si shaqadiisu u sii socoto hakad la'aan.",
        "Macmiilka si toos ah ula socda dib-u-eegista, ansixinta, iyo marxalad kasta oo dayactir ah—isagoon laamaha daba ordayn.",
        "Shirkadaha caymiska Itoobiya iyo xarumaha dayactirka ee la ansixiyey ee ku wada shaqeeya hal diiwaan oo aan la beddeli karin.",
      ],
      closing: "Goobta shilka ilaa xallinta — hal hannaan oo la hubiyey.",
    },
    closingCta: {
      title: "Diyaar ahow ka hor inta uusan shil dhicin.",
      subtitle:
        "Soo dego PICK bilaash maanta si aad u dirto caddayn la hubiyey ulana socoto sheegashada.",
      button: "Android Ka Soo Dego",
      helper: "Macaamiisha ETB 0 · Android APK · 5 luqadood oo Itoobiyaan ah",
      tagline: "Goobta shilka ilaa dayactir la ansixiyey — hal hannaan.",
    },
    footer: {
      description:
        "Madal dijitaal ah oo Itoobiya leedahay oo isku xirta macaamiisha, shirkadaha caymiska, iyo xarumaha dayactirka ee la ansixiyey. PICK waa software, ma aha shirkad caymis.",
      howItWorks: "Siduu U Shaqeeyo",
      download: "Soo Dego",
      privacy: "Qarsoodi",
      forInsurers: "Shirkadaha Caymiska",
      copyright: "© 2027 PICK. Xuquuqda oo dhan way dhowran tahay.",
    },
    modals: {
      privacyTitle: "Qarsoodiga & Xuduudda Madasha",
      privacyBody:
        "PICK wuxuu gudbiyaa oo keliya sawirrada, muuqaallada, goobta, iyo faahfaahinta shilka ee aad u doorato sheegashadaada. PICK waa madal software—ma aha shirkad caymis oo shati leh.",
      insurersTitle: "Barta Caymiska & Shabakadda Dayactirka",
      insurersBody:
        "PICK wuxuu diiwaannada sheegashada ee habaysan si toos ah ugu gudbiyaa Barta Caymiska si saraakiishu u eegaan, cusboonaysiin toos ah ugu diraan macaamiisha, uguma gudbiyaan garaashyada la ansixiyey.",
      close: "Xir",
    },
  },
};
