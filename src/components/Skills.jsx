import SkillCard from "./SkillCard";

function Skills(props) {
    const skills = [
        { name: "HTML", role: "Markup", icon: "/images/HTML-icon.svg", level: 90 },
        { name: "CSS", role: "Styling", icon: "/images/CSS-icon.svg", level: 90 },
        { name: "JavaScript", role: "Logic", icon: "/images/JavaScript-icon.svg", level: 85 },
        { name: "React", role: "Frontend", icon: "/images/React-icon.svg", level: 80 },
        { name: "Git", role: "Versioning", icon: "/images/Git-icon.svg", level: 75 },
        { name: "Figma", role: "Design", icon: "/images/Figma-icon.svg", level: 75 },
    ]

    return (
        <section id="skills">
            <div className="section-header">
                <h2><span className="hash">#</span>Skills</h2>
            </div>
            <div className="skills-grid">
        {skills.map((skill) => (
          <SkillCard key={skill.name} name={skill.name} role={skill.role} icon={skill.icon} level={skill.level} />
        ))}
      </div>
        </section>
    )
}

export default Skills