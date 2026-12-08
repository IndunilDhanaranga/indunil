import App from '../App';
import { PROJECTS } from '../data/portfolioData';
import { FAQ_ITEMS } from '../data/seoContent';

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.APP_URL;
const siteUrl = configuredSiteUrl && (configuredSiteUrl.startsWith('https://') || configuredSiteUrl.startsWith('http://'))
  ? configuredSiteUrl.replace(/\/$/, '')
  : undefined;

const structuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Indunil Dhanaranga',
    jobTitle: 'Software Engineer Level 3 / Team Lead',
    description:
      'Software Engineer in Sri Lanka working on Fochant’s multi-tenant SaaS ERP, centralized marketplaces and business-specific ERP, CRM and commission workflows.',
    ...(siteUrl ? { url: siteUrl } : {}),
    email: 'indunildhanaranga@gmail.com',
    telephone: '+94 76 600 4814',
    sameAs: ['https://www.linkedin.com/in/indunildhanaranga'],
    address: { '@type': 'PostalAddress', addressCountry: 'LK' },
    worksFor: { '@type': 'Organization', name: 'Fochant Technologies' },
    knowsAbout: [
      'Laravel',
      'PHP',
      'CodeIgniter 3',
      'REST APIs',
      'MySQL',
      'PostgreSQL',
      'Multi-tenant ERP',
      'SaaS business platforms',
      'Centralized marketplaces',
      'CRM workflows',
      'Warehouse and inventory operations',
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Indunil Dhanaranga Portfolio',
    description:
      'Portfolio of Indunil Dhanaranga, Software Engineer Level 3 and Team Lead in Sri Lanka.',
    inLanguage: 'en-LK',
    ...(siteUrl ? { url: siteUrl } : {}),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Selected software systems by Indunil Dhanaranga',
    itemListElement: PROJECTS.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'CreativeWork',
        name: project.title,
        description: project.fullDesc,
        image: siteUrl ? new URL(project.image, siteUrl).toString() : undefined,
      },
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  },
];

export default function Page() {
  const jsonLd = JSON.stringify(structuredData).replace(/</g, '\\u003c');

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <App />
    </>
  );
}
