function ProjectCard({ project, onDeleteProject }) {
  return (
    <article className="project-card">
      <button
        className="delete-project"
        type="button"
        aria-label={`Delete ${project.title}`}
        onClick={() => onDeleteProject(project.id)}
      >
        &times;
      </button>
      <div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </article>
  );
}

export default ProjectCard;