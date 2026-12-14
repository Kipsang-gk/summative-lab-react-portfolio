import ProjectLists from './ProjectLists';
import SearchBar from './SearchBar';

function Projects({
  projects,
  searchTerm,
  onSearch,
  onDeleteProject,
}) {
  return (
    <section className="projects-panel">
      <SearchBar searchTerm={searchTerm} onSearch={onSearch} />
      <ProjectLists
        projects={projects}
        onDeleteProject={onDeleteProject}
      />
    </section>
  );
}

export default Projects;