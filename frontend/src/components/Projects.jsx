import React from 'react';
import { motion as Motion } from 'framer-motion';

const Projects = () => {
    const projectList = [
        {
            id: 1,
            title: "Elevate E-Commerce Architecture",
            desc: "Designed and implemented a high-performance e-commerce engine to solve scaling bottlenecks. Reduced page load times by 40% through optimized PostgreSQL queries and strategic Redis caching. Integrated Stripe for secure, PCI-compliant global transactions.",
            tech: ["React", "Node.js", "Redis", "PostgreSQL"],
            bgClass: "ecom-bg",
            label: "Enterprise Scalability"
        },
        {
            id: 2,
            title: "SyncTask Collaborative Cloud",
            desc: "Engineered a real-time collaborative workspace to eliminate versioning conflicts in distributed teams. Developed a custom WebSocket-based synchronization engine that handles 1,000+ concurrent connections with sub-100ms latency.",
            tech: ["Next.js", "Express", "Socket.io", "MongoDB"],
            bgClass: "task-bg",
            label: "Real-time Systems",
            reverse: true
        },
        {
            id: 3,
            title: "NeuroScript AI Integration Hub",
            desc: "Architected a middleware solution that bridges enterprise data with LLMs for automated content generation. Implemented a robust RAG (Retrieval-Augmented Generation) pipeline, significantly improving output accuracy for domain-specific tasks.",
            tech: ["FastAPI", "Python", "Vector DB", "React"],
            bgClass: "ai-bg",
            label: "AI & Data Engineering"
        }
    ];

    return (
        <section id="projects" className="projects section">
            <div className="container">
                <Motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="section-title"
                >
                    Strategic Case Studies
                </Motion.h2>
                <Motion.p 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="section-subtitle"
                    style={{ maxWidth: '700px', marginBottom: '4rem' }}
                >
                    A demonstration of technical leadership and problem-solving through end-to-end software engineering.
                </Motion.p>
                
                <div className="project-list" style={{ display: 'flex', flexDirection: 'column', gap: '8rem' }}>
                    {projectList.map((project) => (
                        <Motion.div 
                            key={project.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className={`project-card ${project.reverse ? 'reverse' : ''}`}
                            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}
                        >
                            <div className="project-visual" style={{ borderRadius: 'var(--radius-xl)', overflow: 'hidden', height: '400px' }}>
                                <div className={`mockup-placeholder ${project.bgClass}`} style={{ height: '100%', background: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-glass)' }}>
                                    <span style={{ fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent-1)' }}>{project.label}</span>
                                </div>
                            </div>
                            <div className="project-info">
                                <h3 className="project-title" style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>{project.title}</h3>
                                <p className="project-desc" style={{ fontSize: '1.1rem', marginBottom: '2rem', lineHeight: '1.8' }}>{project.desc}</p>
                                <ul className="tech-tags" style={{ display: 'flex', gap: '0.75rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
                                    {project.tech.map((t) => (
                                        <li key={t} style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-main)', borderBottom: '2px solid var(--accent-1)' }}>{t}</li>
                                    ))}
                                </ul>
                                <div className="project-links" style={{ display: 'flex', gap: '1.5rem' }}>
                                    <a href="#" className="btn-primary" style={{ padding: '0.75rem 1.5rem' }}>View Implementation</a>
                                    <a href="#" className="btn-secondary" style={{ padding: '0.75rem 1.5rem' }}>Full Case Study</a>
                                </div>
                            </div>
                        </Motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
