import { skills } from "../data/skills";

export default function Skills() {
    return (
        <section id="skills" className="section alt">
            <h2 className="section-title">Skills</h2>

            <div className="container grid grid-2">
                {Object.entries(skills).map(([category, items]) => (
                    <div key={category} className="card fade-in">
                        <h3 style={{ color: "#0d9488", marginBottom: "1rem" }}>
                            {category}
                        </h3>

                        {/* ONE ROW SKILLS */}
                        <div className="skills-list">
                            {items.map((skill, i) => (
                                <span key={i} className="skill-tag">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
