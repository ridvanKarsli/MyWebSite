import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import Seo from '../components/Seo';

export default function NotFound() {
  const { t, path } = useLanguage();
  return (
    <>
      <Seo title={t.meta.notFoundTitle} noindex />
      <section className="page-head page-head--plain">
        <h1>{t.notFound.title}</h1>
        <p className="page-head__intro">{t.notFound.text}</p>
        <Link to={path('/')} className="button button--primary">
          {t.notFound.back}
        </Link>
      </section>
    </>
  );
}
