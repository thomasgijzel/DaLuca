/**
 * All copy and data in one place. Rick (or a CMS later) edits only this file.
 * Never add reviews, prices or claims here that are not real.
 */

export const site = {
  name: "Rick Daluca",
  url: "https://rickdaluca.nl",
  tagline: "Allround DJ & producer",
  description:
    "Allround DJ & producer voor bruiloften, bedrijfsfeesten en events. Muziek op maat, eigen DJ-show met licht en geluid tot ±100 gasten.",
  email: "djrickdaluca@gmail.com",
  /** International format without +, e.g. "31612345678". null hides WhatsApp. */
  whatsapp: null as string | null,
  responseTime: "Binnen 24 uur persoonlijk antwoord",
  socials: {
    instagram: "https://www.instagram.com/rickdaluca/",
    youtube: "https://www.youtube.com/@RickDaluca",
    mixcloud: "https://www.mixcloud.com/rickdaluca/",
    soundcloud: "https://soundcloud.com/rick-daluca",
  },
};

export type ServiceSlug = "bruiloft-dj" | "bedrijfsfeest-dj" | "feest-dj" | "club-en-events";

export type Service = {
  slug: ServiceSlug;
  label: string;
  short: string;
  title: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string;
  points: { title: string; body: string }[];
  eventType: string;
};

export const services: Service[] = [
  {
    slug: "bruiloft-dj",
    label: "Bruiloft",
    short: "Van ceremonie tot afterparty.",
    title: "Bruiloft",
    summary: "Muziek op maat, een persoonlijk kennismakingsgesprek en een knallende afsluiting.",
    seoTitle: "Bruiloft DJ boeken | Muziek op maat — Rick Daluca",
    seoDescription:
      "Op zoek naar een bruiloft DJ die aanvoelt wat de sfeer nodig heeft? Muziek op maat, van de eerste dans tot de laatste plaat. Check je datum.",
    h1: "Jullie dag. Jullie muziek. Een volle dansvloer.",
    intro:
      "Een bruiloft draai je maar één keer. Daarom begint het bij jullie: wie zijn jullie, waar dansen jullie op, en welke nummers mogen absoluut niet voorbijkomen? Daarop bouw ik een avond die klopt, van de openingsdans tot de laatste plaat.",
    points: [
      { title: "Persoonlijk voorgesprek", body: "We spreken elkaar vooraf, zodat ik weet wie jullie zijn en wat jullie gasten graag horen." },
      { title: "Must-plays & do-not-plays", body: "Via een gedeelde lijst bepalen jullie wat er zeker wel, en zeker niet gedraaid wordt." },
      { title: "Samen met band of zanger", body: "Ik werk vaak samen met live acts en sluit de avond knallend af." },
      { title: "Licht & geluid inbegrepen", body: "Mijn eigen DJ-show past bij feesten tot ongeveer 100 gasten. Groter kan ook." },
    ],
    eventType: "bruiloft",
  },
  {
    slug: "bedrijfsfeest-dj",
    label: "Bedrijfsfeest",
    short: "Borrel tot dansvloer.",
    title: "Bedrijfsfeest",
    summary: "Van lounge bij binnenkomst tot volle dansvloer. Strak geregeld, op factuur.",
    seoTitle: "DJ voor bedrijfsfeest & kerstborrel — Rick Daluca",
    seoDescription:
      "DJ voor je bedrijfsfeest, personeelsfeest of kerstborrel. Van borrelmuziek tot volle dansvloer, compleet met licht en geluid. Vraag een offerte aan.",
    h1: "Van borrel naar dansvloer, zonder dat iemand het merkt.",
    intro:
      "Een goede bedrijfsavond bouwt op. Rustige muziek bij binnenkomst, ruimte voor gesprekken, en op het juiste moment de dansvloer open. Jij regelt de collega's, ik regel de rest.",
    points: [
      { title: "Opbouw in de avond", body: "Lounge, borrel en feest: ik stem tempo en volume af op het moment." },
      { title: "Eén aanspreekpunt", body: "Duidelijke afspraken, een heldere offerte en factuur achteraf." },
      { title: "Kerstborrel & personeelsfeest", body: "Ervaring met feesten van intiem tot groot, binnen en buiten." },
      { title: "Compleet pakket", body: "DJ, geluid en licht in één boeking, inclusief op- en afbouw." },
    ],
    eventType: "bedrijfsfeest",
  },
  {
    slug: "feest-dj",
    label: "Verjaardag & privé",
    short: "Je eigen feest, compleet geregeld.",
    title: "Verjaardag & privé",
    summary: "DJ, licht en geluid voor tot ±100 gasten, in één boeking.",
    seoTitle: "DJ voor verjaardag of feest met licht & geluid — Rick Daluca",
    seoDescription:
      "DJ huren voor je verjaardag, jubileum of tuinfeest? Complete DJ-show met licht en geluid voor feesten tot ±100 personen. Check direct je datum.",
    h1: "Jouw feest. Compleet geregeld.",
    intro:
      "Verjaardag, jubileum, tuinfeest of gewoon omdat het kan. Ik neem mijn eigen DJ-show mee, inclusief licht en geluid, en zorg dat jij zelf ook kunt feesten.",
    points: [
      { title: "Alles in één", body: "DJ, geluid en lichtshow voor feesten tot ongeveer 100 personen." },
      { title: "Voor elk publiek", body: "Van 90's en guilty pleasures tot de hits van nu: ik lees wie er staat." },
      { title: "Verzoekjes welkom", body: "Gasten mogen altijd een nummer aanvragen. Ik maak het passend." },
      { title: "Snel geregeld", body: "Datum, locatie en aantal gasten is genoeg voor een voorstel." },
    ],
    eventType: "verjaardag",
  },
  {
    slug: "club-en-events",
    label: "Club & events",
    short: "Tech, Latin & Afro House.",
    title: "Club & events",
    summary: "Energieke sets voor clubs, kroegen en festivals.",
    seoTitle: "Tech House & Latin House DJ voor clubs en events — Rick Daluca",
    seoDescription:
      "DJ en producer gespecialiseerd in Tech House, Latin House en Moombahton. Boek Rick Daluca voor je club, café of festival.",
    h1: "Tech, Latin & Afro House. Live gemixt.",
    intro:
      "In de club draai ik waar mijn hart ligt: Tech House, Latin House en Moombahton, aangevuld met eigen producties en edits. Energiek, warm en altijd gericht op de vloer.",
    points: [
      { title: "Eigen producties", body: "Ik produceer sinds mijn tiende en neem eigen tracks en edits mee in mijn sets." },
      { title: "Echoes of Ibiza", body: "Mijn mixserie vol club, tech, latin en afro house, live gemixt." },
      { title: "Horeca & festivals", body: "Van cafés tot buitenevenementen zoals de Obstacle Run Amersfoort." },
      { title: "Presskit beschikbaar", body: "Bio, foto's en techrider op aanvraag." },
    ],
    eventType: "club",
  },
];

