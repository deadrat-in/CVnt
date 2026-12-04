import fs from 'node:fs'

const names = [
  'CV New Technology',
  'CV Node Toolkit',
  'CV Not Tedious',
  'CV, Now Typeset',
  'CV Node Transformer',
  'CV Network Terminal',
  'CV Nested Templates',
  'CV Not Telling',
  'Curriculum Vitae, Next-gen Technology',
  'Certainly Valid, Never Tested',
  'Cover Very Nicely, Tersely',
  'Compiles Variously, Nobody Tells',
  'Check Verbosity, Not Typos',
]

const file = 'README.md'
const re = /(<!-- cvnt:start -->)([\s\S]*?)(<!-- cvnt:end -->)/
const readme = fs.readFileSync(file, 'utf8')
const match = readme.match(re)
if (!match) {
  console.error('cvnt markers not found in README.md')
  process.exit(1)
}

const line = n => `**cvnt** stands for _${n}_`
const pool = names.filter(n => match[2].trim() !== line(n))
const pick = pool[Math.floor(Math.random() * pool.length)]

fs.writeFileSync(file, readme.replace(re, `$1\n\n${line(pick)}\n$3`))
console.log(pick)
