import {ExternalLink} from "lucide-react";
import {Link, useNavigate} from "react-router-dom";
import {growCover} from "@/motion";
import {useI18n} from "@/i18n";
import {sideProjects} from "@/sideProjects";
import IdeaForm from "@/components/IdeaForm";
import ProjectArt from "@/components/ProjectArt";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/neu/card";
import {Button} from "@/components/ui/neu/button";

const parts = ["problem", "built", "missed", "input"] as const;

const SideProjects = () => {
  const {t} = useI18n();
  const navigate = useNavigate();
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
      <header>
        <h1 className="text-3xl font-bold">{t.side.title}</h1>
        <p className="mt-3 max-w-3xl leading-relaxed">{t.side.intro}</p>
      </header>
      <div className="grid gap-10 lg:grid-cols-3">
        {sideProjects.map(({key, slug, name, ...links}) => (
          <Card key={key} data-shared="">
            <div className="px-6"><ProjectArt project={key}/></div>
            <CardHeader>
              <CardTitle className="text-xl"><h2 data-title="" className="w-fit"><bdi>{name}</bdi></h2></CardTitle>
              <p className="text-sm text-(--neu-text-muted)">{t.side[key].pitch}</p>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col items-start gap-4">
              <p className="leading-relaxed">{t.side[key].summary}</p>
              <dl className="flex flex-col gap-4 text-sm leading-relaxed">
                {parts.map((part) => (
                  <div key={part}>
                    <dt className="font-semibold">{t.side.labels[part]}</dt>
                    <dd>{t.side[key][part]}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-auto flex flex-wrap gap-3">
                <Button asChild><Link to={`/side-projects/${slug}`} data-grow="" onClick={(event) => growCover(event, () => navigate(`/side-projects/${slug}`))}>{t.detail.more}</Link></Button>
                {"website" in links && (
                  <Button asChild>
                    <a href={links.website} target="_blank" rel="noreferrer">{t.side.privateInternet.link}<ExternalLink/></a>
                  </Button>
                )}
                {key !== "space" && "url" in links && (
                  <Button asChild>
                    <a href={links.url} target="_blank" rel="noreferrer">{t.side[key].link}<ExternalLink/></a>
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <IdeaForm/>
    </div>
  );
};

export default SideProjects;
