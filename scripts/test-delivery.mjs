import assert from 'node:assert/strict'
import { spawn, spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import ts from 'typescript'

const root = dirname(dirname(fileURLToPath(import.meta.url)))

function compileForNode(outDir) {
  const files = [
    'config/site.ts',
    'config/enquiry.ts',
    'data/industries.ts',
    'lib/enquiries/schema.ts',
    'lib/enquiries/email.ts',
    'lib/enquiries/provider.ts',
    'app/api/enquiries/route.ts',
  ]
  for (const rel of files) {
    const srcPath = join(root, rel)
    const source = readFileSync(srcPath, 'utf8')
    const rewritten = source.replace(/from ['"]@\/([^'"]+)['"]/g, (_, target) => {
      const fromDir = dirname(join(outDir, rel))
      const toFile = join(outDir, target + '.mjs')
      let relImport = resolve(toFile).replace(resolve(fromDir), '').replace(/\\/g, '/')
      if (relImport.startsWith('/')) relImport = '.' + relImport
      else relImport = './' + relImport
      // Compute proper relative path via posix/path
      const fromParts = resolve(fromDir).split(/[/\\]/)
      const toParts = resolve(toFile).split(/[/\\]/)
      while (fromParts.length && toParts.length && fromParts[0].toLowerCase() === toParts[0].toLowerCase()) {
        fromParts.shift()
        toParts.shift()
      }
      const prefix = fromParts.length ? '../'.repeat(fromParts.length) : './'
      return `from '${prefix}${toParts.join('/')}'`
    })
    const transpiled = ts.transpileModule(rewritten, {
      compilerOptions: {
        module: ts.ModuleKind.ESNext,
        target: ts.ScriptTarget.ES2022,
      },
      fileName: srcPath,
    })
    const dest = join(outDir, rel.replace(/\.ts$/, '.mjs'))
    mkdirSync(dirname(dest), { recursive: true })
    const finalJs = transpiled.outputText
      .replace(/from ['"](\.[^'"]+)['"]/g, (full, p) => (p.endsWith('.mjs') ? full : `from '${p}.mjs'`))
      .replace(/import ['"]server-only['"];?/g, '')
    writeFileSync(dest, finalJs, 'utf8')
  }
}

async function runApiTests() {
  mkdirSync(join(root, '.next'), { recursive: true })
  const stage = mkdtempSync(join(root, '.next', 'api-test-'))
  try {
    writeFileSync(join(stage, 'package.json'), JSON.stringify({ type: 'module' }))
    compileForNode(stage)

    const { POST } = await import(pathToFileURL(join(stage, 'app/api/enquiries/route.mjs')).href)
    const { enquiriesAvailable } = await import(pathToFileURL(join(stage, 'lib/enquiries/provider.mjs')).href)

    const validPayload = {
      name: 'Asha <script>alert(1)</script>',
      company: 'Acme Corp',
      email: 'visitor@example.com',
      phone: '+91 9876543210',
      industry: 'Healthcare & Hospitals',
      service: 'Website Development',
      budget: '₹1,00,000 – ₹5,00,000',
      description: 'We need a new responsive corporate website with enquiry automation.',
      consent: true,
      website: '',
      turnstile: 'mock-turnstile-token',
    }

    function makeRequest(body) {
      return new Request('https://www.webaptsolutions.com/api/enquiries', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          origin: 'https://www.webaptsolutions.com',
        },
        body: JSON.stringify(body),
      })
    }

    const savedEnv = { ...process.env }
    const savedFetch = globalThis.fetch

    try {
      // 1. Unconfigured
      delete process.env.RESEND_API_KEY
      delete process.env.RESEND_FROM_EMAIL
      delete process.env.ENQUIRY_TO_EMAIL
      delete process.env.ENQUIRY_WEBHOOK_URL
      delete process.env.ENQUIRY_WEBHOOK_TOKEN
      delete process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
      delete process.env.TURNSTILE_SECRET_KEY
      assert.equal(enquiriesAvailable(), false)
      const unconfiguredRes = await POST(makeRequest(validPayload))
      assert.equal(unconfiguredRes.status, 503)

      // 2. Reject sender outside webaptsolutions.com
      process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY = '1x00000000000000000000AA'
      process.env.TURNSTILE_SECRET_KEY = 'turnstile-secret'
      process.env.RESEND_API_KEY = 're_test_key'
      process.env.RESEND_FROM_EMAIL = 'Test <sender@example.com>'
      assert.equal(enquiriesAvailable(), false)
      const badSenderRes = await POST(makeRequest(validPayload))
      assert.equal(badSenderRes.status, 503)

      // 3. Successful Resend delivery
      process.env.RESEND_FROM_EMAIL = 'WebApt Solutions <enquiries@webaptsolutions.com>'
      process.env.ENQUIRY_TO_EMAIL = 'info@webaptsolutions.com'
      assert.equal(enquiriesAvailable(), true)

      let sentResendRequest = null
      globalThis.fetch = async (url, init) => {
        const href = String(url)
        if (href === 'https://challenges.cloudflare.com/turnstile/v0/siteverify') {
          return Response.json({
            success: true,
            action: 'enquiry',
            hostname: 'www.webaptsolutions.com',
          })
        }
        if (href === 'https://api.resend.com/emails') {
          sentResendRequest = {
            headers: init.headers,
            body: JSON.parse(init.body),
          }
          return Response.json({ id: 'email_mock_123' }, { status: 200 })
        }
        throw new Error('Unexpected fetch: ' + href)
      }

      const okRes = await POST(makeRequest(validPayload))
      assert.equal(okRes.status, 200)
      assert.deepEqual(await okRes.json(), {
        message: 'Your enquiry has been sent to WebApt Solutions.',
      })
      assert.ok(sentResendRequest)
      assert.equal(sentResendRequest.headers.Authorization, 'Bearer re_test_key')
      assert.equal(sentResendRequest.body.from, 'WebApt Solutions <enquiries@webaptsolutions.com>')
      assert.deepEqual(sentResendRequest.body.to, ['info@webaptsolutions.com'])
      assert.equal(sentResendRequest.body.reply_to, 'visitor@example.com')
      assert.match(sentResendRequest.body.subject, /Website Development/)
      assert.match(sentResendRequest.body.text, /Acme Corp/)
      assert.match(sentResendRequest.body.text, /\+91 9876543210/)
      assert.match(sentResendRequest.body.text, /Healthcare & Hospitals/)
      assert.match(sentResendRequest.body.text, /Confirmed/)
      assert.match(sentResendRequest.body.text, /enquiry automation/)
      assert.ok(!sentResendRequest.body.html.includes('<script>'))
      assert.ok(sentResendRequest.body.html.includes('&lt;script&gt;'))

      // 4. Failed Resend delivery (HTTP 500)
      globalThis.fetch = async (url) => {
        const href = String(url)
        if (href === 'https://challenges.cloudflare.com/turnstile/v0/siteverify') {
          return Response.json({ success: true, action: 'enquiry', hostname: 'www.webaptsolutions.com' })
        }
        return Response.json({ message: 'Internal error' }, { status: 500 })
      }
      const failStatusRes = await POST(makeRequest(validPayload))
      assert.equal(failStatusRes.status, 502)
      assert.deepEqual(await failStatusRes.json(), {
        message: 'Enquiry delivery could not be confirmed. Please try again later.',
      })

      // 5. Failed Resend delivery (missing id in 200 response)
      globalThis.fetch = async (url) => {
        const href = String(url)
        if (href === 'https://challenges.cloudflare.com/turnstile/v0/siteverify') {
          return Response.json({ success: true, action: 'enquiry', hostname: 'www.webaptsolutions.com' })
        }
        return Response.json({}, { status: 200 })
      }
      const missingIdRes = await POST(makeRequest(validPayload))
      assert.equal(missingIdRes.status, 502)

      // 6. Failed Turnstile verification does not invoke Resend
      let resendCalled = false
      globalThis.fetch = async (url) => {
        const href = String(url)
        if (href === 'https://challenges.cloudflare.com/turnstile/v0/siteverify') {
          return Response.json({ success: false })
        }
        resendCalled = true
        return Response.json({ id: 'should_not_send' }, { status: 200 })
      }
      const badTurnstileRes = await POST(makeRequest(validPayload))
      assert.equal(badTurnstileRes.status, 403)
      assert.equal(resendCalled, false)
    } finally {
      globalThis.fetch = savedFetch
      process.env = savedEnv
    }
    console.log('API + Resend mocked delivery tests passed (6 scenarios).')
  } finally {
    rmSync(stage, { force: true, recursive: true })
  }
}

async function waitForServer(url) {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(url)
      if (res.ok) return
    } catch {}
    await new Promise((r) => setTimeout(r, 500))
  }
  throw new Error('Timed out waiting for staged Next.js server.')
}

