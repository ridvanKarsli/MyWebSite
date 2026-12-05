import { Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './i18n/LanguageContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

function Localized({ language }) {
  return (
    <LanguageProvider language={language}>
      <Layout />
    </LanguageProvider>
  );
}

function pages() {
  return (
    <>
      <Route index element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="projects" element={<Projects />} />
      <Route path="contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </>
  );
}

// Router (tarayıcıda BrowserRouter, derleme sırasında StaticRouter) main.jsx ve entry-server.jsx içinde sarılır.
export default function App() {
  return (
    <Routes>
      <Route path="en" element={<Localized language="en" />}>
        {pages()}
      </Route>
      <Route element={<Localized language="tr" />}>{pages()}</Route>
    </Routes>
  );
}
