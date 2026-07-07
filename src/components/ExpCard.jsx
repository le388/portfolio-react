function ExpCard(props) {
    return (
        <div className="exp-card">
            <div className="exp-top">
                <div>
                    <h3 className="exp-title">{props.title}</h3>
                    <p className="exp-role">{props.role}</p>
                    <p className="exp-desc">{props.description}</p>
                </div>
                <span className="exp-date">{props.date}</span>
            </div>
        </div>
    )
}

export default ExpCard