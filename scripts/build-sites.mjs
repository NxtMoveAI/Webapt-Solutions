import { spawnSync } from 'node:child_process'
import { cpSync, mkdtempSync, renameSync, rmSync, symlinkSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const stage = mkdtempSync(join(tmpdir(), 'webapt-sites-'))

try {
  for (const name of ['app', 'components', 'config', 'data', 'lib', 'public', 'styles', 'next.config.ts', 'package.json', 'postcss.config.mjs', 'tsconfig.json']) {
    cpSync(join(root, name), join(stage, name), { recursive: true })
  }
  rmSync(join(stage, 'app/api'), { recursive: true })
  symlinkSync(join(root, 'node_modules'), join(stage, 'node_modules'), 'dir')
  const result = spawnSync(process.execPath, [join(root, 'node_modules/next/dist/bin/next'), 'build', '--webpack'], {
    cwd: stage,
    stdio: 'inherit',
    env: {
      ...process.env,
      WEBAPT_STATIC_EXPORT: '1',
      NEXT_PUBLIC_SITE_INDEXING: 'false',
      ENQUIRY_WEBHOOK_URL: '',
      ENQUIRY_WEBHOOK_TOKEN: '',
      RESEND_API_KEY: '',
      RESEND_FROM_EMAIL: '',
      ENQUIRY_TO_EMAIL: '',
      TURNSTILE_SECRET_KEY: '',
    },
  })
  if (result.error) throw result.error
  if (result.status !== 0) throw new Error('The Sites export failed.')
  const destination = join(root, 'dist')
  const pending = join(root, '.dist-pending')
  rmSync(pending, { force: true, recursive: true })
  cpSync(join(stage, 'out'), pending, { recursive: true })
  rmSync(destination, { force: true, recursive: true })
  renameSync(pending, destination)
} finally {
  rmSync(stage, { force: true, recursive: true })
}
