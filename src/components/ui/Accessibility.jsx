import { motion, useReducedMotion } from 'framer-motion';
import { createContext, useContext, useEffect, useState } from 'react';
import { Minus, Plus, Eye, Moon } from 'lucide-react';

const AccessibilityContext = createContext(null);

export const useAccessibility = () => useContext(AccessibilityContext);

export const AccessibilityProvider = ({ children }) => {
    const [fontSize, setFontSize] = useState(100);
    const [highContrast, setHighContrast] = useState(false);
    const prefersReducedMotion = useReducedMotion();

    useEffect(() => {
        document.documentElement.style.fontSize = `${fontSize}%`;
    }, [fontSize]);

    useEffect(() => {
        if (highContrast) {
            document.documentElement.classList.add('high-contrast');
        } else {
            document.documentElement.classList.remove('high-contrast');
        }
    }, [highContrast]);

    const increaseFontSize = () => setFontSize(prev => Math.min(prev + 10, 150));
    const decreaseFontSize = () => setFontSize(prev => Math.max(prev - 10, 80));
    const resetFontSize = () => setFontSize(100);
    const toggleHighContrast = () => setHighContrast(prev => !prev);

    const value = {
        fontSize,
        highContrast,
        prefersReducedMotion,
        increaseFontSize,
        decreaseFontSize,
        resetFontSize,
        toggleHighContrast,
    };

    return (
        <AccessibilityContext.Provider value={value}>
            {children}
        </AccessibilityContext.Provider>
    );
};

// Accessibility Controls Widget
export const AccessibilityControls = ({ className = '' }) => {
    const { fontSize, increaseFontSize, decreaseFontSize, highContrast, toggleHighContrast } = useAccessibility();

    return (
        <div className={`flex items-center gap-2 ${className}`}>
            {/* Font Size Controls */}
            <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-dark-100 dark:bg-dark-800">
                <button
                    onClick={decreaseFontSize}
                    className="p-1 rounded hover:bg-dark-200 dark:hover:bg-dark-700 transition-colors"
                    aria-label="Decrease font size"
                >
                    <Minus size={14} />
                </button>
                <span className="text-xs font-medium w-10 text-center">{fontSize}%</span>
                <button
                    onClick={increaseFontSize}
                    className="p-1 rounded hover:bg-dark-200 dark:hover:bg-dark-700 transition-colors"
                    aria-label="Increase font size"
                >
                    <Plus size={14} />
                </button>
            </div>

            {/* High Contrast Toggle */}
            <button
                onClick={toggleHighContrast}
                className={`p-2 rounded-lg transition-colors ${highContrast
                        ? 'bg-primary-500 text-white'
                        : 'bg-dark-100 dark:bg-dark-800 hover:bg-dark-200 dark:hover:bg-dark-700'
                    }`}
                aria-label={highContrast ? 'Disable high contrast' : 'Enable high contrast'}
            >
                <Eye size={16} />
            </button>
        </div>
    );
};

export default AccessibilityProvider;
