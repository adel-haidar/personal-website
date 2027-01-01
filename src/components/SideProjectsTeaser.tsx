import {Link} from "react-router-dom";
import {ArrowRight} from "lucide-react";
import {useI18n} from "@/i18n";
import {sideProjects} from "@/sideProjects";
import ProjectArt from "@/components/ProjectArt";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/neu/card";
import {Button} from "@/components/ui/neu/button";

const SideProjectsTeaser = () => {
  const {t} = useI18n();
  return (
    <Card>
      <CardHeader><CardTitle className="text-xl"><h2>{t.side.title}</h2></CardTitle></CardHeader>
      <CardContent className="flex flex-col items-start gap-4">
        <p className="leading-relaxed">{t.side.teaser}</p>
        <ul className="grid w-full gap-4 md:grid-cols-3">
          {sideProjects.map(({key, name}) => (
            <li key={key} className="neu-pressed flex flex-col gap-2 p-4 text-sm [--neu-depth:0.3]">
              <ProjectArt project={key}/>
              <h3 className="mt-1 text-base font-semibold"><bdi>{name}</bdi></h3>
              <p className="text-(--neu-text-muted)">{t.side[key].pitch}</p>
              <p className="leading-relaxed">{t.side[key].summary}</p>
            </li>
          ))}
        </ul>
        <Button asChild className="accent"><Link to="/side-projects" className="group">{t.side.more}<ArrowRight aria-hidden="true" className="nudge rtl:rotate-180"/></Link></Button>
      </CardContent>
    </Card>
  );
};

export default SideProjectsTeaser;
