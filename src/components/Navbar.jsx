import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, GraduationCap, MessageCircle } from 'lucide-react';

const navLinks = [
  { name: 'Course', path: '/learning' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'Tutor', path: '/services' },
  { name: 'Admission', path: '/contact' },
  { name: 'About', path: '/about' }
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => setIsOpen(false), [location]);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white border-b border-slate-200 shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <nav className="container-custom flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group" id="nav-logo">
          <div className="w-9 h-9 rounded-lg bg-coral-500 flex items-center justify-center shadow">
            <span className="text-white font-bold text-lg font-display">S</span>
          </div>
          <span className="font-display font-bold text-xl text-slate-900">
            Swallow<span className="text-coral-500">Stack</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              id={`nav-link-${link.name.toLowerCase()}`}
              className={`text-sm font-medium transition-colors duration-200 ${
                location.pathname === link.path
                  ? 'text-coral-600'
                  : 'text-slate-600 hover:text-coral-600'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link to="/contact" className="hidden md:block" id="nav-cta">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-2 text-sm font-semibold text-slate-800 bg-white border-[1.5px] border-slate-300 rounded-full hover:border-coral-500 hover:text-coral-600 transition-all duration-300"
            >
              Contact
            </motion.button>
          </Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg bg-slate-100 text-slate-600"
            aria-label="Toggle menu"
            id="nav-mobile-toggle"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-white border-t border-slate-100"
          >
            <div className="container-custom py-5 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`py-2.5 px-3 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === link.path
                      ? 'bg-coral-50 text-coral-600'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-coral-600'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="grid grid-cols-2 gap-3 mt-4">
                <Link to="/learning">
                  <button className="px-4 py-2.5 text-sm font-semibold text-teal-600 bg-teal-50 rounded-xl w-full flex items-center justify-center gap-2">
                    <GraduationCap size={16} />
                    Learning
                  </button>
                </Link>
                <Link to="/contact">
                  <button className="btn-primary w-full text-sm py-2.5 flex items-center justify-center gap-2">
                    <MessageCircle size={16} />
                    Get in Touch
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
