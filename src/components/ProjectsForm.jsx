import { useState } from 'react';

function ProjectsForm({ onAddProject }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();

    if (!trimmedTitle || !trimmedDescription) {
      return;
    }

    onAddProject({
      title: trimmedTitle,
      description: trimmedDescription,
    });
    setTitle('');
    setDescription('');
  }

  return (
    <section className="projects-form-panel">
      <h2>Add Project</h2>
      <form className="projects-form" onSubmit={handleSubmit}>
        <label htmlFor="title">Title:</label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />

        <label htmlFor="description">Description:</label>
        <textarea
          id="description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />

        <button type="submit">Add</button>
      </form>
    </section>
  );
}

export default ProjectsForm;