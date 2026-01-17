import React from 'react';
import SectionWrapper from '../components/ui/SectionWrapper';
import GlassCard from '../components/ui/GlassCard';
import { Code, Palette, Globe } from 'lucide-react';
import profileImg from '../assets/profile.jpg';

const About = () => {
    return (
        <SectionWrapper id="about">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="relative">
                    <div className="aspect-square rounded-2xl overflow-hidden border-2 border-white/10 relative z-10 group">
                        <div className="absolute inset-0 bg-cyan-500/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <img
                            src={profileImg}
                            alt="Profile"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                    <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-cyan-500/30 rounded-2xl -z-0"></div>
                </div>

                <div>
                    <h2 className="text-4xl font-bold mb-6">About <span className="text-cyan-400">Me</span></h2>
                    <p className="text-gray-300 mb-6 leading-relaxed">
                        I design and build intelligent systems powered by data and algorithms. As an AI & ML developer, I focus on creating models that learn, adapt, and scale — turning data into decisions.
                    </p>
                    <p className="text-gray-300 mb-6 leading-relaxed">
                        With a strong passion for automation, optimization, and innovation, I work on machine learning pipelines, deep learning architectures, and real-time AI applications that push technology forward.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                        <GlassCard className="!p-4 flex items-center gap-3" hoverEffect={true}>
                            <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
                                <Code size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold">Clean Code</h4>
                                <p className="text-xs text-gray-400">Maintainable & Scalable</p>
                            </div>
                        </GlassCard>

                        <GlassCard className="!p-4 flex items-center gap-3" hoverEffect={true}>
                            <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400">
                                <Palette size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold">Modern Design</h4>
                                <p className="text-xs text-gray-400">Pixel Perfect UI</p>
                            </div>
                        </GlassCard>

                        <GlassCard className="!p-4 flex items-center gap-3" hoverEffect={true}>
                            <div className="p-2 bg-green-500/20 rounded-lg text-green-400">
                                <Globe size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold">Web Performance</h4>
                                <p className="text-xs text-gray-400">Fast & Optimized</p>
                            </div>
                        </GlassCard>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default About;
