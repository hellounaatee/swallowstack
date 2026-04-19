import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Calendar, Users, CheckCircle, Code2, Brain, Layers, Smartphone } from 'lucide-react';
import { SocialShare } from '../components/ui';

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const projects = [
    {
        id: 1, slug: 'finflow-analytics', title: 'FinFlow Analytics', category: 'ai',
        description: 'AI-powered financial analytics platform with predictive insights.',
        fullDescription: 'FinFlow Analytics is a comprehensive AI-powered financial analytics platform designed for enterprise clients. The platform leverages advanced machine learning algorithms to provide predictive insights, automated reporting, and real-time market analysis.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop',
        tags: ['Python', 'TensorFlow', 'React', 'AWS'], color: 'from-blue-500 to-cyan-500', icon: Brain,
        stats: { users: '10K+', accuracy: '96%' }, client: 'Fortune 500 Company', duration: '8 months', team: '12 engineers',
        technologies: ['Python', 'TensorFlow', 'React', 'AWS Lambda', 'PostgreSQL', 'Docker'],
        features: ['Real-time market data analysis', 'Predictive analytics', 'Automated reporting', 'Custom alerts'],
        results: [{ metric: 'ROI Improvement', value: '+45%' }, { metric: 'Time Saved', value: '60hrs/week' }],
        testimonial: { quote: "FinFlow has transformed how we analyze market data.", author: "Sarah Johnson", role: "VP of Analytics" }
    },
    {
        id: 2, slug: 'healthhub-mobile', title: 'HealthHub Mobile', category: 'mobile',
        description: 'Cross-platform healthcare app connecting patients with doctors.',
        fullDescription: 'HealthHub Mobile is a revolutionary telemedicine platform that connects patients with healthcare providers through seamless video consultations, secure messaging, and integrated health monitoring.',
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&h=800&fit=crop',
        tags: ['React Native', 'Node.js', 'MongoDB'], color: 'from-emerald-500 to-teal-500', icon: Smartphone,
        stats: { downloads: '50K+', rating: '4.8' }, client: 'Digital Health Startup', duration: '10 months', team: '8 engineers',
        technologies: ['React Native', 'Node.js', 'MongoDB', 'WebRTC', 'AWS'],
        features: ['HD Video consultations', 'Secure messaging', 'Appointment scheduling', 'Health records'],
        results: [{ metric: 'Downloads', value: '50K+' }, { metric: 'Rating', value: '4.8/5' }],
        testimonial: { quote: "HealthHub has made healthcare accessible to our community.", author: "Dr. Michael Chen", role: "CMO" }
    },
    {
        id: 3, slug: 'logichain-erp', title: 'LogiChain ERP', category: 'enterprise',
        description: 'Enterprise resource planning system for supply chain management.',
        fullDescription: 'LogiChain ERP is a comprehensive enterprise resource planning system designed specifically for supply chain and logistics operations with end-to-end visibility.',
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&h=800&fit=crop',
        tags: ['Java', 'Spring Boot', 'Angular'], color: 'from-purple-500 to-pink-500', icon: Layers,
        stats: { efficiency: '+45%', cost: '-30%' }, client: 'Global Logistics Corp', duration: '14 months', team: '20 engineers',
        technologies: ['Java', 'Spring Boot', 'Angular', 'PostgreSQL', 'Docker'],
        features: ['Multi-warehouse management', 'Real-time tracking', 'Route optimization', 'Analytics'],
        results: [{ metric: 'Efficiency', value: '+45%' }, { metric: 'Cost Reduction', value: '-30%' }],
        testimonial: { quote: "LogiChain has revolutionized our supply chain operations.", author: "James Williams", role: "Director of Operations" }
    },
    {
        id: 4, slug: 'edulearn-platform', title: 'EduLearn Platform', category: 'web',
        description: 'Interactive e-learning platform with AI-powered learning paths.',
        fullDescription: 'EduLearn is a next-generation e-learning platform that uses artificial intelligence to create personalized learning experiences for students.',
        image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=1200&h=800&fit=crop',
        tags: ['React', 'Python', 'OpenAI'], color: 'from-amber-500 to-orange-500', icon: Code2,
        stats: { students: '25K+', courses: '500+' }, client: 'EdTech Startup', duration: '12 months', team: '15 engineers',
        technologies: ['React', 'Python', 'OpenAI', 'FastAPI', 'AWS'],
        features: ['AI learning paths', 'Interactive quizzes', 'Video streaming', 'Certificates'],
        results: [{ metric: 'Students', value: '25K+' }, { metric: 'Completion', value: '85%' }],
        testimonial: { quote: "EduLearn's personalized approach improved our engagement.", author: "Dr. Emily Brown", role: "Academic Director" }
    },
    {
        id: 5, slug: 'smartretail-ai', title: 'SmartRetail AI', category: 'ai',
        description: 'Computer vision powered retail analytics platform.',
        fullDescription: 'SmartRetail AI leverages computer vision and machine learning to provide deep insights into store operations, inventory management, and customer behavior.',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=800&fit=crop',
        tags: ['Python', 'PyTorch', 'OpenCV'], color: 'from-rose-500 to-red-500', icon: Brain,
        stats: { stores: '200+', roi: '3x' }, client: 'National Retail Chain', duration: '9 months', team: '10 engineers',
        technologies: ['Python', 'PyTorch', 'OpenCV', 'Docker', 'GCP'],
        features: ['Foot traffic analysis', 'Inventory tracking', 'Customer analytics', 'Heat maps'],
        results: [{ metric: 'Stores', value: '200+' }, { metric: 'ROI', value: '3x' }],
        testimonial: { quote: "SmartRetail has given us unprecedented visibility into our stores.", author: "Patricia Moore", role: "VP of Operations" }
    },
    {
        id: 6, slug: 'teamsync-pro', title: 'TeamSync Pro', category: 'web',
        description: 'Real-time collaboration platform for remote teams.',
        fullDescription: 'TeamSync Pro is a comprehensive real-time collaboration platform designed for modern remote and hybrid teams, combining communication and project management.',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=800&fit=crop',
        tags: ['React', 'Node.js', 'Socket.io'], color: 'from-indigo-500 to-purple-500', icon: Code2,
        stats: { teams: '5K+', messages: '10M+' }, client: 'SaaS Company', duration: '11 months', team: '14 engineers',
        technologies: ['React', 'Node.js', 'Socket.io', 'Redis', 'AWS'],
        features: ['Real-time messaging', 'Video conferencing', 'Task management', 'Integrations'],
        results: [{ metric: 'Teams', value: '5K+' }, { metric: 'Uptime', value: '99.99%' }],
        testimonial: { quote: "TeamSync has become the central hub for our distributed team.", author: "Alex Thompson", role: "Engineering Manager" }
    },
];

