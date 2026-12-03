import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
  test('homepage and form fit a ' + width + 'px viewport', async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Engineering Business Growth')
    await expect(page.getByRole('textbox', { name: /Full name/ })).toBeVisible()
    const fits = await page.evaluate(() => {
      const form = document.querySelector('form')!.getBoundingClientRect()
      return document.documentElement.scrollWidth <= window.innerWidth && form.left >= 0 && form.right <= window.innerWidth
    })
    expect(fits).toBe(true)
  })
}

test('desktop menu opens a detail page and prefills the contact form', async ({ page }) => {
  await page.goto('/')
  const menu = page.getByRole('button', { name: 'Show service categories' })
  await menu.click()
  await expect(menu).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await menu.click()
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'AI Solutions & Automation' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('AI Solutions & Automation')
  await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toBeVisible()
  await page.getByRole('link', { name: 'Discuss this service' }).click()
  await expect(page.getByLabel('Service required')).toHaveValue('AI & Automation')
})

test('mobile menu supports opening, selecting an anchor and closing', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Open navigation' }).click()
  const navigation = page.getByRole('navigation', { name: 'Mobile navigation' })
  await navigation.getByRole('link', { name: 'Industries' }).click()
  await expect(page).toHaveURL(/#industries$/)
  await expect(navigation).toBeHidden()
  await expect(page.getByRole('button', { name: 'Open navigation' })).toBeVisible()
})

test('solution tabs, concept filters and FAQs work with keyboard input', async ({ page }) => {
  await page.goto('/')
  const websites = page.getByRole('tab', { name: 'Business Websites' })
  await websites.focus()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('tab', { name: 'AI Automation' })).toBeFocused()
  await expect(page.getByRole('tabpanel')).toContainText('Take repeat work out of your inbox')
  await page.getByRole('button', { name: 'Business Automation', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Workflow Studio' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Care Access' })).toHaveCount(0)
  const question = page.getByText('Can you redesign my existing website?', { exact: true })
  await question.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByText('Yes. We can review the current site', { exact: false })).toBeVisible()
})

test('the form and API report unavailable delivery and reject invalid input', async ({ page, request }) => {
  await page.goto('/contact')
  await expect(page.getByText('Enquiry delivery is currently unavailable.')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Send Enquiry' })).toBeDisabled()
  const valid = {
    name: 'Test Example', company: '', email: 'test@example.com', phone: '',
    industry: '', service: 'Website Development', budget: '', description: 'We would like a new website.',
    consent: true, website: '', turnstile: '',
  }
  expect((await request.post('/api/enquiries', { data: { ...valid, email: 'invalid' } })).status()).toBe(422)
  expect((await request.post('/api/enquiries', { data: { ...valid, website: 'spam' } })).status()).toBe(422)
  expect((await request.post('/api/enquiries', { data: valid, headers: { origin: 'https://example.org' } })).status()).toBe(403)
  expect((await request.post('/api/enquiries', { data: { ...valid, description: 'x'.repeat(17000) } })).status()).toBe(413)
  const unavailable = await request.post('/api/enquiries', { data: valid })
  expect(unavailable.status()).toBe(503)
  expect(await unavailable.json()).toEqual({ message: 'Enquiry delivery is currently unavailable.' })
})

test('contact details, social links and legal entity disclosure render in sections, footer and legal pages', async ({ page }) => {
  await page.goto('/contact')
  const contactSection = page.locator('#contact')
  await expect(contactSection.getByRole('link', { name: 'info@webaptsolutions.com' })).toHaveAttribute('href', 'mailto:info@webaptsolutions.com')
  await expect(contactSection.getByRole('link', { name: 'Call Us at: +91 7204219193' })).toHaveAttribute('href', 'tel:+917204219193')
  await expect(contactSection.getByRole('link', { name: 'Instagram' })).toHaveAttribute('href', 'https://www.instagram.com/web_aptsolutions?utm_source=qr&cnvx=anZvNjFicDh6dzli')
  await expect(contactSection.getByRole('link', { name: 'Facebook' })).toHaveAttribute('href', 'https://www.facebook.com/webaptsolutions/')
  await expect(contactSection.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/company/webapt-solutions/')

  const footer = page.locator('footer.site-footer')
  await expect(footer.getByRole('link', { name: 'info@webaptsolutions.com' })).toHaveAttribute('href', 'mailto:info@webaptsolutions.com')
  await expect(footer.getByRole('link', { name: 'Call Us at: +91 7204219193' })).toHaveAttribute('href', 'tel:+917204219193')
  await expect(footer.getByRole('link', { name: 'Instagram' })).toBeVisible()
  await expect(footer.getByRole('link', { name: 'Facebook' })).toBeVisible()
  await expect(footer.getByRole('link', { name: 'LinkedIn' })).toBeVisible()
  await expect(footer).toContainText('WebApt Solutions is a brand under Navlore AI Technologies LLP.')
})

test('industry, article, concept and legal routes render with appropriate content', async ({ page }) => {
  for (const [path, heading] of [
    ['/industries/healthcare', 'Healthcare & Hospitals'],
    ['/insights/ai-automation-for-small-businesses', 'How AI Automation Can Transform Small Businesses'],
    ['/portfolio/workflow-studio', 'Workflow Studio'],
    ['/privacy-policy', 'Privacy Policy'],
    ['/terms', 'Terms & Conditions'],
  ]) {
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading)
  }
  await expect(page.getByText('Draft requiring business-owner approval', { exact: false })).toBeVisible()
  await expect(page.locator('.prose').getByText('WebApt Solutions is a brand under Navlore AI Technologies LLP.')).toBeVisible()
  await page.goto('/privacy-policy')
  await expect(page.getByText('Draft requiring business-owner approval', { exact: false })).toBeVisible()
  await expect(page.locator('.prose').getByText('WebApt Solutions is a brand under Navlore AI Technologies LLP.')).toBeVisible()
})

for (const path of ['/', '/contact', '/services/ai-solutions-automation', '/privacy-policy', '/terms']) {
  test('axe accessibility scan for ' + path, async ({ page }) => {
    await page.goto(path)
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()
    expect(results.violations).toEqual([])
  })
}
