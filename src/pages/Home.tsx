import type {ComponentType} from "react";
import {Award} from "lucide-react";
import {FaAws, FaJava} from "react-icons/fa6";
import {SiAmazons3, SiAngular, SiApachekafka, SiClaude, SiCucumber, SiDocker, SiGitlab, SiHelm,
  SiJenkins, SiJson, SiJunit5, SiKotlin, SiKubernetes, SiLiquibase, SiOracle, SiPostgresql,
  SiQuarkus, SiReact, SiRedhatopenshift, SiSonarqube, SiSpring, SiSpringboot, SiTrino, SiVuedotjs} from "react-icons/si";
import {TbBrandAzure} from "react-icons/tb";
import PlaywrightIcon from "@/components/PlaywrightIcon";
import {languageArticles, techArticles} from "@/articles";
import ArticleRow from "@/components/ArticleRow";
import Portrait from "@/components/Portrait";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/neu/card";

// Text on this page follows the CV (public/assets/cv.pdf); update both together.
// Tools are laid out as an aligned grid with the vendors' marks in the text colour; practices read as plain text,
// so icons never sit in the middle of a running line.
type Tool = [label: string, Icon?: ComponentType<{className?: string}>];
type Skill = {area: string} & ({tools: Tool[]} | {practices: string[]});

const skills: Skill[] = [
  {area: "Agentic AI", practices: ["Agentic loops", "Hub-and-spoke coordinator–subagent orchestration", "Task decomposition",
    "MCP tool design and integration", "Claude Agent SDK", "Claude Code configuration (CLAUDE.md, skills, subagents)",
    "Structured outputs and evals", "Context management", "Human escalation patterns"]},
  {area: "Backend", tools: [["Java 8–21", FaJava], ["Kotlin", SiKotlin], ["Spring Boot", SiSpringboot],
    ["Spring Modulith", SiSpring], ["Spring Integration", SiSpring], ["Quarkus", SiQuarkus]]},
  {area: "Data & Streaming", tools: [["Kafka", SiApachekafka], ["Debezium (CDC)"], ["Trino", SiTrino], ["PostgreSQL", SiPostgresql],
    ["Oracle SQL", SiOracle], ["Liquibase", SiLiquibase], ["S3", SiAmazons3], ["JSON Schema", SiJson], ["Data Products"]]},
  {area: "Testing", tools: [["Playwright", PlaywrightIcon], ["Cucumber / Gherkin", SiCucumber], ["JUnit", SiJunit5],
    ["Testcontainers"], ["RestAssured"], ["Mockito"]]},
  {area: "Frontend", tools: [["Angular (Module Federation)", SiAngular], ["Vue.js", SiVuedotjs], ["React", SiReact]]},
  {area: "Cloud & DevOps", tools: [["AWS (Bedrock, Lambda, S3, SES)", FaAws], ["OpenShift", SiRedhatopenshift], ["Kubernetes", SiKubernetes],
    ["Docker", SiDocker], ["Helm", SiHelm], ["GitLab CI", SiGitlab], ["Jenkins", SiJenkins], ["SonarQube", SiSonarqube]]},
  {area: "Architecture", practices: ["Clean Architecture", "Modular Monolith", "Microfrontends", "Event-driven systems"]},
  {area: "Leadership", practices: ["Tech lead", "Scrum / Agile", "Three Amigos", "Arc42",
    "Conventional Commits & Conventional Comments", "Code review", "Mentoring"]},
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
  {name: "Arabic", level: "native"},
  {name: "German", level: "fluent · C1"},
  {name: "English", level: "fluent · C1"},
  {name: "French", level: "B1–B2"},
];

const Home = () => (
  <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
    <section className="grid items-center gap-10 md:grid-cols-[1.5fr_1fr]">
      <div className="order-2 flex flex-col items-center text-center md:order-1 md:items-start md:text-left">
        <h1 className="w-full max-w-lg">
          {/* The artwork's own subtitle is clipped off so the title can follow the CV. */}
          <img src="/assets/name-and-title.svg" alt="Adel Haidar" className="signature name-art w-full"/>
          <span className="job-title">Senior Software Engineer</span>
        </h1>
        <p className="mt-6 text-sm text-(--neu-text-muted)">Hover or tap my photo to get in touch.</p>
      </div>
      <div className="order-1 flex justify-center md:order-2">
        <Portrait/>
      </div>
    </section>

    <Card>
      <CardHeader><CardTitle className="text-xl">About me</CardTitle></CardHeader>
      <CardContent className="flex max-w-4xl flex-col gap-4 leading-relaxed">
        <p>
          Senior software engineer with 7+ years building production systems for major European banks and insurers
          (Atruvia, apoBank, Allianz, Rabobank), working as engineer and tech lead. Focused on Java/Kotlin backends,
          event-driven architecture (Kafka, CDC) and Clean Architecture on OpenShift and Kubernetes. Enthusiastic
          about the cloud and AI, I am now applying that foundation to GenAI and agentic systems on AWS Bedrock and
          Claude.
        </p>
      </CardContent>
    </Card>

    <Card>
      <CardHeader><CardTitle className="text-xl">Skills</CardTitle></CardHeader>
      <CardContent>
        <dl className="flex flex-col gap-4">
          {skills.map((skill) => (
            <div key={skill.area} className="neu-pressed grid gap-2 px-4 py-3 text-sm [--neu-depth:0.3] sm:grid-cols-[10rem_1fr]">
              <dt className="font-semibold">{skill.area}</dt>
              <dd className="leading-relaxed">
                {"practices" in skill ? skill.practices.join(" · ") : (
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-2 md:grid-cols-3 lg:grid-cols-4">
                    {skill.tools.map(([label, Icon]) => (
                      <li key={label} className="flex items-start gap-2">
                        {/* A fixed slot keeps the labels aligned; tools without a published mark get a dot. */}
                        <span aria-hidden="true" className="flex h-[1lh] w-4 shrink-0 items-center justify-center text-(--neu-text-muted)">
                          {Icon ? <Icon className="size-4"/> : <span className="size-1.5 rounded-full bg-current"/>}
                        </span>
                        {label}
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
        <CardHeader><CardTitle className="text-xl">Certifications</CardTitle></CardHeader>
        <CardContent>
          <ul className="flex flex-col gap-4">
            {certifications.map(({name, date, Icon}) => (
              <li key={name} className="neu-pressed flex justify-between gap-3 px-4 py-3 text-sm [--neu-depth:0.3]">
                <span className="flex items-center gap-3">
                  <Icon className="size-5 shrink-0 text-(--neu-text-muted)"/>
                  {name}
                </span>
                <span className="shrink-0 text-(--neu-text-muted)">{date}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle className="text-xl">Languages</CardTitle></CardHeader>
        <CardContent>
          <ul className="flex flex-col gap-4">
            {languages.map(({name, level}) => (
              <li key={name} className="neu-pressed flex justify-between px-4 py-3 text-sm [--neu-depth:0.3]">
                <span>{name}</span>
                <span className="text-(--neu-text-muted)">{level}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>

    <ArticleRow title="Writing" articles={[...techArticles, ...languageArticles]}/>
  </div>
);

export default Home;
