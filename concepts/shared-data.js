(function () {
  "use strict";

  const BRAND_SVG = `<svg viewBox="0 0 44 44" width="36" height="36" fill="none" aria-hidden="true" class="eb-mark">
    <rect x="2" y="2" width="40" height="40" rx="8" stroke="currentColor" stroke-width="1.35"/>
    <path d="M12.5 13.5H22.5M12.5 22H20.5M12.5 30.5H22.5M12.5 13.5V30.5" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M25.5 13.5H30C32.2 13.5 33.8 15 33.8 17.2C33.8 19.2 32.3 20.8 30 21.1C32.7 21.4 34.4 23.2 34.4 25.8C34.4 28.6 32.4 30.5 29.6 30.5H25.5V13.5Z" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/>
  </svg>`;

  const ICONS = {
    menu: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
    close: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6l-12 12"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z"/></svg>`,
    telegram: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.5 4.5L2.8 11.7c-.8.3-.8 1.4.1 1.7l4.6 1.5 1.8 5.4c.2.7 1.1.9 1.6.4l2.7-2.7 4.9 3.6c.6.4 1.5.1 1.7-.7l3.2-15c.2-.9-.7-1.6-1.9-1.4z"/><path d="M7.5 14.9L18.5 7.5"/></svg>`,
    mapPin: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="2.8"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
    tiktok: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>`,
    viber: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-4 3v-3H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="M9.5 8.5c0 3 2.5 5.5 5.5 5.5"/></svg>`,
    chevron: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`,
    check: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`
  };

  const DATA = {
    brand: "Empire Beauty",
    brandSub: "Edukacije za nadogradnju kose",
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
    csvUrl: "../audit/cjenik.csv",
    founder: {
      name: "Olga Kovtunets",
      role: "Međunarodna majstorica i edukatorica za nadogradnju prirodne kose",
      image: "../assets/web/founder-olga.webp",
      heroImage: "../assets/web/course-03-profesionalna.webp",
      quote: "Ne poučavam samo, vodim svoje učenike do savršenstva.",
      bioParagraphs: [
        "Međunarodna sam majstorica za nadogradnju prirodne kose s 9 godina iskustva. Usavršavala sam se kod tehnologa vodećih europskih tvrtki u Varšavi i Kijevu.",
        "Nakon edukacije u Varšavi započela sam kao asistentica u jednom od najboljih salona te prošla sve faze od kapsuliranja kose do izrade premium proizvoda. U Kijevu sam savladala proizvodnju tresseva, clip-in nastavaka i koloristiku za svaku teksturu kose.",
        "Danas mi u Osijek na nadogradnju dolaze klijentice iz cijele Hrvatske, Švedske, Njemačke i Švicarske. Razvila sam vlastiti sustav rada Empire Extension temeljen na preciznosti i očuvanju zdravlja prirodne kose."
      ],
      stats: [
        { value: "9+", label: "godina iskustva u beauty industriji" },
        { value: "200+", label: "zadovoljnih klijentica diljem Europe" },
        { value: "3", label: "autorske metode edukacije" }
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
        priceFormatted: "700 €",
        installmentNote: "2 do 4 rate (od 175 €/mj.)",
        support: "Certifikat po završetku",
        image: "../assets/web/course-01-osnovna.webp",
        summary: "Praktične osnove rada s ekstenzijama kose za buduće kvalificirane asistente, kapsulatore i početnike koji žele razumjeti pripremu kose.",
        outcome: "Temelj za samostalan rad kao kapsulator ili asistent u salonu.",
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
        priceFormatted: "1.000 €",
        installmentNote: "2 do 4 rate (od 250 €/mj.)",
        support: "1 mjesec podrške i certifikat",
        image: "../assets/web/course-02-napredna.webp",
        summary: "Namijenjena iskusnim frizerima i majstorima koji već rade s ekstenzijama te žele usavršiti tehniku, korekciju, brzinu i preciznost spojeva.",
        outcome: "Podizanje kvalitete, brzine i sigurnosti rada s postojećim klijentima.",
        syllabus: [
          "Analiza i korekcija tvoje trenutne tehnike",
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
        priceFormatted: "1.500 €",
        installmentNote: "2 do 4 rate (od 375 €/mj.)",
        support: "3 mjeseca podrške i certifikat",
        image: "../assets/web/course-03-profesionalna.webp",
        summary: "Kompletna investicija u novu profesiju od prvih osnova rada s prirodnom kosom do potpuno samostalnog rada s klijentima u salonu.",
        outcome: "Samostalno pružanje usluga uz prihod veći od 1.000 € već s prvim klijentima.",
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
        levelLabel: "Individualni radionica program",
        title: "Individualna edukacija za izradu proizvoda od kose",
        shortTitle: "Izrada tresseva i repova",
        duration: "3 dana (1 dan teorija, 2 dana praksa)",
        durationShort: "3 dana",
        priceEur: 1000,
        priceFormatted: "1.000 €",
        installmentNote: "2 do 4 rate (od 250 €/mj.)",
        support: "Materijali uključeni, 3 mj. podrške",
        image: "../assets/web/course-04-izrada.webp",
        summary: "Za frizere, stručnjake i tvrtke koje žele izrađivati personalizirane tresseve i repove od prirodne kose za klijente, kazalište, film i TV.",
        outcome: "Samostalna izrada, prodaja ili iznajmljivanje gotovih proizvoda od kose. Nova kosa kupuje se zasebno.",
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
    ],
    franchise: {
      title: "Empire Franšiza za salone i majstore",
      subtitle: "Partnerski B2B program za salone i privatne majstore koji žele razvijati profesionalnu nadogradnju kose uz europske standarde, veleprodajne uvjete i promociju brenda.",
      minCommitment: "Od 5.000 € godišnje",
      contractNote: "Minimalni ugovor 1 godina (kupnja kose i alata od najmanje 5.000 € godišnje).",
      discounts: [
        { term: "Ugovor na 1 godinu", value: "10% veleprodajnog popusta" },
        { term: "Ugovor na 2 godine", value: "20% veleprodajnog popusta" }
      ],
      image: "../assets/web/course-02-napredna.webp",
      benefits: [
        "Besplatna edukacija jedne od metoda (talijanska metoda, hladna metoda ili izrada dodataka)",
        "Konzultacije za odabir kose, tehnička i cjelogodišnja mentorska podrška",
        "Mogućnost zamjene nijansi kose koje nisu tražene u salonu",
        "Promocija partnera na društvenim mrežama brenda (objave, preporuke, spominjanja)",
        "Diploma Ambassador Empire kao potvrda statusa i razine partnera",
        "Dodatni bonusi i privilegije pri produženju ugovora"
      ]
    },
    gallery: [
      { src: "../assets/web/work-07.webp", alt: "Makro prikaz neprimjetnih mikro-kapsula na plavoj kosi", label: "Mikro-kapsule izbliza" },
      { src: "../assets/web/work-08.webp", alt: "Dugotrajna plava nadogradnja kose oblikovana u valove", label: "Plavi valovi i punoća" },
      { src: "../assets/web/work-01.webp", alt: "Prirodan prijelaz i sjaj nadograđene svijetle kose", label: "Prirodni prijelaz" },
      { src: "../assets/web/work-02.webp", alt: "Ujednačena tekstura i duljina toplo smeđe kose", label: "Korekcija i volumen" },
      { src: "../assets/web/work-03.webp", alt: "Koloristički usklađena bakrena nijansa ekstenzija", label: "Bakrena koloristika" },
      { src: "../assets/web/work-04.webp", alt: "Svilenkasta završnica i zdrav vrh kose nakon tretmana", label: "Gustoća do vrhova" },
      { src: "../assets/web/work-05.webp", alt: "Rad na strukturi tamnije kose uz čiste spojeve", label: "Precizni spojevi" },
      { src: "../assets/web/work-06.webp", alt: "Gotov izgled klijentice nakon pune nadogradnje", label: "Salonski rezultat" }
    ],
    testimonials: [
      {
        name: "Natalija Tuškan",
        image: "../assets/web/testimonial-01-natalija.webp",
        quote: "Nakon obuke osjećam se puno sigurnije u svom radu i imam više samopouzdanja kada pristupam klijentici i njezinoj kosi. Naučila sam stvari koje su mi prije bile potpuno nove i shvatila koliko znanja, preciznosti i ljubavi stoji iza lijepo napravljene nadogradnje."
      },
      {
        name: "Anastasia Zhovtalyuk",
        image: "../assets/web/testimonial-02-anastasia.webp",
        quote: "Edukacija je prošla odlično. Sve je bilo detaljno i jasno objašnjeno, svaki korak je bio prikazan, a bilo je puno praktičnog rada i korisnih savjeta. Mogla sam pokušavati, pogriješiti i ponovno pokušati. Uz takvu podršku bilo je lako i ugodno učiti."
      },
      {
        name: "Svetlana Simonenko",
        image: "../assets/web/testimonial-03-svetlana.webp",
        quote: "Zahvaljujem Olgi Kovtunets na izvrsnoj edukaciji kapsuliranja kose te izrade tresseva i repova. Odlična je edukatorica, sve objašnjava jasno i razumljivo. Hvala od srca."
      }
    ],
    faq: [
      {
        q: "Hoću li nakon 2 dana edukacije moći raditi samostalno?",
        a: "Da, moguće je. Ako bude potrebna dodatna praksa, možete pohađati dodatne sate u salonu u Osijeku."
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
        a: "Da, dostupno je plaćanje na rate od 2 do 4 mjeseca."
      },
      {
        q: "Koliko brzo se tečaj isplati i koliko se može zaraditi nadogradnjom kose?",
        a: "Mnogi majstori već s prvim klijentima ostvaruju prihod od 1.000 € mjesečno i više, ovisno o aktivnosti i regiji."
      },
      {
        q: "Pomažete li u promociji i marketinškoj podršci?",
        a: "Svaka edukacija uključuje marketinški teorijski dio. Aktivna promocija i reklamna podrška na društvenim mrežama pruža se partnerima koji sklope Empire franšizu."
      }
    ],
    legal: {
      company: "EMPIRE BEAUTY j.d.o.o. za usluge i trgovinu",
      details: "OIB: 32289196525, MBS: 030298718, Trgovački sud u Osijeku, Temeljni kapital: 10,00 EUR (uplaćen u cijelosti), Uprava: Olha Kovtunets.",
      vatNote: "Nismo u sustavu PDV-a (PDV nije obračunat temeljem čl. 90. st. 2. Zakona o PDV-u).",
      priceNotice: "Objava cjenika (NN 101/2026): cjenik usluga u strojno čitljivom obliku; prethodne verzije dostupne su 30 dana."
    },
    bookingOptions: [
      "Osnovna edukacija za kapsulatore i asistente (1 dan, 700 €)",
      "Napredna obuka za stručnjake (1 dan, 1.000 €)",
      "Profesionalna obuka od nule do stručnjaka (2 dana, 1.500 €)",
      "Individualna izrada tresseva i repova (3 dana, 1.000 €)",
      "Empire Franšiza za salone i majstore (od 5.000 €/god.)",
      "Nadogradnja kose u salonu (konzultacija u Osijeku)"
    ]
  };

  function injectBookingModal() {
    if (document.getElementById("bookingModal")) return;

    const style = document.createElement("style");
    style.textContent = `
      dialog#bookingModal {
        width: min(100% - 24px, 520px);
        max-height: 92svh;
        margin: auto;
        padding: 0;
        border: 1px solid var(--border, oklch(80% 0.01 60));
        border-radius: var(--radius-card, 14px);
        background: var(--surface, oklch(98% 0.005 70));
        color: var(--ink, oklch(18% 0.015 40));
        font-family: var(--font-body, system-ui, sans-serif);
        box-shadow: 0 24px 64px oklch(10% 0.02 40 / 0.34);
        overflow: auto;
      }
      dialog#bookingModal:modal {
        overscroll-behavior: contain;
      }
      dialog#bookingModal::backdrop {
        overflow: hidden;
        overscroll-behavior: contain;
        background: oklch(12% 0.015 40 / 0.68);
        backdrop-filter: blur(4px);
      }
      .eb-modal-head {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 16px;
        padding: 20px 22px 14px;
        border-bottom: 1px solid var(--border, oklch(82% 0.01 60));
      }
      .eb-modal-title {
        margin: 0;
        font-family: var(--font-display, Georgia, serif);
        font-size: clamp(1.35rem, 3vw, 1.65rem);
        font-weight: 500;
        line-height: 1.18;
        color: var(--ink);
        text-wrap: balance;
      }
      .eb-modal-sub {
        margin: 4px 0 0;
        font-size: 0.9375rem;
        color: var(--muted);
      }
      .eb-modal-close {
        flex-shrink: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 44px;
        height: 44px;
        border: 1px solid var(--border);
        border-radius: 999px;
        background: transparent;
        color: var(--ink);
        cursor: pointer;
      }
      .eb-modal-close:hover {
        background: var(--bg);
      }
      .eb-modal-close:focus-visible,
      .eb-modal-body input:focus-visible,
      .eb-modal-body select:focus-visible,
      .eb-modal-actions a:focus-visible,
      .eb-modal-actions button:focus-visible {
        outline: 2px solid var(--accent);
        outline-offset: 2px;
      }
      .eb-modal-body {
        padding: 18px 22px 22px;
        display: grid;
        gap: 14px;
      }
      .eb-field {
        display: grid;
        gap: 6px;
      }
      .eb-field label {
        font-size: 0.875rem;
        font-weight: 500;
        color: var(--ink);
      }
      .eb-field input,
      .eb-field select {
        width: 100%;
        min-height: 46px;
        padding: 10px 12px;
        font-family: inherit;
        font-size: 1rem;
        color: var(--ink);
        background: var(--bg);
        border: 1px solid var(--border);
        border-radius: var(--radius-btn, 8px);
      }
      .eb-field select option {
        background: var(--surface);
        color: var(--ink);
      }
      .eb-field-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }
      @media (max-width: 480px) {
        .eb-field-row {
          grid-template-columns: 1fr;
        }
      }
      .eb-preview-box {
        padding: 12px 14px;
        border: 1px dashed var(--border);
        border-radius: var(--radius-btn, 8px);
        background: var(--bg);
        display: grid;
        gap: 6px;
      }
      .eb-preview-label {
        font-size: 0.8125rem;
        font-weight: 500;
        color: var(--muted);
      }
      .eb-preview-text {
        margin: 0;
        font-size: 0.9375rem;
        line-height: 1.45;
        color: var(--ink);
        overflow-wrap: break-word;
      }
      .eb-modal-actions {
        display: grid;
        gap: 10px;
        margin-top: 2px;
      }
      .eb-btn-send {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        min-height: 48px;
        padding: 12px 18px;
        border-radius: var(--radius-btn, 8px);
        background: var(--accent);
        color: var(--accent-ink);
        font-size: 1rem;
        font-weight: 600;
        text-decoration: none;
        border: 1px solid transparent;
        cursor: pointer;
      }
      .eb-btn-secondary {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        min-height: 46px;
        padding: 10px 16px;
        border-radius: var(--radius-btn, 8px);
        background: transparent;
        color: var(--ink);
        font-family: inherit;
        font-size: 0.9375rem;
        font-weight: 500;
        border: 1px solid var(--border);
        cursor: pointer;
      }
      .eb-copy-status {
        min-height: 1.25em;
        font-size: 0.875rem;
        color: var(--muted);
        text-align: center;
      }
    `;
    document.head.appendChild(style);

    const dialog = document.createElement("dialog");
    dialog.id = "bookingModal";
    dialog.setAttribute("closedby", "any");
    dialog.setAttribute("aria-labelledby", "bookingModalTitle");

    const courseOptionsHtml = DATA.bookingOptions
      .map((opt) => `<option value="${opt}">${opt}</option>`)
      .join("");

    dialog.innerHTML = `
      <div class="eb-modal-head">
        <div>
          <h1 id="bookingModalTitle" class="eb-modal-title">Brza prijava u Osijeku</h1>
          <p class="eb-modal-sub">Odaberite program i pošaljite upit izravno Olgi Kovtunets.</p>
        </div>
        <button type="button" class="eb-modal-close" id="ebCloseModal" aria-label="Zatvori prozor">${ICONS.close}</button>
      </div>
      <form class="eb-modal-body" id="bookingForm" novalidate>
        <div class="eb-field">
          <label for="bmCourse">Odabrani program ili usluga</label>
          <select id="bmCourse" name="course">${courseOptionsHtml}</select>
        </div>
        <div class="eb-field-row">
          <div class="eb-field">
            <label for="bmPayment">Način plaćanja</label>
            <select id="bmPayment" name="payment">
              <option value="Jednokratno">Jednokratno</option>
              <option value="Na 2 rate">Na 2 rate</option>
              <option value="Na 3 rate">Na 3 rate</option>
              <option value="Na 4 rate">Na 4 rate</option>
              <option value="Po dogovoru">Po dogovoru</option>
            </select>
          </div>
          <div class="eb-field">
            <label for="bmChannel">Preferirani kanal</label>
            <select id="bmChannel" name="channel">
              <option value="whatsapp">WhatsApp poruka</option>
              <option value="telegram">Telegram poruka</option>
              <option value="tel">Telefonski poziv</option>
            </select>
          </div>
        </div>
        <div class="eb-field-row">
          <div class="eb-field">
            <label for="bmName">Vaše ime</label>
            <input id="bmName" name="name" type="text" autocomplete="name" placeholder="npr. Ana Kovač">
          </div>
          <div class="eb-field">
            <label for="bmPhone">Telefon ili WhatsApp</label>
            <input id="bmPhone" name="phone" type="tel" autocomplete="tel" placeholder="+385 9...">
          </div>
        </div>
        <div class="eb-preview-box">
          <span class="eb-preview-label">Pregled poruke za slanje:</span>
          <p id="bookingPreviewText" class="eb-preview-text"></p>
        </div>
        <div class="eb-modal-actions">
          <a id="bmSendLink" class="eb-btn-send" href="#" target="_blank" rel="noopener">${ICONS.whatsapp}<span>Pošalji putem WhatsAppa</span></a>
          <button type="button" id="bmCopyBtn" class="eb-btn-secondary">${ICONS.copy}<span>Kopiraj poruku</span></button>
          <div id="bmCopyStatus" class="eb-copy-status" role="status" aria-live="polite"></div>
        </div>
      </form>
    `;
    document.body.appendChild(dialog);

    const courseEl = dialog.querySelector("#bmCourse");
    const payEl = dialog.querySelector("#bmPayment");
    const chanEl = dialog.querySelector("#bmChannel");
    const nameEl = dialog.querySelector("#bmName");
    const phoneEl = dialog.querySelector("#bmPhone");
    const previewEl = dialog.querySelector("#bookingPreviewText");
    const sendLink = dialog.querySelector("#bmSendLink");
    const copyBtn = dialog.querySelector("#bmCopyBtn");
    const copyStatus = dialog.querySelector("#bmCopyStatus");
    const closeBtn = dialog.querySelector("#ebCloseModal");

    function buildMessage() {
      const ime = nameEl.value.trim() || "zainteresirana polaznica";
      const tel = phoneEl.value.trim();
      const contactPart = tel ? ` (${tel})` : "";
      return `Pozdrav Olga! Zovem se ${ime}${contactPart}. Zanima me: ${courseEl.value}, opcija plaćanja: ${payEl.value}. Možete li mi poslati slobodne termine u Osijeku?`;
    }

    function updateModalPreview() {
      const msg = buildMessage();
      previewEl.textContent = msg;
      const chan = chanEl.value;
      if (chan === "whatsapp") {
        sendLink.href = `https://wa.me/${DATA.whatsappNumber}?text=${encodeURIComponent(msg)}`;
        sendLink.setAttribute("target", "_blank");
        sendLink.innerHTML = `${ICONS.whatsapp}<span>Pošalji putem WhatsAppa</span>`;
      } else if (chan === "telegram") {
        sendLink.href = DATA.telegramUrl;
        sendLink.setAttribute("target", "_blank");
        sendLink.innerHTML = `${ICONS.telegram}<span>Otvori Telegram (@empire_hair)</span>`;
      } else {
        sendLink.href = DATA.phoneHref;
        sendLink.removeAttribute("target");
        sendLink.innerHTML = `${ICONS.phone}<span>Nazovi ${DATA.phoneDisplay}</span>`;
      }
    }

    [courseEl, payEl, chanEl, nameEl, phoneEl].forEach((el) => {
      el.addEventListener("input", updateModalPreview);
      el.addEventListener("change", updateModalPreview);
    });

    copyBtn.addEventListener("click", async () => {
      const msg = buildMessage();
      try {
        await navigator.clipboard.writeText(msg);
        copyStatus.textContent = "Poruka je kopirana u međuspremnik.";
      } catch (_err) {
        copyStatus.textContent = "Kopirajte tekst iz pregleda iznad.";
      }
    });

    closeBtn.addEventListener("click", () => dialog.close("dismiss"));
    dialog.addEventListener("close", () => {
      dialog.returnValue = "";
      copyStatus.textContent = "";
    });

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = isOutside(e);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && isOutside(e)) dialog.close("backdrop");
      });
    }

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-book]");
      if (!trigger) return;
      e.preventDefault();
      const desiredCourse = trigger.getAttribute("data-course");
      const desiredPay = trigger.getAttribute("data-payment");
      if (desiredCourse) {
        const match = Array.from(courseEl.options).find((o) =>
          o.value.toLowerCase().includes(desiredCourse.toLowerCase())
        );
        if (match) courseEl.value = match.value;
      }
      if (desiredPay) {
        const matchPay = Array.from(payEl.options).find((o) =>
          o.value.toLowerCase().includes(desiredPay.toLowerCase())
        );
        if (matchPay) payEl.value = matchPay.value;
      }
      copyStatus.textContent = "";
      updateModalPreview();
      dialog.showModal();
      nameEl.focus();
    });

    updateModalPreview();
  }

  function initMobileNav() {
    const toggle = document.querySelector("[data-nav-toggle]");
    const drawer = document.querySelector("[data-nav-drawer]");
    if (!toggle || !drawer) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      drawer.hidden = !open;
    }

    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      setOpen(open);
    });

    drawer.addEventListener("click", (e) => {
      if (e.target.closest("a, [data-book]")) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !drawer.hidden) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  window.EMPIRE_LAB = {
    BRAND_SVG,
    ICONS,
    DATA,
    init: function () {
      document.querySelectorAll("[data-brand-mark]").forEach((el) => {
        el.innerHTML = BRAND_SVG;
      });
      document.querySelectorAll("[data-icon]").forEach((el) => {
        const key = el.getAttribute("data-icon");
        if (ICONS[key]) el.innerHTML = ICONS[key];
      });
      injectBookingModal();
      initMobileNav();
    }
  };
})();
