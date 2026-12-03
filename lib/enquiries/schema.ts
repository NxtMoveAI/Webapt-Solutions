import { z } from 'zod'
import { budgets, enquiryServices } from '@/config/enquiry'
import { industries } from '@/data/industries'

export const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Enter your full name.').max(100),
  company: z.string().trim().max(120),
  email: z.email('Enter a valid email address.').max(254),
  phone: z
    .string()
    .trim()
    .max(30)
    .refine(
      (value) => !value || (/^[+\d() .-]+$/.test(value) && value.replace(/\D/g, '').length >= 7),
      'Enter a valid phone number.',
    ),
  industry: z
    .string()
    .refine(
      (value) =>
        !value || value === 'Other' || industries.some((industry) => industry.name === value),
      'Select an industry from the list.',
    ),
  service: z.enum(enquiryServices, 'Select a service.'),
  budget: z.union([z.literal(''), z.enum(budgets)], 'Select a budget from the list.'),
  description: z
    .string()
    .trim()
    .min(15, 'Describe your project in at least 15 characters.')
    .max(3000),
  consent: z.boolean().refine(Boolean, 'Please confirm your privacy consent.'),
  website: z.string().max(0, 'Invalid submission.'),
  turnstile: z.string().max(2048),
})

export type EnquiryInput = z.input<typeof enquirySchema>
export type Enquiry = Omit<z.output<typeof enquirySchema>, 'website' | 'turnstile'>
