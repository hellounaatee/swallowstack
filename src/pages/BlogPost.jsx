import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Calendar, Clock, User, Tag, BookOpen } from 'lucide-react';
import { SocialShare } from '../components/ui';

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const blogPosts = [
    {
        id: 1, slug: 'future-of-ai-in-enterprise-software',
        title: 'The Future of AI in Enterprise Software Development',
        excerpt: 'Explore how artificial intelligence is transforming the way we build and deploy enterprise applications.',
        category: 'ai',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=600&fit=crop',
        author: { name: 'Sarah Chen', avatar: 'SC', bio: 'AI/ML Engineer with 10+ years of experience in enterprise software.' },
        date: '2024-01-15', readTime: '8 min read', featured: true,
        tags: ['AI', 'Enterprise', 'Automation'],
        content: `Artificial intelligence is no longer a futuristic concept—it's here, and it's transforming how we build enterprise software. From automated testing to intelligent code generation, AI is revolutionizing every aspect of the software development lifecycle.

## The Rise of AI-Powered Development Tools

Modern development teams are increasingly relying on AI-powered tools to boost productivity and code quality. GitHub Copilot, for example, has shown that AI can effectively assist developers in writing code, reducing time spent on boilerplate and repetitive tasks.

## Automated Testing and Quality Assurance

One of the most significant impacts of AI in enterprise development is in testing and quality assurance. AI-powered testing tools can automatically generate test cases, identify edge cases that humans might miss, and even predict where bugs are likely to occur in the codebase.

## Intelligent Code Review

AI systems are now capable of performing code reviews, identifying potential security vulnerabilities, performance issues, and code smells. This doesn't replace human reviewers but augments their capabilities, allowing them to focus on higher-level architectural concerns.

## Predictive Analytics for Project Management

AI is also transforming how we manage software projects. Predictive analytics can forecast project timelines, identify risks before they become problems, and optimize resource allocation based on historical data.

## The Road Ahead

As AI continues to evolve, we can expect even more sophisticated tools that understand context, can reason about code architecture, and perhaps even design systems autonomously. The key is to embrace these tools while maintaining the human creativity and judgment that makes great software possible.`
    },
    {
        id: 2, slug: 'building-scalable-microservices-spring-boot',
        title: 'Building Scalable Microservices with Spring Boot',
        excerpt: 'A comprehensive guide to designing and implementing microservices architecture.',
        category: 'development',
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=600&fit=crop',
        author: { name: 'Michael Park', avatar: 'MP', bio: 'Senior Java Developer and Spring ecosystem expert.' },
        date: '2024-01-10', readTime: '12 min read', featured: false,
        tags: ['Java', 'Microservices', 'Docker'],
        content: `Microservices architecture has become the de facto standard for building scalable, maintainable enterprise applications. Spring Boot makes it easier than ever to create production-ready microservices.

## Getting Started with Spring Boot Microservices

Spring Boot's opinionated defaults and auto-configuration capabilities make it an excellent choice for microservices. Combined with Spring Cloud, you get a complete toolkit for building distributed systems.

## Service Discovery with Eureka

In a microservices architecture, services need to find each other dynamically. Netflix Eureka, integrated with Spring Cloud, provides robust service discovery capabilities.

## API Gateway Pattern

An API Gateway acts as a single entry point for all client requests. Spring Cloud Gateway provides a simple yet powerful way to route requests, handle cross-cutting concerns, and aggregate responses.

## Distributed Configuration

Managing configuration across multiple services can be challenging. Spring Cloud Config provides server and client-side support for externalized configuration in a distributed system.

## Containerization with Docker

Containerizing your microservices with Docker ensures consistency across environments and simplifies deployment. Spring Boot's layered JAR feature optimizes Docker image builds.

## Orchestration with Kubernetes

Kubernetes provides the orchestration layer needed to manage microservices at scale. It handles deployment, scaling, service discovery, and self-healing automatically.`
    },
    {
        id: 3, slug: 'design-systems-that-scale',
        title: 'Design Systems That Scale: Lessons from Top Tech Companies',
        excerpt: 'Learn how leading tech companies build and maintain design systems.',
        category: 'design',
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&h=600&fit=crop',
        author: { name: 'Emma Wilson', avatar: 'EW', bio: 'Product Designer specializing in design systems.' },
        date: '2024-01-05', readTime: '6 min read', featured: false,
        tags: ['Design Systems', 'UI/UX', 'Figma'],
        content: `Design systems are the backbone of consistent, scalable product design. Learn from companies like Airbnb, Google, and IBM on building effective design systems.

## What Makes a Great Design System

A successful design system is more than just a component library. It's a comprehensive toolkit that includes design principles, patterns, guidelines, and the tooling to implement them consistently.

## Component Architecture

Well-designed components are atomic, composable, and accessible by default. They should be flexible enough to handle edge cases while maintaining consistency.

## Documentation is Key

The best design system is useless if nobody knows how to use it. Comprehensive documentation, with live examples and usage guidelines, is essential for adoption.

## Versioning and Governance

As your design system evolves, you need clear versioning strategies and governance processes to manage changes without breaking existing implementations.`
    },
    {
        id: 4, slug: 'mvp-to-scale-technical-founders-guide',
        title: 'From MVP to Scale: A Technical Founders Guide',
        excerpt: 'Essential technical decisions every startup founder should consider.',
        category: 'startup',
        image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=1200&h=600&fit=crop',
        author: { name: 'David Kim', avatar: 'DK', bio: 'Serial entrepreneur and technical advisor.' },
        date: '2024-01-02', readTime: '10 min read', featured: false,
        tags: ['Startup', 'Architecture', 'Scaling'],
        content: `Building a successful startup requires making the right technical decisions from day one. Here's what you need to know to build products that can scale.

## Start Simple, Plan for Scale

The key is to start with a simple architecture that can evolve. Don't over-engineer from the start, but make decisions that won't paint you into a corner.

## Choose Your Stack Wisely

Your technology stack should match your team's expertise and your product's requirements. Sometimes boring technology is the best choice.

## Technical Debt is Investment Debt

Treat technical debt like financial debt—sometimes it's necessary to move fast, but always have a plan to pay it down.

## Build for Observability

From day one, ensure you can see what's happening in your system. Logging, monitoring, and alerting should be first-class citizens.`
    },
    {
        id: 5, slug: 'machine-learning-in-production',
        title: 'Machine Learning in Production: Best Practices',
        excerpt: 'A practical guide to deploying and maintaining ML models in production.',
        category: 'ai',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=600&fit=crop',
        author: { name: 'Lisa Zhang', avatar: 'LZ', bio: 'ML Engineer focused on production ML systems.' },
        date: '2023-12-28', readTime: '15 min read', featured: false,
        tags: ['ML', 'MLOps', 'Python'],
        content: `Deploying machine learning models to production is fundamentally different from training them. Here are the best practices for building production ML systems.

## The MLOps Lifecycle

MLOps brings DevOps practices to machine learning. It encompasses everything from data management to model monitoring and retraining.

## Model Versioning and Reproducibility

Every model should be versioned along with its training data, hyperparameters, and code. Reproducibility is essential for debugging and compliance.

## Feature Stores

Feature stores provide a centralized repository for feature engineering, ensuring consistency between training and inference.

## Model Monitoring

Models degrade over time due to data drift. Continuous monitoring of model performance and input data distribution is essential.`
    },
    {
        id: 6, slug: 'rise-of-edge-computing-iot',
        title: 'The Rise of Edge Computing in IoT Applications',
        excerpt: 'How edge computing is revolutionizing IoT applications.',
        category: 'tech',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=600&fit=crop',
        author: { name: 'James Liu', avatar: 'JL', bio: 'IoT and embedded systems engineer.' },
        date: '2023-12-20', readTime: '7 min read', featured: false,
        tags: ['IoT', 'Edge Computing', 'Cloud'],
        content: `Edge computing brings processing power closer to data sources, reducing latency and bandwidth costs while enabling new IoT applications.

## Why Edge Computing Matters

Traditional cloud-centric IoT architectures face challenges with latency, bandwidth, and connectivity. Edge computing addresses these by processing data locally.

## Use Cases for Edge Computing

From autonomous vehicles to smart manufacturing, edge computing enables real-time decision making where cloud latency is unacceptable.

## Edge Architecture Patterns

Successful edge deployments typically follow a hierarchical architecture with local edge nodes, regional aggregation points, and cloud backends.`
    },
];

