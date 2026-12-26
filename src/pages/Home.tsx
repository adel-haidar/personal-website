import type {ComponentType} from "react";
import {Award} from "lucide-react";
import {FaAws, FaJava} from "react-icons/fa6";
import {SiAmazons3, SiAngular, SiApachekafka, SiClaude, SiCucumber, SiDocker, SiGitlab, SiHelm,
  SiJenkins, SiJson, SiJunit5, SiKotlin, SiKubernetes, SiLiquibase, SiOracle, SiPostgresql,
  SiQuarkus, SiReact, SiRedhatopenshift, SiSonarqube, SiSpring, SiSpringboot, SiTrino, SiVuedotjs} from "react-icons/si";
import {TbBrandAzure} from "react-icons/tb";
import {useI18n, type Messages} from "@/i18n";
import Decode from "@/components/Decode";
import Odometer from "@/components/Odometer";
import {yearsOfExperience} from "@/experience";
import PlaywrightIcon from "@/components/PlaywrightIcon";
import {languageArticles, techArticles} from "@/articles";
import ArticleRow from "@/components/ArticleRow";
import Portrait from "@/components/Portrait";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/neu/card";

// Text on this page follows the CV (public/assets/cv.pdf); update both together.
// Tools are laid out as an aligned grid with the vendors' marks in the text colour; practices read as plain text,
// so icons never sit in the middle of a running line.
type Tool = [label: string, Icon?: ComponentType<{className?: string}>];
type Skill = {area: keyof Messages["areas"]} & ({tools: Tool[]} | {practices: "agentic" | "architecture" | "leadership"});

const skills: Skill[] = [
  {area: "agentic", practices: "agentic"},
  {area: "backend", tools: [["Java 8–21", FaJava], ["Kotlin", SiKotlin], ["Spring Boot", SiSpringboot],
    ["Spring Modulith", SiSpring], ["Spring Integration", SiSpring], ["Quarkus", SiQuarkus]]},
  {area: "data", tools: [["Kafka", SiApachekafka], ["Debezium (CDC)"], ["Trino", SiTrino], ["PostgreSQL", SiPostgresql],
    ["Oracle SQL", SiOracle], ["Liquibase", SiLiquibase], ["S3", SiAmazons3], ["JSON Schema", SiJson], ["Data Products"]]},
  {area: "testing", tools: [["Playwright", PlaywrightIcon], ["Cucumber / Gherkin", SiCucumber], ["JUnit", SiJunit5],
    ["Testcontainers"], ["RestAssured"], ["Mockito"]]},
  {area: "frontend", tools: [["Angular (Module Federation)", SiAngular], ["Vue.js", SiVuedotjs], ["React", SiReact]]},
  {area: "cloud", tools: [["AWS (Bedrock, Lambda, S3, SES)", FaAws], ["OpenShift", SiRedhatopenshift], ["Kubernetes", SiKubernetes],
    ["Docker", SiDocker], ["Helm", SiHelm], ["GitLab CI", SiGitlab], ["Jenkins", SiJenkins], ["SonarQube", SiSonarqube]]},
  {area: "architecture", practices: "architecture"},
  {area: "leadership", practices: "leadership"},
];

// Certifications without a usable issuer mark get a generic badge, so the rows stay aligned.
const certifications = [
  {name: "CFA Institute Investment Foundations Certificate", date: "11/2026", Icon: Award},
  {name: "Kubernetes and Cloud Native Associate (KCNA)", date: "11/2026", Icon: SiKubernetes},
  {name: "Certified Claude Architect", date: "06/2026", Icon: SiClaude},
  {name: "AWS Certified AI Practitioner", date: "03/2026", Icon: FaAws},
  {name: "Microsoft Certified: Azure Fundamentals", date: "11/2025", Icon: TbBrandAzure},
  {name: "Certified Professional for Software Architecture — Foundation Level (iSAQB)", date: "03/2023", Icon: Award},
];

const languages = [
  {name: "arabic", level: "native"},
  {name: "german", level: "fluent"},
  {name: "english", level: "fluent"},
  {name: "french", level: "french"},
] as const;

