import Script from 'next/script'
import { useEffect, useRef, useState } from 'react'

type Turnstile = {
  render(
    element: HTMLElement,
    config: {
      sitekey: string
      action: string
      callback(token: string): void
      'expired-callback'(): void
      'error-callback'(): void
    },
  ): string
  reset(id: string): void
  remove(id: string): void
}

export function SpamChallenge({
  siteKey,
  onToken,
  resetCount,
}: {
  siteKey: string
  onToken: (value: string) => void
  resetCount: number
}) {
  const mount = useRef<HTMLDivElement>(null)
  const widget = useRef<{ api: Turnstile; id: string } | null>(null)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const api = (window as Window & { turnstile?: Turnstile }).turnstile
    if (!ready || !mount.current || !api) return
    const id = api.render(mount.current, {
      sitekey: siteKey,
      action: 'enquiry',
      callback: (token) => {
        setFailed(false)
        onToken(token)
      },
      'expired-callback': () => onToken(''),
      'error-callback': () => {
        onToken('')
        setFailed(true)
      },
    })
    widget.current = { api, id }
    return () => {
      api.remove(id)
      widget.current = null
    }
  }, [onToken, ready, siteKey])

  useEffect(() => {
    if (resetCount && widget.current) widget.current.api.reset(widget.current.id)
  }, [resetCount])

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onReady={() => setReady(true)}
        onError={() => setFailed(true)}
      />
      <div className="spam-challenge" ref={mount} />
      {failed && (
        <p role="status" className="field-error">
          Spam verification could not load. Reload the page and try again.
        </p>
      )}
    </>
  )
}
