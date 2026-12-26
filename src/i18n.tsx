import {createContext, useContext, useLayoutEffect, useState, type ReactNode} from "react";

// Site chrome and the home page are translated; article bodies stay in the language they were written in.
// Add a string to `en` and TypeScript will insist on it in every other language.
const en = {
  name: "Adel Haidar",
  monogram: "A",
  nav: {home: "Home", tech: "Tech", techMore: " Articles", language: "Language", languageMore: " Learning", ideas: "Ideas"},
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
  side: {
    title: "Side projects & ideas",
    intro: "Two things I built in my spare time and put online. Neither has found users yet. I’m showing them to share what I tried and to hear your ideas.",
    teaser: "Two things I built, what didn’t take off, and where I’d like your ideas.",
    more: "Read more and share an idea",
    labels: {problem: "The problem", built: "What I built", missed: "What didn’t take off", input: "What I’d like your input on"},
    letItGo: {
      pitch: "Getting rid of old electronics and furniture without the no-shows.",
      problem: "Giving things away online is often unreliable: people don’t show up, or send confusing messages, and usable things end up as waste.",
      built: "A mobile app where you take a photo and AI judges whether the item can be picked up, based on what it is and how far away you are. The idea is to repair it and pass it on locally. Built with Flutter, AWS Lambda and Amazon Bedrock.",
      missed: "The app is in the Apple App Store, but it hasn’t found its users. One car and a small garage also limit what can be collected.",
      input: "Would you let a small local service pick up your things? How would you reach people, and who should get the repaired items?",
      link: "App Store",
    },
    privateInternet: {
      pitch: "Your own AI memory, on a server you control.",
      problem: "AI tools get more useful the more they know about you, but that usually means handing your data to someone else.",
      built: "A self-hostable platform where each user gets a private memory that AI assistants can connect to, plus features on top of it such as a content feed and health and finance insights. Built with Python, PostgreSQL, Vue and AWS.",
      missed: "It is online, but it hasn’t gained traction.",
      input: "Would you host something like this yourself? Which single feature would make it worth it, and what should I drop?",
      link: "Website",
    },
  },
  form: {title: "Share an idea", name: "Name (optional)", email: "Email (optional, if you’d like a reply)", about: "About", general: "Something else", message: "Your idea or feedback", send: "Send", sending: "Sending…", sent: "Thank you! Your message is on its way.", failed: "That didn’t send. Please email me instead:", privacy: "What you enter is emailed to me and used only to read and answer it."},
};

export type Messages = typeof en;

