// Edit this file only: the whole site renders from it.
export const profile = {
  name: 'Ihsan A T',
  first: 'Ihsan',
  roles: ['Full-Stack Developer', 'Software Consultant', 'Tech Advisor', 'AI Solutions Builder', 'Mobile App Builder'],
  tagline: 'I turn ideas into fast, secure web and mobile products, from database to deployment.',
  about: [
    'I am a full-stack developer and tech advisor who builds complete products, from the first idea to a live, maintained system. My daily toolkit is Python, Django, FastAPI, React and React Native, backed by PostgreSQL and Redis, and shipped with Docker on AWS, where I am most experienced across many of its services, and on GCP.',
    'I design the interface, write the REST APIs, model the data, set up servers, SSL and backups, and publish apps to the App Store and Google Play. I also build AI agents that use tools and your own knowledge base, running on Claude or local models.',
    'As a tech advisor I help teams pick the right tools and architecture, so the technology serves the business and not the other way around.',
  ],
  linkedin: 'https://www.linkedin.com/in/ihsan-at/',
  x: 'https://x.com/imIhzan',
  github: 'https://github.com/ihzanat',
  email: 'ehzaaan@gmail.com',
  whatsapp: [
    { label: '+91 88480 12919', num: '918848012919' },
    { label: '+973 3226 7991', num: '97332267991' },
  ],
  contactEndpoint: 'https://webstersolution.com/wrk-contact/',
}

export const services = [
  { icon: 'globe', title: 'Web Apps', text: 'Django + DRF back-ends and React front-ends, PostgreSQL schemas, auth and optimized queries.' },
  { icon: 'phone', title: 'Mobile Apps', text: 'React Native for iOS & Android: real-time chat, payments, push, and store releases.' },
  { icon: 'building', title: 'Business Websites & Portals', text: 'Custom CRM, CMS and staff portals for admin, HR, admissions and marketing.' },
  { icon: 'cog', title: 'ERP & Management Systems', text: 'School, inventory, licence and complaint/ticketing systems with roles, SLAs and reports.' },
  { icon: 'plug', title: 'APIs & Integrations', text: 'REST APIs, payments, email/WhatsApp/Telegram notifications and third-party services.' },
  { icon: 'cloud', title: 'Hosting & Deployment', text: 'Deep AWS experience across many services, plus GCP. Docker, Nginx, Apache and Caddy, domains, DNS, SSL, backups and monitoring.' },
  { icon: 'cart', title: 'E-Commerce (Shopify)', text: 'Store setup, themes, apps, SEO and responsive, secure checkout.' },
  { icon: 'chart', title: 'Digital Marketing', text: 'Meta & Google Ads, pixel retargeting, Search Console, Analytics and Business Profile.' },
  { icon: 'brain', title: 'AI Agents & Automation', text: 'Custom AI copilots with tool use and RAG over your own data, running on Claude or local LLMs, with live streaming UIs.' },
  { icon: 'spark', title: 'Tech Advisory', text: 'Architecture reviews, tool selection and roadmaps for teams and founders.' },
]

