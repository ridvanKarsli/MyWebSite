import { useLanguage } from '../i18n/LanguageContext';
import { contact } from '../i18n/content';
import Seo, { PERSON_ID } from '../components/Seo';
import { ProjectEntry, repositories } from '../components/Sections';
import { GitHubIcon } from '../components/Icons';

export default function Projects() {
  const { t, language } = useLanguage();

  // Projeler JSON-LD'de kaynak kodu bağlantılarıyla birlikte listelenir.
  const repoUrls = (p) => {
    const urls = repositories(p).map((r) => r.url);
    return urls.length === 1 ? urls[0] : urls;
  };

  const projectList = {
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: t.projects.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'SoftwareSourceCode',
          name: p.name,
          description: p.summary,
          codeRepository: repoUrls(p),
          ...(p.live ? { url: p.live } : {}),
          keywords: p.stack.join(', '),
          inLanguage: language,
          author: { '@id': PERSON_ID },
        },
      })),
    },
  };

  return (
    <>
      <Seo
        title={t.meta.projectsTitle}
        description={t.meta.projectsDescription}
        path="/projects"
        type="CollectionPage"
        label={t.nav.projects}
        extra={projectList}
      />
      <section className="page-head">
        <h1>{t.nav.projects}</h1>
        <p className="page-head__intro">{t.projectsPage.intro}</p>
      </section>

      <div className="project-list project-list--detailed">
        {t.projects.map((p) => (
          <ProjectEntry key={p.name} project={p} detailed />
        ))}
      </div>

      <p className="more-note">
        <GitHubIcon />
        <a className="text-link" href={contact.github} target="_blank" rel="noreferrer">
          {t.projectsPage.more}
        </a>
      </p>
    </>
  );
}
