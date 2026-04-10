import React from 'react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <p>&copy; {new Date().getFullYear()} Jerico. Built with React and Framer Motion.</p>
            </div>
        </footer>
    );
};

export default Footer;
