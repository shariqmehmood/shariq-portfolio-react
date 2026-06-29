import { useLanguage } from '../context/LanguageContext';
import translations from '../translations';

export default function Experience() {
    const { language } = useLanguage();
    const t = translations[language].experience;

    return (
        <section className="experience-section" id="experience">
            <div className="container">
                <div className="section-title-wrapper">
                    <h2 className="section-title">{t.title}</h2>
                    <div className="title-underline"></div>
                </div>

                <div className="experience-timeline">
                    {t.jobs.map((job, i) => (
                        <div className={`exp-item ${job.side}`} key={i}>
                            <div className="exp-content">
                                <span className="exp-date">{job.date}</span>
                                <h3 className="exp-role">{job.role}</h3>
                                <h4 className="exp-company">
                                    {job.company} <span className={job.badgeClass}>{job.badge}</span>
                                </h4>
                                <p className="exp-desc">{job.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
