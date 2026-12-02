
import React, { useEffect, useState } from 'react';
import profilepicutre from '../Assets/my-profile-pic.jpg';

const navItems = [
    { id: 'hero', label: 'Home', icon: 'bi-house' },
    { id: 'about', label: 'About', icon: 'bi-person' },
    { id: 'resume', label: 'Resume', icon: 'bi-file-earmark-text' },
    { id: 'portfolio', label: 'Portfolio', icon: 'bi-images' },
    { id: 'services', label: 'Services', icon: 'bi-hdd-stack' },
    { id: 'contact', label: 'Contact', icon: 'bi-envelope' },
];

export default function HeaderSection() {
    const [activeSection, setActiveSection] = useState('hero');

    useEffect(() => {
        const handleScroll = () => {
            const marker = window.scrollY + window.innerHeight * 0.35;

            let currentSection = 'hero';

            navItems.forEach(({ id }) => {
                const section = document.getElementById(id);

                if (section && section.offsetTop <= marker) {
                    currentSection = id;
                }
            });

            setActiveSection(currentSection);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header id="header" className="header dark-background d-flex flex-column">
            <i className="header-toggle d-xl-none bi bi-list" />

            <div className="profile-img">
                <img
                    src={profilepicutre}
                    alt="Aljon Fernandez"
                    className="img-fluid rounded-circle"
                />
            </div>

            <a
                href="#hero"
                className="logo d-flex align-items-center justify-content-center"
            >
                <h1 className="sitename">Aljon Fernandez</h1>
            </a>

            <div className="social-links text-center">
                <a href="https://www.facebook.com/aljon.fernandez.698413" className="facebook">
                    <i className="bi bi-facebook" />
                </a>
                <a href="https://www.instagram.com/aljzhong1i/" className="instagram">
                    <i className="bi bi-instagram" />
                </a>
                <a href="https://www.linkedin.com/in/aljon-fernandez-a97b01210/" className="linkedin">
                    <i className="bi bi-linkedin" />
                </a>
            </div>

            <nav id="navmenu" className="navmenu">
                <ul>
                    {navItems.map(({ id, label, icon }) => (
                        <li key={id}>
                            <a
                                href={`#${id}`}
                                className={activeSection === id ? 'active' : ''}
                            >
                                <i className={`bi ${icon} navicon`} />
                                {label}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}
