import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../i18n/LanguageContext';
import { DEFAULT_LANGUAGE, LANGUAGES, localizePath } from '../i18n/paths';
import { contact } from '../i18n/content';

export const SITE = 'https://www.ridvankarsli.com';
export const PERSON_ID = `${SITE}/#person`;
const WEBSITE_ID = `${SITE}/#website`;
const OG_LOCALE = { tr: 'tr_TR', en: 'en_US' };

const absolute = (path, language) => SITE + localizePath(path, language);

// Yapılandırılmış veri (schema.org). Bilgiler sitede görünen içerikten (content.js) üretilir,
// böylece şema ile sayfa metni hep tutarlı kalır.
function personNode(t, language) {
  const current = t.experience[0]; // listenin ilk kaydı şu anki iş
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Rıdvan Şevki Karslı',
    alternateName: 'Rıdvan Karslı',
    url: absolute('/', language),
    description: t.meta.homeDescription,
    jobTitle: current.role,
    worksFor: { '@type': 'Organization', name: current.company },
    address: {
      '@type': 'PostalAddress',
      addressLocality: language === 'tr' ? 'İzmir' : 'Izmir',
      addressCountry: 'TR',
    },
    alumniOf: t.education.map((e) => ({ '@type': 'CollegeOrUniversity', name: e.school })),
    knowsAbout: [...new Set(t.skills.flatMap((row) => row.items))],
    email: `mailto:${contact.email}`,
    sameAs: [contact.github, contact.linkedin],
  };
}

function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE}/`,
    name: 'Rıdvan Şevki Karslı',
    inLanguage: LANGUAGES,
    author: { '@id': PERSON_ID },
    publisher: { '@id': PERSON_ID },
  };
}

/**
 * Her sayfanın <head> bilgileri: başlık, açıklama, canonical, dil karşılıkları (hreflang),
 * Open Graph / Twitter önizlemesi ve JSON-LD.
 *
 * type:  schema.org sayfa türü (WebPage, ProfilePage, CollectionPage, ContactPage)
 * label: içerik haritasında (breadcrumb) görünecek kısa ad; ana sayfa için boş bırakılır
 * extra: sayfa düğümüne eklenecek ek alanlar (ör. proje listesi)
 */
export default function Seo({ title, description, path = '/', type = 'WebPage', label, extra, noindex = false }) {
  const { t, language } = useLanguage();
  const desc = description || t.meta.homeDescription;
  const canonical = absolute(path, language);

  const page = {
    '@type': type,
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: title,
    description: desc,
    inLanguage: language,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': PERSON_ID },
    ...(type === 'ProfilePage' ? { mainEntity: { '@id': PERSON_ID } } : {}),
    ...extra,
  };

  const graph = [websiteNode(), personNode(t, language), page];
  if (label) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.nav.home, item: absolute('/', language) },
        { '@type': 'ListItem', position: 2, name: label, item: canonical },
      ],
    });
  }

  return (
    <Helmet>
      <html lang={language} />
      <title>{title}</title>
      <meta name="description" content={desc} />
      {noindex && <meta name="robots" content="noindex" />}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={canonical} />
      <meta property="og:locale" content={OG_LOCALE[language]} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={desc} />
      {!noindex && <link rel="canonical" href={canonical} />}
      {!noindex &&
        LANGUAGES.map((l) => <link key={l} rel="alternate" hreflang={l} href={absolute(path, l)} />)}
      {!noindex && <link rel="alternate" hreflang="x-default" href={absolute(path, DEFAULT_LANGUAGE)} />}
      {!noindex && (
        <script type="application/ld+json">
          {JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}
        </script>
      )}
    </Helmet>
  );
}
