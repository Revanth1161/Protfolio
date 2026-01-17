import React, { useState } from 'react';
import SectionWrapper from '../components/ui/SectionWrapper';
import GlassCard from '../components/ui/GlassCard';
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const response = await fetch("https://formsubmit.co/ajax/revanthp167@gmail.com", {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setIsSuccess(true);
                setFormData({ name: '', email: '', message: '' });
                setTimeout(() => setIsSuccess(false), 5000);
            } else {
                alert("Something went wrong. Please try again.");
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            alert("Error submitting form. Please check your connection.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <SectionWrapper id="contact">
            <h2 className="text-4xl font-bold mb-12 text-center">Get In <span className="text-cyan-400">Touch</span></h2>

            <div className="grid md:grid-cols-2 gap-12">
                {/* Contact Info */}
                <div className="space-y-6">
                    <h3 className="text-2xl font-bold mb-6">Let's Talk</h3>
                    <p className="text-gray-400 mb-8">
                        I'm currently open to new opportunities and collaborations.
                        Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>

                    <div className="space-y-4">
                        <GlassCard className="!p-4 flex items-center gap-4" hoverEffect={true}>
                            <div className="p-3 bg-cyan-500/20 rounded-full text-cyan-400">
                                <Mail size={20} />
                            </div>
                            <div>
                                <h4 className="font-bold text-sm text-gray-400">Email</h4>
                                <p className="text-white">revanthp167@gmail.com</p>
                            </div>
                        </GlassCard>

                        <GlassCard className="!p-4 flex items-center gap-4" hoverEffect={true}>
                            <div className="p-3 bg-purple-500/20 rounded-full text-purple-400">
                                <Phone size={20} />
                            </div>
                            <div>
                                <h4 className="font-bold text-sm text-gray-400">Phone</h4>
                                <p className="text-white">+91 9972296371</p>
                            </div>
                        </GlassCard>

                        <GlassCard className="!p-4 flex items-center gap-4" hoverEffect={true}>
                            <div className="p-3 bg-pink-500/20 rounded-full text-pink-400">
                                <MapPin size={20} />
                            </div>
                            <div>
                                <h4 className="font-bold text-sm text-gray-400">Location</h4>
                                <p className="text-white">Kolar, Karnataka</p>
                            </div>
                        </GlassCard>
                    </div>
                </div>

                {/* Contact Form */}
                <GlassCard>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all text-white placeholder-gray-500"
                                placeholder="Your Name"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all text-white placeholder-gray-500"
                                placeholder="your@email.com"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                            <textarea
                                rows="4"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all text-white placeholder-gray-500 resize-none"
                                placeholder="Your message..."
                            ></textarea>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            disabled={isSubmitting}
                            className={`w-full py-4 rounded-lg font-bold text-white shadow-lg flex items-center justify-center gap-2 transition-all ${isSuccess
                                    ? 'bg-green-500 shadow-green-500/20'
                                    : 'bg-gradient-to-r from-cyan-500 to-blue-600 shadow-cyan-500/20'
                                } ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            {isSubmitting ? (
                                <>Sending... <Loader2 size={18} className="animate-spin" /></>
                            ) : isSuccess ? (
                                <>Message Sent! <CheckCircle size={18} /></>
                            ) : (
                                <>Send Message <Send size={18} /></>
                            )}
                        </motion.button>
                    </form>
                </GlassCard>
            </div>
        </SectionWrapper>
    );
};

export default Contact;
