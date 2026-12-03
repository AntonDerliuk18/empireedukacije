export interface CourseItem {
  id: string;
  levelGroup: "pocetnici" | "frizeri";
  levelLabel: string;
  title: string;
  shortTitle: string;
  duration: string;
  durationShort: string;
  priceEur: number;
  priceFormatted: string;
  installmentNote: string;
  monthlyFrom: string;
  support: string;
  image: string;
  imagePosition: string;
  summary: string;
  outcome: string;
  isFlagship?: boolean;
  badge?: string;
  roiClients: number;
  steps: string[];
  highlights: string[];
  syllabus: string[];
}

export interface FranchiseTier {
  id: "1y" | "2y";
  label: string;
  shortLabel: string;
  discountPct: number;
  discountText: string;
  savingsEur: number;
  savingsFormatted: string;
  netCostFormatted: string;
  statusTitle: string;
  badge: string;
  bookingNote: string;
}

export interface FranchiseBenefitCard {
  icon: "edu" | "mentor" | "swap" | "promo" | "diploma" | "bonus";
  title: string;
  desc: string;
}

export type GalleryCategory = "plavi" | "prijelaz" | "volumen";

export interface GalleryItem {
  src: string;
  alt: string;
  label: string;
  category: GalleryCategory;
  technique: string;
  detail: string;
  objectPosition?: string;
}

export const galleryCategories: { id: "all" | GalleryCategory; label: string }[] = [
  { id: "all", label: "Svi radovi" },
  { id: "plavi", label: "Plavi tonovi" },
  { id: "prijelaz", label: "Prirodni prijelaz" },
  { id: "volumen", label: "Volumen" }
];

