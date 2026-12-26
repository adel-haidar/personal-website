import {createContext, useContext, useLayoutEffect, useState, type ReactNode} from "react";

// Site chrome and the home page are translated; article bodies stay in the language they were written in.
// Add a string to `en` and TypeScript will insist on it in every other language.
const en = {
  name: "Adel Haidar",
  monogram: "A",
  nav: {home: "Home", tech: "Tech", techMore: " Articles", language: "Language", languageMore: " Learning"},
  switchToLight: "Switch to light theme",
  switchToDark: "Switch to dark theme",
  chooseLanguage: "Language",
  jobTitle: "Senior Software Engineer",
  hint: "Hover or tap my photo to get in touch.",
  getInTouch: "Get in touch",
  showLinks: "Show contact links",
  linksList: "Contact and profiles",
  portraitAlt: "Portrait of Adel Haidar",
  viewCv: "View CV",
  emailMe: "Email me",
  aboutTitle: "About me",
  about: "Senior software engineer with {years}+ years building production systems for major European banks and insurers (Atruvia, apoBank, Allianz, Rabobank), working as engineer and tech lead. Focused on Java/Kotlin backends, event-driven architecture (Kafka, CDC) and Clean Architecture on OpenShift and Kubernetes. Enthusiastic about the cloud and AI, I am now applying that foundation to GenAI and agentic systems on AWS Bedrock and Claude.",
  stats: {years: "Years of experience", clients: "Banking & insurance clients", certifications: "Certifications", languages: "Languages"},
  skillsTitle: "Skills",
  areas: {agentic: "Agentic AI", backend: "Backend", data: "Data & Streaming", testing: "Testing", frontend: "Frontend", cloud: "Cloud & DevOps", architecture: "Architecture", leadership: "Leadership"},
  agentic: ["Agentic loops", "Hub-and-spoke coordinator–subagent orchestration", "Task decomposition", "MCP tool design and integration", "Claude Agent SDK", "Claude Code configuration (CLAUDE.md, skills, subagents)", "Structured outputs and evals", "Context management", "Human escalation patterns"],
  architecture: ["Clean Architecture", "Modular Monolith", "Microfrontends", "Event-driven systems"],
  leadership: ["Tech lead", "Scrum / Agile", "Three Amigos", "Arc42", "Conventional Commits & Conventional Comments", "Code review", "Mentoring"],
  certificationsTitle: "Certifications",
  languagesTitle: "Languages",
  languages: {arabic: "Arabic", german: "German", english: "English", french: "French"},
  levels: {native: "native", fluent: "fluent · C1", french: "B1–B2"},
  writing: "Writing",
  techArticles: "Tech Articles",
  languageArticles: "Language Learning Articles",
  allArticles: "All articles",
  eudiDescription: "What the EU Digital Identity Wallet means for banks: issuance, verification, credential formats and middleware.",
  localizationDescription: "Explore advanced strategies for international global web applications with modern module federation.",
};

export type Messages = typeof en;

const de: Messages = {
  name: "Adel Haidar",
  monogram: "A",
  nav: {home: "Start", tech: "Tech", techMore: "-Artikel", language: "Sprachen", languageMore: " lernen"},
  switchToLight: "Zum hellen Design wechseln",
  switchToDark: "Zum dunklen Design wechseln",
  chooseLanguage: "Sprache",
  jobTitle: "Senior Software Engineer",
  hint: "Fahren Sie über mein Foto oder tippen Sie darauf, um Kontakt aufzunehmen.",
  getInTouch: "Kontakt",
  showLinks: "Kontaktlinks anzeigen",
  linksList: "Kontakt und Profile",
  portraitAlt: "Porträt von Adel Haidar",
  viewCv: "Lebenslauf ansehen",
  emailMe: "E-Mail schreiben",
  aboutTitle: "Über mich",
  about: "Senior Software Engineer mit mehr als {years} Jahren Erfahrung in der Entwicklung produktiver Systeme für große europäische Banken und Versicherer (Atruvia, apoBank, Allianz, Rabobank), als Entwickler und Tech Lead. Schwerpunkte sind Java/Kotlin-Backends, ereignisgesteuerte Architektur (Kafka, CDC) und Clean Architecture auf OpenShift und Kubernetes. Ich begeistere mich für Cloud und KI und übertrage diese Grundlage nun auf GenAI und agentische Systeme mit AWS Bedrock und Claude.",
  stats: {years: "Jahre Erfahrung", clients: "Kunden aus Banken & Versicherungen", certifications: "Zertifizierungen", languages: "Sprachen"},
  skillsTitle: "Kenntnisse",
  areas: {agentic: "Agentische KI", backend: "Backend", data: "Daten & Streaming", testing: "Testen", frontend: "Frontend", cloud: "Cloud & DevOps", architecture: "Architektur", leadership: "Führung"},
  agentic: ["Agentische Schleifen", "Hub-and-Spoke-Orchestrierung von Koordinator und Subagenten", "Aufgabenzerlegung", "Entwurf und Integration von MCP-Tools", "Claude Agent SDK", "Claude-Code-Konfiguration (CLAUDE.md, Skills, Subagenten)", "Strukturierte Ausgaben und Evals", "Kontextmanagement", "Muster zur Eskalation an Menschen"],
  architecture: ["Clean Architecture", "Modularer Monolith", "Microfrontends", "Ereignisgesteuerte Systeme"],
  leadership: ["Tech Lead", "Scrum / Agile", "Three Amigos", "Arc42", "Conventional Commits & Conventional Comments", "Code-Reviews", "Mentoring"],
  certificationsTitle: "Zertifizierungen",
  languagesTitle: "Sprachen",
  languages: {arabic: "Arabisch", german: "Deutsch", english: "Englisch", french: "Französisch"},
  levels: {native: "Muttersprache", fluent: "fließend · C1", french: "B1–B2"},
  writing: "Artikel",
  techArticles: "Tech-Artikel",
  languageArticles: "Artikel zum Sprachenlernen",
  allArticles: "Alle Artikel",
  eudiDescription: "Was die EU Digital Identity Wallet für Banken bedeutet: Ausstellung, Verifizierung, Nachweisformate und Middleware.",
  localizationDescription: "Fortgeschrittene Strategien für internationale Webanwendungen mit moderner Module Federation.",
};

