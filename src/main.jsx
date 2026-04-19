import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// Initialize theme from localStorage or system preference
const initializeTheme = () => {
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
};

// 🥚 Easter Egg for developers who check the console
const easterEgg = () => {
  console.log(
    `%c
   ╔═══════════════════════════════════════════════════╗
   ║                                                   ║
   ║   🚀 SwallowStack.build(intelligence);            ║
   ║                                                   ║
   ║   Building intelligent software that scales.      ║
   ║   Interested in joining? → swallowstack.com/careers ║
   ║                                                   ║
   ╚═══════════════════════════════════════════════════╝
    `,
    'color: #339aff; font-family: monospace; font-size: 12px;'
  );

  console.log(
    '%c👋 Hey there, curious developer!',
    'color: #ff27c6; font-size: 16px; font-weight: bold;'
  );

  console.log(
    '%cWe love people who dig deeper. If you\'re seeing this, you might be a great fit for our team.',
    'color: #888; font-size: 12px;'
  );

  console.log(
    '%c→ Check out our open positions: /careers',
    'color: #339aff; font-size: 12px;'
  );
};

initializeTheme();
easterEgg();

// Unregister stale service workers to prevent fetch errors
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then((registrations) => {
    registrations.forEach((reg) => reg.unregister());
  });
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
