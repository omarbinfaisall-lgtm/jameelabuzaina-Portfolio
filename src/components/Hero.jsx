import React from 'react';
import { motion } from 'framer-motion';
import { intro } from '../data/projects';

const Hero = () => {
    return (
        <section id="hero" style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            backgroundColor: 'var(--primary-bg)',
            paddingTop: '80px'
        }}>
            <div className="container" style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap-reverse',
                gap: '60px'
            }}>

                <div style={{ flex: '1 1 500px' }}>
                    {/* Professional Label */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        style={{
                            color: 'var(--brand-primary)',
                            fontWeight: '700',
                            marginBottom: '12px',
                            fontSize: '0.875rem',
                            fontFamily: 'var(--font-sans)',
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase'
                        }}
                    >
                        Mechanical Engineer
                    </motion.p>

                    {/* Name */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        style={{
                            fontSize: 'clamp(42px, 7vw, 72px)',
                            fontWeight: '800',
                            color: 'var(--text-primary)',
                            margin: 0,
                            lineHeight: 1.1,
                            letterSpacing: '-0.02em',
                            marginBottom: '16px'
                        }}
                    >
                        {intro.name}
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        style={{
                            fontSize: 'clamp(18px, 3vw, 24px)',
                            fontWeight: '500',
                            color: 'var(--text-secondary)',
                            marginTop: 0,
                            marginBottom: '24px',
                            lineHeight: 1.4
                        }}
                    >
                        {intro.title}
                    </motion.h2>

                    {/* Bio */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        style={{
                            maxWidth: '600px',
                            fontSize: '16px',
                            color: 'var(--text-secondary)',
                            marginBottom: '40px',
                            lineHeight: 1.7
                        }}
                    >
                        {intro.bio}
                    </motion.p>

                    {/* CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        style={{ display: 'flex', gap: '20px' }}
                    >
                        <a href="#projects" className="button">View Projects</a>
                    </motion.div>
                </div>

                {/* Rectangular Image with Soft Corners */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    style={{ flex: '0 1 auto', position: 'relative' }}
                >
                    <div style={{
                        position: 'relative',
                        width: '380px',
                        height: '480px',
                        margin: '0 auto'
                    }}>
                        {/* Main Image */}
                        <div style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            borderRadius: '8px',
                            overflow: 'hidden',
                            zIndex: 2,
                            boxShadow: 'var(--shadow-lg)',
                            border: '1px solid var(--border-color)'
                        }}>
                            <img
                                src={intro.image}
                                alt="Jameel Abu Zaina"
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    display: 'block'
                                }}
                            />
                        </div>

                        {/* Accent Border */}
                        <div style={{
                            position: 'absolute',
                            top: '16px',
                            left: '16px',
                            width: '100%',
                            height: '100%',
                            border: '3px solid var(--brand-primary)',
                            borderRadius: '8px',
                            zIndex: 1
                        }}></div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default Hero;
