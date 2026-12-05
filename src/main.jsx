import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
// Yazı tiplerinin yalnızca Latin ve Türkçe karakterleri kapsayan alt kümeleri yüklenir (latin-ext: ş, ğ, ı, İ).
import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-ext-400.css';
import '@fontsource/ibm-plex-sans/latin-500.css';
import '@fontsource/ibm-plex-sans/latin-ext-500.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import '@fontsource/ibm-plex-sans/latin-ext-600.css';
import '@fontsource/ibm-plex-sans-condensed/latin-500.css';
import '@fontsource/ibm-plex-sans-condensed/latin-ext-500.css';
import '@fontsource/ibm-plex-sans-condensed/latin-600.css';
import '@fontsource/ibm-plex-sans-condensed/latin-ext-600.css';
import './styles/main.css';
import App from './App.jsx';

const container = document.getElementById('root');
const app = (
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
);

// Üretimde sayfa derleme sırasında HTML olarak hazırlanır; React bu HTML'i yeniden çizmeden devralır.
// Geliştirme sunucusunda (npm run dev) kök boş gelir, normal şekilde çizilir.
// 404.html her bulunamayan adreste (ör. /en/...) sunulduğu için, HTML yalnızca bu adres için üretildiyse devralınır.
if (container.hasChildNodes() && container.dataset.path === window.location.pathname) {
  hydrateRoot(container, app);
} else {
  container.textContent = '';
  createRoot(container).render(app);
}
