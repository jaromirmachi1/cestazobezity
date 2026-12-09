// All copy and links for the homepage live here, so the client can edit text
// without touching component markup.

export const links = {
  home: "/",
  about: "/o-nas",
  forum: "https://forum.cestazobezity.cz/",
  register: "https://forum.cestazobezity.cz/ucp.php?mode=register",
  events: "/akce",
  contact: "/kontakt",
  facebookGroup: "https://www.facebook.com/groups/cestazobezity",
  instagram: "https://www.instagram.com/cestazobezity",
  vojtaHubne: "https://www.vojtahubne.cz/",
  penwise: "https://penwiseapp.com/r/vojtahubne",
  bookDonation: "https://www.darujme.cz/projekt/1212964",
  active24: "https://www.active24.cz/",
} as const;

export const nav = [
  { label: "Domů", href: links.home },
  { label: "O spolku", href: links.about },
  { label: "Kniha", href: links.bookDonation },
  { label: "Diskuzní fórum", href: links.forum },
  { label: "Akce a kurzy", href: links.events },
  { label: "Kontakt", href: links.contact },
] as const;

export const org = {
  name: "Cesta z obezity z.s.",
  short: "cesta z obezity",
  tagline: "pacientský spolek",
  ico: "23412534",
  year: 2026,
  contact: {
    name: "Vojtěch Krepindl",
    phone: "+420 728 597 759",
    phoneHref: "tel:+420728597759",
    email: "vojtech.krepindl@cestazobezity.cz",
  },
} as const;

export const hero = {
  eyebrow: "pacientský spolek · z.s.",
  community: "13k+ lidí na stejné cestě",
  titleLine1: "cesta z obezity",
  titleLine2Lead: "začíná",
  titleLine2Accent: "společně.",
  lead:
    "Jsme spolek lidí, kteří se léčí s obezitou moderními léky. Prosazujeme, aby léčba začínala u praktického lékaře, aby byla obezita uznaná jako nemoc a aby pojišťovny hradily moderní léčbu. A mezitím si navzájem sdílíme zkušenosti a podporu.",
  primaryCta: { label: "Staňte se přítelem spolku", href: links.facebookGroup },
  secondaryCta: { label: "Vstoupit do diskuzního fóra", href: links.forum },
};

export const route = {
  eyebrow: "o co usilujeme",
  note: "kus cesty už máme za sebou",
  /** 0–1: how much of the route is drawn as solid (achieved) line */
  progress: 0.7,
  stops: [
    { title: "obezita uznaná jako nemoc", text: "Ne selhání vůle, ale chronické onemocnění." },
    { title: "léčba u praktického lékaře", text: "Aby péče začínala tam, kam lidé chodí nejdřív." },
    { title: "hrazená moderní léčba", text: "Moderní léky dostupné z veřejného pojištění." },
    { title: "nikdo na to není sám", text: "Komunita, fórum a podpora na celé cestě." },
  ],
} as const;

export const about = {
  eyebrow: "o našem spolku",
  titleLead: "obezita je chronická nemoc.",
  titleAccent: "ne selhání vůle.",
  text:
    "Spolek vznikl, aby pacienti léčící se s obezitou měli hlas — u lékařů, na úřadech i u pojišťoven. Zároveň je to místo, kde se lidé na stejné cestě potkávají, ptají a podporují.",
};

export const founder = {
  eyebrow: "osobní příběh zakladatele",
  titleLead: "moje cesta dala vzniknout",
  titleAccent: "dvěma projektům.",
  result: "−61 kg",
  resultNote: "vlastní zkušenost, ne teorie",
  photoAlt: "Vojta před a po zhubnutí 61 kilogramů",
  photoTag: "Vojta, zakladatel spolku",
  text:
    "Jmenuji se Vojta. Obezitu znám z vlastní zkušenosti. Dnes se snažím pomáhat lidem, kteří procházejí podobnou životní změnou — jako pacient mezi pacienty i jako člověk, který ví, jak těžké je začít.",
  projects: {
    spolek: {
      title: "cesta z obezity",
      text: "Práva pacientů, dostupnost léčby a osvěta.",
      label: "pacientský spolek",
    },
    vojtaHubne: {
      title: "VOJTA HUBNE",
      text: "Můj osobní projekt věnovaný výživě a životnímu stylu při hubnutí.",
      label: "samostatný komerční projekt",
      cta: "Poznejte můj projekt",
    },
  },
};