const fr: Messages = {
  name: "Adel Haidar",
  monogram: "A",
  nav: {home: "Accueil", tech: "Tech", techMore: " : articles", language: "Langues", languageMore: ""},
  switchToLight: "Passer au thème clair",
  switchToDark: "Passer au thème sombre",
  chooseLanguage: "Langue",
  jobTitle: "Ingénieur logiciel senior",
  hint: "Survolez ou touchez ma photo pour me contacter.",
  getInTouch: "Me contacter",
  showLinks: "Afficher les liens de contact",
  linksList: "Contact et profils",
  portraitAlt: "Portrait d’Adel Haidar",
  viewCv: "Voir le CV",
  emailMe: "M’écrire",
  aboutTitle: "À propos de moi",
  about: "Ingénieur logiciel senior avec plus de {years} ans d’expérience dans la construction de systèmes en production pour de grandes banques et compagnies d’assurance européennes (Atruvia, apoBank, Allianz, Rabobank), en tant qu’ingénieur et responsable technique. Spécialisé dans les backends Java/Kotlin, l’architecture orientée événements (Kafka, CDC) et la Clean Architecture sur OpenShift et Kubernetes. Passionné par le cloud et l’IA, j’applique désormais ces bases à l’IA générative et aux systèmes agentiques avec AWS Bedrock et Claude.",
  stats: {years: "Années d’expérience", clients: "Clients banque et assurance", certifications: "Certifications", languages: "Langues"},
  skillsTitle: "Compétences",
  areas: {agentic: "IA agentique", backend: "Backend", data: "Données et streaming", testing: "Tests", frontend: "Frontend", cloud: "Cloud et DevOps", architecture: "Architecture", leadership: "Leadership"},
  agentic: ["Boucles agentiques", "Orchestration en étoile coordinateur–sous-agents", "Décomposition des tâches", "Conception et intégration d’outils MCP", "Claude Agent SDK", "Configuration de Claude Code (CLAUDE.md, skills, sous-agents)", "Sorties structurées et évaluations", "Gestion du contexte", "Modèles d’escalade vers un humain"],
  architecture: ["Clean Architecture", "Monolithe modulaire", "Micro-frontends", "Systèmes orientés événements"],
  leadership: ["Responsable technique", "Scrum / Agile", "Three Amigos", "Arc42", "Conventional Commits et Conventional Comments", "Revue de code", "Mentorat"],
  certificationsTitle: "Certifications",
  languagesTitle: "Langues",
  languages: {arabic: "Arabe", german: "Allemand", english: "Anglais", french: "Français"},
  levels: {native: "langue maternelle", fluent: "courant · C1", french: "B1–B2"},
  writing: "Articles",
  techArticles: "Articles techniques",
  languageArticles: "Articles sur l’apprentissage des langues",
  allArticles: "Tous les articles",
  eudiDescription: "Ce que le portefeuille d’identité numérique européen signifie pour les banques : émission, vérification, formats d’attestations et middleware.",
  localizationDescription: "Stratégies avancées pour les applications web internationales avec la Module Federation moderne.",
};

