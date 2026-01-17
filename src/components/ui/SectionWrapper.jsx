import React from 'react';
import { motion } from 'framer-motion';

const SectionWrapper = ({ children, id, className = '' }) => {
    return (
        <section id={id} className={`min-h-screen flex flex-col justify-center py-20 px-4 md:px-10 relative overflow-hidden ${className}`}>
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="max-w-7xl mx-auto w-full z-10"
            >
                {children}
            </motion.div>
        </section>
    );
};

export default SectionWrapper;
