import {FaGithub, FaInstagram} from "react-icons/fa";
import {CiLinkedin} from "react-icons/ci";
import {LiaXingSquare} from "react-icons/lia";
import {FileText, Mail} from "lucide-react";
import {languageArticles, techArticles} from "@/articles";
import ArticleGrid from "@/components/ArticleGrid";
import {Button} from "@/components/ui/neu/button";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/neu/card";

const socials = [
  {label: "GitHub", href: "https://github.com/adel-haidar", Icon: FaGithub},
  {label: "LinkedIn", href: "https://www.linkedin.com/in/adel-haidar-7937689a/", Icon: CiLinkedin},
  {label: "Xing", href: "https://www.xing.com/profile/Adel_Haidar/web_profiles", Icon: LiaXingSquare},
  {label: "Instagram", href: "https://www.instagram.com/adel.haider.946/", Icon: FaInstagram},
];

// Text on this page follows the CV (public/assets/cv.pdf); update both together.
const skills = [
  {area: "Agentic AI", items: "Agentic loops, hub-and-spoke coordinator–subagent orchestration, task decomposition, MCP tool design and integration, Claude Agent SDK, Claude Code configuration (CLAUDE.md, skills, subagents), structured outputs and evals, context management, human escalation patterns"},
  {area: "Backend", items: "Java 8–21, Kotlin, Spring Boot, Spring Modulith, Spring Integration, Quarkus"},
  {area: "Data & Streaming", items: "Kafka, Debezium (CDC), Trino, Data Products, JSON Schema, PostgreSQL, Oracle SQL, Liquibase, S3"},
  {area: "Testing", items: "Playwright, Cucumber / Gherkin, Testcontainers, RestAssured, JUnit, Mockito"},
  {area: "Frontend", items: "Angular (Module Federation), Vue.js, React"},
  {area: "Cloud & DevOps", items: "AWS (Bedrock, Lambda, S3, SES), OpenShift, Helm, Kubernetes, Docker, GitLab CI, Jenkins, SonarQube"},
  {area: "Architecture", items: "Clean Architecture, Modular Monolith, microfrontends, event-driven systems"},
  {area: "Leadership", items: "Tech lead, Scrum / Agile, Three Amigos, Arc42, Conventional Commits & Conventional Comments, code review, mentoring"},
];

const certifications = [
  {name: "CFA Institute Investment Foundations Certificate", date: "11/2026"},
  {name: "Kubernetes and Cloud Native Associate (KCNA)", date: "11/2026"},
  {name: "Certified Claude Architect", date: "06/2026"},
  {name: "AWS Certified AI Practitioner", date: "03/2026"},
  {name: "Microsoft Certified: Azure Fundamentals", date: "11/2025"},
  {name: "Certified Professional for Software Architecture — Foundation Level (iSAQB)", date: "03/2023"},
];

const languages = [
  {name: "Arabic", level: "native"},
  {name: "German", level: "fluent · C1"},
  {name: "English", level: "fluent · C1"},
  {name: "French", level: "B1–B2"},
];

const Home = () => (
  <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
    <section className="grid items-center gap-10 md:grid-cols-[1.5fr_1fr]">
      <div className="order-2 flex flex-col items-center text-center md:order-1 md:items-start md:text-left">
        <h1 className="w-full max-w-lg">
          {/* The artwork's own subtitle is clipped off so the title can follow the CV. */}
          <img src="/assets/name-and-title.svg" alt="Adel Haidar" className="signature name-art w-full"/>
          <span className="job-title">Senior Software Engineer</span>
        </h1>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <Button asChild size="lg" className="rounded-full">
            <a href="/assets/cv.pdf" target="_blank" rel="noopener noreferrer"><FileText/> View CV</a>
          </Button>
          <Button asChild size="lg" variant="secondary" className="rounded-full">
            <a href="mailto:info@adel-haidar.com"><Mail/> Email me</a>
          </Button>
        </div>
        <div className="mt-6 flex gap-4">
          {socials.map(({label, href, Icon}) => (
            <Button key={label} asChild size="icon-lg" className="size-12 rounded-full [--neu-depth:0.5]">
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                <Icon className="!size-5"/>
              </a>
            </Button>
          ))}
        </div>
      </div>
      <div className="order-1 flex justify-center md:order-2">
        <div className="neu neu-convex rounded-full p-3">
          <div className="neu-pressed rounded-full p-3 [--neu-depth:0.5]">
            <img src="/assets/portrait.jpg" alt="Portrait of Adel Haidar"
                 className="size-52 rounded-full object-cover sm:size-64"/>
          </div>
        </div>
      </div>
    </section>

    <Card>
      <CardHeader><CardTitle className="text-xl">About me</CardTitle></CardHeader>
      <CardContent className="flex max-w-3xl flex-col gap-4 leading-relaxed">
        <p>
          Senior software engineer with 7+ years building production systems for major European banks and insurers
          (Atruvia, apoBank, Allianz, Rabobank), working as engineer and tech lead. Focused on Java/Kotlin backends,
          event-driven architecture (Kafka, CDC) and Clean Architecture on OpenShift and Kubernetes, and now applying
          that foundation to GenAI and agentic systems on AWS Bedrock and Claude.
        </p>
        <p>I am enthusiastic about the cloud and AI.</p>
      </CardContent>
    </Card>

    <Card>
      <CardHeader><CardTitle className="text-xl">Skills</CardTitle></CardHeader>
      <CardContent>
        <dl className="flex flex-col gap-4">
          {skills.map(({area, items}) => (
            <div key={area} className="neu-pressed grid gap-1 px-4 py-3 text-sm [--neu-depth:0.3] sm:grid-cols-[10rem_1fr]">
              <dt className="font-semibold">{area}</dt>
              <dd className="leading-relaxed">{items}</dd>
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
            {certifications.map(({name, date}) => (
              <li key={name} className="neu-pressed flex justify-between gap-3 px-4 py-3 text-sm [--neu-depth:0.3]">
                <span>{name}</span>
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

    <section>
      <h2 className="mb-6 text-2xl font-bold">Writing</h2>
      <ArticleGrid articles={[...techArticles, ...languageArticles]} className="sm:grid-cols-2 lg:grid-cols-3"/>
    </section>
  </div>
);

export default Home;
