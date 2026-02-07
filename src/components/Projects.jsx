import React, { useState } from 'react';
import { projects } from '../data/projects';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const Projects = () => {
    const [selectedProject, setSelectedProject] = useState(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const nextImage = () => {
        if (selectedProject && selectedProject.images) {
            setCurrentImageIndex((prev) =>
                prev === selectedProject.images.length - 1 ? 0 : prev + 1
            );
        }
    };

    const prevImage = () => {
        if (selectedProject && selectedProject.images) {
            setCurrentImageIndex((prev) =>
                prev === 0 ? selectedProject.images.length - 1 : prev - 1
            );
        }
    };

    const openModal = (project) => {
        setSelectedProject(project);
        setCurrentImageIndex(0);
    };

    const closeModal = () => {
        setSelectedProject(null);
        setCurrentImageIndex(0);
    };

    return (
        <section id="projects" className="section">
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Featured Projects
                </motion.h2>

                <div className="grid grid-2" style={{ marginTop: '40px' }}>
                    {projects.map((project, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="card"
                            style={{
                                padding: 0,
                                overflow: 'hidden',
                                cursor: 'pointer',
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column'
                            }}
                            onClick={() => openModal(project)}
                            whileHover={{ y: -5 }}
                        >
                            <div style={{
                                height: '220px',
                                backgroundColor: 'var(--secondary-bg)',
                                overflow: 'hidden',
                                position: 'relative'
                            }}>
                                {project.images && project.images.length > 0 ? (
                                    <img
                                        src={project.images[0]}
                                        alt={project.title}
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover',
                                            transition: 'transform 0.3s'
                                        }}
                                    />
                                ) : (
                                    <div style={{
                                        width: '100%',
                                        height: '100%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'var(--text-light)'
                                    }}>
                                        No Image
                                    </div>
                                )}
                            </div>

                            <div style={{
                                padding: '24px',
                                flexGrow: 1,
                                display: 'flex',
                                flexDirection: 'column'
                            }}>
                                <h3 style={{
                                    fontSize: '1.35rem',
                                    marginBottom: '12px',
                                    color: 'var(--text-primary)',
                                    fontWeight: '700'
                                }}>
                                    {project.title}
                                </h3>

                                <div style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    gap: '8px',
                                    marginBottom: '14px'
                                }}>
                                    {project.tech.slice(0, 3).map((t, idx) => (
                                        <span key={idx} style={{
                                            fontSize: '0.75rem',
                                            color: 'var(--brand-primary)',
                                            background: 'var(--secondary-bg)',
                                            padding: '4px 10px',
                                            borderRadius: '4px',
                                            border: '1px solid var(--border-color)',
                                            fontWeight: '500'
                                        }}>
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <p style={{
                                    fontSize: '0.95rem',
                                    lineHeight: '1.6',
                                    color: 'var(--text-secondary)'
                                }}>
                                    {project.description.substring(0, 100)}...
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Modal with Carousel */}
                <AnimatePresence>
                    {selectedProject && (
                        <motion.div
                            className="modal-overlay"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={closeModal}
                        >
                            <motion.div
                                className="modal-content"
                                initial={{ y: 50, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: 50, opacity: 0 }}
                                onClick={(e) => e.stopPropagation()}
                            >
                                <button className="close-button" onClick={closeModal}>
                                    <X size={24} />
                                </button>

                                {/* Carousel */}
                                {selectedProject.images && selectedProject.images.length > 0 && (
                                    <div className="carousel-container">
                                        <img
                                            src={selectedProject.images[currentImageIndex]}
                                            alt={`${selectedProject.title} ${currentImageIndex + 1}`}
                                            className="carousel-image"
                                        />

                                        {selectedProject.images.length > 1 && (
                                            <>
                                                <button
                                                    className="carousel-arrow left"
                                                    onClick={prevImage}
                                                >
                                                    <ChevronLeft size={20} />
                                                </button>
                                                <button
                                                    className="carousel-arrow right"
                                                    onClick={nextImage}
                                                >
                                                    <ChevronRight size={20} />
                                                </button>

                                                <div className="carousel-indicators">
                                                    {selectedProject.images.map((_, idx) => (
                                                        <button
                                                            key={idx}
                                                            className={`carousel-indicator ${idx === currentImageIndex ? 'active' : ''}`}
                                                            onClick={() => setCurrentImageIndex(idx)}
                                                        />
                                                    ))}
                                                </div>
                                            </>
                                        )}
                                    </div>
                                )}

                                {/* Project Info */}
                                <h2 style={{
                                    color: 'var(--text-primary)',
                                    marginBottom: '12px',
                                    fontSize: '1.75rem',
                                    fontWeight: '700'
                                }}>
                                    {selectedProject.title}
                                </h2>

                                <p style={{
                                    fontSize: '1rem',
                                    lineHeight: '1.7',
                                    color: 'var(--text-secondary)',
                                    marginBottom: '20px'
                                }}>
                                    {selectedProject.description}
                                </p>

                                <div style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    gap: '10px'
                                }}>
                                    {selectedProject.tech.map((t, idx) => (
                                        <span key={idx} style={{
                                            fontSize: '0.875rem',
                                            color: 'var(--brand-primary)',
                                            background: 'var(--secondary-bg)',
                                            padding: '6px 14px',
                                            borderRadius: '6px',
                                            border: '1px solid var(--border-color)',
                                            fontWeight: '600'
                                        }}>
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

export default Projects;
