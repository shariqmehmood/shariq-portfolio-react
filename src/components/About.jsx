import React from 'react';

export default function About() {
    return (
        <section className="about-section" id="about">
            <div className="container">
                <div className="section-title-wrapper">
                    <h2 className="section-title">About Me & Education</h2>
                    <div className="title-underline"></div>
                </div>
                
                <div className="about-grid">
                    <div className="about-info-card">
                        <h3>Who I Am</h3>
                        <p>
                            I'm a Full Stack Software Engineer based in Pakistan, specialized in the MERN ecosystem (MongoDB, Express.js, React, Node.js) and cross-platform mobile development using React Native.
                        </p>
                        <p>
                            With a solid foundation in Software Engineering and extensive practical training, I design, code, and deploy web applications and mobile apps that prioritize smooth interactions, responsive designs, and clean architectures.
                        </p>
                        <div className="info-badges">
                            <div className="badge-item"><i className="fas fa-map-marker-alt"></i> Pakistan</div>
                            <div className="badge-item"><i class="fas fa-briefcase"></i> Available for Hire</div>
                        </div>
                    </div>

                    <div className="education-timeline-wrapper">
                        <h3>Education</h3>
                        <div className="timeline">
                            <div className="timeline-item">
                                <div className="timeline-dot"></div>
                                <div className="timeline-date">Mar 2023 - Present</div>
                                <h4 className="timeline-title">BS Software Engineering</h4>
                                <p className="timeline-institution">Federal Urdu University</p>
                            </div>
                            <div className="timeline-item">
                                <div className="timeline-dot"></div>
                                <div className="timeline-date">Jun 2020 - Jun 2022</div>
                                <h4 class="timeline-title">Intermediate</h4>
                                <p className="timeline-institution">Pakistan Shipowner Govt College</p>
                            </div>
                            <div className="timeline-item">
                                <div className="timeline-dot"></div>
                                <div className="timeline-date">Completed</div>
                                <h4 className="timeline-title">Web & Mobile App Development</h4>
                                <p className="timeline-institution">Saylani Mass IT Training Program</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
