import React from 'react';
import SectionWrapper from '../components/ui/SectionWrapper';
import GlassCard from '../components/ui/GlassCard';
import { Github, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const projects = [
    {
        title: "AI-Driven Threat Hunting System",
        description: "Advanced security system using machine learning for anomaly detection and threat intelligence.",
        tags: ["Python", "Scikit-learn", "Anomaly Detection", "Cybersecurity"],
        links: { demo: "#", github: "#" }
    },
    {
        title: "Lung Cancer Prediction",
        description: "Deep learning model for early detection of lung cancer using medical imaging data.",
        tags: ["Python", "TensorFlow", "CNN", "Medical AI"],
        links: { demo: "#", github: "#" }
    },
    {
        title: "E-Commerce Website",
        description: "Full-stack online shopping platform with secure payments and real-time inventory.",
        tags: ["Django", "Python", "PostgreSQL", "Stripe"],
        links: { demo: "#", github: "#" }
    },
    {
        title: "Payroll Management System",
        description: "Automated payroll processing system with employee management and tax calculations.",
        tags: [".NET", "C#", "SQL Server", "FinTech"],
        links: { demo: "#", github: "#" }
    }
];

const Projects = () => {
    return (
        <SectionWrapper id="projects">
            <h2 className="text-4xl font-bold mb-12 text-center">Featured <span className="text-cyan-400">Projects</span></h2>

            <div className="grid md:grid-cols-2 gap-8">
                {projects.map((project, index) => (
                    <GlassCard key={index} className="group relative overflow-hidden" hoverEffect={true}>
                        <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                            <a href={project.links.github} className="p-2 bg-black/50 rounded-full hover:bg-cyan-500 transition-colors">
                                <Github size={20} />
                            </a>
                            <a href={project.links.demo} className="p-2 bg-black/50 rounded-full hover:bg-cyan-500 transition-colors">
                                <ExternalLink size={20} />
                            </a>
                        </div>

                        <h3 className="text-2xl font-bold mb-3 group-hover:text-cyan-400 transition-colors">{project.title}</h3>
                        <p className="text-gray-400 mb-6">{project.description}</p>

                        <div className="flex flex-wrap gap-2 mt-auto">
                            {project.tags.map((tag, idx) => (
                                <span key={idx} className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </GlassCard>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default Projects;
