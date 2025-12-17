import { projects } from "../data/projects";

export default function Projects() {
    return (
        <section id="projects" className="section">
            <h2 className="section-title">Projects</h2>

            <div className="container grid grid-2">
                {projects.map((p, i) => (
                    <div key={i} className="card fade-in">
                        <h3>{p.title}</h3>
                        <p style={{ marginTop: "0.8rem", color: "#4b5563" }}>
                            {p.desc}
                        </p>

                        {p.link && (
                            <a
                                href={p.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ display: "inline-block", marginTop: "1rem" }}
                                className="contact"
                            >
                                Live Demo →
                            </a>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}
