import { useState } from "react";

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <nav className="navbar">
            <div className="nav-container">
                <div className="nav-logo">Abhilash B</div>

                {/* Hamburger */}
                <div
                    className="menu-toggle"
                    onClick={() => setOpen(!open)}
                >
                    ☰
                </div>

                {/* Links */}
                <div className={`nav-links ${open ? "open" : ""}`}>
                    <a href="#about" onClick={() => setOpen(false)}>About</a>
                    <a href="#skills" onClick={() => setOpen(false)}>Skills</a>
                    <a href="#projects" onClick={() => setOpen(false)}>Projects</a>
                    <a href="#experience" onClick={() => setOpen(false)}>Internships</a>
                    <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
                </div>
            </div>
        </nav>
    );
}