export const services = {
  title: "co děláme",
  note: "šest oblastí, ve kterých jsme aktivní",
  items: [
    { title: "Zastupování pacientů", text: "Hájíme zájmy pacientů v jednáních s lékaři, úřady a zdravotními pojišťovnami." },
    { title: "Dostupná léčba", text: "Usilujeme o dostupnost moderních léků i péče hrazené z veřejného zdravotního pojištění." },
    { title: "Systémové změny", text: "Prosazujeme, aby léčba obezity začínala už u praktického lékaře." },
    { title: "Boj proti stigmatizaci", text: "Mluvíme o obezitě jako o chronické nemoci, ne jako o osobním selhání.", highlight: true },
    { title: "Osvěta a informace", text: "Rozhovory, příběhy pacientů a vzdělávací obsah pro veřejnost." },
    { title: "Propojování", text: "Spojujeme pacienty s odborníky — i mezi sebou navzájem." },
  ],
};

export const whyEarly = {
  eyebrow: "proč léčit včas",
  title: "čím dřív se léčí, tím víc se dá předejít.",
  text: "Včasná a účinná léčba obezity pomáhá předcházet nemocem, které s ní často přicházejí:",
  conditions: [
    "diabetes 2. typu",
    "vysoký krevní tlak",
    "nemoci srdce a cév",
    "spánková apnoe",
    "některá nádorová onemocnění",
  ],
  callout: {
    eyebrow: "klíčové sdělení",
    text: "investice do léčby obezity dnes = výrazné úspory pro zdravotní systém zítra.",
  },
};

export const book = {
  label: "kniha jacka mosleyho",
  titleLead: "pochopit obezitu.",
  titleAccent: "změnit svůj příběh.",
  subtitle: "České vydání knihy Food Noise pod záštitou Vojty.",
  points: [
    "Proč neustále myslíme na jídlo?",
    "Jak funguje „food noise“ v našem mozku?",
    "Praktické kroky, které opravdu pomáhají.",
  ],
  cta: "Podpořit spolek a získat knihu",
  prices: [
    { country: "ČR", value: "500 Kč" },
    { country: "SK", value: "550 Kč" },
  ],
  note: "Přes Darujme.cz — bezpečně a jednoduše.",
  photoAlt: "Kniha Jack Mosley: Cesta z obezity, nakladatelství Grada",
  photoTag: "vydává Grada",
};

export const penwise = {
  title: "PENWISE",
  text: "Soukromý deník léčby GLP-1. Zaznamená každou injekci, hmotnost i to, jak tělo reaguje, a všechno zůstane ve vašem telefonu. Žádný účet, žádný server.",
  note: "Základní deník zdarma. Mounjaro, Ozempic, Wegovy, Zepbound a další.",
  cta: "Stáhnout Penwise",
};

export const partner = {
  amount: "5 Kč",
  headline: "z každého produktu v objednávce",
  text: "na činnost spolku a podporu pacientů.",
  // Running total, e.g. "12 345 Kč". null = line hidden.
  donatedSoFar: null as string | null,
  linkLabel: "Vojta Hubne e-shop",
  brand: "VOJTA HUBNE",
  // Quiet credit in the mobile menu — not a full nav item.
  menuNote: "5 Kč z každého produktu v objednávce → spolek",
};

export const community = {
  titleLead: "nejste na to",
  titleAccent: "sami.",
  text:
    "Na fóru i ve facebookové skupině najdete lidi, kteří jdou stejnou cestou. Ptejte se, sdílejte zkušenosti a podpořte ostatní.",
  primaryCta: { label: "Registrace do fóra", href: links.register },
  secondaryCta: { label: "Facebooková skupina", href: links.facebookGroup },
};