export { blogPosts };

const BlogPost = () => {
    const { slug } = useParams();
    const post = blogPosts.find(p => p.slug === slug);

    if (!post) {
        return (
            <main className="min-h-screen flex items-center justify-center bg-white dark:bg-dark-950">
                <div className="text-center">
                    <h1 className="heading-lg mb-4 text-dark-900 dark:text-white">Post Not Found</h1>
                    <Link to="/blog" className="btn-primary px-6 py-3 inline-flex items-center gap-2">
                        <ArrowLeft size={18} /> Back to Blog
                    </Link>
                </div>
            </main>
        );
    }

    const currentIndex = blogPosts.findIndex(p => p.slug === slug);
    const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
    const nextPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;
    const relatedPosts = blogPosts.filter(p => p.category === post.category && p.id !== post.id).slice(0, 3);

    const formatDate = (dateString) => new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

    return (
        <main className="overflow-hidden">
            {/* Hero */}
            <section className="relative pt-32 pb-20 bg-hero-gradient">
                <div className="absolute inset-0 bg-grid" />
                <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
                <div className="container-custom relative">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                        <div className="flex items-center gap-2 text-sm text-dark-500 mb-8">
                            <Link to="/" className="hover:text-primary-500">Home</Link><span>/</span>
                            <Link to="/blog" className="hover:text-primary-500">Blog</Link><span>/</span>
                            <span className="text-dark-900 dark:text-white line-clamp-1">{post.title}</span>
                        </div>
                        <div className="max-w-4xl mx-auto text-center">
                            <div className="flex items-center justify-center gap-3 mb-6">
                                {post.tags.map((tag) => (
                                    <span key={tag} className="px-3 py-1 bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-full text-xs font-medium">{tag}</span>
                                ))}
                            </div>
                            <h1 className="heading-xl mb-6 text-dark-900 dark:text-white">{post.title}</h1>
                            <div className="flex items-center justify-center gap-6 text-dark-500">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-sm font-bold">{post.author.avatar}</div>
                                    <span className="font-medium text-dark-900 dark:text-white">{post.author.name}</span>
                                </div>
                                <span className="flex items-center gap-1"><Calendar size={16} />{formatDate(post.date)}</span>
                                <span className="flex items-center gap-1"><Clock size={16} />{post.readTime}</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Featured Image */}
            <section className="relative -mt-10">
                <div className="container-custom">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="max-w-4xl mx-auto">
                        <div className="rounded-2xl overflow-hidden shadow-2xl">
                            <img src={post.image} alt={post.title} className="w-full h-auto" />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Content */}
            <section className="section bg-white dark:bg-dark-950">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-4 gap-12">
                        <article className="lg:col-span-3">
                            <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="prose prose-lg dark:prose-invert max-w-none">
                                {post.content.split('\n\n').map((paragraph, i) => {
                                    if (paragraph.startsWith('## ')) {
                                        return <h2 key={i} className="heading-md mt-12 mb-6 text-dark-900 dark:text-white">{paragraph.replace('## ', '')}</h2>;
                                    }
                                    return <p key={i} className="text-dark-600 dark:text-dark-400 leading-relaxed mb-6">{paragraph}</p>;
                                })}
                            </motion.div>
                            <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mt-12 pt-8 border-t border-dark-100 dark:border-dark-800">
                                <div className="flex flex-wrap items-center gap-4">
                                    <span className="text-dark-500"><Tag size={18} /></span>
                                    {post.tags.map((tag) => (
                                        <span key={tag} className="px-4 py-2 bg-dark-100 dark:bg-dark-800 text-dark-700 dark:text-dark-300 rounded-lg text-sm font-medium">#{tag}</span>
                                    ))}
                                </div>
                            </motion.div>
                            <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mt-12">
                                <div className="p-8 rounded-2xl bg-dark-50 dark:bg-dark-900 flex items-center gap-6">
                                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">{post.author.avatar}</div>
                                    <div>
                                        <p className="text-sm text-dark-500 mb-1">Written by</p>
                                        <p className="font-semibold text-lg text-dark-900 dark:text-white mb-2">{post.author.name}</p>
                                        <p className="text-dark-600 dark:text-dark-400">{post.author.bio}</p>
                                    </div>
                                </div>
                            </motion.div>
                        </article>
                        <aside className="lg:col-span-1">
                            <div className="sticky top-24 space-y-6">
                                <div className="card p-6">
                                    <h3 className="font-semibold text-lg mb-4 text-dark-900 dark:text-white">Share Article</h3>
                                    <SocialShare title={post.title} text={post.excerpt} />
                                </div>
                                {relatedPosts.length > 0 && (
                                    <div className="card p-6">
                                        <h3 className="font-semibold text-lg mb-4 text-dark-900 dark:text-white">Related Posts</h3>
                                        <div className="space-y-4">
                                            {relatedPosts.map((related) => (
                                                <Link key={related.id} to={`/blog/${related.slug}`} className="block group">
                                                    <h4 className="font-medium text-dark-900 dark:text-white group-hover:text-primary-500 transition-colors line-clamp-2 mb-1">{related.title}</h4>
                                                    <p className="text-xs text-dark-500">{related.readTime}</p>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}
                                <Link to="/contact" className="block p-6 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 text-white">
                                    <BookOpen size={32} className="mb-4" />
                                    <h3 className="font-semibold text-lg mb-2">Have a Question?</h3>
                                    <p className="text-white/80 text-sm">Get in touch with our experts.</p>
                                </Link>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            {/* Navigation */}
            <section className="py-12 bg-dark-50 dark:bg-dark-900">
                <div className="container-custom">
                    <div className="flex items-center justify-between">
                        {prevPost ? (
                            <Link to={`/blog/${prevPost.slug}`} className="group flex items-center gap-4 max-w-sm">
                                <div className="w-12 h-12 rounded-full bg-white dark:bg-dark-800 shadow-lg flex items-center justify-center group-hover:-translate-x-2 transition-transform flex-shrink-0"><ArrowLeft size={20} className="text-dark-600" /></div>
                                <div><p className="text-sm text-dark-500">Previous</p><p className="font-semibold text-dark-900 dark:text-white line-clamp-1">{prevPost.title}</p></div>
                            </Link>
                        ) : <div />}
                        <Link to="/blog" className="px-6 py-3 bg-dark-100 dark:bg-dark-800 rounded-xl text-dark-700 dark:text-dark-300 font-medium hidden sm:block">All Articles</Link>
                        {nextPost ? (
                            <Link to={`/blog/${nextPost.slug}`} className="group flex items-center gap-4 text-right max-w-sm">
                                <div><p className="text-sm text-dark-500">Next</p><p className="font-semibold text-dark-900 dark:text-white line-clamp-1">{nextPost.title}</p></div>
                                <div className="w-12 h-12 rounded-full bg-white dark:bg-dark-800 shadow-lg flex items-center justify-center group-hover:translate-x-2 transition-transform flex-shrink-0"><ArrowRight size={20} className="text-dark-600" /></div>
                            </Link>
                        ) : <div />}
                    </div>
                </div>
            </section>
        </main>
    );
};

export default BlogPost;
