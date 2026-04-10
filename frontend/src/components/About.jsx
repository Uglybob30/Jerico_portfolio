import React from 'react';
import { motion as Motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="about section">
            <div className="container">
                <Motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="section-title"
                >
                    Professional Profile
                </Motion.h2>
                
                <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '4rem', alignItems: 'center' }}>
                    <Motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="about-text"
                    >
                        <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>
                            I am a results-driven <strong style={{ color: 'var(--accent-1)' }}>Software Engineer</strong> with an extensive background in building high-availability web applications. My approach combines rigorous architectural planning with a deep commitment to delivering exceptional user experiences.
                        </p>
                        <p style={{ marginBottom: '1.5rem' }}>
                            Currently focused on full-stack development, I specialize in bridging the gap between complex backend systems and intuitive, performant frontends. I believe in writing code that is not only functional but also maintainable and scalable.
                        </p>
                        <p>
                            Beyond development, I actively contribute to technical strategy, system design, and mentoring. I stay at the forefront of the industry by continuously exploring emerging patterns in cloud computing, AI integration, and design systems.
                        </p>
                    </Motion.div>

                    <Motion.div 
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="about-stats glassmorphism"
                        style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}
                    >
                        <div className="stat-item" style={{ borderLeft: '3px solid var(--accent-1)', paddingLeft: '1.5rem' }}>
                            <h3 style={{ fontSize: '2rem', color: 'var(--text-main)' }}>2+</h3>
                            <p style={{ margin: 0, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Years in Industry</p>
                        </div>
                        <div className="stat-item" style={{ borderLeft: '3px solid var(--accent-2)', paddingLeft: '1.5rem' }}>
                            <h3 style={{ fontSize: '2rem', color: 'var(--text-main)' }}>15+</h3>
                            <p style={{ margin: 0, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Deployed Systems</p>
                        </div>
                        <div className="stat-item" style={{ borderLeft: '3px solid var(--accent-3)', paddingLeft: '1.5rem' }}>
                            <h3 style={{ fontSize: '2rem', color: 'var(--text-main)' }}>100%</h3>
                            <p style={{ margin: 0, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Execution Rate</p>
                        </div>
                    </Motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
