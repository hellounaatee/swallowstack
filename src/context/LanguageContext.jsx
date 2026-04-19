import { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext(null);

const translations = {
    en: {
        nav: {
            home: 'Home',
            about: 'About',
            services: 'Services',
            portfolio: 'Portfolio',
            blog: 'Blog',
            careers: 'Careers',
            contact: 'Contact',
            getInTouch: 'Get in Touch',
        },
        hero: {
            badge: 'AI-Powered Digital Solutions',
            title: 'Building Intelligent Software',
            titleHighlight: 'That Scales With You',
            subtitle: 'AI-powered products and scalable digital solutions that transform businesses. We simplify complexity through intelligent automation.',
            exploreServices: 'Explore Services',
            contactUs: 'Contact Us',
        },
        common: {
            learnMore: 'Learn More',
            readMore: 'Read More',
            viewAll: 'View All',
            submit: 'Submit',
            sending: 'Sending...',
            success: 'Success!',
            error: 'Error',
        },
    },
    es: {
        nav: {
            home: 'Inicio',
            about: 'Nosotros',
            services: 'Servicios',
            portfolio: 'Portafolio',
            blog: 'Blog',
            careers: 'Carreras',
            contact: 'Contacto',
            getInTouch: 'Contáctenos',
        },
        hero: {
            badge: 'Soluciones Digitales con IA',
            title: 'Construyendo Software Inteligente',
            titleHighlight: 'Que Escala Contigo',
            subtitle: 'Productos impulsados por IA y soluciones digitales escalables que transforman negocios. Simplificamos la complejidad a través de la automatización inteligente.',
            exploreServices: 'Explorar Servicios',
            contactUs: 'Contáctenos',
        },
        common: {
            learnMore: 'Saber Más',
            readMore: 'Leer Más',
            viewAll: 'Ver Todo',
            submit: 'Enviar',
            sending: 'Enviando...',
            success: '¡Éxito!',
            error: 'Error',
        },
    },
    fr: {
        nav: {
            home: 'Accueil',
            about: 'À Propos',
            services: 'Services',
            portfolio: 'Portfolio',
            blog: 'Blog',
            careers: 'Carrières',
            contact: 'Contact',
            getInTouch: 'Nous Contacter',
        },
        hero: {
            badge: 'Solutions Numériques IA',
            title: 'Construire des Logiciels Intelligents',
            titleHighlight: 'Qui Évoluent Avec Vous',
            subtitle: 'Produits alimentés par l\'IA et solutions numériques évolutives qui transforment les entreprises. Nous simplifions la complexité grâce à l\'automatisation intelligente.',
            exploreServices: 'Explorer les Services',
            contactUs: 'Nous Contacter',
        },
        common: {
            learnMore: 'En Savoir Plus',
            readMore: 'Lire Plus',
            viewAll: 'Voir Tout',
            submit: 'Soumettre',
            sending: 'Envoi...',
            success: 'Succès!',
            error: 'Erreur',
        },
    },
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within LanguageProvider');
    }
    return context;
};

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('language') || 'en';
        }
        return 'en';
    });

    useEffect(() => {
        localStorage.setItem('language', language);
        document.documentElement.lang = language;
    }, [language]);

    const t = (key) => {
        const keys = key.split('.');
        let value = translations[language];

        for (const k of keys) {
            value = value?.[k];
        }

        return value || key;
    };

    const availableLanguages = [
        { code: 'en', name: 'English', flag: '🇺🇸' },
        { code: 'es', name: 'Español', flag: '🇪🇸' },
        { code: 'fr', name: 'Français', flag: '🇫🇷' },
    ];

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t, availableLanguages }}>
            {children}
        </LanguageContext.Provider>
    );
};

export default LanguageProvider;