/* =====================================================================
   Subpages
   ===================================================================== */

export const aboutPage = {
  meta: {
    title: "O spolku",
    description:
      "Cesta z obezity z.s. podporuje lidi, kteří se léčí moderními léky na obezitu (GLP-1 agonisté). Mise, vize, hodnoty a příběh zakladatele.",
  },
  hero: {
    label: "o spolku",
    titleLead: "pomáháme s léčbou,",
    titleAccent: "kterou lékař nestihne vysvětlit.",
    lead:
      "Jsme pacientský spolek lidí, kteří se rozhodli léčit obezitu moderními léky — zejména GLP-1 agonisty (tirzepatid, semaglutid, liraglutid). Pomáháme s praktickou stránkou léčby: jak lék správně aplikovat, uchovávat, jak s ním cestovat a jak ho zapojit do běžného života.",
  },
  mission: {
    label: "naše mise",
    text:
      "Poskytovat praktickou podporu pacientům užívajícím GLP-1 agonisty — sdílením zkušeností, praktickými radami a komunitou, která pomáhá s každodenním používáním moderních léků.",
  },
  vision: {
    label: "naše vize",
    text:
      "Společnost, kde má každý pacient s obezitou přístup k moderní léčbě i praktické podpoře při jejím používání — a kde může hubnout efektivně a bez zbytečných komplikací díky zkušenostem komunity.",
  },
  values: {
    title: "naše hodnoty",
    items: [
      { title: "Empatie a podpora", text: "Rozumíme tomu, čím si procházíte. Komunita stojí na vzájemném porozumění." },
      { title: "Praktická pomoc", text: "Konkrétní rady k používání GLP-1 agonistů — od aplikace po cestování s léky." },
      { title: "Transparentnost", text: "Jsme otevření ve všech aktivitách a jasně komunikujeme cíle i výsledky." },
      { title: "Zkušenosti z praxe", text: "Sdílíme reálné zkušenosti pacientů a ověřené praktické postupy." },
    ],
  },
  story: {
    label: "příběh zakladatele",
    title: "s nadváhou bojuji od 11 let.",
    // TODO(client): the old site says 54 kg; homepage + vojtahubne.cz say 61 kg — confirm.
    paragraphs: [
      "Moje cesta nebyla jednoduchá — prošel jsem si bariatrickou chirurgií, různými dietami a mnoha neúspěchy. V roce 2024 jsem se rozhodl, že to zkusím znovu, tentokrát jinak.",
      "Začínal jsem na 157 kg. Kombinace změny životního stylu, přerušovaného půstu a později GLP-1 agonistů (liraglutid a tirzepatid) mi pomohla zhubnout 61 kilogramů.",
      "Nejdůležitější bylo přestat lhát sám sobě a najít způsob, jak hubnout bez neustálého hladu a utrpení. Dnes mě nebolí záda ani kolena, snížil se mi krevní tlak a cítím se skvěle.",
      "Založil jsem facebookovou skupinu zaměřenou na GLP-1 agonisty, která dnes čítá přes 5 000 lidí. Sdílíme praktické rady, zkušenosti s léky a vzájemně se podporujeme.",
    ],
    quote:
      "GLP-1 agonisté mohou být skvělým nástrojem, ale potřebujete vědět, jak s nimi správně pracovat. V naší komunitě najdete odpovědi na praktické otázky, které vám lékař nestihne zodpovědět.",
    author: "Vojtěch Krepindl",
    role: "zakladatel a předseda spolku",
    stats: [
      { value: 61, prefix: "−", suffix: " kg", label: "úbytek váhy" },
      { value: 5000, prefix: "", suffix: "+", label: "členů FB skupiny" },
      { value: 157, prefix: "", suffix: " kg", label: "startovní váha" },
    ],
  },
  timeline: {
    title: "naše cesta",
    lead: "Každý začátek je těžký. Tohle jsou milníky, které máme za sebou i před sebou.",
    // TODO(client): several "planned" dates are in the past — update with what actually happened.
    items: [
      { date: "6/2025", title: "Založení spolku", text: "Spolek Cesta z obezity z.s. byl oficiálně založen s cílem pomáhat lidem využívajícím moderní léky na obezitu." },
      { date: "7/2025", title: "Webové stránky", text: "Spuštění webu pro lepší dostupnost informací a podpory pro členy." },
      { date: "8/2025", title: "Partnerská organizace na Slovensku", text: "Rozšíření podpory do celého regionu." },
      { date: "9/2025", title: "Jednání s úřady", text: "Vyjednávání o úhradě moderních léků na obezitu ze zdravotního pojištění." },
      { date: "2026", title: "Profesionalizace spolku", text: "Další rozvoj spolku pro ještě lepší služby členům." },
    ],
  },
  team: {
    title: "náš tým",
    lead: "Spolek zatím vede zakladatel. Postupně se k nám přidávají odborníci.",
    member: {
      name: "Vojtěch Krepindl",
      role: "zakladatel a předseda spolku",
      text: "Autor facebookové skupiny s více než 5 000 členy. Sdílí praktické zkušenosti s používáním GLP-1 agonistů.",
    },
    join: {
      title: "chcete se zapojit?",
      text:
        "Hledáme odborníky a dobrovolníky. Zvlášť vítáme lékaře, nutriční terapeuty a psychology se zkušenostmi s moderní léčbou obezity.",
    },
  },
};

