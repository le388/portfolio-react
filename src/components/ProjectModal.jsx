import { useState } from "react"

function ProjectModal({ project, onSave, onClose }) {
    const [title, setTitle] = useState(project?.title ?? "")
    const [description, setDescription] = useState(project?.description ?? "")
    const [tags, setTags] = useState(project?.tags?.join(", ") ?? "")

    function handleSubmit() {
        const formData = {
            title: title.trim(),
            description: description.trim(),
            tags: tags
                .split(",")
                .map(t => t.trim())
                .filter(Boolean),
        }
        onSave(formData)
    }

    return (
        <div className="modal-backdrop open" id="modal">
            <div className="modal">
                <h3 id="modalTitle">{project ? "Edit project" : "New project"}</h3>

                <div className="field">
                    <label htmlFor="p-title">Title</label>
                    <input
                        id="p-title"
                        type="text"
                        placeholder="My cool project"
                        maxLength={60}
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>

                <div className="field">
                    <label htmlFor="p-desc">Short description</label>
                    <textarea
                        id="p-desc"
                        placeholder="What does it do?"
                        maxLength={100}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>

                <div className="field">
                    <label htmlFor="p-tags">Tags (comma separated)</label>
                    <input
                        id="p-tags"
                        type="text"
                        placeholder="HTML, CSS, JavaScript"
                        value={tags}
                        onChange={(e) => setTags(e.target.value)}
                    />
                </div>

                <div className="modal-actions">
                    <button className="btn btn-secondary" id="cancelBtn" onClick={onClose}>
                        Cancel
                    </button>
                    <button className="btn btn-primary" id="saveBtn" onClick={handleSubmit}>
                        Save
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ProjectModal