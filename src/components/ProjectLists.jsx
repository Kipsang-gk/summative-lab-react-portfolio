import ProjectCard from './ProjectCard';

function ProjectLists({ projects, onDeleteProject }) {
  return (
    <div className="project-list">
      {projects.length > 0 ? (
        projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onDeleteProject={onDeleteProject}
          />
        ))
      ) : (
        <p className="empty-projects">No projects found.</p>
      )}
    </div>
  );
}

export default ProjectLists;