async function runBrowserFormTests() {
  const distDir = '.next-ui-test'
  const distPath = join(root, distDir)
  const tsconfigPath = join(root, 'tsconfig.json')
  const originalTsconfig = readFileSync(tsconfigPath, 'utf8')
  rmSync(distPath, { force: true, recursive: true })
  let server
  try {
    const buildEnv = {
      ...process.env,
      NEXT_DIST_DIR: distDir,
      NEXT_PUBLIC_TURNSTILE_SITE_KEY: '1x00000000000000000000AA',
      TURNSTILE_SECRET_KEY: 'mock-turnstile-secret',
      RESEND_API_KEY: 're_mock_key',
      RESEND_FROM_EMAIL: 'WebApt Solutions <enquiries@webaptsolutions.com>',
      ENQUIRY_TO_EMAIL: 'info@webaptsolutions.com',
    }
    const build = spawnSync(
      process.execPath,
      [join(root, 'node_modules/next/dist/bin/next'), 'build', '--webpack'],
      { cwd: root, stdio: 'pipe', env: buildEnv },
    )
    if (build.status !== 0) {
      throw new Error('Staged build failed:\n' + build.stderr.toString() + build.stdout.toString())
    }

    const port = 3105
    server = spawn(
      process.execPath,
      [join(root, 'node_modules/next/dist/bin/next'), 'start', '--hostname', '127.0.0.1', '--port', String(port)],
      { cwd: root, stdio: 'pipe', env: { ...buildEnv, NO_PROXY: '127.0.0.1,localhost' } },
    )
    const baseUrl = `http://127.0.0.1:${port}`
    await waitForServer(baseUrl + '/contact')

    const { chromium } = await import('playwright')
    const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
    const browser = await chromium.launch({ executablePath })
    try {
      const page = await browser.newPage()
      await page.route('https://challenges.cloudflare.com/turnstile/v0/api.js*', async (route) => {
        await route.fulfill({
          status: 200,
          contentType: 'application/javascript',
          body: `window.turnstile = {
            render(el, opts) { window.__tsCb = opts.callback; opts.callback('mock-token-1'); return 'w1'; },
            reset() { if (window.__tsCb) window.__tsCb('mock-token-2'); },
            remove() {}
          };`,
        })
      })

      let failDelivery = true
      await page.route(baseUrl + '/api/enquiries', async (route) => {
        if (failDelivery) {
          await route.fulfill({
            status: 502,
            contentType: 'application/json',
            body: JSON.stringify({ message: 'Enquiry delivery could not be confirmed. Please try again later.' }),
          })
          return
        }
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ message: 'Your enquiry has been sent to WebApt Solutions.' }),
        })
      })

      await page.goto(baseUrl + '/contact')
      await page.waitForFunction(() => Boolean(window.__tsCb))
      await page.getByLabel(/Full name/).fill('Riya Sharma')
      await page.getByLabel(/Company name/).fill('Navlore Demo')
      await page.getByLabel(/Email address/).fill('riya@example.com')
      await page.getByLabel(/Phone number/).fill('+91 9876543210')
      await page.getByLabel(/Industry/).selectOption('Healthcare & Hospitals')
      await page.getByLabel(/Service required/).selectOption('AI & Automation')
      await page.getByLabel(/Estimated budget/).selectOption('₹1,00,000 – ₹5,00,000')
      await page.getByLabel(/Project description/).fill('Looking for workflow automation and custom portal build.')
      await page.getByLabel(/I agree to be contacted/).check()

      // Failed delivery preserves entered fields and shows error alert
      await page.getByRole('button', { name: 'Send Enquiry' }).click()
      const errorNotice = page.locator('form.enquiry-form [role="alert"]')
      await errorNotice.waitFor()
      assert.match(await errorNotice.innerText(), /Enquiry delivery could not be confirmed/)
      assert.equal(await page.getByLabel(/Full name/).inputValue(), 'Riya Sharma')
      assert.equal(await page.getByLabel(/Email address/).inputValue(), 'riya@example.com')
      assert.equal(await page.getByLabel(/Project description/).inputValue(), 'Looking for workflow automation and custom portal build.')

      // Successful delivery shows status banner and resets form
      failDelivery = false
      await page.getByRole('button', { name: 'Send Enquiry' }).click()
      const successNotice = page.locator('form.enquiry-form [role="status"]')
      await successNotice.waitFor()
      assert.match(await successNotice.innerText(), /Your enquiry has been sent to WebApt Solutions/)
      assert.equal(await page.getByLabel(/Full name/).inputValue(), '')
      assert.equal(await page.getByLabel(/Email address/).inputValue(), '')

      console.log('Browser form mocked delivery tests passed (error preservation + success reset).')
    } finally {
      await browser.close()
    }
  } finally {
    if (server) {
      server.kill()
      await new Promise((r) => server.once('exit', r))
    }
    try {
      rmSync(distPath, { force: true, recursive: true })
    } catch {}
    writeFileSync(tsconfigPath, originalTsconfig, 'utf8')
  }
}

await runApiTests()
await runBrowserFormTests()
