import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    GraduationCap,
    Briefcase,
    Send,
    CheckCircle,
    Users,
    Rocket,
    Coffee,
    Zap,
    Heart,
    Globe,
    AlertCircle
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
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.1
        }
    }
};

const staggerItem = {
    hidden: { opacity: 0, y: 16 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
    }
};

const Careers = () => {
    const [activeTab, setActiveTab] = useState('intern');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        mobile: '',
        experience: '',
        role: '',
    });
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const perks = [
        { icon: Rocket, title: 'Growth Opportunities', description: 'Fast-track your career with mentorship and learning programs.' },
        { icon: Coffee, title: 'Work-Life Balance', description: 'Flexible hours and remote-friendly work culture.' },
        { icon: Zap, title: 'Cutting-Edge Tech', description: 'Work with the latest technologies and AI innovations.' },
        { icon: Heart, title: 'Health Benefits', description: 'Comprehensive health insurance and wellness programs.' },
        { icon: Globe, title: 'Global Exposure', description: 'Collaborate with international teams and clients.' },
        { icon: Users, title: 'Amazing Team', description: 'Join a diverse, talented, and supportive team.' },
    ];

    const validateField = (name, value) => {
        switch (name) {
            case 'name':
                return value.trim().length < 2 ? 'Name must be at least 2 characters' : '';
            case 'email':
                return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? 'Please enter a valid email' : '';
            case 'mobile':
                return !/^[\d\s\-+()]{10,}$/.test(value) ? 'Please enter a valid phone number' : '';
            case 'experience':
                return activeTab === 'professional' && !value ? 'Please select your experience' : '';
            case 'role':
                return activeTab === 'professional' && !value ? 'Please select a role' : '';
            default:
                return '';
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });

        if (touched[name]) {
            setErrors({ ...errors, [name]: validateField(name, value) });
        }
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        setTouched({ ...touched, [name]: true });
        setErrors({ ...errors, [name]: validateField(name, value) });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validate all fields
        const newErrors = {};
        Object.keys(formData).forEach(key => {
            const error = validateField(key, formData[key]);
            if (error) newErrors[key] = error;
        });

        setErrors(newErrors);
        setTouched({ name: true, email: true, mobile: true, experience: true, role: true });

        if (Object.keys(newErrors).length > 0) return;

        setIsSubmitting(true);
        await new Promise(resolve => setTimeout(resolve, 2000));

        setIsSubmitting(false);
        setIsSubmitted(true);
        setFormData({ name: '', email: '', mobile: '', experience: '', role: '' });
        setTouched({});
        setErrors({});

        setTimeout(() => setIsSubmitted(false), 5000);
    };

    // Loading Dots Component
    const LoadingDots = () => (
        <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-white loading-dot" />
            <span className="w-2 h-2 rounded-full bg-white loading-dot" />
            <span className="w-2 h-2 rounded-full bg-white loading-dot" />
        </span>
    );

    // Success Checkmark Component
    const SuccessCheckmark = () => (
        <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mx-auto mb-6"
        >
            <svg className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    d="M5 13l4 4L19 7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </motion.div>
    );

    // Form Field Component with floating label effect
    const FormField = ({ label, name, type = 'text', placeholder, required = true }) => {
        const hasError = touched[name] && errors[name];
        const isValid = touched[name] && !errors[name] && formData[name];

        return (
            <div className="relative">
                <label
                    htmlFor={name}
                    className={`input-label transition-colors duration-300 ${hasError ? 'text-red-500' : ''}`}
                >
                    {label} {required && '*'}
                </label>
                <div className="relative">
                    <input
                        type={type}
                        id={name}
                        name={name}
                        value={formData[name]}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder={placeholder}
                        className={`input-field transition-all duration-300 ${hasError ? 'border-red-500 focus:border-red-500 focus:ring-red-500/10' : ''
                            } ${isValid ? 'border-emerald-500 focus:border-emerald-500 focus:ring-emerald-500/10' : ''}`}
                    />
                    {/* Focus line animation */}
                    <motion.div
                        initial={false}
                        animate={{ scaleX: 0 }}
                        whileFocus={{ scaleX: 1 }}
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-500 to-accent-500 origin-left"
                    />
                    {/* Validation icon */}
                    <AnimatePresence>
                        {isValid && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.5 }}
                                className="absolute right-3 top-1/2 -translate-y-1/2"
                            >
                                <CheckCircle size={18} className="text-emerald-500" />
                            </motion.div>
                        )}
                        {hasError && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.5 }}
                                className="absolute right-3 top-1/2 -translate-y-1/2"
                            >
                                <AlertCircle size={18} className="text-red-500" />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
                {/* Error message with fade animation */}
                <AnimatePresence>
                    {hasError && (
                        <motion.p
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.3 }}
                            className="text-red-500 text-sm mt-1"
                        >
                            {errors[name]}
                        </motion.p>
                    )}
                </AnimatePresence>
            </div>
        );
    };

    // Select Field Component
    const SelectField = ({ label, name, options, required = true }) => {
        const hasError = touched[name] && errors[name];
        const isValid = touched[name] && !errors[name] && formData[name];

        return (
            <div className="relative">
                <label
                    htmlFor={name}
                    className={`input-label transition-colors duration-300 ${hasError ? 'text-red-500' : ''}`}
                >
                    {label} {required && '*'}
                </label>
                <select
                    id={name}
                    name={name}
                    value={formData[name]}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`input-field transition-all duration-300 ${hasError ? 'border-red-500 focus:border-red-500 focus:ring-red-500/10' : ''
                        } ${isValid ? 'border-emerald-500 focus:border-emerald-500 focus:ring-emerald-500/10' : ''}`}
                >
                    {options.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                </select>
                <AnimatePresence>
                    {hasError && (
                        <motion.p
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.3 }}
                            className="text-red-500 text-sm mt-1"
                        >
                            {errors[name]}
                        </motion.p>
                    )}
                </AnimatePresence>
            </div>
        );
    };

    return (
        <main className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 bg-hero-gradient">
                <div className="absolute inset-0 bg-grid" />
                <div className="absolute top-1/4 left-1/3 w-72 h-72 bg-primary-500/15 rounded-full blur-3xl animate-blob" />
                <div className="absolute bottom-1/4 right-1/3 w-72 h-72 bg-accent-500/15 rounded-full blur-3xl animate-blob animation-delay-2000" />

                <div className="container-custom relative">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                        className="max-w-3xl mx-auto text-center"
                    >
                        <span className="inline-block px-4 py-1.5 rounded-full bg-primary-500/10 text-primary-600 dark:text-primary-400 text-sm font-medium mb-6">
                            Join Our Team
                        </span>
                        <h1 className="heading-xl mb-6">
                            Build the Future <span className="gradient-text">With Us</span>
                        </h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.15 }}
                            className="text-xl text-dark-600 dark:text-dark-400 leading-relaxed mb-6"
                        >
                            We're always looking for talented individuals who are passionate about
                            technology and innovation. Join SwallowStack and shape the future of intelligent software.
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="text-lg font-medium text-primary-600 dark:text-primary-400 italic"
                        >
                            "We hire thinkers, not just coders."
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            {/* Perks Section */}
            <section className="section bg-white dark:bg-dark-950">
                <div className="container-custom">
                    <motion.div
                        variants={fadeInUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <span className="inline-block px-4 py-1.5 rounded-full bg-primary-500/10 text-primary-600 dark:text-primary-400 text-sm font-medium mb-4">
                            Why Join Us
                        </span>
                        <h2 className="heading-lg mb-4">
                            Perks & <span className="gradient-text">Benefits</span>
                        </h2>
                        <p className="text-dark-600 dark:text-dark-400 max-w-2xl mx-auto text-lg">
                            We believe in taking care of our team with benefits that matter.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {perks.map((perk, index) => (
                            <motion.div
                                key={perk.title}
                                variants={staggerItem}
                                whileHover={{ y: -6 }}
                                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                                className="card card-hover group"
                            >
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 flex items-center justify-center mb-4 icon-hover">
                                    <perk.icon size={24} className="text-primary-500" />
                                </div>
                                <h3 className="font-display font-semibold text-lg mb-2 text-dark-900 dark:text-white">
                                    {perk.title}
                                </h3>
                                <p className="text-dark-600 dark:text-dark-400 text-sm leading-relaxed">
                                    {perk.description}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Application Form Section */}
            <section className="section bg-dark-50 dark:bg-dark-900">
                <div className="container-custom">
                    <motion.div
                        variants={fadeInUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <span className="inline-block px-4 py-1.5 rounded-full bg-primary-500/10 text-primary-600 dark:text-primary-400 text-sm font-medium mb-4">
                            Apply Now
                        </span>
                        <h2 className="heading-lg mb-4">
                            Start Your <span className="gradient-text">Journey</span>
                        </h2>
                        <p className="text-dark-600 dark:text-dark-400 max-w-2xl mx-auto text-lg">
                            Select your career level and fill out the form. We'll get back to you soon!
                        </p>
                    </motion.div>

                    <motion.div
                        variants={fadeInUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="max-w-2xl mx-auto"
                    >
                        {/* Tab Switcher */}
                        <div className="flex gap-2 p-1.5 bg-white dark:bg-dark-800 rounded-2xl mb-8 shadow-lg">
                            <motion.button
                                onClick={() => {
                                    setActiveTab('intern');
                                    setErrors({});
                                    setTouched({});
                                }}
                                whileHover={{ scale: 1.01 }}
                                whileTap={{ scale: 0.99 }}
                                className={`flex-1 flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-semibold transition-all duration-300 ${activeTab === 'intern'
                                        ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30'
                                        : 'text-dark-600 dark:text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-700'
                                    }`}
                            >
                                <GraduationCap size={20} />
                                <span>For Interns</span>
                            </motion.button>
                            <motion.button
                                onClick={() => {
                                    setActiveTab('professional');
                                    setErrors({});
                                    setTouched({});
                                }}
                                whileHover={{ scale: 1.01 }}
                                whileTap={{ scale: 0.99 }}
                                className={`flex-1 flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-semibold transition-all duration-300 ${activeTab === 'professional'
                                        ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30'
                                        : 'text-dark-600 dark:text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-700'
                                    }`}
                            >
                                <Briefcase size={20} />
                                <span>For Professionals</span>
                            </motion.button>
                        </div>

                        {/* Form Card */}
                        <div className="card p-8 lg:p-10">
                            <AnimatePresence mode="wait">
                                {isSubmitted ? (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ duration: 0.5 }}
                                        className="text-center py-12"
                                    >
                                        <SuccessCheckmark />
                                        <h3 className="heading-md mb-4 text-dark-900 dark:text-white">Application Submitted!</h3>
                                        <p className="text-dark-600 dark:text-dark-400">
                                            Thank you for your interest. We'll review your application and get back to you soon.
                                        </p>
                                    </motion.div>
                                ) : (
                                    <motion.form
                                        key={activeTab}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        transition={{ duration: 0.3 }}
                                        onSubmit={handleSubmit}
                                        className="space-y-6"
                                    >
                                        <div className="text-center mb-8">
                                            <h3 className="font-display font-semibold text-2xl text-dark-900 dark:text-white mb-2">
                                                {activeTab === 'intern' ? 'Internship Application' : 'Professional Application'}
                                            </h3>
                                            <p className="text-dark-600 dark:text-dark-400">
                                                {activeTab === 'intern'
                                                    ? 'Kickstart your career with hands-on experience at SwallowStack.'
                                                    : 'Join our team of experienced professionals and make an impact.'}
                                            </p>
                                        </div>

                                        <FormField
                                            label="Full Name"
                                            name="name"
                                            placeholder="John Doe"
                                        />

                                        <FormField
                                            label="Email Address"
                                            name="email"
                                            type="email"
                                            placeholder="john@example.com"
                                        />

                                        <FormField
                                            label="Mobile Number"
                                            name="mobile"
                                            type="tel"
                                            placeholder="+1 (234) 567-890"
                                        />

                                        {/* Professional Only Fields */}
                                        <AnimatePresence>
                                            {activeTab === 'professional' && (
                                                <motion.div
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: 'auto' }}
                                                    exit={{ opacity: 0, height: 0 }}
                                                    transition={{ duration: 0.3 }}
                                                    className="space-y-6"
                                                >
                                                    <SelectField
                                                        label="Years of Experience"
                                                        name="experience"
                                                        options={[
                                                            { value: '', label: 'Select experience' },
                                                            { value: '1-2', label: '1-2 years' },
                                                            { value: '3-5', label: '3-5 years' },
                                                            { value: '5-8', label: '5-8 years' },
                                                            { value: '8+', label: '8+ years' },
                                                        ]}
                                                    />

                                                    <SelectField
                                                        label="Desired Role"
                                                        name="role"
                                                        options={[
                                                            { value: '', label: 'Select role' },
                                                            { value: 'frontend', label: 'Frontend Developer' },
                                                            { value: 'backend', label: 'Backend Developer' },
                                                            { value: 'fullstack', label: 'Full Stack Developer' },
                                                            { value: 'ml-engineer', label: 'ML Engineer' },
                                                            { value: 'data-scientist', label: 'Data Scientist' },
                                                            { value: 'devops', label: 'DevOps Engineer' },
                                                            { value: 'product-manager', label: 'Product Manager' },
                                                            { value: 'ui-ux', label: 'UI/UX Designer' },
                                                        ]}
                                                    />
                                                </motion.div>
                                            )}
                                        </AnimatePresence>

                                        {/* Submit Button */}
                                        <motion.button
                                            type="submit"
                                            disabled={isSubmitting}
                                            whileHover={{ scale: isSubmitting ? 1 : 1.01 }}
                                            whileTap={{ scale: isSubmitting ? 1 : 0.99 }}
                                            className="btn-primary w-full py-4 disabled:opacity-70 disabled:cursor-not-allowed"
                                        >
                                            <span className="flex items-center justify-center gap-3">
                                                {isSubmitting ? (
                                                    <>
                                                        <span>Submitting</span>
                                                        <LoadingDots />
                                                    </>
                                                ) : (
                                                    <>
                                                        Submit Application
                                                        <Send size={18} />
                                                    </>
                                                )}
                                            </span>
                                        </motion.button>
                                    </motion.form>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </div>
            </section>
        </main>
    );
};

export default Careers;
