import { designStyles } from '../src/data/designStyles'

const requiredFields = ['slug', 'name', 'alias', 'era', 'category', 'intro'] as const
const slugs = designStyles.map((entry) => entry.slug)
const uniqueSlugs = new Set(slugs)

if (designStyles.length < 18) {
  throw new Error(`Expected at least 18 style entries, received ${designStyles.length}`)
}

if (uniqueSlugs.size !== slugs.length) {
  throw new Error('Style slugs must be unique')
}

for (const entry of designStyles) {
  for (const key of requiredFields) {
    if (!entry[key]) {
      throw new Error(`Missing required field ${key} on ${entry.slug}`)
    }
  }

  if (entry.related.length === 0) {
    throw new Error(`${entry.slug} must reference at least one related style`)
  }

  if (entry.principles.length < 3 || entry.useCases.length < 2) {
    throw new Error(`${entry.slug} needs richer learning content`)
  }
}

console.log(`Verified ${designStyles.length} style entries with unique slugs and required content.`)
