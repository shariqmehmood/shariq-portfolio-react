import React from 'react';

export default function Experience() {
    return (
        <section className="experience-section" id="experience">
            <div className="container">
                <div className="section-title-wrapper">
                    <h2 className="section-title">Work Experience</h2>
                    <div className="title-underline"></div>
                </div>

                <div className="experience-timeline">
                    <div className="exp-item left">
                        <div className="exp-content">
                            <span className="exp-date">Jan 2023 - Present</span>
                            <h3 className="exp-role">Full Stack Developer</h3>
                            <h4 className="exp-company">Neptunes Tech <span className="badge-remote">Remote</span></h4>
                            <p className="exp-desc">
                                Leveraging modern web and mobile technologies to engineer high-performance solutions. Neptunes Tech is a forward-thinking organization specializing in building innovative platforms that meet diverse client requirements efficiently.
                            </p>
                        </div>
                    </div>

                    <div className="exp-item right">
                        <div className="exp-content">
                            <span className="exp-date">Mar 2022 - Dec 2022</span>
                            <h3 className="exp-role">MERN Stack Developer</h3>
                            <h4 className="exp-company">NocodeAI <span className="badge-location">Karachi, Pakistan</span></h4>
                            <p className="exp-desc">
                                Delivered dependable development services in a Scrum-based team for US-based clients. Focused on responsive frontend interfaces, clean backend integration, and quick Turn-Around Times (TAT) to meet critical project timelines.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
