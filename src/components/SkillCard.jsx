function SkillCard(props) {
    return (
        <div className="skill-card">
            <img src={props.icon} alt="" className="skill-icon" />
            <div className="skill-name">{props.name}</div>
            <div className="skill-role">{props.role}</div>
            <div className="skill-level">
                <span style={{width: props.level + "%"}}></span>
            </div>
        </div>
    )
}

export default SkillCard;