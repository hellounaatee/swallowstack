import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Minimize2 } from 'lucide-react';

const LiveChat = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([
        { id: 1, type: 'bot', text: 'Hi! 👋 Welcome to SwallowStack. How can I help you today?' }
    ]);

    const quickReplies = [
        'Tell me about your services',
        'I need a quote',
        'Talk to a human',
        'Schedule a call'
    ];

    const handleSend = () => {
        if (!message.trim()) return;

        // Add user message
        setMessages(prev => [...prev, { id: Date.now(), type: 'user', text: message }]);
        setMessage('');

        // Simulate bot response
        setTimeout(() => {
            setMessages(prev => [...prev, {
                id: Date.now(),
                type: 'bot',
                text: "Thanks for your message! Our team typically responds within a few hours. In the meantime, feel free to check out our services or FAQ section."
            }]);
        }, 1000);
    };

    const handleQuickReply = (text) => {
        setMessages(prev => [...prev, { id: Date.now(), type: 'user', text }]);

        setTimeout(() => {
            setMessages(prev => [...prev, {
                id: Date.now(),
                type: 'bot',
                text: text.includes('services')
                    ? "We offer Custom Software Development, AI & ML Solutions, Web Development, and more! Visit our Services page for details."
                    : text.includes('quote')
                        ? "I'd be happy to help with a quote! Please fill out our contact form with your project details, and our team will get back to you within 24 hours."
                        : text.includes('human')
                            ? "Of course! You can reach our team at hello@swallowstack.com or call us at +1 (234) 567-890."
                            : "Great! You can schedule a call through our contact page. We typically respond within 24 hours to confirm the meeting."
            }]);
        }, 1000);
    };

    return (
        <>
            {/* Chat Button */}
            <AnimatePresence>
                {!isOpen && (
                    <motion.button
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setIsOpen(true)}
                        className="fixed bottom-24 right-8 z-40 w-14 h-14 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg shadow-primary-500/30 flex items-center justify-center hover:shadow-xl hover:shadow-primary-500/40 transition-shadow"
                    >
                        <MessageCircle size={24} />
                        {/* Notification dot */}
                        <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse" />
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 100, scale: 0.9 }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            height: isMinimized ? 60 : 500
                        }}
                        exit={{ opacity: 0, y: 100, scale: 0.9 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="fixed bottom-8 right-8 z-50 w-[380px] max-w-[calc(100vw-2rem)] bg-white dark:bg-dark-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-primary-500 to-accent-500 text-white">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                                    <MessageCircle size={20} />
                                </div>
                                <div>
                                    <h3 className="font-semibold">SwallowStack</h3>
                                    <p className="text-xs opacity-90">Typically replies instantly</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => setIsMinimized(!isMinimized)}
                                    className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                                >
                                    <Minimize2 size={18} />
                                </button>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                        </div>

                        {/* Messages */}
                        {!isMinimized && (
                            <>
                                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                                    {messages.map((msg) => (
                                        <motion.div
                                            key={msg.id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                                        >
                                            <div className={`max-w-[80%] px-4 py-3 rounded-2xl ${msg.type === 'user'
                                                    ? 'bg-primary-500 text-white rounded-br-sm'
                                                    : 'bg-dark-100 dark:bg-dark-700 text-dark-900 dark:text-white rounded-bl-sm'
                                                }`}>
                                                <p className="text-sm">{msg.text}</p>
                                            </div>
                                        </motion.div>
                                    ))}

                                    {/* Quick Replies */}
                                    {messages.length === 1 && (
                                        <div className="flex flex-wrap gap-2">
                                            {quickReplies.map((reply) => (
                                                <button
                                                    key={reply}
                                                    onClick={() => handleQuickReply(reply)}
                                                    className="px-3 py-2 text-xs font-medium border border-primary-500 text-primary-500 rounded-full hover:bg-primary-500 hover:text-white transition-colors"
                                                >
                                                    {reply}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Input */}
                                <div className="p-4 border-t border-dark-200 dark:border-dark-700">
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="text"
                                            value={message}
                                            onChange={(e) => setMessage(e.target.value)}
                                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                            placeholder="Type a message..."
                                            className="flex-1 px-4 py-3 bg-dark-100 dark:bg-dark-700 rounded-xl text-dark-900 dark:text-white placeholder:text-dark-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                                        />
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={handleSend}
                                            className="p-3 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-colors"
                                        >
                                            <Send size={18} />
                                        </motion.button>
                                    </div>
                                </div>
                            </>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default LiveChat;
