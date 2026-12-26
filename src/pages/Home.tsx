import {FaGithub, FaInstagram} from "react-icons/fa";
import {CiLinkedin} from "react-icons/ci";
import {LiaXingSquare} from "react-icons/lia";
import {FileText, Mail} from "lucide-react";
import {languageArticles, techArticles} from "@/articles";
import ArticleGrid from "@/components/ArticleGrid";
import {Badge} from "@/components/ui/neu/badge";
import {Button} from "@/components/ui/neu/button";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/neu/card";

const socials = [
  {label: "GitHub", href: "https://github.com/adel-haidar", Icon: FaGithub},
  {label: "LinkedIn", href: "https://www.linkedin.com/in/adel-haidar-7937689a/", Icon: CiLinkedin},
  {label: "Xing", href: "https://www.xing.com/profile/Adel_Haidar/web_profiles", Icon: LiaXingSquare},
  {label: "Instagram", href: "https://www.instagram.com/adel.haider.946/", Icon: FaInstagram},
];

const skills = ["Java", "Spring Boot", "Angular", "Vue.js", "Graphic design", "Video editing"];

const certifications = [
  "Claude Certified Architect",
  "Microsoft Certified: Azure Fundamentals",
  "AWS Certified AI Practitioner",
  "Certified Professional for Software Architecture, Foundation Level",
];

const languages = [
  {name: "Arabic"},
  {name: "English"},
  {name: "German"},
  {name: "French", note: "learning, B1/B2"},
];

const Home = () => (
  <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
    <section className="grid items-center gap-10 md:grid-cols-[1.5fr_1fr]">
      <div className="order-2 flex flex-col items-center text-center md:order-1 md:items-start md:text-left">
        <h1 className="w-full max-w-lg">
          <img src="/assets/name-and-title.svg" alt="Adel Haidar, Software Engineer" className="signature w-full"/>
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
            <img src="/assets/personal-pic.jpg" alt="Portrait of Adel Haidar"
                 className="size-52 rounded-full object-cover object-[57%_center] sm:size-64"/>
          </div>
        </div>
      </div>
    </section>

    <Card>
      <CardHeader><CardTitle className="text-xl">About me</CardTitle></CardHeader>
      <CardContent className="flex flex-col gap-5">
        <p className="max-w-3xl leading-relaxed">
          I am a senior software engineer with 5+ years experience. I worked on several web development projects in
          scrum teams where I developed backend services in Java and Spring Boot and UI with Angular and Vue Js.
          I am also passionate about graphic design and video editing.
        </p>
        <ul className="flex flex-wrap gap-3" aria-label="Skills">
          {skills.map((skill) => <li key={skill}><Badge className="px-4 py-1.5 text-sm">{skill}</Badge></li>)}
        </ul>
      </CardContent>
    </Card>

    <div className="grid gap-10 md:grid-cols-[1.5fr_1fr]">
      <Card>
        <CardHeader><CardTitle className="text-xl">Certifications</CardTitle></CardHeader>
        <CardContent>
          <ul className="flex flex-col gap-4">
            {certifications.map((name) => (
              <li key={name} className="neu-pressed px-4 py-3 text-sm [--neu-depth:0.3]">{name}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle className="text-xl">Languages</CardTitle></CardHeader>
        <CardContent>
          <ul className="flex flex-col gap-4">
            {languages.map(({name, note}) => (
              <li key={name} className="neu-pressed flex justify-between px-4 py-3 text-sm [--neu-depth:0.3]">
                <span>{name}</span>
                {note && <span className="text-(--neu-text-muted)">{note}</span>}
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
