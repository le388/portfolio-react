import ExpCard from "./ExpCard";

function Experience() {
    const experiences = [
        { title: "Mancho School Frontend Intensive", role: "Student", description: "Text", date: "06.27 - 07.27" },
        { title: "Codify School Scratch + Python course", role: "Student", description: "Text", date: "какая-нибудь дата" },
    ]

    return (
        <section id="experience">
            <div className="section-header">
                <h2><span className="hash">#</span>Experience</h2>
            </div>
            <div className="timeline">
                {experiences.map ((experience) => (
                    <ExpCard 
                        key={experience.title} 
                        title={experience.title} 
                        role={experience.role} 
                        description={experience.description} 
                        date={experience.date}                    
                    />
                ))}
            </div>
        </section>
    )
}

export default Experience;