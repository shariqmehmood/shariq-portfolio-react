import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import translations from '../translations';

export default function Hero() {
    const { language } = useLanguage();
    const t = translations[language].hero;

    const [wordIndex, setWordIndex] = useState(0);
    const [displayText, setDisplayText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        setDisplayText('');
        setWordIndex(0);
        setIsDeleting(false);
    }, [language]);

    useEffect(() => {
        let timer;
        const currentWord = t.words[wordIndex];

        if (isDeleting) {
            timer = setTimeout(() => {
                setDisplayText(currentWord.substring(0, displayText.length - 1));
            }, 50);
        } else {
            timer = setTimeout(() => {
                setDisplayText(currentWord.substring(0, displayText.length + 1));
            }, 100);
        }

        if (!isDeleting && displayText === currentWord) {
            timer = setTimeout(() => setIsDeleting(true), 2000);
        } else if (isDeleting && displayText === '') {
            setIsDeleting(false);
            setWordIndex((prev) => (prev + 1) % t.words.length);
        }

        return () => clearTimeout(timer);
    }, [displayText, isDeleting, wordIndex, t.words]);

    return (
        <section className="hero-section" id="home">
            <div className="glow-orb orb-1"></div>
            <div className="glow-orb orb-2"></div>

            <div className="container hero-container">
                <div className="hero-content">
                    <span className="greeting-badge">{t.greeting}</span>
                    <h1 className="hero-title">{t.hiIAm} <br /><span className="name-gradient">Shariq Mehmood</span></h1>
                    <h2 className="hero-subtitle">{t.imA} <span id="typewriter">{displayText}</span><span className="cursor">|</span></h2>
                    <p className="hero-desc">{t.desc}</p>
                    <div className="hero-ctas">
                        <a href="#projects" className="btn btn-primary">{t.viewProjects}</a>
                        <a href="#contact" className="btn btn-secondary">{t.contactMe}</a>
                    </div>
                    <div className="hero-socials">
                        <a href="https://github.com/shariqmehmood" target="_blank" rel="noreferrer" aria-label="GitHub" className="social-icon">
                            <i className="fab fa-github"></i>
                        </a>
                        <a href="https://www.linkedin.com/in/shariq-mehmood-3a51b5207/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="social-icon">
                            <i className="fab fa-linkedin-in"></i>
                        </a>
                    </div>
                </div>
                <div className="hero-image-wrapper">
                    <div className="image-border-glow">
                        <img src="/profile.png" alt="Shariq Mehmood Profile" className="hero-image" />
                    </div>
                </div>
            </div>
        </section>
    );
}
