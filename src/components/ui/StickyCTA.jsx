import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';

const StickyCTA = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [isDismissed, setIsDismissed] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show after scrolling past hero section (approx 600px)
            setIsVisible(window.scrollY > 600);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    if (isDismissed) return null;

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-gradient-to-r from-dark-900/95 to-dark-800/95 backdrop-blur-lg border-t border-dark-700/50 md:hidden"
                >
                    <div className="flex items-center justify-between gap-4">
                        <div className="flex-1">
                            <p className="text-white font-semibold text-sm">Ready to get started?</p>
                            <p className="text-dark-400 text-xs">Let's build something amazing</p>
                        </div>

                        <Link to="/contact">
                            <motion.button
                                whileTap={{ scale: 0.95 }}
                                className="px-4 py-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white text-sm font-semibold rounded-lg flex items-center gap-2 shadow-lg"
                            >
                                Start
                                <ArrowRight size={16} />
                            </motion.button>
                        </Link>

                        <button
                            onClick={() => setIsDismissed(true)}
                            className="p-2 text-dark-500 hover:text-white transition-colors"
                        >
                            <X size={18} />
                        </button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default StickyCTA;
