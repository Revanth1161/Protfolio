import React from 'react';
import SectionWrapper from '../components/ui/SectionWrapper';
import GlassCard from '../components/ui/GlassCard';
import { Briefcase, Calendar } from 'lucide-react';

const experiences = [
    {
        role: "Masters in Computer Applications (MCA)",
        company: "University",
        period: "Recently Completed",
        description: "Specialized in advanced computing, software architecture, and data science. Completed capstone projects in AI and Web Development."
    },
    {
        role: "Python AI/ML Intern",
        company: "Tech Internship",
        period: "1 Month",
        description: "Gained hands-on experience in building AI/ML models using Python. Worked on data preprocessing, model training, and evaluation."
    }
];

const Experience = () => {
    return (
        <SectionWrapper id="experience">
            <h2 className="text-4xl font-bold mb-12 text-center">Experience & <span className="text-cyan-400">Education</span></h2>

            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-cyan-400 before:to-transparent">
                {experiences.map((exp, index) => (
                    <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">

                        {/* Icon */}
                        <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-black/40 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                            <Briefcase size={18} className="text-cyan-400" />
                        </div>

                        {/* Card */}
                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4">
                            <GlassCard className="!p-6" hoverEffect={true}>
                                <div className="flex items-center justify-between mb-2">
                                    <h3 className="font-bold text-lg">{exp.role}</h3>
                                    <div className="flex items-center text-xs text-gray-400">
                                        <Calendar size={14} className="mr-1" />
                                        {exp.period}
                                    </div>
                                </div>
                                <div className="text-cyan-400 text-sm mb-3">{exp.company}</div>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {exp.description}
                                </p>
                            </GlassCard>
                        </div>
                    </div>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default Experience;
