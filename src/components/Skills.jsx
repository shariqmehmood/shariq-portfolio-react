import { useLanguage } from '../context/LanguageContext';
import translations from '../translations';

const skillsData = [
    {
        icon: "fas fa-laptop-code",
        skills: ["HTML 5", "CSS 3", "JavaScript", "TypeScript", "React.js", "Redux", "Bootstrap", "Ant Design"]
    },
    {
        icon: "fas fa-server",
        skills: ["Node.js", "Express.js", "REST APIs"]
    },
    {
        icon: "fas fa-database",
        skills: ["MongoDB", "MySQL", "PostgreSQL"]
    },
    {
        icon: "fas fa-mobile-alt",
        skills: ["React Native", "Git & GitHub", "Google GCP"]
    }
];

export default function Skills() {
    const { language } = useLanguage();
    const t = translations[language].skills;

    return (
        <section className="skills-section" id="skills">
            <div className="container">
                <div className="section-title-wrapper">
                    <h2 className="section-title">{t.title}</h2>
                    <div className="title-underline"></div>
                </div>

                <div className="skills-grid">
                    {skillsData.map((group, index) => (
                        <div className="skills-card" key={index}>
                            <div className="card-icon-wrapper">
                                <i className={group.icon}></i>
                            </div>
                            <h3>{t.categories[index]}</h3>
                            <div className="skills-tags">
                                {group.skills.map((skill, i) => (
                                    <span className="skill-tag" key={i}>{skill}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
