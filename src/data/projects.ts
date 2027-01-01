import { Lang } from '../i18n/text'

type L = Record<Lang, string>
export type Visual =
  | { kind: 'image'; src: string; widths: number[]; alt: L; title: string }
  | { kind: 'term' | 'layers' | 'rows' | 'tiles'; title: string }
  | { kind: 'deck'; src: string; count: number; title: string }

export interface Project {
  id: string
  name: string
  tagline: L
  body: L
  role: L
  stack: L
  tags: L[]
  href?: string
  hrefLabel?: string
  second?: { href: string; label: L }
  private?: boolean
  visual: Visual
  gallery?: boolean
}

export const PROJECTS: Project[] = [
  {
    id: 'eyveld',
    name: "Camping 't Eyveld",
    tagline: { nl: 'Cookieloze website en eigen boekingssysteem', en: 'Cookieless website and own booking system' },
    body: {
      nl: 'Website in NL, EN en DE zonder cookiebanner, snel en goed vindbaar in Google en in AI-zoekmachines, met een monitor die laat zien welke AI-bots langskomen. Daarnaast een eigen boekingssysteem: widget op de site, tarieven, kassa en bonprinter. Het familiebedrijf in Beesel.',
      en: 'Website in Dutch, English and German without a cookie banner, fast and findable in Google and AI search engines, with a monitor that shows which AI bots visit. Plus an own booking system: widget on the site, rates, cash register and receipt printer. The family business in Beesel.',
    },
    role: { nl: 'Ontwerp, bouw en beheer', en: 'Design, build and operations' },
    stack: { nl: 'Statische website, boekings-API, kassa met bonprinter, koppeling met het kanaalbeheer', en: 'Static website, booking API, cash register with receipt printer, channel manager integration' },
    tags: [{ nl: 'Website', en: 'Website' }, { nl: 'Boekingssysteem', en: 'Booking system' }, { nl: 'SEO + GEO', en: 'SEO + GEO' }],
    href: 'https://eyveld.nl',
    hrefLabel: 'eyveld.nl',
    visual: { kind: 'deck', src: 'eyveld-deck', count: 11, title: 'eyveld · linkedin-carrousel' },
  },
  {
    id: 'draaksteken',
    name: 'Stichting Draaksteken Beesel',
    tagline: { nl: 'Social-planning in eigen huisstijl', en: 'Social scheduling in their own house style' },
    body: {
      nl: 'Een eigen omgeving in Studio, op een eigen server, voor het openluchtspektakel dat eens per zeven jaar in Beesel wordt opgevoerd. Het team koppelt zelf Facebook, Instagram, YouTube en LinkedIn, maakt posts met sjablonen in de huisstijl van Draaksteken en plant ze in. Niets gaat online zonder akkoord van een tweede persoon, die ook via een WhatsApp-link kan goedkeuren.',
      en: 'An own environment in Studio, on a dedicated server, for the open-air spectacle performed once every seven years in Beesel. The team connects Facebook, Instagram, YouTube and LinkedIn themselves, makes posts with templates in the Draaksteken house style and schedules them. Nothing goes live without approval from a second person, who can also approve through a WhatsApp link.',
    },
    role: { nl: 'Inrichting, hosting en PR-communicatie (bestuur)', en: 'Setup, hosting and PR communication (board)' },
    stack: { nl: 'Studio met eigen thema, kanalen die het team zelf koppelt, goedkeuren door een tweede persoon, huisstijl-sjablonen, beeldbank en video-montage', en: 'Studio with its own theme, channels the team connects themselves, approval by a second person, house-style templates, image library and video editing' },
    tags: [{ nl: 'Social-planning', en: 'Social scheduling' }, { nl: 'Goedkeuring', en: 'Approval' }, { nl: 'Beesel', en: 'Beesel' }],
    href: 'https://www.draaksteken.nl',
    hrefLabel: 'draaksteken.nl',
    visual: { kind: 'image', src: 'draak-post', widths: [540, 1080], alt: { nl: 'Bestuur van Stichting Draaksteken Beesel bij het bord Hier ontwaakt de draak in 2030', en: 'Board of Stichting Draaksteken Beesel at the sign Hier ontwaakt de draak in 2030' }, title: 'studio · draaksteken · planning' },
  },
  {
    id: 'studio',
    name: 'Studio',
    tagline: { nl: 'Eigen AI-mediastudio met social-planning', en: 'Own AI media studio with social scheduling' },
    body: {
      nl: 'Beeld, video en stem genereren, monteren en inplannen op social media vanuit één app. Met sjablonen in huisstijl, video-montage met ondertitels, kandidatenportaal en een beoordelingsstap door een mens voordat iets online gaat.',
      en: 'Generate images, video and voice, edit and schedule on social media from one app. With on-brand templates, video editing with subtitles, a candidate portal and a human review step before anything goes live.',
    },
    role: { nl: 'Ontwerp en bouw', en: 'Design and build' },
    stack: { nl: 'Koppeling met beeld-, video- en stemmodellen, montage op de server, social-planning, Claude-connector', en: 'Connection to image, video and voice models, server-side editing, social scheduling, Claude connector' },
    tags: [{ nl: 'Generatieve AI', en: 'Generative AI' }, { nl: 'Video', en: 'Video' }, { nl: 'Social media', en: 'Social media' }],
    href: 'https://studio.bartluttels.nl',
    hrefLabel: 'studio.bartluttels.nl',
    private: true,
    visual: { kind: 'tiles', title: 'studio · beeld · video · stem' },
  },
  {
    id: 'firn',
    name: 'Firn',
    tagline: { nl: 'Ski-app voor het Zillertal, zonder account', en: 'Ski app for the Zillertal, no account needed' },
    body: {
      nl: 'Android-app met de pisten en liften van het hele Zillertal, ook zonder internet. Neemt je dag vanzelf op, speelt elke afdaling terug in 3D, wijst de weg over pisten en liften en toont sneeuw, weer en lawinebericht. Je sporen blijven op je telefoon. Gratis te downloaden en de code staat op GitHub, voor niet-commercieel gebruik.',
      en: 'Android app with the pistes and lifts of the whole Zillertal, also offline. Records your day by itself, replays every run in 3D, guides you over pistes and lifts and shows snow, weather and the avalanche bulletin. Your tracks stay on your phone. Free to download with the code on GitHub, for noncommercial use.',
    },
    role: { nl: 'Idee, ontwerp en bouw', en: 'Idea, design and build' },
    stack: { nl: 'Native Android met een eigen kaart, open data van OpenStreetMap, GeoSphere Austria en LiftRadar', en: 'Native Android with its own map, open data from OpenStreetMap, GeoSphere Austria and LiftRadar' },
    tags: [{ nl: 'Android-app', en: 'Android app' }, { nl: 'Kaarten + 3D', en: 'Maps + 3D' }, { nl: 'Open data', en: 'Open data' }],
    href: 'https://github.com/ltechconsultancy/firn',
    hrefLabel: 'GitHub',
    visual: { kind: 'image', src: 'firn', widths: [720, 1440], alt: { nl: 'Firn: navigatie, terugkijken in 3D en de sneeuwkaart', en: 'Firn: navigation, 3D replay and the snow map' }, title: 'firn · zillertal' },
  },
  {
    id: 'bacchus-tv',
    name: 'Bacchus TV',
    tagline: { nl: 'Website met camerafilter voor de Bacchusklup', en: 'Website with camera filter for the Bacchusklup' },
    body: {
      nl: 'Site voor de carnavalsklup uit Beesel, met de afleveringen van Bacchus TV en de merchandise. Met het camerafilter pas je het hoedje, de sjaal, het tasje, de pin en de aansteker live op jezelf, samen met je vrienden. Dat werkt in de browser, zonder app, en je camerabeeld blijft op je telefoon. Hetzelfde pakket staat ook als filter in Snapchat.',
      en: 'Site for the carnival club from Beesel, with the Bacchus TV episodes and the merchandise. The camera filter lets you try on the hat, scarf, bag, pin and lighter live, together with your friends. It works in the browser, no app needed, and your camera image stays on your phone. The same set is also available as a filter in Snapchat.',
    },
    role: { nl: 'Idee, ontwerp en bouw', en: 'Idea, design and build' },
    stack: { nl: 'Gezichts-, houding- en handherkenning die op de telefoon zelf draait, video\'s en merchandise op één site, filters in Snapchat', en: 'Face, pose and hand tracking that runs on the phone itself, videos and merchandise on one site, filters in Snapchat' },
    tags: [{ nl: 'Website', en: 'Website' }, { nl: 'Camerafilter', en: 'Camera filter' }, { nl: 'Snapchat', en: 'Snapchat' }],
    href: 'https://bacchustv.bartluttels.nl',
    hrefLabel: 'bacchustv.bartluttels.nl',
    second: { href: 'https://www.snapchat.com/lens/f66e3bd394ab42b7bacfab91e79b0aa7', label: { nl: 'Snapchat-filter', en: 'Snapchat filter' } },
    visual: { kind: 'image', src: 'bacchus-tv', widths: [720, 1440], alt: { nl: 'Bacchus TV: homepage, het Snapchat-filter met hoedje en sjaal, en de merchandise', en: 'Bacchus TV: homepage, the Snapchat filter with hat and scarf, and the merchandise' }, title: 'bacchus tv · beesel' },
  },
  {
    id: 'promptguard',
    name: 'Prompt Guard',
    tagline: { nl: 'Framework tegen prompt injection', en: 'Framework against prompt injection' },
    body: {
      nl: 'Zelf ontwikkeld en getraind framework dat prompt injection herkent voordat tekst een AI-model bereikt. Meerdere detectielagen achter elkaar, van patronen tot een eigen gefinetuned model, getest met eigen red-team sessies. Draait on-premise op een gewone CPU.',
      en: 'Self-developed and trained framework that detects prompt injection before text reaches an AI model. Several detection layers in sequence, from patterns to a fine-tuned model of my own, tested with my own red-team sessions. Runs on-premise on a regular CPU.',
    },
    role: { nl: 'Ontwerp, training en evaluatie (LTech Consultancy)', en: 'Design, training and evaluation (LTech Consultancy)' },
    stack: { nl: 'Eigen classifiers, gefinetuned taalmodel, benchmark- en red-team-tooling. Onderzoekspaper, maart 2026', en: 'Own classifiers, fine-tuned language model, benchmark and red-team tooling. Research paper, March 2026' },
    tags: [{ nl: 'AI-security', en: 'AI security' }, { nl: 'Machine learning', en: 'Machine learning' }, { nl: 'Red team', en: 'Red team' }],
    visual: { kind: 'layers', title: 'prompt-guard · detectie' },
  },
  {
    id: 'dohmen',
    name: 'Dohmen Pompverhuur & Jos Dohmen Bouw',
    tagline: { nl: 'Twee bedrijfssites van WordPress naar snel en cookieloos', en: 'Two business sites from WordPress to fast and cookieless' },
    body: {
      nl: 'Twee bouwbedrijven uit Reuver, één aanpak. De oude WordPress-sites zijn vervangen door snelle statische sites zonder cookies, met dezelfde URL\'s zodat de vindbaarheid bleef. Dohmen Pompverhuur kreeg een eigen pagina per plaats in het werkgebied (37 locatiepagina\'s), Jos Dohmen een strakke one-pager. Contactformulier zonder cookies, mail via de eigen mailbox.',
      en: 'Two construction companies from Reuver, one approach. The old WordPress sites were replaced by fast static sites without cookies, keeping the same URLs so search rankings stayed. Dohmen Pompverhuur got its own page per town in the service area (37 location pages), Jos Dohmen a clean one-pager. Cookieless contact form, mail through their own mailbox.',
    },
    role: { nl: 'Ontwerp, bouw, migratie en hosting', en: 'Design, build, migration and hosting' },
    stack: { nl: 'Statische sites, locatiepagina\'s voor SEO, redirects van de oude WordPress-URL\'s, contactformulier zonder cookies', en: 'Static sites, location pages for SEO, redirects from the old WordPress URLs, cookieless contact form' },
    tags: [{ nl: 'Website', en: 'Website' }, { nl: 'WordPress-migratie', en: 'WordPress migration' }, { nl: 'Lokale SEO', en: 'Local SEO' }],
    href: 'https://dohmen-pompverhuur.nl',
    hrefLabel: 'dohmen-pompverhuur.nl',
    visual: { kind: 'image', src: 'dohmen', widths: [720, 1440], alt: { nl: 'Homepages van dohmen-pompverhuur.nl en josdohmen-bouw.nl', en: 'Homepages of dohmen-pompverhuur.nl and josdohmen-bouw.nl' }, title: 'dohmen-pompverhuur.nl · josdohmen-bouw.nl' },
  },
  {
    id: 'bbb',
    name: 'BBB Limburg',
    tagline: { nl: 'Campagnesite, social posts en nieuwsitems', en: 'Campaign site, social posts and news items' },
    body: {
      nl: 'Website voor Provinciale Staten en waterschap richting de verkiezingen van 17 maart 2027. Daarnaast maak ik de social posts en nieuwsitems voor BBB Limburg en BBB Peel en Maas.',
      en: 'Website for the Provincial Council and water board ahead of the elections of 17 March 2027. I also create the social posts and news items for BBB Limburg and BBB Peel en Maas.',
    },
    role: { nl: 'Manager sociale media, bouw van de website', en: 'Social media manager, built the website' },
    stack: { nl: 'Cookieloze statische site, eigen Studio voor posts en video', en: 'Cookieless static site, own Studio for posts and video' },
    tags: [{ nl: 'Website', en: 'Website' }, { nl: 'Social media', en: 'Social media' }, { nl: 'Nieuws', en: 'News' }],
    href: 'https://bbblimburg.nl',
    hrefLabel: 'bbblimburg.nl',
    visual: { kind: 'image', src: 'bbb', widths: [720, 1440], alt: { nl: 'Homepage van bbblimburg.nl', en: 'Homepage of bbblimburg.nl' }, title: 'bbblimburg.nl' },
    gallery: true,
  },
]

export const GALLERY = [
  { src: 'post-maa', cap: 'Schiphol · MAA' },
  { src: 'post-stikstof', cap: 'Motie stikstof' },
  { src: 'post-eu', cap: 'EU-subsidie' },
  { src: 'post-6mln', cap: 'Gebiedsprocessen' },
  { src: 'post-platteland', cap: 'Plattelandstoets' },
  { src: 'post-kandidaten', cap: 'Kandidaten gezocht' },
  { src: 'post-novisem', cap: 'Peel en Maas' },
  { src: 'post-pem', cap: 'Begroting 2027' },
]

