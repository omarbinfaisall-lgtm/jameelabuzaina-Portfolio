import React from 'react';
import { awards, certificates } from '../data/projects';
import { motion } from 'framer-motion';

export const Awards = () => {
    return (
        <section id="awards" className="section">
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Honors & Awards
                </motion.h2>

                <div className="grid grid-2" style={{ marginTop: '40px' }}>
                    {awards.map((award, i) => (
                        <motion.div
                            key={i}
                            className="card"
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                                <h3 style={{ fontSize: '1.1rem', margin: 0 }}>{award.title}</h3>
                                <span style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontWeight: '600' }}>{award.date}</span>
                            </div>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', marginBottom: '10px', fontWeight: '500' }}>{award.issuer}</p>
                            <p style={{ fontSize: '0.95rem' }}>{award.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export const Certificates = () => {
    return (
        <section id="certificates" className="section" style={{ backgroundColor: 'var(--secondary-bg)' }}>
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Certifications
                </motion.h2>

                <ul style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '15px',
                    marginTop: '30px',
                    listStyle: 'none',
                    padding: 0
                }}>
                    {certificates.map((cert, i) => (
                        <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05 }}
                            style={{
                                backgroundColor: 'var(--primary-bg)',
                                padding: '15px 20px',
                                borderLeft: '4px solid var(--accent-blue-dark)',
                                borderRadius: '0 4px 4px 0',
                                boxShadow: 'var(--shadow-sm)',
                                fontSize: '0.95rem',
                                color: 'var(--text-primary)'
                            }}
                        >
                            {cert}
                        </motion.li>
                    ))}
                </ul>
            </div>
        </section>
    );
};
