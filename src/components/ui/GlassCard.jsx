import React from 'react';
import { motion } from 'framer-motion';

const GlassCard = ({ children, className = '', hoverEffect = false }) => {
    return (
        <motion.div
            className={`backdrop-blur-md bg-white/10 border border-white/20 rounded-xl shadow-lg p-6 ${className}`}
            whileHover={hoverEffect ? { scale: 1.02, backgroundColor: 'rgba(255, 255, 255, 0.15)' } : {}}
            transition={{ duration: 0.3 }}
        >
            {children}
        </motion.div>
    );
};

export default GlassCard;
