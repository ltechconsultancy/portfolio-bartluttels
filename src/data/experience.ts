import { Lang } from '../i18n/text'
type L = Record<Lang, string>
export interface Xp { org: string; place?: string; role: L; when: L; body: L; accent?: boolean }

export const EXPERIENCE: Xp[] = [
  {
    org: 'ZeroPlex', place: 'Venlo',
    role: { nl: 'Principal AI Engineer', en: 'Principal AI Engineer' },
    when: { nl: 'dec 2026 · heden', en: 'Dec 2026 · present' },
    body: {
      nl: 'Eindverantwoordelijk voor de technische AI-richting: architectuur, modelkeuze en roadmap van de AI-divisie. Leidt de bouw van het eigen AI-framework van ZeroPlex, AI-native met coding agents. Bewaakt kwaliteit, security en compliance (GDPR, EU AI Act).',
      en: 'Responsible for the technical AI direction: architecture, model choice and roadmap of the AI division. Leads the build of ZeroPlex’s own AI framework, AI-native with coding agents. Guards quality, security and compliance (GDPR, EU AI Act).',
    },
    accent: true,
  },
  {
    org: 'ZeroPlex', place: 'Venlo',
    role: { nl: 'AI Implementatie Specialist (parttime)', en: 'AI Implementation Specialist (part-time)' },
    when: { nl: 'sep 2025 · dec 2026', en: 'Sep 2025 · Dec 2026' },
    body: {
      nl: 'Na een succesvolle eerdere samenwerking gestart in september 2025. AI-scans bij prospects, alle AI-offertes en het pricing model van de AI-divisie, cloud-integraties met Google Vertex AI, Azure AI en Anthropic, projectleiding van 12 projecten tegelijk.',
      en: 'Joined in September 2025 after an earlier successful collaboration. AI scans at prospects, all AI quotes and the AI division’s pricing model, cloud integrations with Google Vertex AI, Azure AI and Anthropic, project lead on 12 projects at once.',
    },
  },
  {
    org: 'Stichting Draaksteken Beesel', place: 'Beesel',
    role: { nl: 'PR-communicatie', en: 'PR communication' },
    when: { nl: 'jan 2026 · heden', en: 'Jan 2026 · present' },
    body: {
      nl: 'Persberichten, medialijst, motion design en posts voor het Draaksteken 2030.',
      en: 'Press releases, media list, motion design and posts for the Draaksteken 2030.',
    },
  },
  {
    org: 'LTech Consultancy', place: 'Beesel',
    role: { nl: 'Eigenaar · AI-consultant en AI-native builder', en: 'Owner · AI consultant and AI-native builder' },
    when: { nl: 'jul 2023 · heden', en: 'Jul 2023 · present' },
    body: {
      nl: 'Klanten in industrie, agri, engineering en recreatie: van AI-scan en strategie tot werkende productie. Bouwt complete AI-applicaties met AI-coding agents, inclusief CI/CD en eigen hosting. n8n-automatisering sinds 2024.',
      en: 'Clients in industry, agriculture, engineering and leisure: from AI scan and strategy to working production. Builds complete AI applications with AI coding agents, including CI/CD and self-hosted deploys. n8n automation since 2024.',
    },
  },
  {
    org: 'BBB Limburg',
    role: { nl: 'Manager sociale media', en: 'Social media manager' },
    when: { nl: 'jun 2022 · heden', en: 'Jun 2022 · present' },
    body: {
      nl: 'Ook woordvoerder politieke zaken en interim-voorzitter BBB Jong. Burgercommissielid Provincie Limburg (2024 - 2026) op energie, digitalisering en financiën. Hoofd programmacommissie TK 2025 en medeschrijver programma TK 2023, door NL Digital bekroond als beste verkiezingsprogramma op digitalisering.',
      en: 'Also political spokesperson and interim chair of BBB Jong. Citizen committee member for the Province of Limburg (2024 - 2026) on energy, digitalisation and finance. Head of the 2025 national programme committee and co-author of the 2023 programme, awarded best election programme on digitalisation by NL Digital.',
    },
  },
  {
    org: 'VDL Konings', place: 'Swalmen',
    role: { nl: 'Data-analist', en: 'Data analyst' },
    when: { nl: 'nov 2022 · sep 2024', en: 'Nov 2022 · Sep 2024' },
    body: {
      nl: 'Inzichten voor meerdere afdelingen, van datacleaning tot geavanceerde dashboards. Afstudeerstage strategie in 2025.',
      en: 'Insights for several departments, from data cleaning to advanced dashboards. Graduation internship on strategy in 2025.',
    },
  },
  {
    org: 'Fontys Hogescholen',
    role: { nl: 'Bachelor Technische Bedrijfskunde', en: 'Bachelor Industrial Engineering and Management' },
    when: { nl: '2021 · 2025', en: '2021 · 2025' },
    body: {
      nl: 'Minor Ondernemerschap. Praktijkonderzoek bij Chubb Fire & Security, HATO Agricultural Lighting, VDL Fibertech Industries en UPS Healthcare.',
      en: 'Minor in Entrepreneurship. Field research at Chubb Fire & Security, HATO Agricultural Lighting, VDL Fibertech Industries and UPS Healthcare.',
    },
  },
]
