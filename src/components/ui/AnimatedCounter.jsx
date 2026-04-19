import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';

const AnimatedCounter = ({
    value,
    duration = 2,
    prefix = '',
    suffix = '',
    className = ''
}) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const numericValue = parseFloat(value.replace(/[^0-9.]/g, ''));

    useEffect(() => {
        if (!isInView) return;

        let startTime;
        let animationFrame;

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);

            // Easing function for smooth deceleration
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);

            setCount(Math.floor(easeOutQuart * numericValue));

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate);
            } else {
                setCount(numericValue);
            }
        };

        animationFrame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrame);
    }, [isInView, numericValue, duration]);

    // Extract suffix from original value (like '+' or '%')
    const originalSuffix = value.replace(/[0-9.]/g, '');

    return (
        <motion.span
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className={className}
        >
            {prefix}{count}{originalSuffix || suffix}
        </motion.span>
    );
};

export default AnimatedCounter;
