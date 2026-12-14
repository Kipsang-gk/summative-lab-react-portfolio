function ProjectsForm() {
    return (
        <form className="projects-form">
            <input type="text" placeholder="Project Title" />
            <textarea placeholder="Project Description"></textarea>
            <button type="submit">Add Project</button>
        </form>     
    )
}

export default ProjectsForm;