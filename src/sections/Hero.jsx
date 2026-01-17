import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import profileImg from '../assets/profile.jpg';

const Hero = () => {
    return (
        <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
            {/* Background Elements */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/30 rounded-full blur-[100px] animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px] animate-pulse delay-1000"></div>

            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center z-10">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="inline-block px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6"
                    >
                        <span className="text-cyan-400 font-medium tracking-wide">Available for work</span>
                    </motion.div>

                    <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                        Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Digital</span> <br />
                        Experiences
                    </h1>

                    <p className="text-gray-400 text-lg md:text-xl mb-8 max-w-lg leading-relaxed">
                        I'm an <span className="text-cyan-400">AI & ML Developer</span> and <span className="text-purple-400">Web Developer</span> crafting intelligent, modern, and performant digital solutions.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <motion.a
                            href="#projects"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full font-semibold text-white shadow-lg shadow-cyan-500/20 flex items-center gap-2"
                        >
                            View Projects <ArrowRight size={20} />
                        </motion.a>

                        <motion.a
                            href="#contact"
                            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-white/5 border border-white/10 rounded-full font-semibold text-white hover:bg-white/10 transition-colors flex items-center gap-2"
                        >
                            Contact Me
                        </motion.a>
                    </div>
                </motion.div>

                {/* Visual Content */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative order-first md:order-last"
                >
                    <div className="relative w-full h-[300px] md:h-[500px] flex items-center justify-center">
                        {/* Floating Cards */}
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                            className="absolute top-10 right-10 z-20"
                        >
                            <GlassCard className="w-48 !p-4">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                </div>
                                <div className="space-y-2">
                                    <div className="h-2 w-3/4 bg-white/20 rounded"></div>
                                    <div className="h-2 w-1/2 bg-white/20 rounded"></div>
                                </div>
                            </GlassCard>
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 20, 0] }}
                            transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 1 }}
                            className="absolute bottom-20 left-0 z-30"
                        >
                            <GlassCard className="w-56 !p-4 flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-xl font-bold">
                                    AI
                                </div>
                                <div>
                                    <h4 className="font-bold">Developer</h4>
                                    <p className="text-xs text-gray-400">ML & Web</p>
                                </div>
                            </GlassCard>
                        </motion.div>

                        {/* Main Abstract Shape */}
                        <div className="w-80 h-80 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-full border border-white/10 backdrop-blur-sm absolute z-0"></div>

                        {/* Profile Image */}
                        <div className="w-72 h-72 rounded-full overflow-hidden border-4 border-white/10 relative z-10 shadow-2xl shadow-purple-500/20">
                            <img
                                src={profileImg}
                                alt="Profile"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
