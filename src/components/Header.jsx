import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import translations from '../translations';

export default function Header() {
    const [isSticky, setIsSticky] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [theme, setTheme] = useState('dark');
    const { language, changeLanguage } = useLanguage();
    const t = translations[language].nav;

    useEffect(() => {
        const handleScroll = () => {
            setIsSticky(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme') || 'dark';
        setTheme(savedTheme);
        if (savedTheme === 'light') {
            document.body.classList.add('light-mode');
        } else {
            document.body.classList.remove('light-mode');
        }
    }, []);

    const toggleTheme = () => {
        const nextTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(nextTheme);
        localStorage.setItem('theme', nextTheme);
        if (nextTheme === 'light') {
            document.body.classList.add('light-mode');
        } else {
            document.body.classList.remove('light-mode');
        }
    };

    useEffect(() => {
        const sections = document.querySelectorAll('section');
        const observerOptions = {
            root: null,
            rootMargin: '-20% 0px -60% 0px',
            threshold: 0
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        }, observerOptions);

        sections.forEach(section => observer.observe(section));
        return () => sections.forEach(section => observer.unobserve(section));
    }, []);

    const navLinks = [
        { id: 'home', label: t.home },
        { id: 'about', label: t.about },
        { id: 'skills', label: t.skills },
        { id: 'experience', label: t.experience },
        { id: 'projects', label: t.projects },
        { id: 'contact', label: t.contact },
    ];

    return (
        <header className={`header ${isSticky ? 'sticky' : ''}`} id="header">
            <div className="nav-container">
                <a href="#home" className="logo" onClick={() => setActiveSection('home')}>
                    SHARIQ<span>.DEV</span>
                </a>

                <nav className={`nav-links ${isMenuOpen ? 'active' : ''}`} id="nav-links">
                    {navLinks.map((link) => (
                        <a
                            key={link.id}
                            href={`#${link.id}`}
                            className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
                            onClick={() => {
                                setActiveSection(link.id);
                                setIsMenuOpen(false);
                            }}
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                <div className="nav-actions">
                    <div className="lang-select">
                        <button
                            className={`lang-btn ${language === 'en' ? 'active' : ''}`}
                            onClick={() => changeLanguage('en')}
                            aria-label="Switch to English"
                        >
                            EN
                        </button>
                        <span className="lang-divider">|</span>
                        <button
                            className={`lang-btn ${language === 'nl' ? 'active' : ''}`}
                            onClick={() => changeLanguage('nl')}
                            aria-label="Switch to Dutch"
                        >
                            NL
                        </button>
                    </div>
                    <button
                        className="theme-toggle"
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                    >
                        <i className={`fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
                    </button>
                    <button
                        className={`hamburger-menu ${isMenuOpen ? 'active' : ''}`}
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle navigation"
                    >
                        <span className="bar"></span>
                        <span className="bar"></span>
                        <span className="bar"></span>
                    </button>
                </div>
            </div>
        </header>
    );
}