export type EventItem = {
  title: string;
  type: "Přednáška" | "Workshop" | "Setkání";
  date: string; // ISO, e.g. "2026-03-15"
  time: string;
  place: string;
  lecturer?: string;
  price: string;
  description: string;
  signupHref: string;
};

export const eventsPage = {
  meta: {
    title: "Akce a kurzy",
    description: "Přednášky odborníků, workshopy a setkání pacientů spolku Cesta z obezity.",
  },
  hero: {
    label: "akce a kurzy",
    titleLead: "přednášky, workshopy",
    titleAccent: "a setkání naživo.",
    lead:
      "Vzdělávací akce a setkání pacientů v různých městech České republiky. Registrovaní přátelé spolku dostávají informace o nových akcích jako první.",
  },
  // Real events go here. Keep empty until dates are confirmed — the page shows an honest empty state.
  upcoming: [] as EventItem[],
  formats: [
    { title: "přednášky odborníků", text: "Lékaři, nutriční terapeuti a další odborníci o moderní léčbě obezity — srozumitelně a s prostorem pro otázky." },
    { title: "workshopy", text: "Praktická témata: výživa při léčbě, psychologie hubnutí, budování udržitelných návyků." },
    { title: "setkání pacientů", text: "Neformální setkání členů a přátel spolku. Sdílení zkušeností a vzájemná podpora." },
  ],
  empty: {
    title: "první akce právě připravujeme.",
    text: "Termíny zveřejníme tady, na fóru i ve facebookové skupině. Chcete vědět o nich mezi prvními?",
  },
};

export const contactPage = {
  meta: {
    title: "Kontakt",
    description: "Kontakt na pacientský spolek Cesta z obezity z.s. — telefon, e-mail, oficiální údaje.",
  },
  hero: {
    label: "kontakt",
    titleLead: "máte otázku?",
    titleAccent: "ozvěte se nám.",
    lead: "Napište, zavolejte, nebo se zeptejte komunity na fóru. Jsme tu pro vás.",
  },
  availability: {
    label: "dostupnost",
    hours: "Pondělí – pátek, 9:00 – 17:00",
    note: "V naléhavých případech nás neváhejte kontaktovat i mimo tuto dobu.",
  },
  official: {
    label: "oficiální údaje",
    rows: [
      { k: "Název", v: "Cesta z obezity z. s." },
      { k: "Sídlo", v: "Uralská 689/7, Bubeneč, 160 00 Praha 6" },
      { k: "IČO", v: "23412534" },
      { k: "Datová schránka", v: "zh9k2fg" },
      { k: "Zapsáno", v: "23. června 2025" },
    ],
  },
};
