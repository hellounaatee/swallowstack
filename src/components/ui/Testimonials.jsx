import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials = ({ testimonials, autoPlay = true, interval = 5000 }) => {
    const [current, setCurrent] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (!autoPlay || isPaused) return;

        const timer = setInterval(() => {
            setCurrent(prev => (prev + 1) % testimonials.length);
        }, interval);

        return () => clearInterval(timer);
    }, [autoPlay, isPaused, interval, testimonials.length]);

    const next = () => setCurrent(prev => (prev + 1) % testimonials.length);
    const prev = () => setCurrent(prev => (prev - 1 + testimonials.length) % testimonials.length);

    return (
        <div
            className="relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            <div className="overflow-hidden">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={current}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.5 }}
                        className="text-center px-8 md:px-16"
                    >
                        {/* Quote Icon */}
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center mx-auto mb-6">
                            <Quote size={24} className="text-primary-500" />
                        </div>

                        {/* Quote Text */}
                        <blockquote className="text-xl md:text-2xl font-medium text-dark-800 dark:text-dark-200 leading-relaxed mb-8 italic">
                            "{testimonials[current].quote}"
                        </blockquote>

                        {/* Author */}
                        <div className="flex items-center justify-center gap-4">
                            {testimonials[current].avatar && (
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold">
                                    {testimonials[current].name.charAt(0)}
                                </div>
                            )}
                            <div className="text-left">
                                <p className="font-semibold text-dark-900 dark:text-white">
                                    {testimonials[current].name}
                                </p>
                                <p className="text-sm text-dark-500">
                                    {testimonials[current].role} at {testimonials[current].company}
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
                <button
                    onClick={prev}
                    className="p-2 rounded-full bg-dark-100 dark:bg-dark-800 hover:bg-primary-500 hover:text-white transition-all duration-300"
                >
                    <ChevronLeft size={20} />
                </button>

                {/* Dots */}
                <div className="flex gap-2">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrent(index)}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${index === current
                                    ? 'w-8 bg-gradient-to-r from-primary-500 to-accent-500'
                                    : 'bg-dark-300 dark:bg-dark-600 hover:bg-primary-400'
                                }`}
                        />
                    ))}
                </div>

                <button
                    onClick={next}
                    className="p-2 rounded-full bg-dark-100 dark:bg-dark-800 hover:bg-primary-500 hover:text-white transition-all duration-300"
                >
                    <ChevronRight size={20} />
                </button>
            </div>
        </div>
    );
};

export default Testimonials;