export interface TestimonialItem {
  name: string;
  image: string;
  quote: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface SelectOption {
  value: string;
  label: string;
  meta?: string;
}

export interface HotspotItem {
  id: string;
  x: number;
  y: number;
  title: string;
  desc: string;
}

export const EMPIRE_DATA = {
  brand: "Empire Beauty",
  city: "Osijek",
  address: "Ul. Josipa Jurja Strossmayera 39, 31000 Osijek",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Ul.+Josipa+Jurja+Strossmayera+39%2C+31000+Osijek",
  phoneDisplay: "+385 99 5467 466",
  phoneHref: "tel:+385995467466",
  email: "empire.beauty.hr@gmail.com",
  emailHref: "mailto:empire.beauty.hr@gmail.com",
  whatsappNumber: "385995467466",
  whatsappUrl: "https://wa.me/385995467466",
  telegramUrl: "https://t.me/empire_hair",
  instagramUrl: "https://www.instagram.com/empire_hair.hr?igsh=c3B2ODQzemc3cGh2&utm_source=qr",
  facebookUrl: "https://www.facebook.com/share/1AAq3sX8Wa/",
  tiktokUrl: "https://www.tiktok.com/@empire_beauty_?_t=ZN-90oqhRQlE5W&_r=1",
  viberUrl: "viber://chat?number=%2B385995467466",
  csvUrl: "/cjenik.csv",

  founder: {
    name: "Olga Kovtunets",
    role: "Međunarodna majstorica i edukatorica za nadogradnju prirodne kose",
    avatarImage: "/assets/web/avatar-olga.webp",
    quote: "„Ne podučavam samo tehniku. Svaku polaznicu vodim do savršenstva.“",
    bioParagraphs: [
      "Međunarodna sam majstorica za nadogradnju prirodne kose s 9 godina iskustva. Usavršavala sam se kod tehnologa vodećih europskih tvrtki u Varšavi i Kijevu.",
      "Nakon edukacije u Varšavi započela sam kao asistentica u jednom od najboljih salona te prošla sve faze od kapsuliranja kose do izrade premium proizvoda. U Kijevu sam savladala proizvodnju tresseva, clip-in nastavaka i koloristiku za svaku teksturu kose.",
      "Danas mi u Osijek na nadogradnju dolaze klijentice iz cijele Hrvatske, Švedske, Njemačke i Švicarske. Razvila sam vlastiti sustav rada Empire Extension temeljen na preciznosti i očuvanju zdravlja prirodne kose."
    ],
    stats: [
      { value: "9+", num: 9, suffix: "+", label: "godina iskustva u beauty industriji" },
      { value: "200+", num: 200, suffix: "+", label: "zadovoljnih klijentica diljem Europe" },
      { value: "3", num: 3, suffix: "", label: "autorske metode edukacije" }
    ],
    mission: "Moja najveća vrijednost je očuvanje zdravlja i kvalitete kose klijentica. Zato osobno educiram svakog majstora i pokazujem sve nijanse struke koje izvedbu čine sigurnom i neprimjetnom."
  },

  courses: [
    {
      id: "osnovna",
      levelGroup: "pocetnici",
      levelLabel: "Za početnike i asistente",
      title: "Osnovna edukacija za kapsulatore i asistente",
      shortTitle: "Osnovna edukacija",
      duration: "1 dan (teorija i praksa)",
      durationShort: "1 dan",
      priceEur: 700,
      priceFormatted: "700 €",
      installmentNote: "2 do 4 rate",
      monthlyFrom: "od 175 €/mj.",
      support: "Certifikat po završetku",
      image: "/assets/web/course-01-osnovna.webp",
      imagePosition: "50% 18%",
      summary: "Praktične osnove rada s ekstenzijama za buduće asistente, kapsulatore i početnike koji žele savladati pripremu kose.",
      outcome: "Temelj za samostalan rad kao kapsulator ili asistent u salonu.",
      roiClients: 3,
      steps: ["Teorija i boje", "Praksa kapsuliranja", "Certifikat"],
      highlights: [
        "Priprema i ručno kapsuliranje talijanskim keratinom",
        "Usklađivanje nijansi s kartom boja za neprimjetan spoj",
        "Praktična asistencija majstoru u stvarnom radu"
      ],
      syllabus: [
        "Učenje različitih metoda kapsuliranja kose",
        "Priprema i kapsuliranje kose (keratinski spojevi)",
        "Rad s kartom boja i odabir idealnih nijansi za klijenta",
        "Asistiranje majstoru pri nadogradnji kose",
        "Potvrda (certifikat) po završetku"
      ]
    },
    {
      id: "napredna",
      levelGroup: "frizeri",
      levelLabel: "Za frizere i majstore",
      title: "Napredna obuka za stručnjake u nadogradnji kose",
      shortTitle: "Napredna obuka",
      duration: "1 dan (teorija i praksa)",
      durationShort: "1 dan",
      priceEur: 1000,
      priceFormatted: "1.000 €",
      installmentNote: "2 do 4 rate",
      monthlyFrom: "od 250 €/mj.",
      support: "1 mjesec podrške i certifikat",
      image: "/assets/web/course-02-napredna.webp",
      imagePosition: "50% 24%",
      summary: "Za iskusne frizere i majstore koji već rade s ekstenzijama, a žele usavršiti tehniku, korekcije, brzinu i preciznost spojeva.",
      outcome: "Podizanje kvalitete, brzine i sigurnosti rada s postojećim klijentima.",
      roiClients: 4,
      steps: ["Analiza tehnike", "Brzina i koloristika", "Certifikat i 1 mj. podrške"],
      highlights: [
        "Korekcija postave ruku i ubrzanje rada bez gubitka preciznosti",
        "Napredno kombiniranje tekstura, duljina i prijelaza boja",
        "Mentorska podrška mjesec dana nakon završene radionice"
      ],
      syllabus: [
        "Analiza i korekcija tvoje dosadašnje tehnike",
        "Vježbe pravilne postave ruku",
        "Povećanje brzine i preciznosti rada",
        "Odabir tekstura, boja i dužina po mjeri klijenta",
        "Uvod u koloristiku pri nadogradnji",
        "Tajne idealnih spojeva za dugotrajnost",
        "Podrška nakon obuke (1 mjesec)",
        "Certifikat po završetku"
      ]
    },
    {
      id: "profesionalna",
      levelGroup: "pocetnici",
      levelLabel: "Kompletna obuka od nule",
      title: "Profesionalna obuka od nule do stručnjaka",
      shortTitle: "Profesionalna obuka",
      duration: "2 dana (1. dan teorija, 2. dan praksa)",
      durationShort: "2 dana",
      priceEur: 1500,
      priceFormatted: "1.500 €",
      installmentNote: "2 do 4 rate",
      monthlyFrom: "od 375 €/mj.",
      support: "3 mjeseca podrške i certifikat",
      image: "/assets/web/course-03-profesionalna.webp",
      imagePosition: "50% 30%",
      summary: "Cjelovit put u novu profesiju: od prvih osnova rada s prirodnom kosom do potpuno samostalnog rada s klijenticama u salonu.",
      outcome: "Samostalno pružanje usluga uz prihod veći od 1.000 € već s prvim klijentima.",
      isFlagship: true,
      badge: "Najtraženiji program",
      roiClients: 6,
      steps: ["1. dan Teorija", "2. dan Praksa", "Certifikat i 3 mj. podrške"],
      highlights: [
        "Potpuno savladavanje tehnike od nule do samostalnog rada",
        "Tajne neprimjetnih i čvrstih mikro-kapsula za dugotrajnost",
        "3 mjeseca izravne mentorske podrške Olge Kovtunets"
      ],
      syllabus: [
        "Osnove rada s prirodnom kosom",
        "Priprema i kapsuliranje (keratinski spojevi)",
        "Različite tehnike kapsuliranja",
        "Korekcija nadogradnji",
        "Pravilna postava ruku",
        "Individualni odabir tekstura, boja i dužine za svakog klijenta",
        "Osnove koloristike za nadogradnju",
        "Tajne neprimjetnih i čvrstih spojeva za dugotrajnost",
        "Podrška 3 mjeseca nakon obuke",
        "Certifikat po završetku"
      ]
    },
    {
      id: "izrada",
      levelGroup: "frizeri",
      levelLabel: "Individualni program",
      title: "Individualna edukacija za izradu proizvoda od kose",
      shortTitle: "Izrada tresseva i repova",
      duration: "3 dana (1 dan teorija, 2 dana praksa)",
      durationShort: "3 dana",
      priceEur: 1000,
      priceFormatted: "1.000 €",
      installmentNote: "2 do 4 rate",
      monthlyFrom: "od 250 €/mj.",
      support: "Materijali uključeni, 3 mj. podrške",
      image: "/assets/web/course-04-izrada.webp",
      imagePosition: "50% 14%",
      summary: "Za frizere, stručnjake i tvrtke koje žele izrađivati personalizirane tresseve i repove od prirodne kose za klijente, kazalište, film i TV.",
      outcome: "Samostalna izrada, prodaja ili iznajmljivanje gotovih proizvoda od kose. Nova kosa kupuje se zasebno.",
      roiClients: 4,
      steps: ["1. dan Teorija", "2. i 3. dan Izrada", "Certifikat i 3 mj. podrške"],
      highlights: [
        "Rad sa strojem za tresseve i sheme profesionalnog pletenja",
        "Izrada personaliziranih repova i umetaka po mjeri klijenta",
        "Svi radni materijali i 3 mjeseca podrške uključeni u cijenu"
      ],
      syllabus: [
        "Odabir kose prema boji i duljini",
        "Individualni odabir veličine i konstrukcije proizvoda prema potrebama klijenta",
        "Priprema kose za rad",
        "Rad sa strojem za izradu tresseva",
        "Upoznavanje sa shemama pletenja",
        "Izrada tresseva i šivanje repova",
        "Praktična primjena naučenih vještina",
        "Podrška nakon edukacije tijekom 3 mjeseca",
        "Certifikat nakon završetka edukacije"
      ]
    }
  ] as CourseItem[],

  signature: {
    image: "/assets/web/work-07.webp",
    alt: "Makro prikaz neprimjetnih keratinskih mikro-kapsula uz korijen plave kose",
    title: "Neprimjetni mikro-spojevi pod povećalom",
    copy: "Svaka keratinska kapsula oblikuje se ručno prema gustoći prirodnog pramena. Nema zatezanja korijena, nema vidljivih prijelaza i kosa ostaje zdrava.",
    hotspots: [
      {
        id: "kapsula",
        x: 34,
        y: 52,
        title: "Mikro-kapsula",
        desc: "Ručno oblikovani talijanski keratin debljine zrna riže, neprimjetan pod prstima."
      },
      {
        id: "korijen",
        x: 62,
        y: 38,
        title: "Bez opterećenja korijena",
        desc: "Pravilna raspodjela težine pramena čuva prirodni korijen i zdrav rast kose."
      },
      {
        id: "prijelaz",
        x: 50,
        y: 74,
        title: "Prirodan prijelaz",
        desc: "Precizno usklađena nijansa spoja i teksture dlake bez vidljive granice."
      }
    ] as HotspotItem[]
  },

  /* Strictly 7 unique works; work-07.webp stays exclusively in Signature */
  gallery: [
    {
      src: "/assets/web/work-08.webp",
      alt: "Dugotrajna plava nadogradnja kose oblikovana u valove",
      label: "Plavi valovi i punoća",
      category: "plavi",
      technique: "Mikro-kapsule",
      detail: "Topla biserno-plava nijansa raspoređena u mikro-kapsulama za prirodno kretanje valova.",
      objectPosition: "50% 20%"
    },
    {
      src: "/assets/web/work-01.webp",
      alt: "Prirodan prijelaz i sjaj nadograđene svijetle kose",
      label: "Prirodni prijelaz",
      category: "prijelaz",
      technique: "Prirodni prijelaz",
      detail: "Glatko stapanje prirodne duljine i ekstenzija bez vidljive granice pod prstima.",
      objectPosition: "50% 22%"
    },
    {
      src: "/assets/web/work-02.webp",
      alt: "Ujednačena duljina i hladna plava nijansa kose",
      label: "Korekcija i sjaj",
      category: "plavi",
      technique: "Koloristika",
      detail: "Precizno miješanje dvaju hladnih tonova za besprijekorno ujednačen izgled.",
      objectPosition: "50% 22%"
    },
    {
      src: "/assets/web/work-03.webp",
      alt: "Koloristički usklađena bakrena nijansa ekstenzija",
      label: "Bakrena koloristika",
      category: "prijelaz",
      technique: "Koloristika",
      detail: "Ručno nijansirani pramenovi tople bakrene boje uz očuvanje strukture dlake.",
      objectPosition: "50% 22%"
    },
    {
      src: "/assets/web/work-04.webp",
      alt: "Svilenkasta završnica i zdrav vrh kose nakon tretmana",
      label: "Gustoća do vrhova",
      category: "volumen",
      technique: "Volumen",
      detail: "Dodana punoća po cijeloj dužini za tanku kosu s prirodno laganim korijenom.",
      objectPosition: "50% 24%"
    },
    {
      src: "/assets/web/work-05.webp",
      alt: "Rad na strukturi tamnije kose uz čiste spojeve",
      label: "Precizni spojevi",
      category: "prijelaz",
      technique: "Mikro-kapsule",
      detail: "Kombinacija tamnosmeđih pramenova oblikovanih prema gustoći prirodnog tjemena.",
      objectPosition: "50% 24%"
    },
    {
      src: "/assets/web/work-06.webp",
      alt: "Gotov izgled klijentice nakon pune nadogradnje",
      label: "Salonski volumen",
      category: "volumen",
      technique: "Volumen",
      detail: "Potpuna transformacija gustoće i duljine s dugotrajnom udobnošću pri nošenju.",
      objectPosition: "50% 22%"
    }
  ] as GalleryItem[],

  testimonials: [
    {
      name: "Natalija Tuškan",
      image: "/assets/web/testimonial-01-natalija.webp",
      quote: "Nakon obuke osjećam se puno sigurnije u svom radu i imam više samopouzdanja kada pristupam klijentici i njezinoj kosi. Naučila sam stvari koje su mi prije bile potpuno nove i shvatila koliko znanja, preciznosti i ljubavi stoji iza lijepo napravljene nadogradnje."
    },
    {
      name: "Anastasia Zhovtalyuk",
      image: "/assets/web/testimonial-02-anastasia.webp",
      quote: "Edukacija je prošla odlično. Sve je bilo detaljno i jasno objašnjeno, svaki korak je bio prikazan, a bilo je puno praktičnog rada i korisnih savjeta. Mogla sam pokušavati, pogriješiti i ponovno pokušati. Uz takvu podršku bilo je lako i ugodno učiti."
    },
    {
      name: "Svetlana Simonenko",
      image: "/assets/web/testimonial-03-svetlana.webp",
      quote: "Zahvaljujem Olgi Kovtunets na izvrsnoj edukaciji kapsuliranja kose te izrade tresseva i repova. Odlična je edukatorica, sve objašnjava jasno i razumljivo. Hvala od srca."
    }
  ] as TestimonialItem[],

  franchise: {
    title: "Empire Franšiza za salone i majstore",
    subtitle: "Partnerski B2B program za salone i privatne majstore koji žele razvijati profesionalnu nadogradnju kose uz europske standarde, veleprodajne uvjete i promociju brenda.",
    minCommitment: "Od 5.000 € godišnje",
    contractNote: "Ugovor na najmanje 1 godinu uz nabavu kose i alata od najmanje 5.000 € godišnje.",
    discounts: [
      { term: "Ugovor na 1 godinu", value: "10% veleprodajnog popusta" },
      { term: "Ugovor na 2 godine", value: "20% veleprodajnog popusta" }
    ],
    tiers: [
      {
        id: "1y",
        label: "Ugovor 1 godina (10%)",
        shortLabel: "1 godina (10%)",
        discountPct: 10,
        discountText: "10% popusta",
        savingsEur: 500,
        savingsFormatted: "500 €",
        netCostFormatted: "4.500 €",
        statusTitle: "Partner Empire",
        badge: "Standardni partnerski ugovor",
        bookingNote: "Odabrani uvjeti: Ugovor na 1 godinu (10% veleprodajnog popusta)"
      },
      {
        id: "2y",
        label: "Ugovor 2 godine (20%)",
        shortLabel: "2 godine (20%)",
        discountPct: 20,
        discountText: "20% popusta",
        savingsEur: 1000,
        savingsFormatted: "1.000 €",
        netCostFormatted: "4.000 €",
        statusTitle: "Ambassador Empire",
        badge: "Prioritetni status i maksimalni rabat",
        bookingNote: "Odabrani uvjeti: Ugovor na 2 godine (20% veleprodajnog popusta)"
      }
    ] as FranchiseTier[],
    image: "/assets/web/course-02-napredna.webp",
    benefits: [
      "Besplatna edukacija jedne od metoda (talijanska metoda, hladna metoda ili izrada dodataka)",
      "Konzultacije za odabir kose, tehnička i cjelogodišnja mentorska podrška",
      "Mogućnost zamjene nijansi kose koje nisu tražene u salonu",
      "Promocija partnera na društvenim mrežama brenda (objave, preporuke, spominjanja)",
      "Diploma Ambassador Empire kao potvrda statusa i razine partnera",
      "Dodatni bonusi i privilegije pri produženju ugovora"
    ],
    benefitCards: [
      {
        icon: "edu",
        title: "Besplatna edukacija",
        desc: "Jedna metoda po izboru (talijanska, hladna ili izrada dodataka) uključena u ugovor."
      },
      {
        icon: "mentor",
        title: "Cjelogodišnja podrška",
        desc: "Konzultacije za odabir kose i izravna tehnička mentorska pomoć tijekom cijele godine."
      },
      {
        icon: "swap",
        title: "Zamjena nijansi kose",
        desc: "Zamjena slabije traženih nijansi za one koje najbrže prodajete u svom salonu."
      },
      {
        icon: "promo",
        title: "Promocija partnera",
        desc: "Službene preporuke, spominjanja i objave vašeg salona na mrežama brenda."
      },
      {
        icon: "diploma",
        title: "Diploma Ambassador",
        desc: "Potvrda partnerskog statusa i europskog standarda rada Empire Extension."
      },
      {
        icon: "bonus",
        title: "Bonusi pri produženju",
        desc: "Dodatne pogodnosti i prioritetne pošiljke kose prilikom svakog produženja."
      }
    ] as FranchiseBenefitCard[]
  },

  faq: [
    {
      q: "Hoću li nakon 2 dana edukacije moći raditi samostalno?",
      a: "Da. Program je osmišljen tako da nakon dva dana radite samostalno, a ako želite još prakse, možete dogovoriti dodatne sate u salonu u Osijeku."
    },
    {
      q: "Koji alati su potrebni za početak edukacije i gdje ih mogu nabaviti?",
      a: "Za tečaj su potrebni: lemilica za keratin, kliješta za nadogradnju kose, kliješta za skidanje kose, kliješta za izradu kapsula, zaštitni prstenovi, keratin, špangice za kosu i češalj s jednom linijom. Sve alate možete kupiti kod nas ili doći sa svojima."
    },
    {
      q: "Mogu li kod vas kupiti kosu za edukaciju i rad?",
      a: "Da. Dostupan je start paket od 400 g prirodne kose po veleprodajnoj cijeni, a nakon toga je moguće zamijeniti grame za bilo koje boje i dužine po potrebi."
    },
    {
      q: "Mogu li platiti tečaj na rate?",
      a: "Da, tečaj možete platiti u 2 do 4 mjesečne rate."
    },
    {
      q: "Koliko brzo se tečaj isplati i koliko se može zaraditi nadogradnjom kose?",
      a: "Mnoge majstorice već s prvim klijenticama zarađuju 1.000 € mjesečno i više, ovisno o broju termina i regiji."
    },
    {
      q: "Pomažete li u promociji i marketinškoj podršci?",
      a: "Svaka edukacija uključuje marketinški teorijski dio. Aktivna promocija i reklamna podrška na društvenim mrežama pruža se partnerima koji sklope Empire franšizu."
    }
  ] as FaqItem[],

  legal: {
    company: "EMPIRE BEAUTY j.d.o.o. za usluge i trgovinu",
    details: "OIB: 32289196525, MBS: 030298718, Trgovački sud u Osijeku, Temeljni kapital: 10,00 EUR (uplaćen u cijelosti), Uprava: Olha Kovtunets.",
    vatNote: "Nismo u sustavu PDV-a (PDV nije obračunat temeljem čl. 90. st. 2. Zakona o PDV-u).",
    priceNotice: "Objava cjenika (NN 101/2026): cjenik usluga u strojno čitljivom obliku; prethodne verzije dostupne su 30 dana."
  },

  bookingOptions: [
    { value: "Osnovna edukacija za kapsulatore i asistente (1 dan, 700 €)", label: "Osnovna edukacija za kapsulatore", meta: "1 dan, 700 €" },
    { value: "Napredna obuka za stručnjake (1 dan, 1.000 €)", label: "Napredna obuka za stručnjake", meta: "1 dan, 1.000 €" },
    { value: "Profesionalna obuka od nule do stručnjaka (2 dana, 1.500 €)", label: "Profesionalna obuka od nule", meta: "2 dana, 1.500 €" },
    { value: "Individualna izrada tresseva i repova (3 dana, 1.000 €)", label: "Individualna izrada tresseva i repova", meta: "3 dana, 1.000 €" },
    { value: "Empire Franšiza za salone i majstore (od 5.000 €/god.)", label: "Empire Franšiza za salone", meta: "od 5.000 €/god." },
    { value: "Nadogradnja kose u salonu (konzultacija u Osijeku)", label: "Nadogradnja kose u salonu", meta: "Konzultacija, Osijek" }
  ] as SelectOption[]
};
