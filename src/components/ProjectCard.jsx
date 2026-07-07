function ProjectCard({ project, onEdit, onDelete }) {
    return (
        <div className="project-card">
            <h3>{project.title}</h3>
            <p className="project-description">{project.description}</p>

            {project.tags?.length > 0 && (
                <div className="project-tools">
                    {project.tags.map((tag, i) => (
                        <span className="tag" key={i}>{tag}</span>
                    ))}
                </div>
            )}

            <div className="actions">
                <button className="icon-btn" onClick={() => onEdit(project)}>
                    <img className="icon-default" src="./images/Pen.svg" alt="" />
                    <img className="icon-hover" src="./images/Pen-white.svg" alt="" />
                </button>
                <button className="icon-btn icon-btn-danger" onClick={() => onDelete(project.id)}>
                    <img className="icon-default" src="./images/Trash.svg" alt="" />
                    <img className="icon-hover" src="./images/Trash-danger.svg" alt="" />
                </button>
            </div>
        </div>
    )
}

export default ProjectCard