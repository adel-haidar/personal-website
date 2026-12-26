import type {Locale} from "@/i18n";

// The engagements on the home page, taken from the CV (public/assets/cv.pdf); update both together.
// `from`/`to` are fractional years for the timeline; `tools` must match the labels on the tool board.
export const engagements = [
  {id: "agentic", name: "", tools: ["AWS (Bedrock, Lambda, S3, SES)"]},
  {id: "atruvia", name: "Atruvia", from: 2025 + 8 / 12, to: null, dates: "09/2025 –",
    tools: ["Java 8–21", "Spring Boot", "Kafka", "Debezium (CDC)", "Trino", "Data Products", "JSON Schema", "Playwright", "Cucumber / Gherkin", "Helm", "OpenShift", "GitLab CI"]},
  {id: "diobank", name: "DioBank Portal", from: 2025, to: 2026, dates: "01/2025 – 12/2025",
    tools: ["Java 8–21", "Quarkus", "Spring Boot", "Angular (Module Federation)", "Kubernetes"]},
  {id: "apobank", name: "apoBank", from: 2021 + 8 / 12, to: 2025, dates: "09/2021 – 12/2024",
    tools: ["Spring Boot", "Spring Modulith", "Spring Integration", "Vue.js", "Kafka", "OpenShift", "GitLab CI", "Jenkins", "SonarQube"]},
  {id: "allianz", name: "Allianz", from: 2019 + 7 / 12, to: 2021 + 8 / 12, dates: "08/2019 – 08/2021",
    tools: ["Kotlin", "Spring Boot", "JUnit", "Angular (Module Federation)"]},
  {id: "rabobank", name: "Rabobank", from: 2019 + 5 / 12, to: 2019 + 8 / 12, dates: "06/2019 – 08/2019",
    tools: ["SonarQube"]},
] as const;

export type EngagementId = (typeof engagements)[number]["id"];

type Copy = {
  title: string; nav: string; hint: string; agentic: string; now: string; tools: string; used: string;
  items: Record<EngagementId, {role: string; points: string[]}>;
};

