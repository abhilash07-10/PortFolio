export default function Contact() {
    return (
        <section id="contact" className="section contact">
            <h2 className="section-title">Contact</h2>

            <div className="container fade-in" style={{ textAlign: "center" }}>
                <p>
                    Email:{" "}
                    <a href="mailto:abhilash.b200207@gmail.com">
                        abhilash.b200207@gmail.com
                    </a>
                </p>

                <p>
                    Phone: <a href="tel:+917483415336">+91 7483415336</a>
                </p>

                <p>
                    GitHub:{" "}
                    <a
                        href="https://github.com/abhilash07-10"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        github.com/abhilash07-10
                    </a>
                </p>
            </div>
        </section>
    );
}
