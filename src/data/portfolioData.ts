export type ProjectCategory = 'all' | 'saas' | 'cloud' | 'web';
export type AccentColor = 'cyan' | 'violet' | 'emerald' | 'rose';

export interface ProjectItem {
  id: string;
  title: string;
  modalTitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  accentTone: 'primary' | 'violet';
  shortDesc: string;
  fullDesc: string;
  techStack?: string;
  modalTechStack?: string;
  image: string;
  imageAlt: string;
  additionalImages?: { src: string; alt: string }[];
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  icon: string;
  accentTone: 'primary' | 'violet';
  items: {
    name: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  period: string;
  description: string;
  dotTone: 'primary' | 'violet' | 'muted';
}

export const PORTRAIT_IMAGE = '/assets/images/indunil-dhanaranga.jpg';

export const HERO_METRICS = [
  { label: 'Professional Experience', mobileLabel: 'Experience', value: '3+', tone: 'primary' as const },
  { label: 'Current Role', mobileLabel: 'Role', value: 'Level 3', tone: 'neutral' as const },
  { label: 'Focus Areas', mobileLabel: 'Focus', value: 'ERP · CRM · OMS', tone: 'secondary' as const },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend',
    title: 'Backend Engineering',
    icon: 'dns',
    accentTone: 'primary',
    items: [
      { name: 'Laravel / PHP' },
      { name: 'CodeIgniter 3' },
      { name: 'REST APIs and service-layer design' },
      { name: 'Validation, background jobs and queues' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'deployed_code',
    accentTone: 'violet',
    items: [
      { name: 'JavaScript, jQuery and Blade' },
      { name: 'HTML and CSS' },
      { name: 'Next.js and React' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: 'cloud_done',
    accentTone: 'primary',
    items: [
      { name: 'MySQL and PostgreSQL' },
      { name: 'Relational modelling and migrations' },
      { name: 'Query optimisation and transactional workflows' },
    ],
  },
  {
    id: 'architecture',
    title: 'Architecture & Domain',
    icon: 'account_tree',
    accentTone: 'violet',
    items: [
      { name: 'Multi-tenant ERP, CRM and OMS' },
      { name: 'Inventory, warehouse, returns and fulfilment' },
      { name: 'Courier settlement and reporting' },
    ],
  },
  {
    id: 'cloud-tools',
    title: 'Delivery & Support',
    icon: 'cloud_done',
    accentTone: 'primary',
    items: [
      { name: 'Git and data migrations' },
      { name: 'Production support and team coordination' },
      { name: 'Issue investigation and operational troubleshooting' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'fochant-erp',
    title: 'Fochant Multi-Tenant ERP',
    modalTitle: 'Fochant ERP & Marketplace Platform',
    category: 'saas',
    categoryLabel: 'Multi-Tenant SaaS ERP',
    accentTone: 'primary',
    shortDesc: 'A SaaS ERP platform for business setup, centralized marketplaces and company workflows.',
    fullDesc:
      'Fochant is a multi-tenant SaaS ERP and commerce platform. It supports business onboarding and setup alongside centralized marketplace operations for Foyo and Fochant Dropshipping. Businesses can then use tailored ERP workflows, including Aryans ERP for complex company operations and commission management.',
    techStack: 'Laravel · PHP',
    modalTechStack: 'Multi-tenant SaaS · Laravel · PHP',
    image: '/assets/images/fochant-commerce-ops.png',
    imageAlt: 'Fochant ERP dashboard showing order, product and business summaries',
    highlights: [
      'Multi-tenant SaaS business setup and administration',
      'Central marketplace workflows for Foyo and Fochant Dropshipping',
      'Business-specific ERP workflows, including Aryans ERP',
      'Company operations and commission management',
    ],
  },
  {
    id: 'aryans',
    title: 'Aryans.lk ERP & POS',
    modalTitle: 'Aryans.lk ERP & POS Suite',
    category: 'saas',
    categoryLabel: 'Enterprise SaaS',
    accentTone: 'primary',
    shortDesc: 'A Fochant-powered ERP for Aryans retail operations, complex workflows and commissions.',
    fullDesc:
      'Aryans ERP is a business-specific system built on the Fochant platform. It supports complex company workflows across orders, sales, product and stock management, franchise operations, point of sale and commissions.',
    techStack: 'Laravel · PHP',
    modalTechStack: 'Laravel · PHP',
    image: '/assets/images/aryans-dashboard.png',
    imageAlt: 'Aryans.lk ERP and POS dashboard showing order summaries and sales status cards',
    additionalImages: [{ src: '/assets/images/aryans-dashboard-detail.png', alt: 'Aryans.lk ERP dashboard showing additional order and inventory status cards' }],
    highlights: [
      'Order, revenue and average order value summaries',
      'Order status and inventory views',
      'Franchise operations and point of sale tools',
    ],
  },
  {
    id: 'parcelroute',
    title: 'ParcelRoute Logistics',
    modalTitle: 'ParcelRoute Logistics',
    category: 'cloud',
    categoryLabel: 'Cloud Platform',
    accentTone: 'violet',
    shortDesc: 'A logistics workspace for branch orders, parcel transfers and delivery operations.',
    fullDesc:
      'A branch operations platform for tracking orders, receiving and transferring parcels, assigning deliveries and managing riders.',
    techStack: 'Next.js frontend · Laravel',
    modalTechStack: 'Next.js frontend · Laravel backend',
    image: '/assets/images/parcelroute-logistics.png',
    imageAlt: 'ParcelRoute Logistics operations dashboard showing branch operations and parcel tracking metrics',
    highlights: [
      'Branch workspace and order overview',
      'Parcel transfer and receipt workflows',
      'Rider and delivery management',
    ],
  },
  {
    id: 'salon',
    title: 'Salon SaaS Suite',
    modalTitle: 'Salon SaaS Suite',
    category: 'saas',
    categoryLabel: 'Enterprise SaaS',
    accentTone: 'primary',
    shortDesc: 'Salon appointments, services, billing and day to day branch management.',
    fullDesc:
      'Salon management system for appointments, teams, services and products, point of sale, customer bills and branch administration.',
    techStack: 'Next.js frontend · Laravel',
    modalTechStack: 'Next.js frontend · Laravel backend',
    image: '/assets/images/salon-saas.png',
    imageAlt: 'Salon SaaS owner dashboard showing appointments, services and branch management',
    highlights: [
      'Appointment and team management',
      'Services, products and point of sale',
      'Customer bills, branches and reports',
    ],
  },
  {
    id: 'idk',
    title: 'IDKsolution Platform',
    modalTitle: 'IDKsolution Studio Platform',
    category: 'web',
    categoryLabel: 'Web Experience',
    accentTone: 'primary',
    shortDesc: 'IDKsolution website for its software services, selected work and project enquiries.',
    fullDesc:
      'IDKsolution presents its web and software services, selected work and project enquiry options.',
    techStack: 'Next.js · React',
    modalTechStack: 'Next.js · React',
    image: '/assets/images/idksolution-platform.png',
    imageAlt: 'IDKsolution agency website presenting custom web apps and SaaS software',
    highlights: [
      'Custom web app and software service information',
      'Selected work and service navigation',
      'Project estimate enquiry entry point',
    ],
  },
  {
    id: 'ceylon',
    title: 'Ceylon Trails Lanka',
    modalTitle: 'Ceylon Trails Lanka',
    category: 'web',
    categoryLabel: 'Web Experience',
    accentTone: 'primary',
    shortDesc: 'A Sri Lanka travel website for exploring destinations and getting in touch about tours.',
    fullDesc:
      'Ceylon Trails Lanka is a Laravel monolithic application using Blade. Its website introduces Sri Lankan travel and destinations and provides ways to contact the agency.',
    techStack: 'Laravel · Blade',
    modalTechStack: 'Laravel monolith · Blade',
    image: '/assets/images/ceylon-trails-lanka.png',
    imageAlt: 'Ceylon Trails Lanka travel website featuring a Sri Lankan destination and tour information',
    highlights: [
      'Destination and travel information',
      'Tour enquiry and contact navigation',
      'Laravel monolith with Blade views',
    ],
  },
  {
    id: 'fochant-crm',
    title: 'Fochant CRM',
    modalTitle: 'Fochant CRM',
    category: 'saas',
    categoryLabel: 'Enterprise SaaS',
    accentTone: 'primary',
    shortDesc: 'Customer complaints, inquiries, agent activity, case outcomes and commission tracking.',
    fullDesc:
      'Fochant CRM supports customer and follow-up workflows alongside complaint and inquiry operations. Its dashboard summarizes case outcomes, agent activity, and pending, approved, and paid commissions.',
    techStack: 'Laravel · PHP',
    modalTechStack: 'Laravel · PHP',
    image: '/assets/images/fochant-crm-dashboard.png',
    imageAlt: 'Fochant CRM dashboard with case, commission, agent and customer summaries',
    highlights: [
      'Customer complaint and inquiry dashboards',
      'Case outcomes and agent performance summaries',
      'Pending, approved and paid commission totals',
    ],
  },
  {
    id: 'foyo-marketplace',
    title: 'Foyo Online Marketplace',
    modalTitle: 'Foyo Online Marketplace',
    category: 'web',
    categoryLabel: 'Online Marketplace',
    accentTone: 'violet',
    shortDesc: 'A centralized Fochant marketplace for product discovery and online shopping in LKR.',
    fullDesc:
      'Foyo is one of the centralized marketplaces in the Fochant platform. It provides product search, category navigation, promotional deals, customer sign-in, a shopping cart and LKR pricing. Fochant also operates a separate Dropshipping marketplace.',
    techStack: 'Next.js · Laravel API',
    modalTechStack: 'Next.js frontend · Laravel API',
    image: '/assets/images/foyo-marketplace.png',
    imageAlt: 'Foyo online marketplace home page showing product search, category navigation and seasonal offers',
    highlights: [
      'Product search and category browsing',
      'Seasonal offers and product deals',
      'Shopping cart and LKR pricing',
    ],
  },
  {
    id: 'nomadic-ventures',
    title: 'Nomadic Ventures Office System',
    modalTitle: 'Nomadic Ventures Office System',
    category: 'saas',
    categoryLabel: 'Travel Operations System',
    accentTone: 'violet',
    shortDesc: 'Tour planning, hotel bookings, agency operations and client billing in one system.',
    fullDesc:
      'A Laravel monolithic office management system for travel and tourism agencies. It supports tour planning, hotel and transport management, internal operations, accounts, and client billing.',
    techStack: 'Laravel · Blade',
    modalTechStack: 'Laravel monolith · Blade',
    image: '/assets/images/nomadic-ventures-office-system.png',
    imageAlt: 'Nomadic Ventures travel office dashboard with tour and hotel booking summaries',
    highlights: [
      'Tour planning and tour status management',
      'Hotel booking and room status tracking',
      'Transport, internal operations and accounts',
      'Client billing and agency workflow support',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'fochant-technologies',
    title: 'Software Engineer — Level 3 / Team Lead',
    period: 'Current',
    description:
      'Fochant Technologies. Develop and support a multi-tenant SaaS ERP platform and its business systems. The work spans business setup, marketplace operations, company-specific ERP workflows, commissions, orders, purchasing, inventory, fulfilment, returns and reporting.',
    dotTone: 'primary',
  },
  {
    id: 'bsc-computer-science',
    title: 'Bachelor of Computer Science (Hons)',
    period: 'Information and Communication Technology',
    description: 'University of Jaffna',
    dotTone: 'muted',
  },
];

