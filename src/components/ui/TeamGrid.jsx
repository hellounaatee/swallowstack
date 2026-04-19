import { motion, AnimatePresence } from 'framer-motion';
import { Users, Linkedin, Twitter, Github, Mail } from 'lucide-react';

const TeamGrid = ({ members }) => {
    return (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {members.map((member, index) => (
                <motion.div
                    key={member.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -6 }}
                    className="card card-hover text-center group overflow-hidden"
                >
                    {/* Avatar */}
                    <div className="relative w-24 h-24 mx-auto mb-4">
                        <div className="w-full h-full rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-3xl font-bold overflow-hidden">
                            {member.image ? (
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                            ) : (
                                member.name.split(' ').map(n => n[0]).join('')
                            )}
                        </div>
                        {/* Status indicator */}
                        <span className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white dark:border-dark-800" />
                    </div>

                    {/* Info */}
                    <h3 className="font-display font-semibold text-lg text-dark-900 dark:text-white mb-1">
                        {member.name}
                    </h3>
                    <p className="text-primary-600 dark:text-primary-400 font-medium text-sm mb-2">
                        {member.role}
                    </p>
                    <p className="text-dark-500 text-sm mb-4">
                        {member.bio}
                    </p>

                    {/* Social Links */}
                    <div className="flex items-center justify-center gap-3">
                        {member.linkedin && (
                            <motion.a
                                href={member.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-8 h-8 rounded-lg bg-dark-100 dark:bg-dark-700 flex items-center justify-center text-dark-500 hover:bg-[#0A66C2] hover:text-white transition-all duration-300"
                            >
                                <Linkedin size={14} />
                            </motion.a>
                        )}
                        {member.twitter && (
                            <motion.a
                                href={member.twitter}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-8 h-8 rounded-lg bg-dark-100 dark:bg-dark-700 flex items-center justify-center text-dark-500 hover:bg-[#1DA1F2] hover:text-white transition-all duration-300"
                            >
                                <Twitter size={14} />
                            </motion.a>
                        )}
                        {member.github && (
                            <motion.a
                                href={member.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-8 h-8 rounded-lg bg-dark-100 dark:bg-dark-700 flex items-center justify-center text-dark-500 hover:bg-dark-900 hover:text-white transition-all duration-300"
                            >
                                <Github size={14} />
                            </motion.a>
                        )}
                        {member.email && (
                            <motion.a
                                href={`mailto:${member.email}`}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-8 h-8 rounded-lg bg-dark-100 dark:bg-dark-700 flex items-center justify-center text-dark-500 hover:bg-primary-500 hover:text-white transition-all duration-300"
                            >
                                <Mail size={14} />
                            </motion.a>
                        )}
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

export default TeamGrid;
