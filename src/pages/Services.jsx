import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Code2, Brain, Globe, Package, Lightbulb, GraduationCap,
  CheckCircle, ArrowRight
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const services = [
  {
    id: 'custom-software',
    icon: Code2,
    title: 'Custom Software Development',
    tagline: 'Tailor-made software aligned with your business goals.',
    items: [
      'Web & Mobile Application Development',
      'Enterprise Systems',
      'CRM & ERP Solutions',
      'SaaS Platforms',
      'Cloud-Native Applications',
    ],
    note: 'We ensure high performance, security, and scalability in every solution.',
  },
  {
    id: 'ai-ml',
    icon: Brain,
    title: 'AI & Machine Learning Solutions',
    tagline: 'Transform your data into actionable intelligence.',
    items: [
      'Predictive Analytics',
      'Intelligent Automation',
      'Recommendation Systems',
      'Computer Vision',
      'Natural Language Processing',
    ],
    note: 'Our AI-powered systems help you make smarter business decisions.',
  },
  {
    id: 'web-dev',
    icon: Globe,
    title: 'Full-Stack Web Development',
    tagline: 'Responsive and high-performing web applications.',
    items: [
      'Frontend: Angular, React, HTML5, CSS3, JavaScript',
      'Backend: Java (Spring Boot), Python (Django, Flask)',
      'Integration: REST APIs, GraphQL, WebSockets',
    ],
    note: 'We ensure seamless user experience and robust system architecture.',
  },
  {
    id: 'product',
    icon: Package,
    title: 'Product Engineering',
    tagline: 'From idea to market-ready product — we handle it all.',
    items: [
      'Startup MVP Development',
      'Product Architecture Design',
      'Feature Development',
      'Performance Optimization',
      'Continuous Integration & Deployment',
    ],
    note: 'We help startups and enterprises bring ideas to life faster.',
  },
  {
    id: 'consulting',
    icon: Lightbulb,
    title: 'Tech Consulting & System Integration',
    tagline: 'We guide organizations through their digital transformation journey.',
    items: [
      'Technology Roadmap Planning',
      'Architecture Reviews',
      'System Modernization',
      'Cloud Migration',
      'API Integration',
    ],
    note: 'We help you build strong, scalable digital foundations.',
  },
  {
    id: 'training',
    icon: GraduationCap,
    title: 'Training & Skill Development',
    tagline: 'We believe in empowering talent.',
    items: [
      'Corporate Technical Training',
      'Internship Programs',
      'Live Project Mentoring',
      'Career-Oriented Courses',
      'Industry Certification Support',
    ],
    note: 'We prepare professionals for real-world challenges.',
  },
];

const products = [
  'Business Process Automation Tools',
  'Learning Management Systems',
  'Data Analytics Platforms',
  'Custom SaaS Applications',
  'Smart Monitoring Systems',
];

const itServices = [
  'Software Development',
  'IT Consulting',
  'Cloud Solutions',
  'DevOps Implementation',
  'Application Maintenance',
  'Technical Support',
];

const Services = () => {
  return (
    <div className="pt-20">
      {/* ─── Hero ─── */}
      <section className="section bg-cream-50" id="services-hero">
        <div className="container-custom max-w-4xl mx-auto text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.span
              variants={fadeUp}
              className="inline-block px-4 py-1.5 rounded-full bg-coral-50 text-coral-600 text-sm font-semibold border border-coral-100 mb-6"
            >
              What We Provide
            </motion.span>
            <motion.h1 variants={fadeUp} className="heading-xl text-slate-900 mb-6">
              Comprehensive Technology Solutions
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">
              At SwallowStack, we deliver customized, high-quality, and future-proof solutions for modern
              businesses — across multiple domains.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ─── Services Grid ─── */}
      <section className="section bg-white" id="services-grid">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {services.map((svc, i) => {
              const Icon = svc.icon;
              return (
                <motion.div
                  key={svc.id}
                  id={`service-${svc.id}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="card card-hover flex flex-col"
                >
                  <div className="flex items-start gap-4 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-coral-50 flex items-center justify-center flex-shrink-0">
                      <Icon size={22} className="text-coral-500" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-slate-900 text-lg leading-snug">
                        {svc.title}
                      </h3>
                      <p className="text-slate-500 text-sm mt-1">{svc.tagline}</p>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-5 flex-1">
                    {svc.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-slate-600 text-sm">
                        <CheckCircle size={14} className="text-teal-500 mt-0.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <p className="text-slate-400 text-xs italic border-t border-slate-100 pt-4 mt-auto">
                    {svc.note}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Products & Services ─── */}
      <section className="section bg-cream-50" id="products-services">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-coral-600 font-semibold text-sm uppercase tracking-wider mb-3">Our Offerings</p>
            <h2 className="heading-lg text-slate-900">Products & Services</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Products */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm"
              id="our-products"
            >
              <h3 className="font-display font-bold text-xl text-slate-900 mb-2">Our Products</h3>
              <p className="text-slate-500 text-sm mb-6">
                We develop intelligent, ready-to-use digital products:
              </p>
              <ul className="space-y-3">
                {products.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-slate-700 text-sm">
                    <CheckCircle size={16} className="text-coral-500 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* IT Services */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm"
              id="our-it-services"
            >
              <h3 className="font-display font-bold text-xl text-slate-900 mb-2">Our Services</h3>
              <p className="text-slate-500 text-sm mb-6">
                We offer end-to-end IT services:
              </p>
              <ul className="space-y-3">
                {itServices.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-slate-700 text-sm">
                    <CheckCircle size={16} className="text-teal-500 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-16 bg-white border-t border-slate-100" id="services-cta">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="heading-md text-slate-900 mb-4">Have a Project in Mind?</h2>
            <p className="text-slate-500 mb-8 max-w-md mx-auto">
              Let us help you build the right solution for your business. Reach out and let's start a conversation.
            </p>
            <Link to="/contact" id="services-cta-btn">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary gap-2"
              >
                Contact Us <ArrowRight size={16} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
