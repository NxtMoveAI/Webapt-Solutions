export function enquiriesLinkFor(service?: string) {
  return service ? '/contact?service=' + encodeURIComponent(service) + '#enquiry' : '/#contact'
}
