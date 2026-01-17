import React from 'react';
import SectionWrapper from '../components/ui/SectionWrapper';
import GlassCard from '../components/ui/GlassCard';
import { motion } from 'framer-motion';

const skillsData = [
    {
        category: "AI & Machine Learning",
        skills: ["Supervised/Unsupervised Learning", "Model Optimization", "Feature Engineering", "Predictive Modeling"]
    },
    {
        category: "Deep Learning",
        skills: ["ANN", "CNN", "RNN/LSTM", "Transformers", "TensorFlow", "PyTorch", "Keras"]
    },
    {
        category: "Data Science",
        skills: ["Python (NumPy, Pandas)", "Data Visualization", "EDA", "Large Datasets"]
    },
    {
        category: "NLP",
        skills: ["Tokenization", "Word Embeddings", "Sentiment Analysis", "BERT/GPT", "Text Classification"]
    },
    {
        category: "Computer Vision",
        skills: ["Object Detection", "OpenCV", "YOLO/ResNet", "Image Augmentation"]
    },
    {
        category: "MLOps & Deployment",
        skills: ["Flask/FastAPI", "Docker", "MLflow", "Streamlit", "Model Monitoring"]
    },
    {
        category: "Cloud & Tools",
        skills: ["Git/GitHub", "Linux", "Jupyter", "AWS/GCP Basics", "VS Code"]
    },
    {
        category: "AI Security",
        skills: ["Anomaly Detection", "Intrusion Detection", "Malware Classification", "Threat Intelligence"]
    },
    {
        category: "Soft Skills",
        skills: ["Problem Solving", "Research", "Communication", "Continuous Learning"]
    }
];

const Skills = () => {
    return (
        <SectionWrapper id="skills">
            <h2 className="text-4xl font-bold mb-12 text-center">My <span className="text-cyan-400">Skills</span></h2>

            <div className="grid md:grid-cols-3 gap-8">
                {skillsData.map((category, index) => (
                    <GlassCard key={index} className="h-full" hoverEffect={true}>
                        <h3 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                            {category.category}
                        </h3>
                        <div className="flex flex-wrap gap-3">
                            {category.skills.map((skill, idx) => (
                                <motion.div
                                    key={idx}
                                    whileHover={{ scale: 1.1 }}
                                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300 hover:bg-white/10 hover:text-white transition-colors cursor-default"
                                >
                                    {skill}
                                </motion.div>
                            ))}
                        </div>
                    </GlassCard>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default Skills;
