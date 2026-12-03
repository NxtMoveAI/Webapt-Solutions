export type Service = {
  slug: string
  icon: 'web' | 'spark' | 'code' | 'design' | 'app' | 'growth' | 'integration' | 'shield'
  name: string
  description: string
  overview: string
  capabilities: string[]
  enquiry: string
}

export const services: Service[] = [
  {
    slug: 'website-design-development',
    icon: 'web',
    name: 'Website Design & Development',
    enquiry: 'Website Development',
    description:
      'Fast, responsive websites that establish credibility and turn visitors into customers.',
    overview:
      'A strong website answers the questions your customers bring to it and makes the next step clear. We plan the content and journeys first, then design and build a site your team can maintain as the business evolves.',
    capabilities: [
      'Corporate websites',
      'Business websites',
      'Landing pages',
      'E-commerce websites',
      'Website redesign',
      'Responsive development',
    ],
  },
  {
    slug: 'ai-solutions-automation',
    icon: 'spark',
    name: 'AI Solutions & Automation',
    enquiry: 'AI & Automation',
    description: 'Reduce repetitive work and improve how information moves through your business.',
    overview:
      'We start with a workflow your team already understands, define what software can handle reliably, and build in review where people need to make decisions. The aim is to give your team time back while keeping ownership clear.',
    capabilities: [
      'AI-powered chatbots',
      'Custom AI agents',
      'Workflow automation',
      'Lead management automation',
      'Document processing',
      'Business process automation',
    ],
  },
  {
    slug: 'custom-software-development',
    icon: 'code',
    name: 'Custom Software Development',
    enquiry: 'Custom Software',
    description: 'Purpose-built tools that adapt to how your business operates and grows.',
    overview:
      'When spreadsheets and off-the-shelf tools start to work against your team, a focused application can bring the workflow together. We clarify roles, data, and priorities before choosing the right architecture.',
    capabilities: [
      'Business management applications',
      'CRM solutions',
      'Internal tools',
      'Admin dashboards',
      'SaaS applications',
      'Reporting systems',
    ],
  },
  {
    slug: 'ui-ux-design',
    icon: 'design',
    name: 'UI/UX Design',
    enquiry: 'UI/UX Design',
    description:
      'Intuitive interfaces that help people complete tasks and support your business objectives.',
    overview:
      'We map the tasks people need to complete and make decisions visible through prototypes. Research, iteration, and reusable design patterns keep the experience consistent as features grow.',
    capabilities: [
      'User research',
      'Website design',
      'Application design',
      'Wireframing',
      'Interactive prototypes',
      'Design systems',
    ],
  },
  {
    slug: 'application-development',
    icon: 'app',
    name: 'Application Development',
    enquiry: 'Application Development',
    description: 'Scalable digital applications for the services your customers use every day.',
    overview:
      'A portal or application can give customers a practical way to book, manage, or track a service. We plan the core interactions, access rules, and integrations so the first release can support a real workflow.',
    capabilities: [
      'Progressive web applications',
      'Customer portals',
      'Mobile-responsive applications',
      'Business applications',
      'Booking and scheduling platforms',
    ],
  },
  {
    slug: 'digital-growth-solutions',
    icon: 'growth',
    name: 'Digital Growth Solutions',
    enquiry: 'Digital Growth Solutions',
    description: 'Help more people find your business and give them a clear path to enquire.',
    overview:
      'We look at how visitors arrive, what questions they need answered, and where they drop off. Improvements can then be prioritised and measured through the data your team can actually use.',
    capabilities: [
      'Technical SEO',
      'Performance optimisation',
      'Lead generation pages',
      'Analytics integration',
      'Conversion optimisation',
    ],
  },
  {
    slug: 'api-business-integrations',
    icon: 'integration',
    name: 'API & Business Integrations',
    enquiry: 'Business Integrations',
    description:
      'Connect your applications so information reaches the people and tools that need it.',
    overview:
      'We identify the system responsible for each piece of data, then design how updates, failures, and retries should work between platforms. This makes connected workflows easier to operate and troubleshoot.',
    capabilities: [
      'CRM integrations',
      'Payment gateway integrations',
      'WhatsApp integrations',
      'Third-party APIs',
      'Business communication tools',
    ],
  },
  {
    slug: 'website-maintenance-support',
    icon: 'shield',
    name: 'Website Maintenance & Support',
    enquiry: 'Other',
    description: 'Keep your website reliable, secure, and up to date as business needs change.',
    overview:
      'A maintenance plan can cover routine changes and provide a process for handling issues. We agree the responsibilities and priorities around your existing site, hosting, and publishing workflow.',
    capabilities: [
      'Website monitoring',
      'Performance improvements',
      'Security updates',
      'Bug fixes',
      'Content updates',
      'Technical support',
    ],
  },
]
