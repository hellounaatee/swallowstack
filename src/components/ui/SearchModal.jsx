import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight, FileText, Users, Briefcase, Mail, Home } from 'lucide-react';

const SearchModal = ({ isOpen, onClose }) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const inputRef = useRef(null);
    const navigate = useNavigate();

    // Searchable content
    const searchableContent = [
        { title: 'Home', path: '/', icon: Home, category: 'Pages', keywords: ['home', 'main', 'start'] },
        { title: 'About Us', path: '/about', icon: Users, category: 'Pages', keywords: ['about', 'company', 'team', 'mission', 'vision'] },
        { title: 'Services', path: '/services', icon: Briefcase, category: 'Pages', keywords: ['services', 'solutions', 'offerings'] },
        { title: 'Careers', path: '/careers', icon: FileText, category: 'Pages', keywords: ['careers', 'jobs', 'hiring', 'internship', 'work'] },
        { title: 'Contact', path: '/contact', icon: Mail, category: 'Pages', keywords: ['contact', 'reach', 'email', 'phone'] },
        { title: 'Custom Software Development', path: '/services#custom-software', icon: Briefcase, category: 'Services', keywords: ['software', 'development', 'custom', 'app'] },
        { title: 'AI & Machine Learning', path: '/services#ai-ml', icon: Briefcase, category: 'Services', keywords: ['ai', 'ml', 'machine learning', 'artificial intelligence'] },
        { title: 'Web Development', path: '/services#web-dev', icon: Briefcase, category: 'Services', keywords: ['web', 'react', 'angular', 'frontend', 'backend'] },
        { title: 'Product Engineering', path: '/services#product', icon: Briefcase, category: 'Services', keywords: ['product', 'mvp', 'startup', 'engineering'] },
        { title: 'Tech Consulting', path: '/services#consulting', icon: Briefcase, category: 'Services', keywords: ['consulting', 'strategy', 'architecture'] },
    ];

    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    useEffect(() => {
        if (!query.trim()) {
            setResults([]);
            return;
        }

        const searchQuery = query.toLowerCase();
        const filtered = searchableContent.filter(item =>
            item.title.toLowerCase().includes(searchQuery) ||
            item.keywords.some(k => k.includes(searchQuery)) ||
            item.category.toLowerCase().includes(searchQuery)
        );
        setResults(filtered);
    }, [query]);

    const handleSelect = (path) => {
        navigate(path);
        onClose();
        setQuery('');
    };

    // Handle keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'hidden';
        }

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        };
    }, [isOpen, onClose]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[300] flex items-start justify-center pt-[15vh] px-4 bg-dark-950/80 backdrop-blur-sm"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.95, opacity: 0, y: -20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.95, opacity: 0, y: -20 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-2xl bg-white dark:bg-dark-800 rounded-2xl shadow-2xl overflow-hidden"
                    >
                        {/* Search Input */}
                        <div className="flex items-center gap-4 p-4 border-b border-dark-200 dark:border-dark-700">
                            <Search size={24} className="text-dark-400" />
                            <input
                                ref={inputRef}
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Search pages, services..."
                                className="flex-1 bg-transparent text-lg text-dark-900 dark:text-white placeholder:text-dark-400 focus:outline-none"
                            />
                            <kbd className="hidden sm:inline-flex px-2 py-1 text-xs font-medium text-dark-500 bg-dark-100 dark:bg-dark-700 rounded">
                                ESC
                            </kbd>
                            <button onClick={onClose} className="p-1 text-dark-400 hover:text-dark-600 dark:hover:text-dark-200">
                                <X size={20} />
                            </button>
                        </div>

                        {/* Results */}
                        <div className="max-h-[60vh] overflow-y-auto">
                            {query && results.length === 0 && (
                                <div className="p-8 text-center text-dark-500">
                                    <p>No results found for "{query}"</p>
                                </div>
                            )}

                            {results.length > 0 && (
                                <div className="p-2">
                                    {results.map((result, index) => (
                                        <motion.button
                                            key={result.path}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.05 }}
                                            onClick={() => handleSelect(result.path)}
                                            className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-dark-100 dark:hover:bg-dark-700 transition-colors group text-left"
                                        >
                                            <div className="w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center">
                                                <result.icon size={20} className="text-primary-500" />
                                            </div>
                                            <div className="flex-1">
                                                <p className="font-medium text-dark-900 dark:text-white">{result.title}</p>
                                                <p className="text-sm text-dark-500">{result.category}</p>
                                            </div>
                                            <ArrowRight size={18} className="text-dark-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </motion.button>
                                    ))}
                                </div>
                            )}

                            {!query && (
                                <div className="p-4">
                                    <p className="text-sm text-dark-500 mb-4">Quick Links</p>
                                    <div className="grid grid-cols-2 gap-2">
                                        {searchableContent.slice(0, 6).map((item) => (
                                            <button
                                                key={item.path}
                                                onClick={() => handleSelect(item.path)}
                                                className="flex items-center gap-3 p-3 rounded-xl hover:bg-dark-100 dark:hover:bg-dark-700 transition-colors text-left"
                                            >
                                                <item.icon size={18} className="text-primary-500" />
                                                <span className="text-dark-700 dark:text-dark-300">{item.title}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="flex items-center justify-between p-4 border-t border-dark-200 dark:border-dark-700 bg-dark-50 dark:bg-dark-900">
                            <div className="flex items-center gap-4 text-xs text-dark-500">
                                <span className="flex items-center gap-1">
                                    <kbd className="px-1.5 py-0.5 bg-dark-200 dark:bg-dark-700 rounded">↑</kbd>
                                    <kbd className="px-1.5 py-0.5 bg-dark-200 dark:bg-dark-700 rounded">↓</kbd>
                                    to navigate
                                </span>
                                <span className="flex items-center gap-1">
                                    <kbd className="px-1.5 py-0.5 bg-dark-200 dark:bg-dark-700 rounded">↵</kbd>
                                    to select
                                </span>
                            </div>
                            <span className="text-xs text-dark-400">Powered by SwallowStack</span>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default SearchModal;
