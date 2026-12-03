import type { PreviewKind } from './showcase'

type Project = {
  slug: string
  name: string
  industry: string
  categories: string[]
  kind: PreviewKind
  description: string
  problem: string
  solution: string
  stack: string[]
  outcome: string
}

export const projectCategories = [
  'Websites',
  'Applications',
  'AI Solutions',
  'UI/UX Design',
  'Business Automation',
]

export const projects: Project[] = [
  {
    slug: 'care-access',
    name: 'Care Access',
    industry: 'Healthcare',
    categories: ['Websites', 'UI/UX Design'],
    kind: 'website',
    description:
      'A patient-facing website concept that makes it easier to discover care and request appointments.',
    problem:
      'Visitors may struggle to identify the right department or know what to prepare before contacting a clinic.',
    solution:
      'A service directory, clear appointment requests, and task-oriented mobile navigation.',
    stack: ['Next.js', 'React', 'Tailwind CSS'],
    outcome:
      'Designed to shorten the path to a relevant appointment request. Outcomes are unmeasured.',
  },
  {
    slug: 'workflow-studio',
    name: 'Workflow Studio',
    industry: 'Professional services',
    categories: ['AI Solutions', 'Business Automation'],
    kind: 'automation',
    description:
      'An enquiry workflow concept that structures incoming requests and routes them for review.',
    problem: 'Details scattered across inboxes make handoffs inconsistent and hard to track.',
    solution:
      'A structured intake workflow that groups context, checks required information, and adds an explicit review step.',
    stack: ['TypeScript', 'Webhook APIs', 'CRM integration'],
    outcome:
      'Designed to reduce duplicate data entry and clarify follow-up ownership. Outcomes are unmeasured.',
  },
  {
    slug: 'operations-desk',
    name: 'Operations Desk',
    industry: 'Manufacturing',
    categories: ['Applications', 'UI/UX Design'],
    kind: 'dashboard',
    description:
      'An operations dashboard concept for reviewing work queues and status across teams.',
    problem:
      'Multiple tracking systems can make it hard to know which tasks are delayed or who owns them.',
    solution:
      'A shared status overview with role-based queues, owner details, and activity history.',
    stack: ['React', 'TypeScript', 'PostgreSQL'],
    outcome:
      'Designed to make exceptions easier to spot during handovers. Outcomes are unmeasured.',
  },
]