const ar: Messages = {
  name: "عادل حيدر",
  monogram: "ع",
  nav: {home: "الرئيسية", tech: "تقنية", techMore: "", language: "اللغات", languageMore: ""},
  switchToLight: "التبديل إلى المظهر الفاتح",
  switchToDark: "التبديل إلى المظهر الداكن",
  chooseLanguage: "اللغة",
  jobTitle: "مهندس برمجيات خبير",
  hint: "مرّر المؤشر فوق صورتي أو انقر عليها للتواصل معي.",
  getInTouch: "تواصل معي",
  showLinks: "إظهار روابط التواصل",
  linksList: "التواصل والحسابات",
  portraitAlt: "صورة عادل حيدر",
  viewCv: "عرض السيرة الذاتية",
  emailMe: "راسلني",
  aboutTitle: "نبذة عني",
  about: "مهندس برمجيات خبير بخبرة تزيد على {years} سنوات في بناء أنظمة إنتاجية لكبرى البنوك وشركات التأمين الأوروبية (Atruvia وapoBank وAllianz وRabobank)، عملت فيها مهندساً وقائداً تقنياً. أركّز على الأنظمة الخلفية بلغتي Java وKotlin، والبنية القائمة على الأحداث (Kafka وCDC)، ومبادئ Clean Architecture على OpenShift وKubernetes. أنا شغوف بالحوسبة السحابية والذكاء الاصطناعي، وأطبّق اليوم هذه الخبرة على الذكاء الاصطناعي التوليدي والأنظمة الوكيلة باستخدام AWS Bedrock وClaude.",
  stats: {years: "سنوات الخبرة", clients: "عملاء من البنوك والتأمين", certifications: "شهادات", languages: "لغات"},
  skillsTitle: "المهارات",
  areas: {agentic: "الذكاء الاصطناعي الوكيل", backend: "الأنظمة الخلفية", data: "البيانات وتدفقها", testing: "الاختبار", frontend: "الواجهات الأمامية", cloud: "السحابة وDevOps", architecture: "البنية البرمجية", leadership: "القيادة"},
  agentic: ["حلقات الوكلاء", "تنسيق مركزي بين الوكيل المنسّق والوكلاء الفرعيين", "تقسيم المهام", "تصميم أدوات MCP ودمجها", "Claude Agent SDK", "إعداد Claude Code ‏(CLAUDE.md والمهارات والوكلاء الفرعيين)", "المخرجات المهيكلة والتقييمات", "إدارة السياق", "أنماط التصعيد إلى الإنسان"],
  architecture: ["Clean Architecture", "المونوليث المعياري", "الواجهات المصغّرة", "الأنظمة القائمة على الأحداث"],
  leadership: ["القيادة التقنية", "Scrum / Agile", "Three Amigos", "Arc42", "Conventional Commits وConventional Comments", "مراجعة الشيفرة", "التوجيه"],
  certificationsTitle: "الشهادات",
  languagesTitle: "اللغات",
  languages: {arabic: "العربية", german: "الألمانية", english: "الإنجليزية", french: "الفرنسية"},
  levels: {native: "اللغة الأم", fluent: "بطلاقة · C1", french: "B1–B2"},
  writing: "المقالات",
  techArticles: "المقالات التقنية",
  languageArticles: "مقالات تعلّم اللغات",
  allArticles: "كل المقالات",
  eudiDescription: "ماذا تعني محفظة الهوية الرقمية الأوروبية للبنوك: الإصدار والتحقق وصيغ الإثباتات والبرمجيات الوسيطة.",
  localizationDescription: "استراتيجيات متقدمة لتطبيقات الويب العالمية باستخدام Module Federation الحديثة.",
};

const dictionaries = {en, de, fr, ar};
export type Locale = keyof typeof dictionaries;
export const locales = Object.keys(dictionaries) as Locale[];

const isLocale = (value: string | null | undefined): value is Locale => locales.includes(value as Locale);

// A saved choice wins, then the browser's language, then English.
const initialLocale = (): Locale => {
  try {
    const saved = localStorage.getItem("locale");
    if (isLocale(saved)) return saved;
  } catch {
    // Storage can be blocked; fall through to the browser's language.
  }
  return navigator.languages.map((tag) => tag.slice(0, 2)).find(isLocale) ?? "en";
};

const I18nContext = createContext({locale: "en" as Locale, rtl: false, t: en, setLocale: (() => {}) as (next: Locale) => void});

export const useI18n = () => useContext(I18nContext);

export const I18nProvider = ({children}: {children: ReactNode}) => {
  const [locale, setState] = useState(initialLocale);
  const rtl = locale === "ar";

  useLayoutEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = rtl ? "rtl" : "ltr";
  }, [locale, rtl]);

  const setLocale = (next: Locale) => {
    try {
      localStorage.setItem("locale", next);
    } catch {
      // The choice then lasts for this visit only.
    }
    setState(next);
  };

  return <I18nContext.Provider value={{locale, rtl, t: dictionaries[locale], setLocale}}>{children}</I18nContext.Provider>;
};
