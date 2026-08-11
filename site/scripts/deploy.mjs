/**
 * Публикация содержимого dist/ в ветку gh-pages.
 * Ветка перезаписывается целиком — история сборок не ведётся, и это намеренно:
 * исходники живут в main, а gh-pages это просто артефакт.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, rmSync } from 'node:fs'
import path from 'node:path'

const dist = path.resolve(process.cwd(), 'dist')

if (!existsSync(path.join(dist, 'index.html'))) {
  console.error('dist/index.html не найден — сначала выполните npm run build')
  process.exit(1)
}

const git = (args, cwd = dist) => execFileSync('git', args, { cwd, stdio: 'inherit' })

const remote = execFileSync('git', ['remote', 'get-url', 'origin'], {
  cwd: path.resolve(process.cwd(), '..'),
  encoding: 'utf8',
}).trim()

// Свежий временный репозиторий внутри dist, чтобы не трогать основной.
rmSync(path.join(dist, '.git'), { recursive: true, force: true })
git(['init', '-b', 'gh-pages'])
git(['add', '-A'])
git(['-c', 'user.name=deploy', '-c', 'user.email=deploy@local', 'commit', '-m', `deploy ${new Date().toISOString()}`])
git(['push', '--force', remote, 'gh-pages:gh-pages'])
rmSync(path.join(dist, '.git'), { recursive: true, force: true })

console.log('\nОпубликовано в ветку gh-pages.')
