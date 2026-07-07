import { useEffect, useState } from "react"
import ProjectsList from "./ProjectsList"
import ProjectModal from "./ProjectModal"

function Projects() {
    const [projects, setProjects] = useState([])
    const [editingProject, setEditingProject] = useState(null)
    const [isModalOpen, setIsModalOpen] = useState(false)

    useEffect(() => {
        async function load() {
            const response = await fetch('http://localhost:3000/projects')
            const data = await response.json()
            setProjects(data)
        }
        load()
    }, [])

    function startCreate() {
        setEditingProject(null)
        setIsModalOpen(true)
    }

    function startEdit(project) {
        setEditingProject(project)
        setIsModalOpen(true)
    }

    async function handleDelete(id) {
        setProjects(projects.filter(p => p.id !== id))
        try {
            await fetch(`http://localhost:3000/projects/${id}`, { method: 'DELETE' })
        } catch (error) {
            console.log('Ошибка:', error)
            const response = await fetch('http://localhost:3000/projects')
            const data = await response.json()
            setProjects(data)
        }
    }

    async function handleSave(formData) {
        if (editingProject) {
            const response = await fetch(`http://localhost:3000/projects/${editingProject.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            })
            const updated = await response.json()
            setProjects(projects.map(p => p.id === editingProject.id ? updated : p))
        } else {
            const response = await fetch('http://localhost:3000/projects', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            })
            const saved = await response.json()
            setProjects([...projects, saved])
        }
        setIsModalOpen(false)
    }

    return (
        <section id="projects" className="projects-section">
            <div className="section-header">
                <h2><span className="hash">#</span>Projects</h2>
            </div>
            <div className="projects-toolbar">
                <button className="btn btn-primary" onClick={startCreate}>
                    <img src="./images/Button-plus.svg" alt="" /> New Project
                </button>
            </div>

            <ProjectsList
                projects={projects}
                onEdit={startEdit}
                onDelete={handleDelete}
                onAdd={startCreate}
            />

            {isModalOpen && (
                <ProjectModal
                    project={editingProject}
                    onSave={handleSave}
                    onClose={() => setIsModalOpen(false)}
                />
            )}
        </section>
    )
}

export default Projects