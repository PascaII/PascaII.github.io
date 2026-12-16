import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'

export default defineConfig({
  site: 'https://pascaii.github.io',
  // Keep the public Stripe return page out of the sitemap.
  integrations: [sitemap({ filter: page => !page.includes('/aperio/thanks/') })],
  // Inline the small stylesheet so it doesn't block first paint (Lighthouse: render-blocking).
  build: { inlineStylesheets: 'always' },
})
