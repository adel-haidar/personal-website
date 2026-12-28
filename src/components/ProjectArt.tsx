import type {sideProjects} from "@/sideProjects";

const frame = "neu-pressed flex aspect-video w-full items-center justify-center overflow-hidden p-2 [--neu-depth:0.3]";

// Decorative: the project's name always stands next to it.
const ProjectArt = ({project}: {project: (typeof sideProjects)[number]["key"]}) => (
  <div className={frame}>
    {project === "letItGo"
      ? <img src="/assets/projects/let-it-go.webp" alt="" loading="lazy" className="h-full object-contain"/>
      : <>
        {/* One brain for each theme. */}
        <img src="/assets/projects/brain-light.webp" alt="" loading="lazy" className="h-full object-contain dark:hidden"/>
        <img src="/assets/projects/brain-dark.webp" alt="" loading="lazy" className="hidden size-full rounded-[inherit] object-cover dark:block"/>
      </>}
  </div>
);

export default ProjectArt;
