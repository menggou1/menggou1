import { cp, rm, writeFile } from 'node:fs/promises'
import { landscape } from './landscape.mjs'

const output = new URL('../dist/', import.meta.url)
await rm(output, { recursive: true, force: true })
await cp(new URL('../public/', import.meta.url), output, { recursive: true })
await writeFile(new URL('images/lake.svg', output), landscape())
