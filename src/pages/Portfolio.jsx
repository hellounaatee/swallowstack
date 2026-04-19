import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowRight,
    ExternalLink,
    Filter,
    Sparkles,
    Code2,
    Brain,
    Layers,
    Smartphone
} from 'lucide-react';

// Animation Variants
const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
    }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
};

const staggerItem = {
    hidden: { opacity: 0, y: 16 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5 }
    }
};

const Portfolio = () => {
    const [activeFilter, setActiveFilter] = useState('all');

    const categories = [
        { id: 'all', label: 'All Projects' },
        { id: 'web', label: 'Web Apps' },
        { id: 'mobile', label: 'Mobile' },
        { id: 'ai', label: 'AI/ML' },
        { id: 'enterprise', label: 'Enterprise' },
    ];

    const projects = [
        {
            id: 1,
            slug: 'finflow-analytics',
            title: 'FinFlow Analytics',
            category: 'ai',
            description: 'AI-powered financial analytics platform with predictive insights and automated reporting.',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
            tags: ['Python', 'TensorFlow', 'React', 'AWS'],
            color: 'from-blue-500 to-cyan-500',
            icon: Brain,
            stats: { users: '10K+', accuracy: '96%' },
        },
        {
            id: 2,
            slug: 'healthhub-mobile',
            title: 'HealthHub Mobile',
            category: 'mobile',
            description: 'Cross-platform healthcare app connecting patients with doctors through telemedicine.',
            image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop',
            tags: ['React Native', 'Node.js', 'MongoDB'],
            color: 'from-emerald-500 to-teal-500',
            icon: Smartphone,
            stats: { downloads: '50K+', rating: '4.8' },
        },
        {
            id: 3,
            slug: 'logichain-erp',
            title: 'LogiChain ERP',
            category: 'enterprise',
            description: 'Enterprise resource planning system for supply chain and logistics management.',
            image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop',
            tags: ['Java', 'Spring Boot', 'Angular', 'PostgreSQL'],
            color: 'from-purple-500 to-pink-500',
            icon: Layers,
            stats: { efficiency: '+45%', cost: '-30%' },
        },
        {
            id: 4,
            slug: 'edulearn-platform',
            title: 'EduLearn Platform',
            category: 'web',
            description: 'Interactive e-learning platform with AI-powered personalized learning paths.',
            image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=600&fit=crop',
            tags: ['React', 'Python', 'OpenAI', 'AWS'],
            color: 'from-amber-500 to-orange-500',
            icon: Code2,
            stats: { students: '25K+', courses: '500+' },
        },
        {
            id: 5,
            slug: 'smartretail-ai',
            title: 'SmartRetail AI',
            category: 'ai',
            description: 'Computer vision powered retail analytics for inventory and customer insights.',
            image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
            tags: ['Python', 'PyTorch', 'OpenCV', 'Docker'],
            color: 'from-rose-500 to-red-500',
            icon: Brain,
            stats: { stores: '200+', roi: '3x' },
        },
        {
            id: 6,
            slug: 'teamsync-pro',
            title: 'TeamSync Pro',
            category: 'web',
            description: 'Real-time collaboration platform for remote teams with integrated project management.',
            image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
            tags: ['React', 'Node.js', 'Socket.io', 'Redis'],
            color: 'from-indigo-500 to-purple-500',
            icon: Code2,
            stats: { teams: '5K+', messages: '10M+' },
        },
    ];

    const filteredProjects = activeFilter === 'all'
        ? projects
        : projects.filter(p => p.category === activeFilter);

    return (
        <main className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 bg-hero-gradient">
                <div className="absolute inset-0 bg-grid" />
                <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-primary-500/15 rounded-full blur-3xl animate-blob" />
                <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-accent-500/15 rounded-full blur-3xl animate-blob animation-delay-2000" />

                <div className="container-custom relative">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-3xl mx-auto text-center"
                    >
                        <span className="inline-block px-4 py-1.5 rounded-full bg-primary-500/10 text-primary-600 dark:text-primary-400 text-sm font-medium mb-6">
                            Our Work
                        </span>
                        <h1 className="heading-xl mb-6">
                            Projects That <span className="gradient-text">Inspire</span>
                        </h1>
                        <p className="text-xl text-dark-600 dark:text-dark-400 leading-relaxed">
                            Explore our portfolio of successful projects across industries. From startups to enterprises,
                            we've delivered solutions that drive real results.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Filter & Projects */}
            <section className="section bg-white dark:bg-dark-950">
                <div className="container-custom">
                    {/* Filters */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="flex flex-wrap items-center justify-center gap-3 mb-12"
                    >
                        <Filter size={18} className="text-dark-500" />
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveFilter(cat.id)}
                                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeFilter === cat.id
                                    ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg'
                                    : 'bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-400 hover:bg-dark-200 dark:hover:bg-dark-700'
                                    }`}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </motion.div>

                    {/* Projects Grid */}
                    <motion.div
                        layout
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        <AnimatePresence mode="popLayout">
                            {filteredProjects.map((project) => (
                                <motion.div
                                    key={project.id}
                                    layout
                                    variants={staggerItem}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    whileHover={{ y: -8 }}
                                    className="group"
                                >
                                    <Link to={`/portfolio/${project.slug}`} className="block h-full">
                                        <div className="card card-hover overflow-hidden h-full flex flex-col">
                                            {/* Image */}
                                            <div className="relative -mx-6 -mt-6 mb-6 overflow-hidden">
                                                <div className="aspect-video">
                                                    <img
                                                        src={project.image}
                                                        alt={project.title}
                                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                                    />
                                                </div>
                                                {/* Overlay */}
                                                <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                                {/* Icon Badge */}
                                                <div className={`absolute top-4 left-4 w-10 h-10 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center shadow-lg`}>
                                                    <project.icon size={20} className="text-white" />
                                                </div>

                                                {/* View Button */}
                                                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-4 py-2 bg-white rounded-lg text-dark-900 text-sm font-medium flex items-center gap-2">
                                                    View Project
                                                    <ExternalLink size={14} />
                                                </div>
                                            </div>

                                            {/* Content */}
                                            <div className="flex-1 flex flex-col">
                                                <h3 className="font-display font-semibold text-xl mb-2 text-dark-900 dark:text-white group-hover:text-primary-500 transition-colors">
                                                    {project.title}
                                                </h3>
                                                <p className="text-dark-600 dark:text-dark-400 text-sm mb-4 flex-1">
                                                    {project.description}
                                                </p>

                                                {/* Tags */}
                                                <div className="flex flex-wrap gap-2 mb-4">
                                                    {project.tags.map((tag) => (
                                                        <span
                                                            key={tag}
                                                            className="px-2 py-1 text-xs font-medium bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-400 rounded-md"
                                                        >
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>

                                                {/* Stats */}
                                                <div className="flex items-center gap-4 pt-4 border-t border-dark-100 dark:border-dark-800">
                                                    {Object.entries(project.stats).map(([key, value]) => (
                                                        <div key={key} className="text-center">
                                                            <p className="font-bold text-primary-500">{value}</p>
                                                            <p className="text-xs text-dark-500 capitalize">{key}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section bg-gradient-to-br from-primary-600 via-primary-700 to-accent-700 relative overflow-hidden animate-cta-gradient">
                <div className="absolute inset-0 bg-grid opacity-10" />
                <div className="container-custom relative text-center">
                    <motion.div
                        variants={fadeInUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center mx-auto mb-6 border border-white/20">
                            <Sparkles size={32} className="text-white" />
                        </div>
                        <h2 className="heading-lg text-white mb-4">
                            Ready to start your project?
                        </h2>
                        <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
                            Let's discuss how we can bring your vision to life with our expertise.
                        </p>
                        <Link to="/contact">
                            <motion.button
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                                className="px-8 py-4 bg-white text-primary-600 font-semibold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center gap-2 mx-auto"
                            >
                                Start a Project
                                <ArrowRight size={20} />
                            </motion.button>
                        </Link>
                    </motion.div>
                </div>
            </section>
        </main>
    );
};

export default Portfolio;
