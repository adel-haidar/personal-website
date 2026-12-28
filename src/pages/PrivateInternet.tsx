import {Activity, Brain, Cable, Cpu, Database, MessagesSquare, PenLine, Search, Sigma, Sparkles, Waves} from "lucide-react";
import {useI18n} from "@/i18n";
import ProjectPage from "@/components/ProjectPage";
import {Arrow, Flow, Node} from "@/components/Diagram";

const PrivateInternet = () => {
  const {t} = useI18n();
  const d = t.detail;
  return (
    <ProjectPage project="privateInternet" name="Private Internet" intro={d.pi_intro}>
      <section>
        <h2 className="mb-5 text-2xl font-bold">{d.pi_hubTitle}</h2>
        <div className="mx-auto flex max-w-md flex-col">
          <Node step={{icon: MessagesSquare, title: d.pi_clients, text: d.pi_clientsD}}/>
          <Arrow both/>
          <Node step={{icon: Cable, title: d.pi_mcp, text: d.pi_mcpD}}/>
          <Arrow both/>
          <Node step={{icon: Brain, title: d.pi_brain, text: d.pi_brainD}}/>
        </div>
      </section>
      <section>
        <h2 className="mb-5 text-2xl font-bold">{d.pi_flowTitle}</h2>
        <Flow steps={[
          {icon: PenLine, title: d.pi_s1, text: d.pi_s1D},
          {icon: Sigma, title: d.pi_s2, text: d.pi_s2D},
          {icon: Database, title: d.pi_s3, text: d.pi_s3D},
          {icon: Search, title: d.pi_s4, text: d.pi_s4D},
          {icon: Sparkles, title: d.pi_s5, text: d.pi_s5D},
        ]}/>
        <p className="mt-5 leading-relaxed">{d.pi_why}</p>
      </section>
      <section>
        <p className="text-sm font-semibold text-(--neu-text-muted)">{d.notBuilt}</p>
        <h2 className="mb-3 text-2xl font-bold">{d.dreamTitle}</h2>
        <p className="mb-5 leading-relaxed">{d.dreamIntro}</p>
        <div className="mx-auto max-w-md">
          <Flow dashed steps={[
            {icon: Brain, title: d.d1, text: d.d1D},
            {icon: Waves, title: d.d2, text: d.d2D},
            {icon: Cpu, title: d.d3, text: d.d3D},
            {icon: Activity, title: d.d4, text: d.d4D},
          ]}/>
        </div>
        <ul className="mt-6 list-disc space-y-2 ps-5 leading-relaxed">
          {[d.dreamList1, d.dreamList2, d.dreamList3].map((item) => <li key={item}>{item}</li>)}
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-(--neu-text-muted)">{d.dreamNote}</p>
      </section>
    </ProjectPage>
  );
};

export default PrivateInternet;