export const usps = [
  {
    kicker: "01",
    title: "Leest de zaal",
    body: "Ik draai geen vast lijstje af, ik kijk wie er staat. Guilty pleasures, 90's, de hits van nu of een stevige clubbanger: ik schakel op het juiste moment.",
  },
  {
    kicker: "02",
    title: "Eigen show, licht & geluid",
    body: "Compleet pakket voor feesten tot ongeveer 100 personen. Groter? Dan schaal ik op met extra licht, geluid en effecten.",
  },
  {
    kicker: "03",
    title: "Producer sinds mijn tiende",
    body: "Als DJ Sunry maakte ik mijn eerste beats. Eigen edits en remixes zorgen voor momenten die je nergens anders hoort.",
  },
];

export const steps = [
  { title: "Aanvraag", body: "Vul je datum en type feest in. Binnen 24 uur heb je persoonlijk antwoord." },
  { title: "Kennismaking", body: "We bellen of spreken af. Ik wil weten wie jullie zijn en waar jullie op dansen." },
  { title: "Muziek op maat", body: "Je deelt je must-plays en do-not-plays via een gedeelde lijst." },
  { title: "Het feest", body: "Ik bouw op, test en zorg dat alles klopt. Jij hoeft alleen te genieten." },
];

/** priceFrom: null shows "Op aanvraag". Fill with real numbers (e.g. 495). */
export const packages = [
  {
    name: "DJ",
    priceFrom: null as number | null,
    description: "Ik draai op jouw locatie met de aanwezige installatie.",
    features: ["Persoonlijk voorgesprek", "Muziekwensenlijst", "Set op maat van je publiek", "Verzoekjes tijdens het feest"],
    featured: false,
  },
  {
    name: "DJ + Show",
    priceFrom: null as number | null,
    description: "DJ, geluid en lichtshow voor feesten tot ±100 gasten.",
    features: ["Alles uit DJ", "Eigen geluidsinstallatie", "Lichtshow", "Op- en afbouw inbegrepen"],
    featured: true,
  },
  {
    name: "Op maat",
    priceFrom: null as number | null,
    description: "Groter evenement of een combinatie met een live band.",
    features: ["Extra licht, rook & effecten", "Groter geluidssysteem", "Samenwerking met live acts", "Afgestemd op locatie"],
    featured: false,
  },
];

