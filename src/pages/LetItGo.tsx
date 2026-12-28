import {Bot, HardDrive, Inbox, Mail, MapPin, MessageSquare, Smartphone, Zap} from "lucide-react";
import {useI18n} from "@/i18n";
import ProjectPage from "@/components/ProjectPage";
import {Arrow, Flow, Node} from "@/components/Diagram";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/neu/card";

const LetItGo = () => {
  const {t} = useI18n();
  const d = t.detail;
  const flows = [
    {title: d.lg_flowA, steps: [
      {icon: Zap, title: d.lg_fnA, text: d.lg_fnAD},
      {icon: MapPin, title: d.lg_dist, text: d.lg_distD},
      {icon: Bot, title: d.lg_ai, text: d.lg_aiD},
      {icon: MessageSquare, title: d.lg_ans, text: d.lg_ansD},
    ]},
    {title: d.lg_flowB, steps: [
      {icon: Zap, title: d.lg_fnB, text: d.lg_fnBD},
      {icon: HardDrive, title: d.lg_s3, text: d.lg_s3D},
      {icon: Mail, title: d.lg_ses, text: d.lg_sesD},
      {icon: Inbox, title: d.lg_inbox, text: d.lg_inboxD},
    ]},
  ];
  return (
    <ProjectPage project="letItGo" name="Let-it-Go" intro={d.lg_intro}>
      <section>
        <h2 className="mb-5 text-2xl font-bold">{d.lg_archTitle}</h2>
        <div className="mx-auto max-w-sm"><Node step={{icon: Smartphone, title: d.lg_phone, text: d.lg_phoneD}}/></div>
        <div className="grid gap-x-8 md:grid-cols-2">
          {flows.map((flow) => (
            <div key={flow.title}>
              <Arrow/>
              <h3 className="mb-3 text-center font-semibold">{flow.title}</h3>
              <Flow steps={flow.steps}/>
            </div>
          ))}
        </div>
      </section>
      <Card>
        <CardHeader><CardTitle className="text-xl"><h2>{d.lg_whyTitle}</h2></CardTitle></CardHeader>
        <CardContent>
          <ul className="list-disc space-y-2 ps-5 text-sm leading-relaxed">
            {[d.lg_why1, d.lg_why2, d.lg_why3].map((why) => <li key={why}>{why}</li>)}
          </ul>
        </CardContent>
      </Card>
    </ProjectPage>
  );
};

export default LetItGo;
