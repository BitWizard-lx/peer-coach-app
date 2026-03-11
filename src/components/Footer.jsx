import React from 'react';

const Footer = () => {
    return (
        <footer className="glass-panel border-t border-white/10 mt-auto py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
                <p className="text-gray-400 text-sm">
                    &copy; {new Date().getFullYear()} Peer Feedback and Communication Skill Coach. All rights reserved.
                </p>
                <div className="mt-2 flex space-x-4 text-sm text-gray-500">
                    <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
                    <a href="#" className="hover:text-primary transition-colors">Contact</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