export const mixes = [
  {
    title: "Echoes of Ibiza 1",
    genre: "Club · Tech · Latin · Afro House",
    url: "https://www.mixcloud.com/RickDaluca/rick-daluca-nl-echoes-of-ibiza-1/",
  },
  {
    title: "After the Band: Wedding Finale",
    genre: "Bruiloft · Afterparty",
    url: "https://www.mixcloud.com/RickDaluca/rick-daluca-after-the-band-the-wedding-finale-04-07-2025-read-discription/",
  },
  {
    title: "Birthday Give-away 2K24",
    genre: "Verjaardag · Party",
    url: "https://www.mixcloud.com/RickDaluca/rick-daluca-birthday-give-away-2k24/",
  },
];

/**
 * Live footage in public/videos/reels (H.264, compressed). Originals live in media-bron/videos.
 * The first clip also exists as a short silent loop for the hero.
 */
export const liveClips = [
  {
    src: "/videos/reels/live-club-01.mp4",
    poster: "/videos/reels/live-club-01-poster.jpg",
    loop: { src: "/videos/reels/live-club-01-loop.mp4", poster: "/videos/reels/live-club-01-loop-poster.jpg" },
    label: "Rick draait live in een volle club met roze en blauwe lichtshow en een dansend publiek",
    caption: "Clubavond",
    aspect: "aspect-[9/16]",
  },
  {
    src: "/videos/reels/live-02.mp4",
    poster: "/videos/reels/live-02-poster.jpg",
    loop: null,
    label: "Rick achter de draaitafels, dansend met het publiek in een zaal vol gekleurd licht",
    caption: "Achter de draaitafels",
    aspect: "aspect-[5/6]",
  },
];

/** Shown in the proof strip. Only with permission of the venue/organiser. */
export const venues = ["Obstacle Run Amersfoort", "Café l'Apart", "Oebiedoebie", "Hotshot Coverband", "Bruiloften door heel NL"];

/**
 * Only real reviews, with permission. Section hides itself while empty
 * (a dev-only placeholder shows where they go).
 */
export const reviews: { quote: string; name: string; occasion: string; source?: string }[] = [];

export const faqs = [
  {
    q: "Hoe ver van tevoren moet ik boeken?",
    a: "Voor bruiloften in het hoogseizoen (mei–september) adviseer ik 9 tot 12 maanden. Voor andere feesten is 4 tot 8 weken vaak genoeg. Last-minute? Vraag het gerust na.",
  },
  {
    q: "Neem je zelf geluid en licht mee?",
    a: "Ja. Mijn eigen DJ-show met geluid en licht is geschikt voor feesten tot ongeveer 100 personen. Voor grotere zalen schaal ik op met extra installatie.",
  },
  {
    q: "Kunnen we zelf nummers aanvragen?",
    a: "Zeker. Je krijgt een gedeelde lijst voor must-plays en do-not-plays. Tijdens het feest kunnen gasten ook verzoekjes doen.",
  },
  {
    q: "Draai je ook samen met een band of zanger?",
    a: "Ja, ik werk regelmatig samen met live acts, zoals Hotshot Coverband, en sluit de avond dan af met een knallende DJ-set.",
  },
  {
    q: "Wat kost een DJ?",
    a: "Dat hangt af van de duur, locatie en het pakket. Bekijk de pakketten voor een indicatie, of vraag direct een vrijblijvende offerte aan.",
  },
  {
    q: "Welke muziek draai je?",
    a: "Alles wat je publiek laat dansen: van guilty pleasures en 90's hits tot de nieuwste clubtracks. Mijn specialiteit is Tech House, Latin House en Moombahton.",
  },
];

export const eventTypes = [
  { value: "bruiloft", label: "Bruiloft" },
  { value: "bedrijfsfeest", label: "Bedrijfsfeest / kerstborrel" },
  { value: "verjaardag", label: "Verjaardag / privéfeest" },
  { value: "club", label: "Club / horeca / festival" },
  { value: "anders", label: "Iets anders" },
];
