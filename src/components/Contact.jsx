import { useLanguage } from '../context/LanguageContext';
import translations from '../translations';

export default function Contact() {
    const { language } = useLanguage();
    const t = translations[language].contact;

    const getFormData = (form) => {
        const formData = new FormData(form);
        return {
            name: formData.get('name'),
            email: formData.get('email'),
            message: formData.get('message'),
        };
    };

    const handleWhatsApp = (e) => {
        e.preventDefault();
        const { name, email, message } = getFormData(e.target);
        const text = `*New Message*\n\n*Name:* ${name}\n*Email:* ${email}\n\n*Message:*\n${message}`;
        window.open(`https://wa.me/923440249689?text=${encodeURIComponent(text)}`, '_blank');
        e.target.reset();
    };

    const handleEmail = (e) => {
        const form = e.target.closest('form');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        const { name, email, message } = getFormData(form);
        const mailtoUrl = `mailto:shariqmehmoodinfo@gmail.com?subject=Message from ${encodeURIComponent(name)}&body=Name: ${encodeURIComponent(name)}%0D%0AEmail: ${encodeURIComponent(email)}%0D%0A%0D%0AMessage:%0D%0A${encodeURIComponent(message)}`;
        window.location.href = mailtoUrl;
        form.reset();
    };

    return (
        <section className="contact-section" id="contact">
            <div className="glow-orb orb-3"></div>
            <div className="container">
                <div className="section-title-wrapper">
                    <h2 className="section-title">{t.title}</h2>
                    <div className="title-underline"></div>
                </div>

                <div className="contact-grid">
                    <div className="contact-details">
                        <h3>{t.infoTitle}</h3>
                        <p>{t.infoDesc}</p>

                        <div className="contact-info-list">
                            <div className="contact-info-item">
                                <i className="fas fa-envelope"></i>
                                <div>
                                    <span>{t.emailLabel}</span>
                                    <a href="mailto:shariqmehmoodinfo@gmail.com">shariqmehmoodinfo@gmail.com</a>
                                </div>
                            </div>
                            <div className="contact-info-item">
                                <i className="fas fa-map-marker-alt"></i>
                                <div>
                                    <span>{t.locationLabel}</span>
                                    <p>Karachi, Pakistan</p>
                                </div>
                            </div>
                            <div className="contact-info-item">
                                <i className="fab fa-github"></i>
                                <div>
                                    <span>{t.githubLabel}</span>
                                    <a href="https://github.com/shariqmehmood" target="_blank" rel="noreferrer">github.com/shariqmehmood</a>
                                </div>
                            </div>
                            <div className="contact-info-item">
                                <i className="fab fa-linkedin-in"></i>
                                <div>
                                    <span>{t.linkedinLabel}</span>
                                    <a href="https://www.linkedin.com/in/shariq-mehmood-3a51b5207/" target="_blank" rel="noreferrer">linkedin.com/in/shariq-mehmood</a>
                                </div>
                            </div>
                            <div className="contact-info-item">
                                <i className="fab fa-whatsapp"></i>
                                <div>
                                    <span>{t.whatsappLabel}</span>
                                    <a href="https://wa.me/923440249689" target="_blank" rel="noreferrer">+92 344 0249689</a>
                                </div>
                            </div>
                        </div>
                    </div>

                    <form className="contact-form" id="contact-form" onSubmit={handleWhatsApp}>
                        <div className="form-group">
                            <label htmlFor="name">{t.nameLabel}</label>
                            <input type="text" id="name" name="name" required placeholder={t.namePlaceholder} />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">{t.emailFieldLabel}</label>
                            <input type="email" id="email" name="email" required placeholder={t.emailPlaceholder} />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">{t.messageLabel}</label>
                            <textarea id="message" name="message" rows="5" required placeholder={t.messagePlaceholder}></textarea>
                        </div>
                        <div className="form-actions">
                            <button type="submit" className="btn btn-whatsapp btn-submit">
                                <i className="fab fa-whatsapp"></i> {t.sendWhatsApp}
                            </button>
                            <button type="button" className="btn btn-email btn-submit" onClick={handleEmail}>
                                <i className="fas fa-envelope"></i> {t.sendEmail}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}
