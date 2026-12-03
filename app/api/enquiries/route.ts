import { site } from '@/config/site'
import { enquiryProvider, verifyChallenge } from '@/lib/enquiries/provider'
import { enquirySchema } from '@/lib/enquiries/schema'

const maxBytes = 16_384

function json(status: number, message: string) {
  return Response.json({ message }, { status, headers: { 'Cache-Control': 'no-store' } })
}

class EnquiryBodyError extends Error {}

async function boundedJson(request: Request) {
  const reader = request.body?.getReader()
  if (!reader) throw new EnquiryBodyError()
  const decoder = new TextDecoder('utf-8', { fatal: true })
  let value = ''
  let length = 0
  try {
    while (true) {
      const { done, value: chunk } = await reader.read()
      if (done) break
      length += chunk.length
      if (length > maxBytes) {
        await reader.cancel()
        throw new EnquiryBodyError()
      }
      value += decoder.decode(chunk, { stream: true })
    }
    return JSON.parse(value + decoder.decode()) as unknown
  } finally {
    reader.releaseLock()
  }
}

export async function POST(request: Request) {
  const url = new URL(request.url)
  const origin = request.headers.get('origin')
  if (request.headers.get('sec-fetch-site') === 'cross-site' || (origin && origin !== url.origin && origin !== site.url)) {
    return json(403, 'This enquiry must be sent from the WebApt Solutions site.')
  }
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') return json(415, 'Send an enquiry as JSON.')
  if (Number(request.headers.get('content-length')) > maxBytes) return json(413, 'The enquiry is too large.')

  let body: unknown
  try {
    body = await boundedJson(request)
  } catch (error) {
    return error instanceof EnquiryBodyError ? json(413, 'The enquiry could not be read within the size limit.') : json(400, 'The enquiry could not be read.')
  }

  const result = enquirySchema.safeParse(body)
  if (!result.success) return json(422, 'Please check the enquiry fields and try again.')
  const provider = enquiryProvider()
  if (!provider) return json(503, 'Enquiry delivery is currently unavailable.')
  const { turnstile, website, ...enquiry } = result.data
  if (website) return json(422, 'Please check the enquiry fields and try again.')
  try {
    const hostname = site.url ? new URL(site.url).hostname : url.hostname
    if (!await verifyChallenge(turnstile, hostname)) return json(403, 'Complete the spam verification and try again.')
    await provider.deliver(enquiry)
    return json(200, 'Your enquiry has been sent to WebApt Solutions.')
  } catch {
    return json(502, 'Enquiry delivery could not be confirmed. Please try again later.')
  }
}
