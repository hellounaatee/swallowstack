import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Calendar,
    Clock,
    ArrowRight,
    Search,
    Tag,
    TrendingUp,
    User
} from 'lucide-react';
import { SocialShare } from '../components/ui';

// Animation Variants
const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6 }
    }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const staggerItem = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0 }
};

const Blog = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState('all');

    const categories = [
        { id: 'all', label: 'All Posts' },
        { id: 'ai', label: 'AI & ML' },
        { id: 'development', label: 'Development' },
        { id: 'design', label: 'Design' },
        { id: 'startup', label: 'Startup' },
        { id: 'tech', label: 'Technology' },
    ];

    const blogPosts = [
        {
            id: 1,
            slug: 'future-of-ai-in-enterprise-software',
            title: 'The Future of AI in Enterprise Software Development',
            excerpt: 'Explore how artificial intelligence is transforming the way we build and deploy enterprise applications, from automated testing to intelligent code generation.',
            category: 'ai',
            image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=500&fit=crop',
            author: { name: 'Sarah Chen', avatar: 'SC' },
            date: '2024-01-15',
            readTime: '8 min read',
            featured: true,
            tags: ['AI', 'Enterprise', 'Automation'],
        },
        {
            id: 2,
            slug: 'building-scalable-microservices-spring-boot',
            title: 'Building Scalable Microservices with Spring Boot',
            excerpt: 'A comprehensive guide to designing and implementing microservices architecture using Spring Boot, Docker, and Kubernetes.',
            category: 'development',
            image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=500&fit=crop',
            author: { name: 'Michael Park', avatar: 'MP' },
            date: '2024-01-10',
            readTime: '12 min read',
            featured: false,
            tags: ['Java', 'Microservices', 'Docker'],
        },
        {
            id: 3,
            slug: 'design-systems-that-scale',
            title: 'Design Systems That Scale: Lessons from Top Tech Companies',
            excerpt: 'Learn how leading tech companies build and maintain design systems that ensure consistency across hundreds of products.',
            category: 'design',
            image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=500&fit=crop',
            author: { name: 'Emma Wilson', avatar: 'EW' },
            date: '2024-01-05',
            readTime: '6 min read',
            featured: false,
            tags: ['Design Systems', 'UI/UX', 'Figma'],
        },
        {
            id: 4,
            slug: 'mvp-to-scale-technical-founders-guide',
            title: 'From MVP to Scale: A Technical Founders Guide',
            excerpt: 'Essential technical decisions every startup founder should consider when building products that need to scale from day one.',
            category: 'startup',
            image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&h=500&fit=crop',
            author: { name: 'David Kim', avatar: 'DK' },
            date: '2024-01-02',
            readTime: '10 min read',
            featured: false,
            tags: ['Startup', 'Architecture', 'Scaling'],
        },
        {
            id: 5,
            slug: 'machine-learning-in-production',
            title: 'Machine Learning in Production: Best Practices',
            excerpt: 'A practical guide to deploying and maintaining machine learning models in production environments with MLOps.',
            category: 'ai',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop',
            author: { name: 'Lisa Zhang', avatar: 'LZ' },
            date: '2023-12-28',
            readTime: '15 min read',
            featured: false,
            tags: ['ML', 'MLOps', 'Python'],
        },
        {
            id: 6,
            slug: 'rise-of-edge-computing-iot',
            title: 'The Rise of Edge Computing in IoT Applications',
            excerpt: 'How edge computing is revolutionizing IoT applications by bringing processing power closer to data sources.',
            category: 'tech',
            image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=500&fit=crop',
            author: { name: 'James Liu', avatar: 'JL' },
            date: '2023-12-20',
            readTime: '7 min read',
            featured: false,
            tags: ['IoT', 'Edge Computing', 'Cloud'],
        },
    ];

    const filteredPosts = blogPosts.filter(post => {
        const matchesCategory = activeCategory === 'all' || post.category === activeCategory;
        const matchesSearch = !searchQuery ||
            post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesCategory && matchesSearch;
    });

    const featuredPost = blogPosts.find(p => p.featured);

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <main className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 bg-hero-gradient">
                <div className="absolute inset-0 bg-grid" />
                <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-primary-500/15 rounded-full blur-3xl animate-blob" />

                <div className="container-custom relative">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-3xl mx-auto text-center"
                    >
                        <span className="inline-block px-4 py-1.5 rounded-full bg-primary-500/10 text-primary-600 dark:text-primary-400 text-sm font-medium mb-6">
                            Insights & Articles
                        </span>
                        <h1 className="heading-xl mb-6">
                            The SwallowStack <span className="gradient-text">Blog</span>
                        </h1>
                        <p className="text-xl text-dark-600 dark:text-dark-400 leading-relaxed mb-8">
                            Insights, tutorials, and thoughts on AI, software development, and building great products.
                        </p>

                        {/* Search Bar */}
                        <div className="relative max-w-xl mx-auto">
                            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search articles..."
                                className="w-full pl-12 pr-4 py-4 bg-white dark:bg-dark-800 rounded-xl border border-dark-200 dark:border-dark-700 text-dark-900 dark:text-white placeholder:text-dark-400 focus:outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 shadow-lg"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Categories */}
            <section className="py-8 bg-white dark:bg-dark-950 border-b border-dark-100 dark:border-dark-800 sticky top-16 z-30">
                <div className="container-custom">
                    <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${activeCategory === cat.id
                                    ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg'
                                    : 'bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-400 hover:bg-dark-200 dark:hover:bg-dark-700'
                                    }`}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Post */}
            {featuredPost && activeCategory === 'all' && !searchQuery && (
                <section className="py-12 bg-white dark:bg-dark-950">
                    <div className="container-custom">
                        <motion.div
                            variants={fadeInUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="flex items-center gap-2 mb-6"
                        >
                            <TrendingUp size={18} className="text-primary-500" />
                            <span className="text-sm font-medium text-primary-600 dark:text-primary-400">Featured</span>
                        </motion.div>

                        <Link to={`/blog/${featuredPost.slug}`} className="group">
                            <motion.article
                                variants={fadeInUp}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                className="grid lg:grid-cols-2 gap-8 items-center"
                            >
                                <div className="relative overflow-hidden rounded-2xl aspect-video">
                                    <img
                                        src={featuredPost.image}
                                        alt={featuredPost.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                </div>
                                <div>
                                    <div className="flex flex-wrap items-center gap-3 mb-4">
                                        {featuredPost.tags.map((tag) => (
                                            <span key={tag} className="px-3 py-1 bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-full text-xs font-medium">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <h2 className="heading-md mb-4 text-dark-900 dark:text-white group-hover:text-primary-500 transition-colors">
                                        {featuredPost.title}
                                    </h2>
                                    <p className="text-dark-600 dark:text-dark-400 mb-6 text-lg leading-relaxed">
                                        {featuredPost.excerpt}
                                    </p>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-sm font-bold">
                                                    {featuredPost.author.avatar}
                                                </div>
                                                <span className="font-medium text-dark-900 dark:text-white">{featuredPost.author.name}</span>
                                            </div>
                                            <span className="text-dark-400">•</span>
                                            <span className="text-dark-500 flex items-center gap-1">
                                                <Calendar size={14} />
                                                {formatDate(featuredPost.date)}
                                            </span>
                                            <span className="text-dark-500 flex items-center gap-1">
                                                <Clock size={14} />
                                                {featuredPost.readTime}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </motion.article>
                        </Link>
                    </div>
                </section>
            )}

            {/* Blog Posts Grid */}
            <section className="section bg-dark-50 dark:bg-dark-900">
                <div className="container-custom">
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {filteredPosts.filter(p => !p.featured || activeCategory !== 'all' || searchQuery).map((post) => (
                            <motion.article
                                key={post.id}
                                variants={staggerItem}
                                whileHover={{ y: -6 }}
                                className="group"
                            >
                                <Link to={`/blog/${post.slug}`} className="card card-hover overflow-hidden flex flex-col h-full block">
                                    {/* Image */}
                                    <div className="-mx-6 -mt-6 mb-6 overflow-hidden">
                                        <div className="aspect-video relative">
                                            <img
                                                src={post.image}
                                                alt={post.title}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                            />
                                            <div className="absolute top-4 left-4">
                                                <span className="px-3 py-1 bg-white/90 dark:bg-dark-800/90 backdrop-blur-sm rounded-full text-xs font-medium text-dark-700 dark:text-dark-300 capitalize">
                                                    {post.category}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 flex flex-col">
                                        <div className="flex flex-wrap gap-2 mb-3">
                                            {post.tags.slice(0, 2).map((tag) => (
                                                <span key={tag} className="text-xs text-primary-600 dark:text-primary-400 font-medium">
                                                    #{tag}
                                                </span>
                                            ))}
                                        </div>

                                        <h3 className="font-display font-semibold text-lg mb-3 text-dark-900 dark:text-white group-hover:text-primary-500 transition-colors line-clamp-2">
                                            {post.title}
                                        </h3>

                                        <p className="text-dark-600 dark:text-dark-400 text-sm mb-4 line-clamp-3 flex-1">
                                            {post.excerpt}
                                        </p>

                                        {/* Meta */}
                                        <div className="flex items-center justify-between pt-4 border-t border-dark-100 dark:border-dark-800">
                                            <div className="flex items-center gap-2">
                                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-xs font-bold">
                                                    {post.author.avatar}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium text-dark-900 dark:text-white">{post.author.name}</p>
                                                    <p className="text-xs text-dark-500">{formatDate(post.date)}</p>
                                                </div>
                                            </div>
                                            <span className="text-xs text-dark-500 flex items-center gap-1">
                                                <Clock size={12} />
                                                {post.readTime}
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            </motion.article>
                        ))}
                    </motion.div>

                    {filteredPosts.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-dark-500 text-lg">No posts found matching your criteria.</p>
                        </div>
                    )}

                    {/* Load More */}
                    <motion.div
                        variants={fadeInUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="text-center mt-12"
                    >
                        <button className="btn-secondary px-8 py-3">
                            Load More Articles
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* Newsletter CTA */}
            <section className="section bg-dark-950 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-grid opacity-20" />
                <div className="container-custom relative text-center">
                    <motion.div
                        variants={fadeInUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <h2 className="heading-lg mb-4">
                            Never Miss an <span className="gradient-text">Update</span>
                        </h2>
                        <p className="text-dark-400 max-w-2xl mx-auto mb-8 text-lg">
                            Subscribe to our newsletter for the latest articles, tutorials, and insights delivered to your inbox.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder:text-dark-500 focus:outline-none focus:border-primary-500"
                            />
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="btn-primary py-3 px-6"
                            >
                                <span>Subscribe</span>
                            </motion.button>
                        </div>
                    </motion.div>
                </div>
            </section>
        </main>
    );
};

export default Blog;
