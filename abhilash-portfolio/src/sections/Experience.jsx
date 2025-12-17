export default function Experience() {
    return (
        <section id="experience" className="section">
            <h2 className="section-title">Internships</h2>

            <div className="container grid grid-2 fade-in">
                {/* Internship 1 */}
                <div className="card">
                    <h3 style={{ color: "#0d9488", marginBottom: "0.5rem" }}>
                        Elevate Labs
                    </h3>

                    <p style={{ color: "#6b7280", fontSize: "0.95rem" }}>
                        AI/ML Based Learning Internship · Sep – Nov 2025
                    </p>

                    <p style={{ marginTop: "0.9rem", color: "#374151" }}>
                        Worked on AI/ML learning tasks involving data preparation and
                        training workflows. Developed a mini project on human emotion
                        detection using voice data, focusing on understanding data features,
                        preprocessing techniques, and basic model evaluation.
                    </p>
                </div>

                {/* Internship 2 */}
                <div className="card">
                    <h3 style={{ color: "#0d9488", marginBottom: "0.5rem" }}>
                        Tri-Pillar Solutions LLP
                    </h3>

                    <p style={{ color: "#6b7280", fontSize: "0.95rem" }}>
                        Python Full Stack Internship · Oct – Nov 2025
                    </p>

                    <p style={{ marginTop: "0.9rem", color: "#374151" }}>
                        Learned Python full-stack development fundamentals, including backend
                        development and database integration. Contributed to building the
                        NexusBoard project, a task and team management application, gaining
                        hands-on experience in full-stack application structure and workflows.
                    </p>
                </div>
            </div>
        </section>
    );
}
