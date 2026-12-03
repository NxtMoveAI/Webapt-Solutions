export const showcase = [
  {
    name: 'Business Websites',
    kind: 'website',
    title: 'A clearer path from visit to enquiry',
    description:
      'Give customers a clear view of what you do, why it matters, and how to contact you.',
    benefits: [
      'Responsive layouts and accessible content',
      'Focused service and enquiry journeys',
      'A maintainable site architecture',
    ],
    service: 'Website Development',
  },
  {
    name: 'AI Automation',
    kind: 'automation',
    title: 'Take repeat work out of your inbox',
    description:
      'Connect routine tasks into a workflow that gives your team the right context at each step.',
    benefits: [
      'Structured intake and lead qualification',
      'Human review for important decisions',
      'Consistent follow-up and handover',
    ],
    service: 'AI & Automation',
  },
  {
    name: 'Business Dashboards',
    kind: 'dashboard',
    title: 'See what needs your attention',
    description:
      'Bring key activity and decisions together in a workspace organised around your team’s priorities.',
    benefits: [
      'Role-based operational views',
      'Connected business data',
      'Actionable reports and activity history',
    ],
    service: 'Custom Software',
  },
  {
    name: 'E-commerce',
    kind: 'commerce',
    title: 'Make buying feel straightforward',
    description:
      'Guide customers from product discovery to checkout with a thoughtful mobile shopping experience.',
    benefits: [
      'Focused catalogue and product pages',
      'Payment and inventory integrations',
      'Order and conversion visibility',
    ],
    service: 'Website Development',
  },
  {
    name: 'Custom Applications',
    kind: 'app',
    title: 'Give your team a purpose-built workspace',
    description:
      'Centre your operation around an application shaped by the tasks people need to complete.',
    benefits: [
      'Access and workflows defined by role',
      'Tools that fit together',
      'Room to extend as requirements evolve',
    ],
    service: 'Application Development',
  },
] as const

export type PreviewKind = (typeof showcase)[number]['kind']
