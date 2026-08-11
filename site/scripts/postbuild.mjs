// GitHub Pages не знает про клиентский роутинг: любой путь кроме / отдаёт 404.html.
// Кладём туда копию index.html — SPA поднимается, адрес в строке остаётся правильным.
import { copyFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const dist = path.resolve(process.cwd(), 'dist')
copyFileSync(path.join(dist, 'index.html'), path.join(dist, '404.html'))
// .nojekyll — иначе Pages выкидывает файлы и папки, начинающиеся с подчёркивания
writeFileSync(path.join(dist, '.nojekyll'), '')
console.log('postbuild: 404.html + .nojekyll created')
