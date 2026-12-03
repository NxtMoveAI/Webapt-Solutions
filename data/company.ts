export const principles = [
  'Business-first approach',
  'User-centric design',
  'Scalable technology',
  'Long-term partnership',
]

export const process = [
  {
    title: 'Discover',
    description: 'Understand your business, objectives, challenges and audience.',
  },
  {
    title: 'Strategise',
    description: 'Agree requirements, priorities, timelines and the solution approach.',
  },
  { title: 'Design', description: 'Create wireframes, prototypes and intuitive user experiences.' },
  {
    title: 'Develop',
    description: 'Build the solution using modern, maintainable engineering practices.',
  },
  {
    title: 'Test & Launch',
    description: 'Validate functionality, usability, responsiveness and performance.',
  },
  {
    title: 'Support & Grow',
    description: 'Provide agreed support and explore opportunities to improve.',
  },
]

export const advantages = [
  {
    title: 'Business-first thinking',
    description: 'Understand the business problem before recommending technology.',
  },
  {
    title: 'Tailored solutions',
    description: 'Build around the needs of your customers and your team.',
  },
  { title: 'Modern technology', description: 'Use maintainable, scalable development practices.' },
  {
    title: 'Transparent collaboration',
    description: 'Communicate progress, requirements and expectations clearly.',
  },
  {
    title: 'Quality-focused delivery',
    description: 'Prioritise usability, performance and reliability.',
  },
  {
    title: 'Long-term value',
    description: 'Plan for future improvements and business growth from the beginning.',
  },
]

export const engagements = [
  {
    title: 'Digital Launch',
    description: 'For startups and small businesses establishing their online presence.',
    capabilities: [
      'Website design and development',
      'Responsive layouts',
      'Business enquiry forms',
      'Basic SEO setup',
      'Deployment assistance',
    ],
    action: 'Request a Quote',
    service: 'Website Development',
  },
  {
    title: 'Business Growth',
    description:
      'For growing businesses that need stronger digital capabilities and connected tools.',
    capabilities: [
      'Custom website development',
      'Advanced integrations',
      'Lead management',
      'Analytics integration',
      'Workflow automation',
    ],
    action: 'Discuss Your Requirements',
    service: 'Business Integrations',
  },
  {
    title: 'Custom Technology Solutions',
    description: 'For teams that need tailored software and AI-powered capabilities.',
    capabilities: [
      'Custom software',
      'AI agents',
      'Business automation',
      'API integrations',
      'Scalable application development',
    ],
    action: 'Book a Consultation',
    service: 'Custom Software',
  },
]

export type Testimonial = {
  name: string
  designation: string
  company: string
  photograph: string
  quote: string
  projectCategory: string
}

export const testimonials: Testimonial[] = []
