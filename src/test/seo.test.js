// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { headFor, STRIP } from '../../scripts/generate-seo.mjs'
import { INDEXABLE_ROUTES, SEO } from '../data/seo.js'

describe('SEO generation', () => {
  it('emits a single title, canonical and social set per route', () => {
    const head = headFor('/')
    expect(head.match(/<title>/g)).toHaveLength(1)
    expect(head).toContain('rel="canonical"')
    expect(head).toContain('property="og:image"')
    expect(head).toContain('name="twitter:card"')
  })

  it('keeps the printable CV out of the sitemap', () => {
    expect(INDEXABLE_ROUTES).not.toContain('/cv.html')
  })

  it('every indexable route has a description and image', () => {
    for (const route of INDEXABLE_ROUTES) {
      expect(SEO[route].description.length).toBeGreaterThan(40)
      expect(SEO[route].image).toMatch(/^\/og\/.+\.png$/)
    }
  })

  it('strips duplicated social tags from the base document', () => {
    const marker = '<meta property="og:title" content="x" />'
    const stripsIt = STRIP.some((re) =>
      new RegExp(re.source, re.flags.replace('g', '')).test(marker),
    )
    expect(stripsIt).toBe(true)
  })
})
