'use client'

import { useSearchParams } from 'next/navigation'
import { enquiryServices } from '@/config/enquiry'
import { EnquiryForm } from './enquiry-form'

export function ContactEnquiry({ available }: { available: boolean }) {
  const requested = useSearchParams().get('service')
  const service = enquiryServices.find((option) => option === requested)
  return <EnquiryForm key={service} available={available} initialService={service} />
}
