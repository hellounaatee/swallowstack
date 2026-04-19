import { motion } from 'framer-motion';
import { Twitter, Linkedin, Facebook, Link2, Mail } from 'lucide-react';
import { useToast } from './Toast';

const SocialShare = ({ url, title, description }) => {
    const toast = useToast();
    const shareUrl = url || window.location.href;
    const shareTitle = title || document.title;

    const platforms = [
        {
            name: 'Twitter',
            icon: Twitter,
            color: 'hover:bg-[#1DA1F2]',
            url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`,
        },
        {
            name: 'LinkedIn',
            icon: Linkedin,
            color: 'hover:bg-[#0A66C2]',
            url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
        },
        {
            name: 'Facebook',
            icon: Facebook,
            color: 'hover:bg-[#1877F2]',
            url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
        },
        {
            name: 'Email',
            icon: Mail,
            color: 'hover:bg-emerald-500',
            url: `mailto:?subject=${encodeURIComponent(shareTitle)}&body=${encodeURIComponent(shareUrl)}`,
        },
    ];

    const copyLink = async () => {
        try {
            await navigator.clipboard.writeText(shareUrl);
            toast.success('Link copied to clipboard!');
        } catch (err) {
            toast.error('Failed to copy link');
        }
    };

    return (
        <div className="flex items-center gap-2">
            <span className="text-sm text-dark-500 mr-2">Share:</span>

            {platforms.map((platform) => (
                <motion.a
                    key={platform.name}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-9 h-9 rounded-lg bg-dark-100 dark:bg-dark-800 flex items-center justify-center text-dark-500 hover:text-white transition-all duration-300 ${platform.color}`}
                    aria-label={`Share on ${platform.name}`}
                >
                    <platform.icon size={16} />
                </motion.a>
            ))}

            <motion.button
                onClick={copyLink}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-9 h-9 rounded-lg bg-dark-100 dark:bg-dark-800 flex items-center justify-center text-dark-500 hover:text-white hover:bg-primary-500 transition-all duration-300"
                aria-label="Copy link"
            >
                <Link2 size={16} />
            </motion.button>
        </div>
    );
};

export default SocialShare;
