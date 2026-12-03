import { site } from '@/config/site'
import { InteriorHero } from '@/components/layout/interior-hero'
import { pageMetadata } from '@/lib/seo'
const description = 'Draft terms for browsing the WebApt Solutions website (a brand under Navlore AI Technologies LLP) and discussing a potential project.'
export const metadata = { ...pageMetadata('Terms & Conditions', description, '/terms'), robots: { index: false, follow: true } }
export default function TermsPage() {
  return <><InteriorHero label="LEGAL" title="Terms & Conditions" description={description} crumbs={[{ title: 'Terms & Conditions' }]} /><section className="section"><div className="container"><div className="prose">
    <div className="legal-draft">Draft requiring business-owner approval before public launch.</div>
    <p>WebApt Solutions is a brand under {site.legalName}.</p>
    <h2>Website content</h2><p>Service descriptions and concept demonstrations explain potential approaches. Scope, schedules, fees and responsibilities for an engagement with {site.legalName} are agreed in a separate written proposal or contract.</p>
    <h2>Enquiries</h2><p>Submitting an enquiry requests a conversation with {site.legalName}. Please keep confidential information out of a first project brief until appropriate arrangements are in place.</p>
    <h2>Final publication</h2><p>{site.legalName} must confirm the jurisdiction, intellectual property terms and any other terms appropriate for the business before public launch. Confirmed contact details are <a href={'mailto:' + site.contact.email}>{site.contact.email}</a> and <a href={'tel:' + site.contact.phone.replace(/[^+\d]/g, '')}>{site.contact.phone}</a>.</p>
  </div></div></section></>
}
