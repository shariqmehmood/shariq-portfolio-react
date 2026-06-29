import { useLanguage } from '../context/LanguageContext';
import translations from '../translations';

export default function About() {
    const { language } = useLanguage();
    const t = translations[language].about;

    return (
        <section className="about-section" id="about">
            <div className="container">
                <div className="section-title-wrapper">
                    <h2 className="section-title">{t.title}</h2>
                    <div className="title-underline"></div>
                </div>

                <div className="about-grid">
                    <div className="about-info-card">
                        <h3>{t.whoIAm}</h3>
                        <p>{t.p1}</p>
                        <p>{t.p2}</p>
                        <div className="info-badges">
                            <div className="badge-item"><i className="fas fa-map-marker-alt"></i> Pakistan</div>
                            <div className="badge-item"><i className="fas fa-briefcase"></i> {t.availableForHire}</div>
                        </div>
                    </div>

                    <div className="education-timeline-wrapper">
                        <h3>{t.education}</h3>
                        <div className="timeline">
                            {t.edu.map((item, i) => (
                                <div className="timeline-item" key={i}>
                                    <div className="timeline-dot"></div>
                                    <div className="timeline-date">{item.date}</div>
                                    <h4 className="timeline-title">{item.degree}</h4>
                                    <p className="timeline-institution">{item.institution}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
