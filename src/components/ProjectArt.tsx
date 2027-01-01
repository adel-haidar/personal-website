import type {sideProjects} from "@/sideProjects";

const frame = "flex aspect-video w-full items-center justify-center overflow-hidden px-2 py-6";

const art = {letItGo: "let-it-go.webp", privateInternet: "brain.webp", space: "space.svg"};

// Decorative: the project's name always stands next to it.
const ProjectArt = ({project}: {project: (typeof sideProjects)[number]["key"]}) => (
  <div className={frame}>
    <img src={`/assets/projects/${art[project]}`} alt="" loading="lazy" className="h-full object-contain"/>
  </div>
);

export default ProjectArt;
