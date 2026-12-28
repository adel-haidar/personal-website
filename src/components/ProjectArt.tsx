import type {sideProjects} from "@/sideProjects";

const frame = "neu-pressed flex aspect-video w-full items-center justify-center overflow-hidden px-2 py-6 [--neu-depth:0.3]";

// Decorative: the project's name always stands next to it.
const ProjectArt = ({project}: {project: (typeof sideProjects)[number]["key"]}) => (
  <div className={frame}>
    {project === "letItGo"
      ? <img src="/assets/projects/let-it-go.webp" alt="" loading="lazy" className="h-full object-contain"/>
      : <img src="/assets/projects/brain.webp" alt="" loading="lazy" className="h-full object-contain"/>}
  </div>
);

export default ProjectArt;
