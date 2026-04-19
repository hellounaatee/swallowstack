import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, X, Settings, Check } from 'lucide-react';

const CookieConsent = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const [preferences, setPreferences] = useState({
        necessary: true,
        analytics: false,
        marketing: false,
    });

    useEffect(() => {
        const consent = localStorage.getItem('cookieConsent');
        if (!consent) {
            // Show after a small delay for better UX
            const timer = setTimeout(() => setIsVisible(true), 2000);
            return () => clearTimeout(timer);
        }
    }, []);

    const acceptAll = () => {
        setPreferences({ necessary: true, analytics: true, marketing: true });
        saveConsent({ necessary: true, analytics: true, marketing: true });
    };

    const acceptNecessary = () => {
        saveConsent({ necessary: true, analytics: false, marketing: false });
    };

    const saveConsent = (prefs) => {
        localStorage.setItem('cookieConsent', JSON.stringify(prefs));
        localStorage.setItem('cookieConsentDate', new Date().toISOString());
        setIsVisible(false);
    };

    const togglePreference = (key) => {
        if (key === 'necessary') return; // Necessary cookies can't be disabled
        setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    className="fixed bottom-0 left-0 right-0 z-[250] p-4 md:p-6"
                >
                    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl border border-dark-200 overflow-hidden">
                        {!showSettings ? (
                            // Main Banner
                            <div className="p-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center flex-shrink-0">
                                        <Cookie size={24} className="text-white" />
                                    </div>

                                    <div className="flex-1">
                                        <h3 className="font-display font-semibold text-lg text-dark-900 mb-2">
                                            We Value Your Privacy 🍪
                                        </h3>
                                        <p className="text-dark-600 text-sm mb-4">
                                            We use cookies to enhance your browsing experience, analyze site traffic, and personalize content.
                                            You can customize your preferences or accept all cookies.
                                        </p>

                                        <div className="flex flex-wrap items-center gap-3">
                                            <motion.button
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                                onClick={acceptAll}
                                                className="btn-primary py-2.5 px-5 text-sm"
                                            >
                                                <span>Accept All</span>
                                            </motion.button>

                                            <motion.button
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                                onClick={acceptNecessary}
                                                className="btn-secondary py-2.5 px-5 text-sm"
                                            >
                                                Necessary Only
                                            </motion.button>

                                            <button
                                                onClick={() => setShowSettings(true)}
                                                className="flex items-center gap-2 text-sm text-dark-500 hover:text-primary-500 transition-colors"
                                            >
                                                <Settings size={16} />
                                                Customize
                                            </button>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => setIsVisible(false)}
                                        className="p-2 text-dark-400 hover:text-dark-600 transition-colors"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>
                            </div>
                        ) : (
                            // Settings Panel
                            <div className="p-6">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="font-display font-semibold text-lg text-dark-900">
                                        Cookie Preferences
                                    </h3>
                                    <button
                                        onClick={() => setShowSettings(false)}
                                        className="p-2 text-dark-400 hover:text-dark-600 transition-colors"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>

                                <div className="space-y-4 mb-6">
                                    {[
                                        { key: 'necessary', label: 'Necessary', description: 'Essential for the website to function properly.', locked: true },
                                        { key: 'analytics', label: 'Analytics', description: 'Help us understand how visitors interact with our website.', locked: false },
                                        { key: 'marketing', label: 'Marketing', description: 'Used to deliver personalized advertisements.', locked: false },
                                    ].map((cookie) => (
                                        <div key={cookie.key} className="flex items-center justify-between p-4 rounded-xl bg-dark-50">
                                            <div>
                                                <h4 className="font-medium text-dark-900">{cookie.label}</h4>
                                                <p className="text-sm text-dark-500">{cookie.description}</p>
                                            </div>
                                            <button
                                                onClick={() => togglePreference(cookie.key)}
                                                disabled={cookie.locked}
                                                className={`w-12 h-7 rounded-full transition-colors duration-300 ${preferences[cookie.key]
                                                        ? 'bg-primary-500'
                                                        : 'bg-dark-300'
                                                    } ${cookie.locked ? 'opacity-50 cursor-not-allowed' : ''}`}
                                            >
                                                <motion.div
                                                    animate={{ x: preferences[cookie.key] ? 22 : 2 }}
                                                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                                                    className="w-5 h-5 rounded-full bg-white shadow-md flex items-center justify-center"
                                                >
                                                    {preferences[cookie.key] && <Check size={12} className="text-primary-500" />}
                                                </motion.div>
                                            </button>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex gap-3">
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => saveConsent(preferences)}
                                        className="btn-primary py-2.5 px-5 text-sm flex-1"
                                    >
                                        <span>Save Preferences</span>
                                    </motion.button>
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={acceptAll}
                                        className="btn-secondary py-2.5 px-5 text-sm"
                                    >
                                        Accept All
                                    </motion.button>
                                </div>
                            </div>
                        )}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default CookieConsent;
