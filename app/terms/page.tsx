import { InteriorHero } from '@/components/layout/interior-hero'
import { pageMetadata } from '@/lib/seo'
const description = 'Draft terms for browsing the WebApt Solutions website and discussing a potential project.'
export const metadata = { ...pageMetadata('Terms & Conditions', description, '/terms'), robots: { index: false, follow: true } }
export default function TermsPage() {
  return <><InteriorHero label="LEGAL" title="Terms & Conditions" description={description} crumbs={[{ title: 'Terms & Conditions' }]} /><section className="section"><div className="container"><div className="prose">
    <div className="legal-draft">Draft requiring business-owner approval before public launch.</div>
    <h2>Website content</h2><p>Service descriptions and concept demonstrations explain potential approaches. Scope, schedules, fees and responsibilities for an engagement are agreed in a separate written proposal or contract.</p>
    <h2>Enquiries</h2><p>Submitting an enquiry requests a conversation. Please keep confidential information out of a first project brief until appropriate arrangements are in place.</p>
    <h2>Final publication</h2><p>The business owner must confirm the legal entity, jurisdiction, contact details, intellectual property terms and any other terms appropriate for the business before public launch.</p>
  </div></div></section></>
}
