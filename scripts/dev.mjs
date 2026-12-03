import { spawn } from 'node:child_process'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const args = process.argv.slice(2).filter(argument => argument !== '--strictPort').map(argument => argument === '--host' ? '--hostname' : argument)
const server = spawn(process.execPath, [require.resolve('next/dist/bin/next'), 'dev', ...args], { stdio: 'inherit' })
server.on('exit', code => { process.exitCode = code ?? 1 })
for (const signal of ['SIGTERM', 'SIGINT']) process.on(signal, () => server.kill(signal))
