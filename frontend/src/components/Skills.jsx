import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Monitor, Database, Settings } from 'lucide-react';

const Skills = () => {
    const skillCategories = [
        {
            title: "Frontend Development",
            icon: <Monitor className="frontend-icon" />,
            description: "Crafting engaging, responsive, and accessible user interfaces.",
            skills: ["HTML5, CSS3, JavaScript (ES6+)", "React, Next.js, Vue.js", "TypeScript", "Tailwind CSS, Vanilla CSS, Sass"]
        },
        {
            title: "Backend Development",
            icon: <Database className="backend-icon" />,
            description: "Building secure, scalable APIs and server-side logic.",
            skills: ["Node.js, Express.js", "Python, Django / FastAPI", "RESTful APIs, GraphQL", "Authentication (JWT, OAuth)"]
        },
        {
            title: "Databases & Tools",
            icon: <Settings className="tools-icon" />,
            description: "Managing data securely and employing modern tooling.",
            skills: ["PostgreSQL, MySQL, MongoDB", "Git, GitHub, CI/CD", "Docker, AWS (S3, EC2)", "Jest, Mocha/Chai (Testing)"]
        }
    ];

    return (
        <section id="skills" className="skills section glass-section">
            <div className="container">
                <Motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="section-title text-center"
                    style={{ marginBottom: '1rem' }}
                >
                    Technical Expertise
                </Motion.h2>
                <Motion.p 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="section-subtitle text-center"
                    style={{ marginBottom: '4rem', color: 'var(--text-dim)' }}
                >
                    A curated selection of technologies and methodologies I employ to deliver high-quality software.
                </Motion.p>
                
                <div className="skills-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    {skillCategories.map((category, index) => (
                        <Motion.div 
                            key={category.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            className="skill-category glassmorphism"
                            style={{ padding: '3rem', textAlign: 'center' }}
                        >
                            <div className="skill-icon" style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'center', color: 'var(--accent-1)' }}>
                                {category.icon}
                            </div>
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>{category.title}</h3>
                            <p style={{ fontSize: '0.95rem', marginBottom: '2rem' }}>{category.description}</p>
                            <ul className="skill-list" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center' }}>
                                {category.skills.map((skill) => (
                                    <li key={skill} style={{ fontSize: '0.8rem', padding: '0.25rem 0.75rem', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '100px', border: '1px solid var(--border-glass)' }}>{skill}</li>
                                ))}
                            </ul>
                        </Motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
