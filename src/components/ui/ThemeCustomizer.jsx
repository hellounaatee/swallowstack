import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Check, RotateCcw, X } from 'lucide-react';

const themePresets = [
    { name: 'Ocean', primary: '#339aff', accent: '#ff27c6' },
    { name: 'Forest', primary: '#10b981', accent: '#3b82f6' },
    { name: 'Sunset', primary: '#f59e0b', accent: '#ef4444' },
    { name: 'Lavender', primary: '#8b5cf6', accent: '#ec4899' },
    { name: 'Mint', primary: '#14b8a6', accent: '#a855f7' },
    { name: 'Rose', primary: '#f43f5e', accent: '#fb923c' },
];

const ThemeCustomizer = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedPreset, setSelectedPreset] = useState('Ocean');
    const [customColors, setCustomColors] = useState({
        primary: '#339aff',
        accent: '#ff27c6',
    });

    // Helper to generate palette
    const generatePalette = (hex) => {
        // Convert hex to HSL
        let c = hex.substring(1);
        if (c.length === 3) c = c.split('').map(i => i + i).join('');
        const r = parseInt(c.substring(0, 2), 16) / 255;
        const g = parseInt(c.substring(2, 4), 16) / 255;
        const b = parseInt(c.substring(4, 6), 16) / 255;

        const max = Math.max(r, g, b), min = Math.min(r, g, b);
        let h, s, l = (max + min) / 2;

        if (max === min) {
            h = s = 0;
        } else {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            switch (max) {
                case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                case g: h = (b - r) / d + 2; break;
                case b: h = (r - g) / d + 4; break;
            }
            h /= 6;
        }

        // Generate shades
        // We want the base color to be close to 500
        const shades = {
            50: [h, s, 0.98],
            100: [h, s, 0.95],
            200: [h, s, 0.90],
            300: [h, s, 0.82],
            400: [h, s, 0.64],
            500: [h, s, l], // Base
            600: [h, s, l * 0.85],
            700: [h, s, l * 0.7],
            800: [h, s, l * 0.55],
            900: [h, s, l * 0.4],
            950: [h, s, l * 0.25],
        };

        const hslToRgbStr = (h, s, l) => {
            let r, g, b;
            if (s === 0) {
                r = g = b = l;
            } else {
                const hue2rgb = (p, q, t) => {
                    if (t < 0) t += 1;
                    if (t > 1) t -= 1;
                    if (t < 1 / 6) return p + (q - p) * 6 * t;
                    if (t < 1 / 2) return q;
                    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
                    return p;
                };
                const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
                const p = 2 * l - q;
                r = hue2rgb(p, q, h + 1 / 3);
                g = hue2rgb(p, q, h);
                b = hue2rgb(p, q, h - 1 / 3);
            }
            const toRgb = x => Math.round(x * 255);
            return `${toRgb(r)} ${toRgb(g)} ${toRgb(b)}`;
        };

        const palette = {};
        for (const [shade, [h, s, lValue]] of Object.entries(shades)) {
            // Ensure lightness is within bounds
            const finalL = Math.max(0, Math.min(1, lValue));
            palette[shade] = hslToRgbStr(h, s, finalL);
        }
        return palette;
    };

    const applyTheme = (primary, accent) => {
        const primaryPalette = generatePalette(primary);
        const accentPalette = generatePalette(accent);

        // Apply primary colors
        Object.entries(primaryPalette).forEach(([shade, value]) => {
            document.documentElement.style.setProperty(`--primary-${shade}`, value);
        });

        // Apply accent colors
        Object.entries(accentPalette).forEach(([shade, value]) => {
            document.documentElement.style.setProperty(`--accent-${shade}`, value);
        });

        setCustomColors({ primary, accent });
    };

    const selectPreset = (preset) => {
        setSelectedPreset(preset.name);
        applyTheme(preset.primary, preset.accent);
    };

    const resetTheme = () => {
        const defaultPreset = themePresets[0];
        setSelectedPreset(defaultPreset.name);
        applyTheme(defaultPreset.primary, defaultPreset.accent);
    };

    return (
        <>
            {/* Toggle Button */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(true)}
                className="fixed bottom-8 left-8 z-40 w-12 h-12 rounded-full bg-white dark:bg-dark-800 text-primary-500 shadow-lg border border-dark-200 dark:border-dark-700 flex items-center justify-center hover:shadow-xl transition-shadow"
                aria-label="Customize theme"
            >
                <Palette size={20} />
            </motion.button>

            {/* Customizer Panel */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 z-[250] bg-dark-950/50 backdrop-blur-sm"
                        />

                        {/* Panel */}
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                            className="fixed right-0 top-0 bottom-0 z-[251] w-80 bg-white dark:bg-dark-800 shadow-2xl p-6 overflow-y-auto"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-3">
                                    <Palette size={24} className="text-primary-500" />
                                    <h2 className="font-display font-bold text-lg text-dark-900 dark:text-white">
                                        Theme
                                    </h2>
                                </div>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-2 hover:bg-dark-100 dark:hover:bg-dark-700 rounded-lg transition-colors"
                                >
                                    <X size={20} className="text-dark-500" />
                                </button>
                            </div>

                            {/* Presets */}
                            <div className="mb-8">
                                <h3 className="text-sm font-medium text-dark-700 dark:text-dark-300 mb-4">
                                    Color Presets
                                </h3>
                                <div className="grid grid-cols-2 gap-3">
                                    {themePresets.map((preset) => (
                                        <button
                                            key={preset.name}
                                            onClick={() => selectPreset(preset)}
                                            className={`p-3 rounded-xl border-2 transition-all duration-300 ${selectedPreset === preset.name
                                                ? 'border-primary-500'
                                                : 'border-dark-200 dark:border-dark-700 hover:border-primary-300'
                                                }`}
                                        >
                                            <div className="flex items-center gap-2 mb-2">
                                                <div
                                                    className="w-6 h-6 rounded-full"
                                                    style={{ backgroundColor: preset.primary }}
                                                />
                                                <div
                                                    className="w-6 h-6 rounded-full"
                                                    style={{ backgroundColor: preset.accent }}
                                                />
                                                {selectedPreset === preset.name && (
                                                    <Check size={16} className="text-primary-500 ml-auto" />
                                                )}
                                            </div>
                                            <p className="text-xs font-medium text-dark-700 dark:text-dark-300 text-left">
                                                {preset.name}
                                            </p>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Custom Colors */}
                            <div className="mb-8">
                                <h3 className="text-sm font-medium text-dark-700 dark:text-dark-300 mb-4">
                                    Custom Colors
                                </h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-xs text-dark-500 mb-2">Primary Color</label>
                                        <div className="flex items-center gap-3">
                                            <input
                                                type="color"
                                                value={customColors.primary}
                                                onChange={(e) => {
                                                    setCustomColors(prev => ({ ...prev, primary: e.target.value }));
                                                    applyTheme(e.target.value, customColors.accent);
                                                    setSelectedPreset('Custom');
                                                }}
                                                className="w-12 h-12 rounded-lg cursor-pointer border-0"
                                            />
                                            <input
                                                type="text"
                                                value={customColors.primary}
                                                onChange={(e) => {
                                                    setCustomColors(prev => ({ ...prev, primary: e.target.value }));
                                                    applyTheme(e.target.value, customColors.accent);
                                                    setSelectedPreset('Custom');
                                                }}
                                                className="flex-1 px-3 py-2 bg-dark-100 dark:bg-dark-700 rounded-lg text-sm font-mono"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs text-dark-500 mb-2">Accent Color</label>
                                        <div className="flex items-center gap-3">
                                            <input
                                                type="color"
                                                value={customColors.accent}
                                                onChange={(e) => {
                                                    setCustomColors(prev => ({ ...prev, accent: e.target.value }));
                                                    applyTheme(customColors.primary, e.target.value);
                                                    setSelectedPreset('Custom');
                                                }}
                                                className="w-12 h-12 rounded-lg cursor-pointer border-0"
                                            />
                                            <input
                                                type="text"
                                                value={customColors.accent}
                                                onChange={(e) => {
                                                    setCustomColors(prev => ({ ...prev, accent: e.target.value }));
                                                    applyTheme(customColors.primary, e.target.value);
                                                    setSelectedPreset('Custom');
                                                }}
                                                className="flex-1 px-3 py-2 bg-dark-100 dark:bg-dark-700 rounded-lg text-sm font-mono"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Preview */}
                            <div className="mb-8">
                                <h3 className="text-sm font-medium text-dark-700 dark:text-dark-300 mb-4">
                                    Preview
                                </h3>
                                <div className="p-4 rounded-xl bg-dark-100 dark:bg-dark-700">
                                    <div
                                        className="h-20 rounded-lg mb-3"
                                        style={{
                                            background: `linear-gradient(135deg, ${customColors.primary}, ${customColors.accent})`
                                        }}
                                    />
                                    <div className="flex gap-2">
                                        <button
                                            className="flex-1 py-2 rounded-lg text-white text-sm font-medium"
                                            style={{ backgroundColor: customColors.primary }}
                                        >
                                            Primary
                                        </button>
                                        <button
                                            className="flex-1 py-2 rounded-lg text-white text-sm font-medium"
                                            style={{ backgroundColor: customColors.accent }}
                                        >
                                            Accent
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Reset */}
                            <button
                                onClick={resetTheme}
                                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-dark-200 dark:border-dark-700 text-dark-600 dark:text-dark-400 hover:border-primary-500 hover:text-primary-500 transition-colors"
                            >
                                <RotateCcw size={16} />
                                Reset to Default
                            </button>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

export default ThemeCustomizer;
