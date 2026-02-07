import React from 'react';
import { expertise, education } from '../data/projects';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="section">
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '50px' }}>

                    {/* Education & Overview */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2>About Me</h2>
                        <p style={{ fontSize: '1.1rem', marginBottom: '30px' }}>
                            I am a passionate Mechanical Engineer dedicated to solving complex problems through innovative design.
                            My journey combines rigorous academic training with hands-on experience in robotics, avionics, and product development.
                        </p>

                        <h3>Education</h3>
                        {education.map((edu, i) => (
                            <div key={i} className="card" style={{ marginTop: '15px', borderLeft: '4px solid var(--brand-primary)' }}>
                                <h4 style={{ fontSize: '1.1rem' }}>{edu.degree}</h4>
                                <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{edu.school}</p>
                                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-light)' }}>{edu.location}</p>
                            </div>
                        ))}
                    </motion.div>

                    {/* Skills Grid */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <h3>Areas of Expertise</h3>
                        <div style={{ display: 'grid', gap: '20px', marginTop: '20px' }}>

                            {/* Hard Skills */}
                            <div>
                                <h4 style={{ fontSize: '1rem', color: 'var(--brand-primary)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>Technical Skills</h4>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                                    {expertise.hard.map((skill, i) => (
                                        <span key={i} style={{
                                            background: 'var(--secondary-bg)',
                                            padding: '8px 16px',
                                            borderRadius: '4px',
                                            fontSize: '0.9rem',
                                            fontWeight: '500',
                                            border: '1px solid var(--border-color)',
                                            color: 'var(--text-primary)'
                                        }}>
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Soft Skills */}
                            <div>
                                <h4 style={{ fontSize: '1rem', color: 'var(--brand-accent)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>Professional Skills</h4>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                                    {expertise.soft.map((skill, i) => (
                                        <span key={i} style={{
                                            background: 'var(--secondary-bg)',
                                            padding: '8px 16px',
                                            borderRadius: '4px',
                                            fontSize: '0.9rem',
                                            fontWeight: '500',
                                            border: '1px solid var(--border-color)',
                                            color: 'var(--text-primary)'
                                        }}>
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
