import React from 'react';
import { motion as Motion } from 'framer-motion';

const Hero = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] }
        }
    };

    return (
        <section id="hero" className="hero section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
            <Motion.div 
                className="container hero-content"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <Motion.h2 variants={itemVariants} className="subtitle" style={{ color: 'var(--accent-1)', fontSize: '1.1rem', fontWeight: '600', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem' }}>
                    Fullstack Software Engineer
                </Motion.h2>
                <Motion.h1 variants={itemVariants} className="title" style={{ fontSize: 'clamp(3rem, 10vw, 5rem)', marginBottom: '0.5rem' }}>
                    Jerico.
                </Motion.h1>
                <Motion.h1 variants={itemVariants} className="title title-secondary" style={{ fontSize: 'clamp(2rem, 8vw, 4rem)', opacity: 0.8, marginBottom: '2rem' }}>
                    <span className="text-gradient">Building Scalable Digital Experiences.</span>
                </Motion.h1>
                <Motion.p variants={itemVariants} className="hero-description" style={{ maxWidth: '600px', fontSize: '1.2rem', marginBottom: '3rem' }}>
                    Specializing in architecting high-performance web applications with a focus on clean code, scalability, and user-centric design. I transform complex problems into elegant, production-ready solutions.
                </Motion.p>
                <Motion.div variants={itemVariants} className="hero-actions" style={{ display: 'flex', gap: '1rem' }}>
                    <a href="#projects" className="btn-primary">View Case Studies</a>
                    <a href="#contact" className="btn-secondary">Get In Touch</a>
                </Motion.div>
                
                <Motion.div 
                    variants={itemVariants} 
                    className="scroll-indicator"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', color: 'var(--text-dim)', fontSize: '0.8rem' }}
                >
                    <div style={{ width: '2px', height: '40px', background: 'linear-gradient(to bottom, var(--accent-1), transparent)' }}></div>
                    <span>SCROLL</span>
                </Motion.div>
            </Motion.div>

            <div className="bg-glow bg-glow-1"></div>
            <div className="bg-glow bg-glow-2"></div>
        </section>
    );
};

export default Hero;