export { projects };

const ProjectDetail = () => {
    const { slug } = useParams();
    const project = projects.find(p => p.slug === slug);

    if (!project) {
        return (
            <main className="min-h-screen flex items-center justify-center bg-white dark:bg-dark-950">
                <div className="text-center">
                    <h1 className="heading-lg mb-4 text-dark-900 dark:text-white">Project Not Found</h1>
                    <Link to="/portfolio" className="btn-primary px-6 py-3 inline-flex items-center gap-2">
                        <ArrowLeft size={18} /> Back to Portfolio
                    </Link>
                </div>
            </main>
        );
    }

    const currentIndex = projects.findIndex(p => p.slug === slug);
    const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
    const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;
    const Icon = project.icon;

    return (
        <main className="overflow-hidden">
            {/* Hero */}
            <section className="relative pt-32 pb-20 bg-hero-gradient">
                <div className="absolute inset-0 bg-grid" />
                <div className={`absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-br ${project.color} opacity-10 rounded-full blur-3xl`} />
                <div className="container-custom relative">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                        <div className="flex items-center gap-2 text-sm text-dark-500 mb-8">
                            <Link to="/" className="hover:text-primary-500">Home</Link><span>/</span>
                            <Link to="/portfolio" className="hover:text-primary-500">Portfolio</Link><span>/</span>
                            <span className="text-dark-900 dark:text-white">{project.title}</span>
                        </div>
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <div className="flex items-center gap-4 mb-6">
                                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center shadow-lg`}>
                                        <Icon size={28} className="text-white" />
                                    </div>
                                    <span className="px-4 py-1.5 rounded-full bg-primary-500/10 text-primary-600 dark:text-primary-400 text-sm font-medium capitalize">{project.category}</span>
                                </div>
                                <h1 className="heading-xl mb-6 text-dark-900 dark:text-white">{project.title}</h1>
                                <p className="text-xl text-dark-600 dark:text-dark-400 leading-relaxed mb-8">{project.description}</p>
                                <div className="flex flex-wrap gap-6">
                                    {Object.entries(project.stats).map(([key, value]) => (
                                        <div key={key} className="text-center">
                                            <p className="text-2xl font-bold gradient-text">{value}</p>
                                            <p className="text-sm text-dark-500 capitalize">{key}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
                                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                                    <img src={project.image} alt={project.title} className="w-full h-auto" />
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Details */}
            <section className="section bg-white dark:bg-dark-950">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-2">
                            <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                                <h2 className="heading-md mb-6 text-dark-900 dark:text-white">Project Overview</h2>
                                <p className="text-dark-600 dark:text-dark-400 leading-relaxed mb-8 text-lg">{project.fullDescription}</p>
                            </motion.div>
                            <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mt-12">
                                <h3 className="heading-sm mb-6 text-dark-900 dark:text-white">Key Features</h3>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    {project.features.map((feature, i) => (
                                        <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-dark-50 dark:bg-dark-900">
                                            <CheckCircle size={20} className="text-primary-500" />
                                            <span className="text-dark-700 dark:text-dark-300">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                            <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mt-12">
                                <h3 className="heading-sm mb-6 text-dark-900 dark:text-white">Results</h3>
                                <div className="grid sm:grid-cols-2 gap-6">
                                    {project.results.map((result, i) => (
                                        <div key={i} className={`p-6 rounded-2xl bg-gradient-to-br ${project.color} text-white text-center`}>
                                            <p className="text-3xl font-bold mb-2">{result.value}</p>
                                            <p className="text-white/80">{result.metric}</p>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                            <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mt-12">
                                <div className="p-8 rounded-2xl bg-dark-50 dark:bg-dark-900 relative">
                                    <div className="text-6xl text-primary-500/20 absolute top-4 left-6">"</div>
                                    <blockquote className="relative z-10">
                                        <p className="text-xl text-dark-700 dark:text-dark-300 italic mb-6">{project.testimonial.quote}</p>
                                        <footer className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold">
                                                {project.testimonial.author.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-dark-900 dark:text-white">{project.testimonial.author}</p>
                                                <p className="text-sm text-dark-500">{project.testimonial.role}</p>
                                            </div>
                                        </footer>
                                    </blockquote>
                                </div>
                            </motion.div>
                        </div>
                        <div className="lg:col-span-1">
                            <div className="sticky top-24 space-y-6">
                                <div className="card p-6">
                                    <h3 className="font-semibold text-lg mb-4 text-dark-900 dark:text-white">Project Info</h3>
                                    <div className="space-y-4">
                                        <div className="flex items-start gap-3"><Users size={18} className="text-primary-500" /><div><p className="text-sm text-dark-500">Client</p><p className="font-medium text-dark-900 dark:text-white">{project.client}</p></div></div>
                                        <div className="flex items-start gap-3"><Calendar size={18} className="text-primary-500" /><div><p className="text-sm text-dark-500">Duration</p><p className="font-medium text-dark-900 dark:text-white">{project.duration}</p></div></div>
                                        <div className="flex items-start gap-3"><Users size={18} className="text-primary-500" /><div><p className="text-sm text-dark-500">Team</p><p className="font-medium text-dark-900 dark:text-white">{project.team}</p></div></div>
                                    </div>
                                </div>
                                <div className="card p-6">
                                    <h3 className="font-semibold text-lg mb-4 text-dark-900 dark:text-white">Technologies</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {project.technologies.map((tech) => (<span key={tech} className="px-3 py-1.5 bg-dark-100 dark:bg-dark-800 text-dark-700 dark:text-dark-300 rounded-lg text-sm">{tech}</span>))}
                                    </div>
                                </div>
                                <div className="card p-6">
                                    <h3 className="font-semibold text-lg mb-4 text-dark-900 dark:text-white">Share</h3>
                                    <SocialShare title={project.title} text={project.description} />
                                </div>
                                <Link to="/contact" className={`block p-6 rounded-2xl bg-gradient-to-br ${project.color} text-white`}>
                                    <h3 className="font-semibold text-lg mb-2">Have a Similar Idea?</h3>
                                    <p className="text-white/80 text-sm mb-4">Let's bring your vision to life.</p>
                                    <button className="w-full px-4 py-3 bg-white text-dark-900 font-semibold rounded-xl">Start a Project</button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Navigation */}
            <section className="py-12 bg-dark-50 dark:bg-dark-900">
                <div className="container-custom">
                    <div className="flex items-center justify-between">
                        {prevProject ? (
                            <Link to={`/portfolio/${prevProject.slug}`} className="group flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-white dark:bg-dark-800 shadow-lg flex items-center justify-center group-hover:-translate-x-2 transition-transform"><ArrowLeft size={20} className="text-dark-600" /></div>
                                <div><p className="text-sm text-dark-500">Previous</p><p className="font-semibold text-dark-900 dark:text-white">{prevProject.title}</p></div>
                            </Link>
                        ) : <div />}
                        <Link to="/portfolio" className="px-6 py-3 bg-dark-100 dark:bg-dark-800 rounded-xl text-dark-700 dark:text-dark-300 font-medium">All Projects</Link>
                        {nextProject ? (
                            <Link to={`/portfolio/${nextProject.slug}`} className="group flex items-center gap-4 text-right">
                                <div><p className="text-sm text-dark-500">Next</p><p className="font-semibold text-dark-900 dark:text-white">{nextProject.title}</p></div>
                                <div className="w-12 h-12 rounded-full bg-white dark:bg-dark-800 shadow-lg flex items-center justify-center group-hover:translate-x-2 transition-transform"><ArrowRight size={20} className="text-dark-600" /></div>
                            </Link>
                        ) : <div />}
                    </div>
                </div>
            </section>
        </main>
    );
};

export default ProjectDetail;
