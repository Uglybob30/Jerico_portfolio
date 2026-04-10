import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { Mail, Github, Linkedin } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState({ type: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus({ type: '', message: '' });

        // Backend URL Logic
        const API_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
            ? 'http://localhost:5000/api/contact'
            : 'https://your-render-backend-url.onrender.com/api/contact';

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            const data = await response.json();

            if (data.success) {
                setStatus({ type: 'success', message: `Thank you, ${formData.name}! Your message has been sent successfully.` });
                setFormData({ name: '', email: '', message: '' });
            } else {
                setStatus({ type: 'error', message: data.message || 'Something went wrong. Please try again.' });
            }
        } catch (error) {
            console.error('Error:', error);
            setStatus({ type: 'error', message: 'Connection error. Please try again later.' });
        } finally {
            setIsSubmitting(false);
            // Clear message after 5 seconds
            setTimeout(() => setStatus({ type: '', message: '' }), 5000);
        }
    };

    return (
        <section id="contact" className="contact section">
            <div className="container">
                <Motion.div 
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="contact-wrapper glassmorphism"
                    style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '4rem', padding: '4rem', alignItems: 'start' }}
                >
                    <div className="contact-info">
                        <h2 className="section-title" style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Let's Connect</h2>
                        <p style={{ fontSize: '1.1rem', marginBottom: '3rem' }}>I am currently open to strategic partnerships, senior engineering roles, and consulting inquiries. Reach out to discuss how we can build something exceptional.</p>
                        
                        <div className="social-links" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <a href="mailto:hello@jerico.dev" className="social-link" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-main)', fontWeight: '600' }}>
                                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(56, 189, 248, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-1)' }}>
                                    <Mail size={18} />
                                </div>
                                hello@jerico.dev
                            </a>
                            <a href="#" className="social-link" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-main)', fontWeight: '600' }}>
                                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(56, 189, 248, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-1)' }}>
                                    <Github size={18} />
                                </div>
                                github.com/jerico
                            </a>
                            <a href="#" className="social-link" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-main)', fontWeight: '600' }}>
                                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(56, 189, 248, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-1)' }}>
                                    <Linkedin size={18} />
                                </div>
                                linkedin.com/in/jerico
                            </a>
                        </div>
                    </div>
                    
                    <form id="contact-form" className="contact-form" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label htmlFor="name" style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Full Name</label>
                            <input 
                                type="text" 
                                id="name" 
                                name="name" 
                                value={formData.name} 
                                onChange={handleChange} 
                                required 
                                placeholder="E.g. Alexander Hamilton" 
                                style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', padding: '1rem', color: 'var(--text-main)', fontSize: '1rem', outline: 'none' }}
                            />
                        </div>
                        <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label htmlFor="email" style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Email Address</label>
                            <input 
                                type="email" 
                                id="email" 
                                name="email" 
                                value={formData.email} 
                                onChange={handleChange} 
                                required 
                                placeholder="E.g. alex@company.com" 
                                style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', padding: '1rem', color: 'var(--text-main)', fontSize: '1rem', outline: 'none' }}
                            />
                        </div>
                        <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label htmlFor="message" style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Brief Project Overview</label>
                            <textarea 
                                id="message" 
                                name="message" 
                                rows="5" 
                                value={formData.message} 
                                onChange={handleChange} 
                                required 
                                placeholder="How can I help you build your next scalable solution?"
                                style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', padding: '1rem', color: 'var(--text-main)', fontSize: '1rem', outline: 'none', resize: 'none' }}
                            ></textarea>
                        </div>
                        <button 
                            type="submit" 
                            className="btn-primary" 
                            disabled={isSubmitting}
                            style={{ padding: '1.25rem' }}
                        >
                            {isSubmitting ? 'INITIATING...' : 'SEND INQUIRY'}
                        </button>
                        
                        {status.message && (
                            <Motion.p 
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="form-status" 
                                style={{ color: status.type === 'success' ? 'var(--accent-1)' : '#ff6b6b', fontSize: '0.9rem', fontWeight: '600', textAlign: 'center', marginTop: '1rem' }}
                            >
                                {status.message}
                            </Motion.p>
                        )}
                    </form>
                </Motion.div>
            </div>
        </section>
    );
};

export default Contact;
