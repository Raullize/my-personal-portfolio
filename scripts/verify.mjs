import { spawnSync } from 'node:child_process'

const commands = [['lint'], ['typecheck'], ['build']]

for (const args of commands) {
  console.log(`\n$ pnpm ${args.join(' ')}`)
  const result = spawnSync('pnpm', args, {
    stdio: 'inherit',
    shell: true,
  })

  if (result.error) {
    console.error(result.error.message)
    process.exit(1)
  }

  if (result.status !== 0) {
    process.exit(result.status ?? 1)
  }
}

console.log('\nAll checks passed.')
