import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-black/40 backdrop-blur-md border-t border-white/10 py-8 text-center">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex justify-center space-x-6 mb-6">
                    <a href="https://github.com/Revanth1161" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors"><Github size={24} /></a>
                    <a href="https://www.linkedin.com/in/revanth-p-41456628a" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors"><Linkedin size={24} /></a>
                    <a href="https://x.com/Revanthaaradhya" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                    </a>
                    <a href="mailto:revanthp167@gmail.com" className="text-gray-400 hover:text-cyan-400 transition-colors"><Mail size={24} /></a>
                </div>
                <p className="text-gray-500 text-sm">
                    © {new Date().getFullYear()} Portfolio. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
