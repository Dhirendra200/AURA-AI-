import ProjectCard from "./ProjectCard";

const ProjectGrid = ({
  projects,
}) => {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard
          key={project._id}
          project={project}
        />
      ))}
    </div>
  );
};

export default ProjectGrid;