import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Gift } from 'lucide-react';
import Newsletter from './Newsletter';

const ExitIntent = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [hasShown, setHasShown] = useState(false);

    useEffect(() => {
        // Check if already shown this session
        if (sessionStorage.getItem('exitIntentShown')) {
            setHasShown(true);
            return;
        }

        const handleMouseLeave = (e) => {
            if (e.clientY < 10 && !hasShown) {
                setIsVisible(true);
                setHasShown(true);
                sessionStorage.setItem('exitIntentShown', 'true');
            }
        };

        document.addEventListener('mouseleave', handleMouseLeave);
        return () => document.removeEventListener('mouseleave', handleMouseLeave);
    }, [hasShown]);

    const handleClose = () => {
        setIsVisible(false);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-dark-950/80 backdrop-blur-sm"
                    onClick={handleClose}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative max-w-md w-full bg-white dark:bg-dark-800 rounded-2xl shadow-2xl overflow-hidden"
                    >
                        {/* Close Button */}
                        <button
                            onClick={handleClose}
                            className="absolute top-4 right-4 p-2 rounded-full hover:bg-dark-100 dark:hover:bg-dark-700 transition-colors z-10"
                        >
                            <X size={20} className="text-dark-500" />
                        </button>

                        {/* Header Gradient */}
                        <div className="h-2 bg-gradient-to-r from-primary-500 via-accent-500 to-primary-400" />

                        <div className="p-8 text-center">
                            {/* Icon */}
                            <motion.div
                                animate={{ rotate: [0, 10, -10, 0] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mx-auto mb-6 shadow-lg"
                            >
                                <Gift size={32} className="text-white" />
                            </motion.div>

                            <h3 className="font-display font-bold text-2xl mb-3 text-dark-900 dark:text-white">
                                Wait! Don't Leave Yet
                            </h3>
                            <p className="text-dark-600 dark:text-dark-400 mb-6">
                                Get exclusive insights on AI, tech trends, and software innovation delivered to your inbox.
                            </p>

                            <Newsletter variant="inline" />

                            <button
                                onClick={handleClose}
                                className="mt-4 text-dark-500 text-sm hover:text-dark-700 dark:hover:text-dark-300 transition-colors"
                            >
                                No thanks, I'll pass
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default ExitIntent;
