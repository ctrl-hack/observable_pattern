import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {installOfflineWatcher} from "pwa-helpers";
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker
            .register('/service-worker.js')
            .then(reg => console.log('SW registered:', reg))
            .catch(err => console.error('SW registration failed:', err));
    });
}

installOfflineWatcher((offline: boolean) => {
    console.log('Offline?', offline);
});