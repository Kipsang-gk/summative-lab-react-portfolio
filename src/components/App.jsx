import { useState } from 'react';
import '../App.css';
import Header from './Header';
import ProjectsForm from './ProjectsForm';
import Projects from './Projects';

const initialProjects = [
  { id: 1, title: 'Project 1', description: 'Description of the project' },
  { id: 2, title: 'Project 2', description: 'Description of the project' },
  { id: 3, title: 'Project 3', description: 'Description of the project' },
];

function App() {
  const [projects, setProjects] = useState(initialProjects);
  const [searchTerm, setSearchTerm] = useState('');

  function addProject(project) {
    setProjects((currentProjects) => [
      ...currentProjects,
      { id: Date.now(), ...project },
    ]);
  }

  function deleteProject(projectId) {
    setProjects((currentProjects) =>
      currentProjects.filter((project) => project.id !== projectId),
    );
  }

  const visibleProjects = projects.filter((project) => {
    const query = searchTerm.toLowerCase();
    return (
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query)
    );
  });

  return (
    <div className="App">
      <Header />
      <main>
        <ProjectsForm onAddProject={addProject} />
        <Projects
          projects={visibleProjects}
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
          onDeleteProject={deleteProject}
        />
      </main>
    </div>
  );
}

export default App;