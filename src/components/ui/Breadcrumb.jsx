import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { motion } from 'framer-motion';

const Breadcrumb = ({ items = [] }) => {
    const location = useLocation();

    // Auto-generate breadcrumbs from path if items not provided
    const generateBreadcrumbs = () => {
        if (items.length > 0) return items;

        const pathnames = location.pathname.split('/').filter(x => x);
        return pathnames.map((name, index) => {
            const path = `/${pathnames.slice(0, index + 1).join('/')}`;
            const label = name.charAt(0).toUpperCase() + name.slice(1).replace(/-/g, ' ');
            return { label, path };
        });
    };

    const breadcrumbs = generateBreadcrumbs();

    if (breadcrumbs.length === 0) return null;

    return (
        <nav aria-label="Breadcrumb" className="mb-6">
            <motion.ol
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="flex items-center gap-2 text-sm flex-wrap"
            >
                <li>
                    <Link
                        to="/"
                        className="flex items-center gap-1 text-dark-500 hover:text-primary-500 transition-colors"
                    >
                        <Home size={14} />
                        <span className="sr-only">Home</span>
                    </Link>
                </li>

                {breadcrumbs.map((crumb, index) => (
                    <li key={crumb.path} className="flex items-center gap-2">
                        <ChevronRight size={14} className="text-dark-400" />
                        {index === breadcrumbs.length - 1 ? (
                            <span className="text-dark-900 dark:text-white font-medium">
                                {crumb.label}
                            </span>
                        ) : (
                            <Link
                                to={crumb.path}
                                className="text-dark-500 hover:text-primary-500 transition-colors"
                            >
                                {crumb.label}
                            </Link>
                        )}
                    </li>
                ))}
            </motion.ol>
        </nav>
    );
};

export default Breadcrumb;
