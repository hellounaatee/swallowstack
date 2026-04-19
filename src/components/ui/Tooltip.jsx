import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Tooltip = ({ children, content, position = 'top' }) => {
    const [isVisible, setIsVisible] = useState(false);

    const positions = {
        top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
        bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
        left: 'right-full top-1/2 -translate-y-1/2 mr-2',
        right: 'left-full top-1/2 -translate-y-1/2 ml-2',
    };

    const animations = {
        top: { initial: { opacity: 0, y: 5 }, animate: { opacity: 1, y: 0 } },
        bottom: { initial: { opacity: 0, y: -5 }, animate: { opacity: 1, y: 0 } },
        left: { initial: { opacity: 0, x: 5 }, animate: { opacity: 1, x: 0 } },
        right: { initial: { opacity: 0, x: -5 }, animate: { opacity: 1, x: 0 } },
    };

    return (
        <div
            className="relative inline-flex"
            onMouseEnter={() => setIsVisible(true)}
            onMouseLeave={() => setIsVisible(false)}
        >
            {children}

            <AnimatePresence>
                {isVisible && content && (
                    <motion.div
                        initial={animations[position].initial}
                        animate={animations[position].animate}
                        exit={animations[position].initial}
                        transition={{ duration: 0.15 }}
                        className={`absolute ${positions[position]} z-50 px-3 py-2 text-sm font-medium text-white bg-dark-900 dark:bg-dark-700 rounded-lg shadow-lg whitespace-nowrap pointer-events-none`}
                    >
                        {content}
                        {/* Arrow */}
                        <div className={`absolute w-2 h-2 bg-dark-900 dark:bg-dark-700 rotate-45 ${position === 'top' ? 'top-full -translate-y-1 left-1/2 -translate-x-1/2' :
                                position === 'bottom' ? 'bottom-full translate-y-1 left-1/2 -translate-x-1/2' :
                                    position === 'left' ? 'left-full -translate-x-1 top-1/2 -translate-y-1/2' :
                                        'right-full translate-x-1 top-1/2 -translate-y-1/2'
                            }`} />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Tooltip;
