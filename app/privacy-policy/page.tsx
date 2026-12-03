import { site } from '@/config/site'
import { InteriorHero } from '@/components/layout/interior-hero'
import { pageMetadata } from '@/lib/seo'
const description = 'Draft information about how WebApt Solutions (a brand under Navlore AI Technologies LLP) could handle personal information submitted through this website.'
export const metadata = { ...pageMetadata('Privacy Policy', description, '/privacy-policy'), robots: { index: false, follow: true } }
export default function PrivacyPage() {
  return <><InteriorHero label="LEGAL" title="Privacy Policy" description={description} crumbs={[{ title: 'Privacy Policy' }]} /><section className="section"><div className="container"><div className="prose">
    <div className="legal-draft">Draft requiring business-owner approval before public launch.</div>
    <p>WebApt Solutions is a brand under {site.legalName}.</p>
    <h2>Project enquiries</h2><p>When enquiry delivery is enabled, the form asks for contact details, the service you need and a short project brief. Please share only the information needed to discuss your project. The intended purpose is to review your request and respond to you.</p>
    <h2>Processing and retention</h2><p>An approved delivery and spam verification provider may process enquiry data. {site.legalName} must confirm those providers, retention periods, any transfers and the applicable rights before publishing the final policy.</p>
    <h2>Questions and requests</h2><p>The final policy will confirm how {site.legalName} handles privacy questions or requests to exercise applicable rights. For current enquiries, contact <a href={'mailto:' + site.contact.email}>{site.contact.email}</a>.</p>
  </div></div></section></>
}
