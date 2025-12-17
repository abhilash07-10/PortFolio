export default function Hero() {
    return (
        <section className="hero section">
            <div className="fade-in">
                <h1>
                    Hi, I’m <span>Abhilash B</span>
                </h1>

                <p>
                    Aspiring Software Developer focused on building clean, scalable web
                    applications using React and full-stack fundamentals.
                </p>

                <div className="hero-buttons">
                    <a href="/resume.pdf" download className="btn-primary">
                        Download Resume
                    </a>
                    <a href="#projects" className="btn-outline">
                        View Projects
                    </a>
                </div>
            </div>
        </section>
    );
}
