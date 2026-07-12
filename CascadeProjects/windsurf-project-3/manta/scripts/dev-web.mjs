import { spawn } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

const processes = [
  {
    name: 'backend',
    command: 'pnpm',
    args: ['--filter', '@manta/backend', 'dev'],
  },
  {
    name: 'frontend',
    command: 'pnpm',
    args: ['--filter', '@manta/frontend', 'dev', '--host', '0.0.0.0'],
  },
]

const children = []
let shuttingDown = false

function stopAll() {
  if (shuttingDown) {
    return
  }

  shuttingDown = true
  for (const child of children) {
    if (!child.killed) {
      child.kill('SIGTERM')
    }
  }
}

for (const processInfo of processes) {
  const child = spawn(processInfo.command, processInfo.args, {
    cwd: rootDir,
    stdio: 'inherit',
    shell: false,
  })

  child.on('exit', (code, signal) => {
    if (!shuttingDown) {
      console.error(`${processInfo.name} exited with code ${code ?? signal ?? 'unknown'}`)
      process.exit(code ?? (signal ? 1 : 0))
    }
  })

  children.push(child)
}

process.on('SIGINT', stopAll)
process.on('SIGTERM', stopAll)
