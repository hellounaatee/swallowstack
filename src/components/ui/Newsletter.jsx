import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle } from 'lucide-react';
import { useToast } from './Toast';

const Newsletter = ({ variant = 'inline' }) => {
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const toast = useToast();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            toast.error('Please enter a valid email address');
            return;
        }

        setIsSubmitting(true);
        await new Promise(resolve => setTimeout(resolve, 1000));

        setIsSubmitting(false);
        setIsSubmitted(true);
        toast.success('Successfully subscribed!');
        setEmail('');

        setTimeout(() => setIsSubmitted(false), 3000);
    };

    if (variant === 'card') {
        return (
            <div className="card p-8 text-center">
                <h3 className="font-display font-semibold text-xl mb-2 text-dark-900 dark:text-white">
                    Stay Updated
                </h3>
                <p className="text-dark-600 dark:text-dark-400 mb-6 text-sm">
                    Get the latest insights on AI, technology, and innovation.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        className="input-field w-full"
                    />
                    <motion.button
                        type="submit"
                        disabled={isSubmitting || isSubmitted}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="btn-primary w-full"
                    >
                        <span className="flex items-center justify-center gap-2">
                            {isSubmitted ? (
                                <>
                                    <CheckCircle size={18} />
                                    Subscribed!
                                </>
                            ) : isSubmitting ? (
                                'Subscribing...'
                            ) : (
                                <>
                                    Subscribe
                                    <Send size={18} />
                                </>
                            )}
                        </span>
                    </motion.button>
                </form>
            </div>
        );
    }

    // Inline variant
    return (
        <form onSubmit={handleSubmit} className="flex gap-3 max-w-md">
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="input-field flex-1"
            />
            <motion.button
                type="submit"
                disabled={isSubmitting || isSubmitted}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary px-6"
            >
                {isSubmitted ? <CheckCircle size={18} /> : <Send size={18} />}
            </motion.button>
        </form>
    );
};

export default Newsletter;
