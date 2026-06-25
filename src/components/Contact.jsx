import React from 'react';

export default function Contact() {
    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');
        
        const mailtoUrl = `mailto:shariqmehmoodinfo@gmail.com?subject=Message from ${encodeURIComponent(name)}&body=Name: ${encodeURIComponent(name)}%0D%0AEmail: ${encodeURIComponent(email)}%0D%0A%0D%0AMessage:%0D%0A${encodeURIComponent(message)}`;
        
        window.location.href = mailtoUrl;
    };

    return (
        <section className="contact-section" id="contact">
            <div className="glow-orb orb-3"></div>
            <div className="container">
                <div className="section-title-wrapper">
                    <h2 className="section-title">Get In Touch</h2>
                    <div className="title-underline"></div>
                </div>

                <div className="contact-grid">
                    <div className="contact-details">
                        <h3>Contact Information</h3>
                        <p>Have an interesting project or role? Feel free to reach out to me via email or fill out the contact form.</p>
                        
                        <div className="contact-info-list">
                            <div className="contact-info-item">
                                <i className="fas fa-envelope"></i>
                                <div>
                                    <span>Email</span>
                                    <a href="mailto:shariqmehmoodinfo@gmail.com">shariqmehmoodinfo@gmail.com</a>
                                </div>
                            </div>
                            <div className="contact-info-item">
                                <i className="fas fa-map-marker-alt"></i>
                                <div>
                                    <span>Location</span>
                                    <p>Karachi, Pakistan</p>
                                </div>
                            </div>
                            <div className="contact-info-item">
                                <i className="fab fa-github"></i>
                                <div>
                                    <span>GitHub</span>
                                    <a href="https://github.com/shariqmehmood" target="_blank" rel="noreferrer">github.com/shariqmehmood</a>
                                </div>
                            </div>
                            <div className="contact-info-item">
                                <i className="fab fa-linkedin-in"></i>
                                <div>
                                    <span>LinkedIn</span>
                                    <a href="https://www.linkedin.com/in/shariq-mehmood-3a51b5207/" target="_blank" rel="noreferrer">linkedin.com/in/shariq-mehmood</a>
                                </div>
                            </div>
                        </div>
                    </div>

                    <form className="contact-form" id="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input type="text" id="name" name="name" required placeholder="Your Name" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input type="email" id="email" name="email" required placeholder="Your Email" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea id="message" name="message" rows="5" required placeholder="Your Message"></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary btn-submit" id="btn-submit">Send Message</button>
                    </form>
                </div>
            </div>
        </section>
    );
}
