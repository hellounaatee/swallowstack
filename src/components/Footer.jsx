import { Link } from 'react-router-dom';
import { Mail, Phone, Globe, Linkedin, Twitter, Github, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const companyLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  const serviceLinks = [
    { name: 'Custom Software Development', path: '/services' },
    { name: 'AI & Machine Learning', path: '/services' },
    { name: 'Full-Stack Web Development', path: '/services' },
    { name: 'Product Engineering', path: '/services' },
    { name: 'Tech Consulting', path: '/services' },
    { name: 'Training & Skill Development', path: '/services' },
  ];

  return (
    <footer className="bg-white border-t border-slate-200" id="footer">
      {/* Careers Section */}
      <div className="bg-slate-900 text-white">
        <div className="container-custom py-16">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-teal-500/20 text-teal-400 text-xs font-semibold uppercase tracking-wider mb-4">
              Careers
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-3">
              Build Your Career with SwallowStack
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              We are always looking for passionate innovators.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* For Interns */}
            <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg bg-teal-500/20 flex items-center justify-center">
                  <span className="text-xl">👨‍🎓</span>
                </div>
                <h3 className="font-display font-semibold text-xl text-white">For Interns</h3>
              </div>
              <ul className="space-y-3 mb-6">
                {[
                  'Student Internship Programs',
                  'Live Industry Projects',
                  'Technical Mentorship',
                  'Placement Support',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-slate-300 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-slate-400 text-sm italic">Start your career with real-world experience.</p>
            </div>

            {/* For Professionals */}
            <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg bg-coral-500/20 flex items-center justify-center">
                  <span className="text-xl">👩‍💻</span>
                </div>
                <h3 className="font-display font-semibold text-xl text-white">For Professionals</h3>
              </div>
              <ul className="space-y-3 mb-6">
                {[
                  'Full-Time Positions',
                  'Remote Opportunities',
                  'Contract Roles',
                  'Leadership Positions',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-slate-300 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-coral-400 mt-1.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-slate-400 text-sm italic">Grow your career with us.</p>
            </div>
          </div>

          <div className="text-center mt-10">
            <p className="text-slate-400 text-sm mb-3">Apply at:</p>
            <a
              href="mailto:careers@swallowstack.com"
              className="inline-flex items-center gap-2 text-teal-400 font-medium hover:text-teal-300 transition-colors text-lg"
              id="footer-careers-email"
            >
              <Mail size={18} />
              careers@swallowstack.com
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-custom py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2.5 mb-5" id="footer-logo">
              <div className="w-10 h-10 rounded-lg bg-coral-500 flex items-center justify-center">
                <span className="text-white font-bold text-lg font-display">S</span>
              </div>
              <span className="font-display font-bold text-xl text-slate-900">
                Swallow<span className="text-coral-500">Stack</span>
              </span>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              Simplifying complexity with intelligent solutions. We design, develop, and deliver intelligent digital
              solutions that help businesses transform, scale, and succeed.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Linkedin, href: 'https://linkedin.com/company/swallowstack', label: 'LinkedIn' },
                { icon: Twitter, href: 'https://twitter.com/swallowstack', label: 'Twitter' },
                { icon: Github, href: 'https://github.com/swallowstack', label: 'GitHub' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-coral-500 hover:text-white transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-display font-semibold text-slate-900 mb-5">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-slate-500 text-sm hover:text-coral-600 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-display font-semibold text-slate-900 mb-5">Services</h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-slate-500 text-sm hover:text-coral-600 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-semibold text-slate-900 mb-5">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:contact@swallowstack.com"
                  className="flex items-start gap-2.5 text-slate-500 text-sm hover:text-coral-600 transition-colors"
                  id="footer-email"
                >
                  <Mail size={15} className="mt-0.5 flex-shrink-0 text-coral-500" />
                  contact@swallowstack.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+91XXXXXXXXXX"
                  className="flex items-start gap-2.5 text-slate-500 text-sm hover:text-coral-600 transition-colors"
                  id="footer-phone"
                >
                  <Phone size={15} className="mt-0.5 flex-shrink-0 text-coral-500" />
                  +91-XXXXXXXXXX
                </a>
              </li>
              <li>
                <a
                  href="https://www.swallowstack.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-slate-500 text-sm hover:text-coral-600 transition-colors"
                  id="footer-website"
                >
                  <Globe size={15} className="mt-0.5 flex-shrink-0 text-coral-500" />
                  www.swallowstack.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-100">
        <div className="container-custom py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-400 text-sm">
            © {currentYear} SwallowStack. All rights reserved.
          </p>
          <p className="text-slate-400 text-sm flex items-center gap-1.5">
            Crafted with <Heart size={13} className="text-teal-500 fill-current" /> by SwallowStack Team
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
