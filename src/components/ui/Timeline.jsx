import { motion } from 'framer-motion';

const Timeline = ({ items }) => {
    return (
        <div className="relative">
            {/* Center Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-accent-500 to-primary-500" />

            <div className="space-y-12">
                {items.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                            }`}
                    >
                        {/* Content Card */}
                        <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'
                            }`}>
                            <div className="card card-hover p-6">
                                <span className="inline-block px-3 py-1 rounded-full bg-primary-500/10 text-primary-600 dark:text-primary-400 text-sm font-medium mb-3">
                                    {item.year}
                                </span>
                                <h3 className="font-display font-semibold text-xl mb-2 text-dark-900 dark:text-white">
                                    {item.title}
                                </h3>
                                <p className="text-dark-600 dark:text-dark-400 text-sm leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        </div>

                        {/* Center Dot */}
                        <div className="absolute left-4 md:left-1/2 w-4 h-4 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 border-4 border-white dark:border-dark-900 shadow-lg z-10" />

                        {/* Spacer for alternating layout */}
                        <div className="hidden md:block md:w-[calc(50%-2rem)]" />
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Timeline;
