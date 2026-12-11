import { Lang } from '../i18n/text'

type L = Record<Lang, string>
export type Visual =
  | { kind: 'image'; src: string; widths: number[]; alt: L; title: string }
  | { kind: 'term' | 'layers' | 'rows' | 'tiles'; title: string }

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
    visual: { kind: 'image', src: 'eyveld', widths: [720, 1440], alt: { nl: "Homepage van eyveld.nl", en: 'Homepage of eyveld.nl' }, title: 'eyveld.nl' },
  },
  {
    id: 'bbb',
    name: 'BBB Limburg',
    tagline: { nl: 'Campagnesite, social posts en debat-app', en: 'Campaign site, social posts and debate app' },
    body: {
      nl: 'Website voor Provinciale Staten en waterschap richting de verkiezingen van 17 maart 2027. Daarnaast maak ik de social posts en nieuwsitems voor BBB Limburg en BBB Peel en Maas, en bouwde ik een debat-app met 430 gecontroleerde standpunten, elk met bron.',
      en: 'Website for the Provincial Council and water board ahead of the elections of 17 March 2027. I also create the social posts and news items for BBB Limburg and BBB Peel en Maas, and built a debate app with 430 verified positions, each with a source.',
    },
    role: { nl: 'Manager sociale media, bouw van website en app', en: 'Social media manager, built the website and app' },
    stack: { nl: 'Cookieloze statische site, eigen Studio voor posts en video, debat-app met bronvermelding per standpunt', en: 'Cookieless static site, own Studio for posts and video, debate app with a source per position' },
    tags: [{ nl: 'Website', en: 'Website' }, { nl: 'Social media', en: 'Social media' }, { nl: 'Debat-app', en: 'Debate app' }],
    href: 'https://bbblimburg.nl',
    hrefLabel: 'bbblimburg.nl',
    visual: { kind: 'image', src: 'bbb', widths: [720, 1440], alt: { nl: 'Homepage van bbblimburg.nl', en: 'Homepage of bbblimburg.nl' }, title: 'bbblimburg.nl' },
    gallery: true,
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
    id: 'copilot',
    name: 'GitHub Copilot bij Hotraco Group / Speria',
    tagline: { nl: 'Veilige uitrol voor 25+ developers', en: 'Secure rollout for 25+ developers' },
    body: {
      nl: 'Copilot uitgerold bij 25+ developers in een veilige sandbox: Linux, dev containers en een audit log, met koppelingen naar Jira, Confluence en Bitbucket. Beveiliging in vier lagen met hooks, en 57 pull requests in de configuratie-repo.',
      en: 'Copilot rolled out to 25+ developers in a secure sandbox: Linux, dev containers and an audit log, with connections to Jira, Confluence and Bitbucket. Four security layers with hooks, and 57 pull requests in the configuration repo.',
    },
    role: { nl: 'Ontwerp beveiliging, configuratie en begeleiding', en: 'Security design, configuration and coaching' },
    stack: { nl: 'Dev containers, hooks die gevaarlijke acties blokkeren, MCP-koppelingen, audit log', en: 'Dev containers, hooks that block dangerous actions, MCP connections, audit log' },
    tags: [{ nl: 'AI-coding agents', en: 'AI coding agents' }, { nl: 'Security', en: 'Security' }, { nl: 'DevOps', en: 'DevOps' }],
    private: true,
    visual: { kind: 'term', title: 'copilot · sandbox' },
  },
  {
    id: 'coti',
    name: 'COTI Translate',
    tagline: { nl: 'AI-vertaalsysteem voor technische handleidingen', en: 'AI translation system for technical manuals' },
    body: {
      nl: 'Vertaalt technische handleidingen (COSIMA XML) voor Hotraco met AI en een translation memory op zinsniveau: eerder goedgekeurde zinnen worden hergebruikt, nieuwe zinnen vertaald en gecontroleerd. Vertalers werken in een Trados-achtige omgeving.',
      en: 'Translates technical manuals (COSIMA XML) for Hotraco with AI and a sentence-level translation memory: previously approved sentences are reused, new ones translated and checked. Translators work in a Trados-like environment.',
    },
    role: { nl: 'Ontwerp en bouw', en: 'Design and build' },
    stack: { nl: 'Webapp, translation memory, TMX-import, koppeling met meerdere AI-modellen', en: 'Web app, translation memory, TMX import, connection to several AI models' },
    tags: [{ nl: 'AI-toepassing', en: 'AI application' }, { nl: 'Vertalen', en: 'Translation' }, { nl: 'XML', en: 'XML' }],
    private: true,
    visual: { kind: 'rows', title: 'coti · translation memory' },
  },
  {
    id: 'cad',
    name: 'CAD Studio',
    tagline: { nl: 'Parametrisch 3D en BIM in de browser', en: 'Parametric 3D and BIM in the browser' },
    body: {
      nl: 'Eigen CAD-omgeving waarin modellen als parametrische beschrijving leven: wanden, daken, installaties, berekeningen en tekeningen. AI werkt als ontwerppartner: beschrijf wat je wilt en het model past zich aan, inclusief indicatieve bouwfysica en kosten.',
      en: 'Own CAD environment where models live as a parametric description: walls, roofs, installations, calculations and drawings. AI acts as a design partner: describe what you want and the model adapts, including indicative building physics and costs.',
    },
    role: { nl: 'Ontwerp en bouw', en: 'Design and build' },
    stack: { nl: '3D in de browser, BIM-export (IFC), tekeningen, indicatieve berekeningen, AI-koppeling via MCP', en: '3D in the browser, BIM export (IFC), drawings, indicative calculations, AI connection via MCP' },
    tags: [{ nl: '3D / BIM', en: '3D / BIM' }, { nl: 'AI als ontwerppartner', en: 'AI as design partner' }],
    href: 'https://cad.bartluttels.nl',
    hrefLabel: 'cad.bartluttels.nl',
    private: true,
    visual: { kind: 'image', src: 'cad', widths: [720, 1440], alt: { nl: 'Render van een zorgwoning in CAD Studio', en: 'Render of a care home in CAD Studio' }, title: 'cad.bartluttels.nl · zorgwoning' },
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
    id: 'draaksteken',
    name: 'Stichting Draaksteken Beesel',
    tagline: { nl: 'PR, persberichten en motion design', en: 'PR, press releases and motion design' },
    body: {
      nl: 'PR-communicatie voor het openluchtspektakel dat eens per zeven jaar in Beesel wordt opgevoerd. Persberichten in huisstijl, medialijst, korte motion-designvideo’s en posts in de aanloop naar 2030.',
      en: 'PR communication for the open-air spectacle performed once every seven years in Beesel. On-brand press releases, media list, short motion design videos and posts in the run-up to 2030.',
    },
    role: { nl: 'PR-communicatie (bestuur)', en: 'PR communication (board)' },
    stack: { nl: 'Huisstijl-sjablonen voor pers en A4, motion design, nieuwsbrief', en: 'Brand templates for press and A4, motion design, newsletter' },
    tags: [{ nl: 'PR', en: 'PR' }, { nl: 'Motion design', en: 'Motion design' }, { nl: 'Beesel', en: 'Beesel' }],
    href: 'https://www.draaksteken.nl',
    hrefLabel: 'draaksteken.nl',
    visual: { kind: 'image', src: 'draak', widths: [720, 1440], alt: { nl: 'Persbericht van Stichting Draaksteken Beesel', en: 'Press release of Stichting Draaksteken Beesel' }, title: 'persbericht · regisseur 2030' },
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

export const MORE: { name: string; d: L; href?: string; label: string }[] = [
  { name: 'Escape Night', d: { nl: 'Escape rooms die je met een groep op je eigen telefoon speelt, met AI-beeld en -stem.', en: 'Escape rooms you play with a group on your own phone, with AI images and voice.' }, href: 'https://escape.bartluttels.nl', label: 'escape.bartluttels.nl' },
  { name: 'CVE Watch', d: { nl: 'Monitor die kwetsbaarheden in eigen apps vindt, beoordeelt en meldt.', en: 'Monitor that finds, assesses and reports vulnerabilities in my own apps.' }, label: 'monitor.bartluttels.nl · login' },
  { name: 'Dohmen Pompverhuur / Jos Dohmen Bouw', d: { nl: 'Twee cookieloze bedrijfssites ter vervanging van WordPress.', en: 'Two cookieless business sites replacing WordPress.' }, href: 'https://dohmen-pompverhuur.nl', label: 'dohmen-pompverhuur.nl' },
]