const Home = () => {
  const {t, rtl} = useI18n();
  const years = yearsOfExperience();
  const stats = [
    {label: t.stats.years, value: years, suffix: "+"},
    // Atruvia, apoBank, Allianz and Rabobank, as named in the About text.
    {label: t.stats.clients, value: 4},
    {label: t.stats.certifications, value: certifications.length},
    {label: t.stats.languages, value: languages.length},
  ];
  return (
  <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
    <section className="grid items-center gap-10 md:grid-cols-[1.5fr_1fr]">
      <div className="order-2 flex flex-col items-center text-center md:order-1 md:items-start md:text-left">
        <h1 dir="ltr" className="w-full max-w-lg">
          {/* The artwork's own subtitle is clipped off so the title can follow the CV. */}
          {/* The brush artwork is Latin, so Arabic has its own calligraphy. */}
          {rtl
            ? <img src="/assets/name-arabic.png" alt={t.name} className="signature name-arabic mx-auto w-full"/>
            : <img src="/assets/name-and-title.svg" alt={t.name} className="signature name-art w-full"/>}
          <span className="job-title" dir="auto"><Decode text={t.jobTitle}/></span>
        </h1>
        <p className="mt-6 text-sm text-(--neu-text-muted)">{t.hint}</p>
      </div>
      <div className="order-1 flex justify-center md:order-2">
        <Portrait/>
      </div>
    </section>

    <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4">
      {stats.map(({label, value, suffix}) => (
        <div key={label} className="neu neu-convex flex flex-col-reverse items-center justify-end gap-2 rounded-(--neu-radius) px-3 py-5 text-center">
          <dt className="text-xs text-(--neu-text-muted)">{label}</dt>
          <dd className="text-4xl font-bold"><Odometer value={value} suffix={suffix}/></dd>
        </div>
      ))}
    </dl>

    <Card>
      <CardHeader><CardTitle className="text-xl">{t.aboutTitle}</CardTitle></CardHeader>
      <CardContent className="flex max-w-4xl flex-col gap-4 leading-relaxed">
        {/* From 11 on, Arabic counts years in the singular. */}
        <p>{t.about.replace("{years} سنوات", years > 10 ? `${years} سنة` : `${years} سنوات`).replace("{years}", String(years))}</p>
      </CardContent>
    </Card>

    <Card>
      <CardHeader><CardTitle className="text-xl">{t.skillsTitle}</CardTitle></CardHeader>
      <CardContent>
        <dl className="flex flex-col gap-4">
          {skills.map((skill) => (
            <div key={skill.area} className="neu-pressed grid gap-2 px-4 py-3 text-sm [--neu-depth:0.3] sm:grid-cols-[10rem_1fr]">
              <dt className="font-semibold">{t.areas[skill.area]}</dt>
              <dd className="leading-relaxed">
                {"practices" in skill ? t[skill.practices].join(" · ") : (
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-2 md:grid-cols-3 lg:grid-cols-4">
                    {skill.tools.map(([label, Icon]) => (
                      <li key={label} className="flex items-start gap-2">
                        {/* A fixed slot keeps the labels aligned; tools without a published mark get a dot. */}
                        <span aria-hidden="true" className="flex h-[1lh] w-4 shrink-0 items-center justify-center text-(--neu-text-muted)">
                          {Icon ? <Icon className="size-4"/> : <span className="size-1.5 rounded-full bg-current"/>}
                        </span>
                        <bdi>{label}</bdi>
                      </li>
                    ))}
                  </ul>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>

    <div className="grid gap-10 md:grid-cols-[1.5fr_1fr]">
      <Card>
        <CardHeader><CardTitle className="text-xl">{t.certificationsTitle}</CardTitle></CardHeader>
        <CardContent>
          <ul className="flex flex-col gap-4">
            {certifications.map(({name, date, Icon}) => (
              <li key={name} className="neu-pressed flex justify-between gap-3 px-4 py-3 text-sm [--neu-depth:0.3]">
                <span className="flex items-center gap-3">
                  <Icon className="size-5 shrink-0 text-(--neu-text-muted)"/>
                  <bdi>{name}</bdi>
                </span>
                <span className="shrink-0 text-(--neu-text-muted)">{date}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle className="text-xl">{t.languagesTitle}</CardTitle></CardHeader>
        <CardContent>
          <ul className="flex flex-col gap-4">
            {languages.map(({name, level}) => (
              <li key={name} className="neu-pressed flex justify-between px-4 py-3 text-sm [--neu-depth:0.3]">
                <span>{t.languages[name]}</span>
                <span className="text-(--neu-text-muted)">{t.levels[level]}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>

    <ArticleRow title={t.writing} articles={[...techArticles, ...languageArticles]}/>
  </div>
  );
};

export default Home;
