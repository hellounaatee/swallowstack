import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

const useKeyboardShortcuts = ({ onOpenSearch, onToggleTheme }) => {
    const navigate = useNavigate();

    const handleKeyDown = useCallback((e) => {
        // Ignore if user is typing in an input
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;

        // Cmd/Ctrl + K for search
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
            e.preventDefault();
            onOpenSearch?.();
        }

        // "/" for search (when not typing)
        if (e.key === '/' && !e.metaKey && !e.ctrlKey) {
            e.preventDefault();
            onOpenSearch?.();
        }

        // "t" for theme toggle
        if (e.key === 't' && !e.metaKey && !e.ctrlKey) {
            onToggleTheme?.();
        }

        // "g" followed by letter for quick navigation
        if (e.key === 'g') {
            const handleSecondKey = (e2) => {
                document.removeEventListener('keydown', handleSecondKey);

                const routes = {
                    'h': '/',
                    'a': '/about',
                    's': '/services',
                    'c': '/contact',
                    'j': '/careers',
                };

                if (routes[e2.key]) {
                    navigate(routes[e2.key]);
                }
            };

            document.addEventListener('keydown', handleSecondKey, { once: true });

            // Clear after 1 second if no second key pressed
            setTimeout(() => {
                document.removeEventListener('keydown', handleSecondKey);
            }, 1000);
        }

        // "?" for help/shortcuts modal (could be implemented later)
        if (e.key === '?' && e.shiftKey) {
            console.log('Keyboard Shortcuts:\n' +
                'Cmd/Ctrl + K or / : Open search\n' +
                't : Toggle theme\n' +
                'g then h : Go to Home\n' +
                'g then a : Go to About\n' +
                'g then s : Go to Services\n' +
                'g then c : Go to Contact\n' +
                'g then j : Go to Careers'
            );
        }
    }, [navigate, onOpenSearch, onToggleTheme]);

    useEffect(() => {
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [handleKeyDown]);
};

export default useKeyboardShortcuts;
