import { lazy, Suspense, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

// Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// UI Components
import {
  ScrollProgress,
  BackToTop,
  ToastProvider,
  CookieConsent,
  PageSkeleton,
} from './components/ui';

// Print styles
import './styles/print.css';

// Pages (lazy loaded)
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Learning = lazy(() => import('./pages/Learning'));
const Contact = lazy(() => import('./pages/Contact'));

const pageVariants = {
  initial: { opacity: 0, y: 10 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -10 },
};

const pageTransition = { type: 'tween', ease: 'anticipate', duration: 0.35 };

const AnimatedPage = ({ children }) => (
  <motion.div initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition}>
    {children}
  </motion.div>
);

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<AnimatedPage><Suspense fallback={<PageSkeleton />}><Home /></Suspense></AnimatedPage>} />
        <Route path="/about" element={<AnimatedPage><Suspense fallback={<PageSkeleton />}><About /></Suspense></AnimatedPage>} />
        <Route path="/services" element={<AnimatedPage><Suspense fallback={<PageSkeleton />}><Services /></Suspense></AnimatedPage>} />
        <Route path="/learning" element={<AnimatedPage><Suspense fallback={<PageSkeleton />}><Learning /></Suspense></AnimatedPage>} />
        <Route path="/contact" element={<AnimatedPage><Suspense fallback={<PageSkeleton />}><Contact /></Suspense></AnimatedPage>} />
        {/* Fallback */}
        <Route path="*" element={<AnimatedPage><Suspense fallback={<PageSkeleton />}><Home /></Suspense></AnimatedPage>} />
      </Routes>
    </AnimatePresence>
  );
};

const AppContent = () => (
  <div className="min-h-screen bg-cream-50 text-slate-900">
    <ScrollProgress />
    <Navbar />
    <main id="main-content">
      <AnimatedRoutes />
    </main>
    <Footer />
    <BackToTop />
    <CookieConsent />
  </div>
);

function App() {
  return (
    <ToastProvider>
      <Router>
        <AppContent />
      </Router>
    </ToastProvider>
  );
}

export default App;