const de: Messages = {
  name: "Adel Haidar",
  monogram: "A",
  nav: {home: "Start", tech: "Tech", techMore: "-Artikel", language: "Sprachen", languageMore: " lernen", ideas: "Ideen"},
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
  side: {
    title: "Nebenprojekte & Ideen",
    intro: "Zwei Dinge, die ich in meiner Freizeit gebaut und online gestellt habe. Beide haben noch keine Nutzer gefunden. Ich zeige sie, um zu teilen, was ich versucht habe, und um Ihre Ideen zu hören.",
    teaser: "Zwei Dinge, die ich gebaut habe, was nicht gezündet hat und wo ich Ihre Ideen suche.",
    more: "Mehr lesen und eine Idee teilen",
    labels: {problem: "Das Problem", built: "Was ich gebaut habe", missed: "Was nicht gezündet hat", input: "Wozu ich Ihre Meinung suche"},
    letItGo: {
      pitch: "Alte Elektronik und Möbel loswerden, ohne dass jemand einen versetzt.",
      problem: "Dinge online zu verschenken ist oft unzuverlässig: Leute erscheinen nicht oder schreiben verwirrende Nachrichten, und Brauchbares landet im Müll.",
      built: "Eine App, mit der man ein Foto macht und eine KI einschätzt, ob der Gegenstand abgeholt werden kann, je nach Art und Entfernung. Die Idee ist, ihn zu reparieren und in der Region weiterzugeben. Gebaut mit Flutter, AWS Lambda und Amazon Bedrock.",
      missed: "Die App ist im Apple App Store, hat aber ihre Nutzer noch nicht gefunden. Ein Auto und eine kleine Garage begrenzen außerdem, was abgeholt werden kann.",
      input: "Würden Sie Ihre Sachen von einem kleinen lokalen Dienst abholen lassen? Wie würden Sie Menschen erreichen, und wer sollte die reparierten Dinge bekommen?",
      link: "App Store",
    },
    privateInternet: {
      pitch: "Ein eigenes KI-Gedächtnis auf einem Server, den Sie kontrollieren.",
      problem: "KI-Werkzeuge werden nützlicher, je mehr sie über einen wissen, doch meist gibt man dafür seine Daten aus der Hand.",
      built: "Eine selbst hostbare Plattform, auf der jeder ein privates Gedächtnis bekommt, mit dem sich KI-Assistenten verbinden können, dazu Funktionen wie ein Content-Feed und Auswertungen zu Gesundheit und Finanzen. Gebaut mit Python, PostgreSQL, Vue und AWS.",
      missed: "Sie ist online, hat aber keinen Zulauf bekommen.",
      input: "Würden Sie so etwas selbst hosten? Welche eine Funktion würde es lohnend machen, und was sollte ich streichen?",
      link: "Website",
    },
  },
  form: {title: "Eine Idee teilen", name: "Name (optional)", email: "E-Mail (optional, für eine Antwort)", about: "Thema", general: "Etwas anderes", message: "Ihre Idee oder Rückmeldung", send: "Senden", sending: "Wird gesendet…", sent: "Vielen Dank! Ihre Nachricht ist unterwegs.", failed: "Das Senden hat nicht geklappt. Bitte schreiben Sie mir direkt:", privacy: "Ihre Angaben werden mir per E-Mail geschickt und nur zum Lesen und Beantworten genutzt."},
};

const fr: Messages = {
  name: "Adel Haidar",
  monogram: "A",
  nav: {home: "Accueil", tech: "Tech", techMore: " : articles", language: "Langues", languageMore: "", ideas: "Idées"},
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
  side: {
    title: "Projets personnels et idées",
    intro: "Deux choses que j’ai construites sur mon temps libre et mises en ligne. Aucune n’a encore trouvé ses utilisateurs. Je les montre pour partager ce que j’ai tenté et écouter vos idées.",
    teaser: "Deux choses que j’ai construites, ce qui n’a pas pris, et les points où vos idées m’intéressent.",
    more: "En savoir plus et proposer une idée",
    labels: {problem: "Le problème", built: "Ce que j’ai construit", missed: "Ce qui n’a pas pris", input: "Ce sur quoi j’aimerais votre avis"},
    letItGo: {
      pitch: "Se débarrasser de vieux appareils et meubles sans lapins.",
      problem: "Donner des objets en ligne est souvent peu fiable : les gens ne viennent pas ou envoient des messages confus, et des objets encore utiles finissent à la poubelle.",
      built: "Une application mobile : vous prenez une photo et une IA évalue si l’objet peut être enlevé, selon sa nature et la distance. L’idée est de le réparer et de le transmettre localement. Construite avec Flutter, AWS Lambda et Amazon Bedrock.",
      missed: "L’application est sur l’App Store d’Apple, mais elle n’a pas trouvé son public. Une seule voiture et un petit garage limitent aussi ce qui peut être collecté.",
      input: "Confieriez-vous vos objets à un petit service local ? Comment toucheriez-vous les gens, et qui devrait recevoir les objets réparés ?",
      link: "App Store",
    },
    privateInternet: {
      pitch: "Votre propre mémoire d’IA, sur un serveur que vous contrôlez.",
      problem: "Les outils d’IA sont plus utiles quand ils vous connaissent mieux, mais cela signifie souvent confier vos données à quelqu’un d’autre.",
      built: "Une plateforme auto-hébergeable où chaque utilisateur dispose d’une mémoire privée à laquelle des assistants d’IA peuvent se connecter, avec des fonctions en plus comme un fil de contenus et des analyses de santé et de finances. Construite avec Python, PostgreSQL, Vue et AWS.",
      missed: "Elle est en ligne, mais elle n’a pas décollé.",
      input: "Hébergeriez-vous ce genre d’outil ? Quelle fonction à elle seule le rendrait intéressant, et que devrais-je abandonner ?",
      link: "Site web",
    },
  },
  form: {title: "Proposer une idée", name: "Nom (facultatif)", email: "E-mail (facultatif, pour une réponse)", about: "À propos de", general: "Autre chose", message: "Votre idée ou votre avis", send: "Envoyer", sending: "Envoi…", sent: "Merci ! Votre message est parti.", failed: "L’envoi a échoué. Écrivez-moi plutôt directement :", privacy: "Vos saisies me sont envoyées par e-mail et servent uniquement à les lire et à y répondre."},
};

