import { createContext, useContext, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WifiOff, Wifi } from 'lucide-react';

const OfflineContext = createContext(false);

export const useOffline = () => useContext(OfflineContext);

export const OfflineProvider = ({ children }) => {
    const [isOffline, setIsOffline] = useState(!navigator.onLine);
    const [showBanner, setShowBanner] = useState(false);

    useEffect(() => {
        const handleOnline = () => {
            setIsOffline(false);
            setShowBanner(true);
            setTimeout(() => setShowBanner(false), 3000);
        };

        const handleOffline = () => {
            setIsOffline(true);
            setShowBanner(true);
        };

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    return (
        <OfflineContext.Provider value={isOffline}>
            {children}

            <AnimatePresence>
                {showBanner && (
                    <motion.div
                        initial={{ y: -100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -100, opacity: 0 }}
                        className={`fixed top-20 left-1/2 -translate-x-1/2 z-[150] px-6 py-3 rounded-full shadow-lg flex items-center gap-3 ${isOffline
                                ? 'bg-red-500 text-white'
                                : 'bg-emerald-500 text-white'
                            }`}
                    >
                        {isOffline ? (
                            <>
                                <WifiOff size={18} />
                                <span className="font-medium">You're offline</span>
                            </>
                        ) : (
                            <>
                                <Wifi size={18} />
                                <span className="font-medium">Back online!</span>
                            </>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </OfflineContext.Provider>
    );
};

export default OfflineProvider;
