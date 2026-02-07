import React from 'react';
import { experience } from '../data/projects';
import { motion } from 'framer-motion';

const Experience = () => {
    return (
        <section id="experience" className="section">
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Professional Experience
                </motion.h2>

                <div style={{ position: 'relative', borderLeft: '3px solid var(--border-color)', paddingLeft: '30px', marginTop: '40px' }}>
                    {experience.map((job, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            style={{ marginBottom: '40px', position: 'relative' }}
                        >
                            {/* Dot on timeline */}
                            <div style={{
                                position: 'absolute',
                                left: '-39px',
                                top: '5px',
                                width: '16px',
                                height: '16px',
                                borderRadius: '50%',
                                backgroundColor: 'var(--accent-blue)',
                                border: '3px solid var(--primary-bg)',
                                boxShadow: '0 0 0 1px var(--border-color)'
                            }}></div>

                            <div className="card" style={{ padding: '20px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: '10px' }}>
                                    <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)' }}>{job.role}</h3>
                                    <span style={{ fontSize: '0.9rem', color: 'var(--text-light)', fontWeight: '600' }}>{job.date}</span>
                                </div>
                                <h4 style={{ fontSize: '1rem', color: 'var(--accent-blue-dark)', marginBottom: '15px' }}>{job.company} | {job.location}</h4>
                                <ul style={{ listStyle: 'none', padding: 0 }}>
                                    {job.description.map((desc, idx) => (
                                        <li key={idx} style={{
                                            position: 'relative',
                                            paddingLeft: '20px',
                                            marginBottom: '8px',
                                            fontSize: '0.95rem',
                                            color: 'var(--text-secondary)'
                                        }}>
                                            <span style={{ position: 'absolute', left: 0, top: '8px', width: '6px', height: '6px', backgroundColor: 'var(--accent-blue)', borderRadius: '50%' }}></span>
                                            {desc}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section >
    );
};

export default Experience;
