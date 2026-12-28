import {useLayoutEffect, type ReactNode} from "react";
import {Link} from "react-router-dom";
import {useI18n} from "@/i18n";
import IdeaForm from "@/components/IdeaForm";
import ProjectArt from "@/components/ProjectArt";
import {coverArrived} from "@/motion";
import type {sideProjects} from "@/sideProjects";

const ProjectPage = ({project, name, intro, children}: {project: (typeof sideProjects)[number]["key"]; name: string; intro: string; children: ReactNode}) => {
  const {t} = useI18n();
  useLayoutEffect(coverArrived, []);
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-10">
      <header className="flex flex-col items-start gap-3">
        <Link to="/side-projects" className="text-sm text-(--neu-text-muted) underline">{t.detail.back}</Link>
        <div data-cover="" className="blend w-full"><ProjectArt project={project}/></div>
        <h1 className="relative -mt-8 text-3xl font-bold"><span data-title="" className="inline-block"><bdi>{name}</bdi></span></h1>
        <p className="leading-relaxed">{intro}</p>
      </header>
      {children}
      <IdeaForm topic={name}/>
    </div>
  );
};

export default ProjectPage;
