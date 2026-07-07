function AddCard({ onClick }) {
    return (
        <div className="project-card add" onClick={onClick}>
            <div className="plus">+</div>
            <p className="add-text">New Project</p>
        </div>
    )
}

export default AddCard