import type {ReactNode} from "react";
import {Link} from "react-router-dom";
import {useI18n} from "@/i18n";
import IdeaForm from "@/components/IdeaForm";

const ProjectPage = ({name, intro, children}: {name: string; intro: string; children: ReactNode}) => {
  const {t} = useI18n();
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-10">
      <header className="flex flex-col items-start gap-3">
        <Link to="/side-projects" className="text-sm text-(--neu-text-muted) underline">{t.detail.back}</Link>
        <h1 className="text-3xl font-bold"><bdi>{name}</bdi></h1>
        <p className="leading-relaxed">{intro}</p>
      </header>
      {children}
      <IdeaForm topic={name}/>
    </div>
  );
};

export default ProjectPage;
