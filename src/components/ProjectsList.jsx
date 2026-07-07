import ProjectCard from './ProjectCard'
import AddCard from './AddCard'

function ProjectsList({ projects, onEdit, onDelete, onAdd }) {
    return (
        <div className="projects-list" id="projectsGrid">
            {projects.map((project) => (
                <ProjectCard
                    key={project.id}
                    project={project}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}

            <AddCard onClick={onAdd} />
        </div>
    )
}

export default ProjectsList 