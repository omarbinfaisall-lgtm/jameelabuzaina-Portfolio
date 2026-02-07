import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

const Navbar = ({ theme, toggleTheme }) => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', url: '#about' },
        { name: 'Experience', url: '#experience' },
        { name: 'Projects', url: '#projects' },
        { name: 'Contact', url: '#contact' },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '70px',
                padding: '0 50px',
                backgroundColor: scrolled ? 'var(--primary-bg)' : 'transparent',
                backdropFilter: scrolled ? 'blur(10px)' : 'none',
                boxShadow: scrolled ? 'var(--shadow-sm)' : 'none',
                zIndex: 100,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                transition: 'all 0.3s ease',
            }}
        >
            <div className="logo" style={{ color: 'var(--brand-primary)', fontWeight: '800', fontSize: '24px', letterSpacing: '-1px' }}>
                <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>JAZ.</a>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
                <ul style={{ display: 'flex', listStyle: 'none', gap: '30px', margin: 0, padding: 0 }}>
                    {navLinks.map((link, i) => (
                        <motion.li
                            key={i}
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 * i, duration: 0.5 }}
                        >
                            <a href={link.url} style={{
                                fontSize: '15px',
                                fontWeight: '500',
                                color: 'var(--text-primary)',
                                textDecoration: 'none'
                            }}>
                                {link.name}
                            </a>
                        </motion.li>
                    ))}
                </ul>

                {/* Theme Toggle */}
                <button
                    onClick={toggleTheme}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        color: 'var(--text-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                    aria-label="Toggle Theme"
                >
                    {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                </button>
            </div>
        </motion.nav>
    );
};

export default Navbar;
