import {useState} from "react";
import type {ComponentType} from "react";
import {Award} from "lucide-react";
import {FaAws, FaJava} from "react-icons/fa6";
import {SiAmazons3, SiAngular, SiApachekafka, SiClaude, SiCucumber, SiDocker, SiGitlab, SiHelm,
  SiJenkins, SiJson, SiJunit5, SiKotlin, SiKubernetes, SiLiquibase, SiOracle, SiPostgresql,
  SiQuarkus, SiReact, SiRedhatopenshift, SiSonarqube, SiSpring, SiSpringboot, SiTrino, SiVuedotjs} from "react-icons/si";
import {TbBrandAzure} from "react-icons/tb";
import {useI18n, type Messages} from "@/i18n";
import Decode from "@/components/Decode";
import {yearsOfExperience} from "@/experience";
import PlaywrightIcon from "@/components/PlaywrightIcon";
import {languageArticles, talks, techArticles} from "@/articles";
import ArticleRow from "@/components/ArticleRow";
import SideProjectsTeaser from "@/components/SideProjectsTeaser";
import Portrait from "@/components/Portrait";
import WorkExplorer from "@/components/WorkExplorer";
import {engagements, work, type EngagementId} from "@/work";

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
  const {t, rtl, locale} = useI18n();
  const years = yearsOfExperience();
  const [picked, setPicked] = useState<EngagementId>("atruvia");
  const copy = work[locale];
  const current = engagements.find((item) => item.id === picked)!;
  const lit = new Set<string>(current.tools);
  return (
  <>
    <section className="hero neu-ground">
      {/* On phones: name, photo, then the text, so the role is on the first screen. */}
      <div className="mx-auto grid w-full max-w-6xl items-center justify-items-center gap-x-8 gap-y-6 md:grid-cols-[1.4fr_1fr] md:justify-items-start">
        <h1 dir="ltr" className="w-full max-w-lg self-end text-center md:text-left">
          {/* The artwork's own subtitle is clipped off so the title can follow the CV. */}
          {/* The brush artwork is Latin, so Arabic has its own calligraphy. */}
          {rtl
            ? <img src="/assets/name-arabic.png" alt={t.name} className="signature name-arabic mx-auto w-full"/>
            : <img src="/assets/name-and-title.svg" alt={t.name} className="signature name-art w-full"/>}
          <span className="job-title" dir="auto"><Decode text={t.jobTitle}/></span>
        </h1>
        <div className="flex justify-center md:col-start-2 md:row-span-2 md:row-start-1 md:justify-self-center">
          <Portrait/>
        </div>
        <div className="max-w-xl self-start text-center md:text-start">
          {/* From 11 on, Arabic counts years in the singular. */}
          <p className="leading-relaxed">{t.about.replace("{years} سنوات", years > 10 ? `${years} سنة` : `${years} سنوات`).replace("{years}", String(years))}</p>
          <p className="mt-4 text-sm text-(--neu-text-muted)">{t.hint}</p>
        </div>
      </div>
    </section>

    <div className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-4 pt-14 sm:px-6">
      <WorkExplorer picked={picked} onPick={setPicked}/>

      <section aria-labelledby="tools-title">
        <h2 id="tools-title" className="display text-3xl sm:text-4xl">{copy.tools}</h2>
        <p className="mt-2 text-(--neu-text-muted)">{copy.used} <bdi className="chip chip-lit">{current.name || copy.agentic}</bdi></p>
        <dl className="mt-6">
          {skills.map((skill) => "tools" in skill && (
            <div key={skill.area} className="tool-group">
              <dt className="font-semibold">{t.areas[skill.area]}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {skill.tools.map(([label, Icon]) => (
                    <li key={label} className={lit.has(label) ? "chip chip-lit" : "chip"}>
                      {Icon && <Icon className="size-4 shrink-0"/>}<bdi>{label}</bdi>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
          {(["agentic", "architecture", "leadership"] as const).map((area) => (
            <div key={area} className="tool-group">
              <dt className="font-semibold">{t.areas[area]}</dt>
              <dd className="leading-relaxed">{t[area].join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <SideProjectsTeaser/>
      <ArticleRow title={t.writing} articles={[...techArticles, ...languageArticles]}/>
      <ArticleRow title={t.presentations} articles={talks}/>

      <div className="grid gap-14 md:grid-cols-[1.5fr_1fr]">
        <section aria-labelledby="cert-title">
          <h2 id="cert-title" className="display text-2xl">{t.certificationsTitle}</h2>
          <ul className="mt-4">
            {certifications.map(({name, date, Icon}) => (
              <li key={name} className="line">
                <span className="flex items-center gap-3"><Icon className="size-5 shrink-0" aria-hidden="true"/><bdi>{name}</bdi></span>
                <span className="shrink-0 text-(--neu-text-muted)">{date}</span>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="lang-title">
          <h2 id="lang-title" className="display text-2xl">{t.languagesTitle}</h2>
          <ul className="mt-4">
            {languages.map(({name, level}) => (
              <li key={name} className="line">
                <span>{t.languages[name]}</span>
                <span className="text-(--neu-text-muted)">{t.levels[level]}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

    </div>
  </>
  );
};

export default Home;
