import { useLanguage } from '../i18n/LanguageContext';
import Seo from '../components/Seo';
import { Experience, Skills } from '../components/Sections';

export default function About() {
  const { t } = useLanguage();
  return (
    <>
      <Seo
        title={t.meta.aboutTitle}
        description={t.meta.aboutDescription}
        path="/about"
        type="ProfilePage"
        label={t.nav.about}
      />
      <section className="page-head">
        <h1>{t.about.title}</h1>
        <div className="prose">
          {t.about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </section>

      <Experience />
      <Skills />
    </>
  );
}
