import React from 'react';
import { intro } from '../data/projects';
import { motion } from 'framer-motion';

const Contact = () => {
    return (
        <section id="contact" className="section" style={{
            minHeight: '60vh',
            textAlign: 'center',
            marginBottom: '50px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center'
        }}>
            {/* Removed "04. What's Next?" as requested */}

            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                style={{ fontSize: 'clamp(40px, 5vw, 60px)', marginBottom: '20px', color: 'var(--text-primary)' }}
            >
                Get In Touch
            </motion.h2>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                style={{ maxWidth: '500px', margin: '0 auto 50px auto', color: 'var(--text-secondary)' }}
            >
                Although I'm not currently looking for any new opportunities, my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </motion.p>

            <motion.a
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                href={`mailto:${intro.email}`}
                className="button"
                style={{ padding: '1.25rem 1.75rem', fontSize: '18px' }}
            >
                Say Hello
            </motion.a>
        </section>
    );
};

export default Contact;
