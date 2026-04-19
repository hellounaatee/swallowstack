import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQItem = ({ question, answer, isOpen, onClick }) => {
    return (
        <motion.div
            initial={false}
            className="border border-dark-200 dark:border-dark-700 rounded-xl overflow-hidden"
        >
            <button
                onClick={onClick}
                className="w-full flex items-center justify-between p-5 text-left bg-white dark:bg-dark-800 hover:bg-dark-50 dark:hover:bg-dark-700/50 transition-colors"
            >
                <span className="font-semibold text-dark-900 dark:text-white pr-4">{question}</span>
                <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex-shrink-0"
                >
                    <ChevronDown size={20} className="text-dark-500" />
                </motion.div>
            </button>

            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                    >
                        <div className="px-5 pb-5 text-dark-600 dark:text-dark-400 leading-relaxed bg-white dark:bg-dark-800">
                            {answer}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

const FAQ = ({ items, title = "Frequently Asked Questions" }) => {
    const [openIndex, setOpenIndex] = useState(null);

    return (
        <div className="space-y-4">
            {title && (
                <h3 className="heading-md mb-6 text-center text-dark-900 dark:text-white">
                    {title}
                </h3>
            )}
            {items.map((item, index) => (
                <FAQItem
                    key={index}
                    question={item.question}
                    answer={item.answer}
                    isOpen={openIndex === index}
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                />
            ))}
        </div>
    );
};

export default FAQ;