export const projects = [
  { title: 'Capital School Bahrain', kind: 'School Ecosystem', cat: 'Portal', feature: true, text: 'Far more than a school website: one platform, one URL, serving a whole suite of portals and internal systems for every department.', modules: ['Website & CMS', 'CRM', 'Career Portal', 'Admissions', 'HR', 'Staff Portal', 'Marketing'], tags: ['Django', 'HTML5', 'JavaScript', 'AWS'], link: 'https://capitalschoolbahrain.com/' },
  { title: 'Smart BMS Copilot', kind: 'AI Agent', cat: 'AI', feature: true, text: 'An on-premise AI copilot for Schneider EcoStruxure building management systems. It collects live sensor and alarm data over OPC UA, then lets operators ask questions about their building in plain language, with on-demand reports and a simple operations dashboard. Fully air-gapped, with no cloud dependency.', modules: ['Chat over live BMS data', 'OPC UA data collector', 'Alarm tracking', 'On-demand reports', 'Operations dashboard', 'Local LLM (Ollama)', 'Air-gapped'], tags: ['Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'TimescaleDB', 'OPC UA', 'Ollama'], link: '' },
  { title: 'Resolve', kind: 'Complaints Portal', cat: 'Portal', text: 'Complaint and ticket management with SLA clocks, holiday calendars, staff workflows, branded emails and reports.', tags: ['Django', 'React', 'Docker'], link: 'https://resolve.capitalschoolbahrain.com/' },
  { title: 'CSB Marketplace', kind: 'Marketplace', cat: 'Portal', text: 'Online marketplace for the Capital School community.', tags: ['Django', 'Python'], link: 'https://marketplace.capitalschoolbahrain.com/' },
  { title: 'Directory', kind: 'Directory Platform', cat: 'Web', text: 'Searchable directory platform with listings and admin management.', tags: ['Django', 'React'], link: 'https://dir.doordropp.com/' },
  { title: 'iShout', kind: 'Platform', cat: 'Web', text: 'Connect with your favorite celebrities, with multiple modules for a smooth user experience.', tags: ['Python', 'Django', 'DRF', 'FastAPI', 'React', 'PostgreSQL', 'AWS'], link: 'https://ishout.io/' },
  { title: 'iShout Talent', kind: 'Mobile App', cat: 'Mobile', text: 'User-friendly cross-platform app with API integration, shipped to the stores.', tags: ['React Native', 'Postman', 'Xcode', 'Android Studio'], link: 'https://play.google.com/store/apps/details?id=com.ishouttalent&hl=en_SG' },
  { title: 'WizWatch', kind: 'Monitoring', cat: 'Web', text: 'All emergency notifications in one app, delivered via WhatsApp, Telegram, iMessage and email through a proxy mail server.', tags: ['Django', 'JavaScript', 'SQLite', 'AppleScript'], link: 'https://wizardengineering.co/wizwatch/' },
  { title: 'DoorDropp', kind: 'E-Commerce', cat: 'Web', text: 'Platform where local businesses receive orders and delivery agents manage deliveries.', tags: ['Django', 'jQuery', 'PostgreSQL'], link: 'https://doordropp.com/' },
  { title: 'Shop Bader Al Safar', kind: 'Fashion Store', cat: 'Shopify', text: 'Custom-themed store for a celebrity brand, built for speed, SEO and responsiveness.', tags: ['Shopify', 'SEO'], link: 'https://shopbaderalsafar.com/' },
  { title: 'MECOS Bahrain', kind: 'Business Website', cat: 'Web', text: 'Business website with CRM, CMS and marketing modules.', tags: ['Django', 'JavaScript'], link: 'https://mecosbh.com/' },
  { title: 'Webster Solutions', kind: 'Business Website', cat: 'Web', text: 'Corporate site with CRM, CMS and marketing modules.', tags: ['Django', 'jQuery'], link: 'https://webstersolution.com/' },
  { title: 'Al Safar Group', kind: 'Business Website', cat: 'Web', text: 'Static site with ongoing updates, security and backups.', tags: ['WordPress', 'PHP'], link: 'https://alsafargroup.com/' },
]

export const stack = ['Python', 'Django', 'DRF', 'FastAPI', 'React', 'React Native', 'TypeScript', 'PostgreSQL', 'Redis', 'AWS', 'GCP', 'Docker', 'Linux', 'Shopify', 'WordPress', 'Postman', 'Git', 'Nginx', 'Apache', 'Caddy', 'Google Ads', 'Meta Ads']

export const stats = [
  { n: 9, suffix: '+', label: 'Live projects' },
  { n: 10, suffix: '', label: 'Services' },
  { n: 3, suffix: '', label: 'Web · iOS · Android' },
]

export const subjects = ['General Inquiry', 'Software Development Inquiry', 'Web Development Inquiry', 'Mobile App Development Inquiry', 'E-Commerce Inquiry', 'Meta and Google Ads Inquiry']
