import React from 'react';
import Header from './Header';
import ProjectCard from './ProjectCard';   
import ProjectsForm from './ProjectsForm';

function App() {
  return (
    <div className="App">
      <Header />
      <ProjectCard />
      <ProjectsForm/>
    </div>
  );
}

export default App;