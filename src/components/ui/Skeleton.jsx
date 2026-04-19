import { motion } from 'framer-motion';

const Skeleton = ({ className = '', variant = 'text', count = 1 }) => {
    const variants = {
        text: 'h-4 rounded',
        title: 'h-8 rounded-lg w-3/4',
        avatar: 'w-12 h-12 rounded-full',
        card: 'h-48 rounded-xl',
        image: 'aspect-video rounded-xl',
        button: 'h-12 w-32 rounded-xl',
    };

    const items = Array(count).fill(null);

    return (
        <div className="space-y-3">
            {items.map((_, i) => (
                <motion.div
                    key={i}
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    className={`bg-dark-200 dark:bg-dark-700 ${variants[variant]} ${className}`}
                />
            ))}
        </div>
    );
};

// Card Skeleton for page loading
export const CardSkeleton = () => (
    <div className="card p-6 space-y-4">
        <Skeleton variant="avatar" />
        <Skeleton variant="title" />
        <Skeleton count={3} />
        <Skeleton variant="button" />
    </div>
);

// Page Skeleton
export const PageSkeleton = () => (
    <div className="container-custom py-20 space-y-8">
        <div className="max-w-2xl mx-auto text-center space-y-4">
            <Skeleton variant="title" className="mx-auto" />
            <Skeleton count={2} className="max-w-lg mx-auto" />
        </div>
        <div className="grid md:grid-cols-3 gap-6">
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
        </div>
    </div>
);

export default Skeleton;
