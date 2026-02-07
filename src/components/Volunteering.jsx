import React from 'react';
import { volunteering } from '../data/projects';
import { motion } from 'framer-motion';

const Volunteering = () => {
    return (
        <section id="volunteering" className="section">
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Volunteering
                </motion.h2>

                <div style={{ marginTop: '40px' }}>
                    {volunteering.map((vol, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            style={{
                                padding: '20px',
                                borderLeft: '4px solid var(--accent-orange)',
                                backgroundColor: 'var(--primary-bg)',
                                marginBottom: '20px',
                                boxShadow: 'var(--shadow-sm)'
                            }}
                        >
                            <h3 style={{ fontSize: '1.2rem', marginBottom: '5px' }}>{vol.role}</h3>
                            <h4 style={{ fontSize: '1rem', color: 'var(--text-light)', marginBottom: '10px' }}>{vol.organization} | {vol.date}</h4>
                            <ul style={{ paddingLeft: '20px', margin: 0 }}>
                                {vol.description.map((desc, idx) => (
                                    <li key={idx} style={{ marginBottom: '5px', color: 'var(--text-secondary)' }}>{desc}</li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Volunteering;