export const work: Record<Locale, Copy> = {
  en: {nav: "Work", title: "Where I’ve worked", hint: "Pick a project to see what I did and which tools it used.", agentic: "Agentic AI", now: "now", tools: "Toolbox", used: "Highlighted: used in",
    items: {
      agentic: {role: "What I’m building towards", points: ["Applying my backend foundation to GenAI and agentic systems on AWS Bedrock and Claude."]},
      atruvia: {role: "Senior Software Engineer", points: ["A real-time data-sharing platform that lets Atruvia banks and partners exchange information instantly.", "Replaced a 20-year-old credit card issuance system with a modular monolith.", "Coached three senior C developers into Java and Spring."]},
      diobank: {role: "Tech Lead, internal online-banking portal", points: ["Moved legacy frontends to Angular microfrontends inside the live portal.", "Led the migration of business services from Spring Boot to Quarkus.", "Set up the DevOps practice and mentored two engineers into DevOps roles."]},
      apobank: {role: "Full-Stack Engineer", points: ["Three-year modernization of the account application process.", "Replaced a robot-based process with direct integration into the Avaloq core banking system."]},
      allianz: {role: "Software Engineer", points: ["Took full ownership of a legacy customer-communication system.", "Built a Kotlin logging component and streaming for large Excel downloads."]},
      rabobank: {role: "Software Engineer", points: ["Data transformation rules for the global migration to Oracle Flexcube.", "Proof of concept for AI transaction matching."]},
    }},
  de: {nav: "Stationen", title: "Wo ich gearbeitet habe", hint: "Wählen Sie ein Projekt, um meine Aufgaben und die Werkzeuge zu sehen.", agentic: "Agentische KI", now: "heute", tools: "Werkzeuge", used: "Hervorgehoben: genutzt bei",
    items: {
      agentic: {role: "Worauf ich hinarbeite", points: ["Ich übertrage meine Backend-Erfahrung auf GenAI und agentische Systeme mit AWS Bedrock und Claude."]},
      atruvia: {role: "Senior Software Engineer", points: ["Eine Echtzeit-Datenplattform, über die Atruvia-Banken und Partner Informationen sofort austauschen.", "Ein 20 Jahre altes System zur Kreditkartenausgabe durch einen modularen Monolithen ersetzt.", "Drei erfahrene C-Entwickler in Java und Spring eingearbeitet."]},
      diobank: {role: "Tech Lead, internes Online-Banking-Portal", points: ["Alte Frontends als Angular-Microfrontends in das laufende Portal überführt.", "Die Migration der Fachservices von Spring Boot zu Quarkus geleitet.", "Eine DevOps-Praxis aufgebaut und zwei Engineers in DevOps-Rollen begleitet."]},
      apobank: {role: "Full-Stack Engineer", points: ["Dreijährige Modernisierung der Kontoantragsstrecke.", "Einen robotergestützten Prozess durch die direkte Anbindung an das Kernbanksystem Avaloq ersetzt."]},
      allianz: {role: "Software Engineer", points: ["Ein Altsystem für die Kundenkommunikation vollständig übernommen.", "Eine Kotlin-Logging-Komponente und Streaming für große Excel-Downloads gebaut."]},
      rabobank: {role: "Software Engineer", points: ["Transformationsregeln für die weltweite Migration auf Oracle Flexcube.", "Proof of Concept für KI-gestützten Transaktionsabgleich."]},
    }},
  fr: {nav: "Parcours", title: "Mon parcours", hint: "Choisissez un projet pour voir mon rôle et les outils utilisés.", agentic: "IA agentique", now: "aujourd’hui", tools: "Boîte à outils", used: "En surbrillance : utilisés chez",
    items: {
      agentic: {role: "Ce vers quoi je vais", points: ["J’applique mon expérience backend à l’IA générative et aux systèmes agentiques avec AWS Bedrock et Claude."]},
      atruvia: {role: "Ingénieur logiciel senior", points: ["Une plateforme de partage de données en temps réel entre les banques Atruvia et leurs partenaires.", "Remplacement d’un système d’émission de cartes vieux de 20 ans par un monolithe modulaire.", "Accompagnement de trois développeurs C expérimentés vers Java et Spring."]},
      diobank: {role: "Tech Lead, portail interne de banque en ligne", points: ["Migration d’anciens frontends vers des microfrontends Angular dans le portail en production.", "Pilotage de la migration des services métier de Spring Boot vers Quarkus.", "Mise en place de la pratique DevOps et mentorat de deux ingénieurs."]},
      apobank: {role: "Ingénieur full-stack", points: ["Modernisation sur trois ans du parcours d’ouverture de compte.", "Remplacement d’un processus robotisé par une intégration directe au core banking Avaloq."]},
      allianz: {role: "Ingénieur logiciel", points: ["Reprise complète d’un ancien système de communication client.", "Composant de journalisation en Kotlin et téléchargement en flux de gros fichiers Excel."]},
      rabobank: {role: "Ingénieur logiciel", points: ["Règles de transformation pour la migration mondiale vers Oracle Flexcube.", "Prototype de rapprochement de transactions par IA."]},
    }},
  ar: {nav: "الخبرة", title: "أين عملت", hint: "اختر مشروعًا لترى دوري فيه والأدوات المستخدمة.", agentic: "الذكاء الاصطناعي الوكيلي", now: "الآن", tools: "أدواتي", used: "المميَّز: استُخدم في",
    items: {
      agentic: {role: "ما أتجه إليه", points: ["أطبّق خبرتي في الأنظمة الخلفية على الذكاء الاصطناعي التوليدي والأنظمة الوكيلية باستخدام AWS Bedrock وClaude."]},
      atruvia: {role: "مهندس برمجيات خبير", points: ["منصة لمشاركة البيانات في الوقت الفعلي بين بنوك Atruvia وشركائها.", "استبدال نظام لإصدار بطاقات الائتمان عمره 20 عامًا بنظام أحادي معياري.", "تدريب ثلاثة مطوّري C خبراء على Java وSpring."]},
      diobank: {role: "قائد تقني، بوابة مصرفية داخلية", points: ["نقل الواجهات القديمة إلى واجهات Angular المصغّرة داخل البوابة العاملة.", "قيادة نقل خدمات الأعمال من Spring Boot إلى Quarkus.", "تأسيس ممارسة DevOps وتوجيه مهندسَين إلى أدوار DevOps."]},
      apobank: {role: "مهندس متكامل (Full-Stack)", points: ["تحديث على مدى ثلاث سنوات لعملية طلب فتح الحساب.", "استبدال عملية آلية بالربط المباشر مع النظام المصرفي الأساسي Avaloq."]},
      allianz: {role: "مهندس برمجيات", points: ["تولّي المسؤولية الكاملة عن نظام قديم للتواصل مع العملاء.", "بناء مكوّن تسجيل بلغة Kotlin وتنزيل ملفات Excel الكبيرة بالتدفق."]},
      rabobank: {role: "مهندس برمجيات", points: ["قواعد تحويل البيانات للانتقال العالمي إلى Oracle Flexcube.", "نموذج أولي لمطابقة المعاملات بالذكاء الاصطناعي."]},
    }},
};
