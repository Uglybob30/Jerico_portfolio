import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion as Motion, AnimatePresence } from 'framer-motion';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
    ];

    return (
        <header 
            className={`navbar transition-all duration-300 ${isScrolled ? 'scrolled' : ''}`}
            style={{
                background: isScrolled ? 'rgba(2, 6, 23, 0.98)' : 'transparent',
                padding: isScrolled ? '0.75rem 0' : '1.5rem 0',
                borderBottom: isScrolled ? '1px solid var(--border-glass)' : '1px solid transparent'
            }}
        >
            <div className="container nav-content">
                <a href="#" className="logo" style={{ color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    JERICO<span style={{ color: 'var(--accent-1)' }}>.</span>
                </a>

                {/* Desktop Nav */}
                <nav className="nav-links desktop-only" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href} className="nav-link">
                            {link.name}
                        </a>
                    ))}
                    <div style={{ width: '1px', height: '20px', background: 'var(--border-glass)', margin: '0 0.5rem' }}></div>
                    <a href="#contact" className="nav-link btn-primary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.85rem' }}>
                        Hire Me
                    </a>
                </nav>

                {/* Mobile Menu Button */}
                <button 
                    className="mobile-menu-btn" 
                    onClick={toggleMenu}
                    aria-label="Toggle menu"
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Nav */}
            <AnimatePresence>
                {isMenuOpen && (
                    <Motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="mobile-nav glassmorphism"
                        style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-glass)' }}
                    >
                        <nav className="mobile-nav-links" style={{ padding: '2rem' }}>
                            {navLinks.map((link) => (
                                <a 
                                    key={link.name} 
                                    href={link.href} 
                                    className="nav-link"
                                    onClick={() => setIsMenuOpen(false)}
                                    style={{ fontSize: '1.2rem', padding: '1rem' }}
                                >
                                    {link.name}
                                </a>
                            ))}
                            <a 
                                href="#contact" 
                                className="nav-link btn-primary nav-btn"
                                onClick={() => setIsMenuOpen(false)}
                                style={{ width: '100%', marginTop: '1rem' }}
                            >
                                Contact Me
                            </a>
                        </nav>
                    </Motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;