const ar: Messages = {
  name: "عادل حيدر",
  monogram: "ع",
  nav: {home: "الرئيسية", tech: "تقنية", techMore: "", language: "اللغات", languageMore: "", ideas: "أفكار"},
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
  side: {
    title: "مشاريع جانبية وأفكار",
    intro: "مشروعان بنيتهما في وقت فراغي ونشرتهما على الإنترنت. لم يجد أي منهما مستخدمين بعد. أعرضهما لأشارك ما حاولت القيام به وأسمع أفكاركم.",
    teaser: "مشروعان بنيتهما، وما لم ينجح فيهما، وأين أحتاج إلى أفكاركم.",
    more: "اقرأ المزيد وشارك فكرة",
    labels: {problem: "المشكلة", built: "ما بنيته", missed: "ما لم ينجح", input: "أين أودّ سماع رأيكم"},
    letItGo: {
      pitch: "تخلّص من الأجهزة والأثاث القديم دون مواعيد ضائعة.",
      problem: "التبرع بالأغراض عبر الإنترنت كثيراً ما يكون غير موثوق: أشخاص لا يحضرون أو يرسلون رسائل مربكة، فتنتهي أغراض صالحة في النفايات.",
      built: "تطبيق للهاتف تلتقط فيه صورة، فيقدّر الذكاء الاصطناعي إن كان بالإمكان استلام الغرض بحسب نوعه والمسافة. الفكرة هي إصلاحه وتمريره إلى أشخاص في المنطقة. بُني باستخدام Flutter وAWS Lambda وAmazon Bedrock.",
      missed: "التطبيق متاح في متجر Apple، لكنه لم يجد مستخدميه. كما أن سيارة واحدة ومرآباً صغيراً يحدّان مما يمكن جمعه.",
      input: "هل تدع خدمة محلية صغيرة تستلم أغراضك؟ كيف تصل إلى الناس، ومن الأحق بالأغراض المُصلَحة؟",
      link: "App Store",
    },
    privateInternet: {
      pitch: "ذاكرة ذكاء اصطناعي خاصة بك، على خادم تتحكم فيه.",
      problem: "تصبح أدوات الذكاء الاصطناعي أكثر فائدة كلما عرفت عنك أكثر، لكن ذلك يعني عادةً تسليم بياناتك لغيرك.",
      built: "منصة يمكنك استضافتها بنفسك، يحصل فيها كل مستخدم على ذاكرة خاصة تتصل بها المساعدات الذكية، وفوقها ميزات مثل موجز للمحتوى وتحليلات للصحة والمال. بُنيت باستخدام Python وPostgreSQL وVue وAWS.",
      missed: "المنصة متاحة على الإنترنت، لكنها لم تلقَ إقبالاً.",
      input: "هل تستضيف شيئاً كهذا بنفسك؟ ما الميزة الوحيدة التي تجعله يستحق، وما الذي ينبغي أن أتخلى عنه؟",
      link: "الموقع",
    },
  },
  form: {title: "شارك فكرة", name: "الاسم (اختياري)", email: "البريد الإلكتروني (اختياري، إن أردت رداً)", about: "الموضوع", general: "شيء آخر", message: "فكرتك أو ملاحظتك", send: "إرسال", sending: "جارٍ الإرسال…", sent: "شكراً! رسالتك في الطريق.", failed: "تعذّر الإرسال. راسلني مباشرة من فضلك:", privacy: "ما تكتبه يُرسل إليّ بالبريد الإلكتروني ويُستخدم فقط لقراءته والرد عليه."},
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
