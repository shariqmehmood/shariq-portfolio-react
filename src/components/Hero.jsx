import React, { useState, useEffect } from 'react';

export default function Hero() {
    const words = [
        "MERN Stack Developer.",
        "Full Stack Developer.",
        "Mobile App Developer.",
        "Software Engineer."
    ];
    const [wordIndex, setWordIndex] = useState(0);
    const [displayText, setDisplayText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        let timer;
        const currentWord = words[wordIndex];

        if (isDeleting) {
            // Deleting phase
            timer = setTimeout(() => {
                setDisplayText(currentWord.substring(0, displayText.length - 1));
            }, 50);
        } else {
            // Typing phase
            timer = setTimeout(() => {
                setDisplayText(currentWord.substring(0, displayText.length + 1));
            }, 100);
        }

        // Transitions
        if (!isDeleting && displayText === currentWord) {
            timer = setTimeout(() => setIsDeleting(true), 2000);
        } else if (isDeleting && displayText === '') {
            setIsDeleting(false);
            setWordIndex((prev) => (prev + 1) % words.length);
        }

        return () => clearTimeout(timer);
    }, [displayText, isDeleting, wordIndex]);

    return (
        <section className="hero-section" id="home">
            <div className="glow-orb orb-1"></div>
            <div className="glow-orb orb-2"></div>
            
            <div className="container hero-container">
                <div className="hero-content">
                    <span className="greeting-badge">Welcome to my Portfolio</span>
                    <h1 className="hero-title">Hi, I am <br /><span className="name-gradient">Shariq Mehmood</span></h1>
                    <h2 className="hero-subtitle">I'm a <span id="typewriter">{displayText}</span><span className="cursor">|</span></h2>
                    <p className="hero-desc">
                        Dedicated Full Stack Developer with expertise in building efficient, scalable, and high-quality web and mobile solutions. Passionate about delivering seamless user experiences and robust backend functionality.
                    </p>
                    <div className="hero-ctas">
                        <a href="#projects" className="btn btn-primary">View Projects</a>
                        <a href="#contact" className="btn btn-secondary">Contact Me</a>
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
