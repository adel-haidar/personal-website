import {Camera, House, Orbit, SatelliteDish} from "lucide-react";
import {useI18n} from "@/i18n";
import ProjectPage from "@/components/ProjectPage";
import {Arrow, Node} from "@/components/Diagram";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/neu/card";

const SpaceSignals = () => {
  const {t} = useI18n();
  const d = t.detail;
  const sources = [
    {icon: SatelliteDish, title: d.sp_dsn, text: d.sp_dsnD},
    {icon: Camera, title: d.sp_esa, text: d.sp_esaD},
    {icon: Orbit, title: d.sp_iss, text: d.sp_issD},
  ];
  return (
    <ProjectPage project="space" name="Space Signals" intro={d.sp_intro}>
      <figure className="flex flex-col gap-2">
        {/* The table is wider than a phone, so it scrolls there instead of shrinking to nothing. */}
        <div className="overflow-x-auto rounded-2xl" dir="ltr" tabIndex={0} role="region" aria-label={d.sp_shot}>
          <img src="/assets/projects/space-signals.webp" alt={d.sp_shot} width={1133} height={180} className="w-full min-w-2xl"/>
        </div>
        <figcaption className="text-sm text-(--neu-text-muted)">{d.sp_shot}</figcaption>
      </figure>
      <section>
        <h2 className="mb-5 text-2xl font-bold">{d.sp_flowTitle}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {sources.map((step) => <Node key={step.title} step={step}/>)}
        </div>
        <Arrow/>
        <div className="mx-auto max-w-sm"><Node step={{icon: House, title: d.sp_ha, text: d.sp_haD}}/></div>
      </section>
      <Card>
        <CardHeader><CardTitle className="text-xl"><h2>{d.sp_nextTitle}</h2></CardTitle></CardHeader>
        <CardContent>
          <ul className="list-disc space-y-2 ps-5 text-sm leading-relaxed">
            {[d.sp_n1, d.sp_n2, d.sp_n3, d.sp_n4, d.sp_n5, d.sp_n6].map((step) => <li key={step}>{step}</li>)}
          </ul>
        </CardContent>
      </Card>
      <p className="text-xs text-(--neu-text-muted)">{d.sp_credit}</p>
    </ProjectPage>
  );
};

export default SpaceSignals;
