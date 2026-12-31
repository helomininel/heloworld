# Add a Page

## Steps

1. Create a new `.astro` file in `src/pages/`
2. Use `PageLayout` for standard pages or `Layout` for custom layouts
3. Write the sections directly in the page, following an existing one such as `src/pages/travel.astro`
4. Add the Portuguese version at the same path under `src/pages/pt/`, passing `lang="pt"` to the layout, and list the path in `PT_PAGES` in `src/layouts/PageLayout.astro`

## Template

```astro
---
import Layout from '~/layouts/PageLayout.astro';

const metadata = {
  title: 'Page Title',
  description: 'Page description for SEO',
};
---

<Layout metadata={metadata}>
  <div class="max-w-6xl mx-auto px-6 py-12 w-full">
    <h1 class="text-3xl md:text-4xl font-extrabold">Page Heading</h1>
  </div>
</Layout>
```

## Notes

- Pages in `src/pages/` are automatically routed by filename
- Use `PageLayout` (includes the site header and footer) or `Layout` (bare)
- Icons use the `tabler:icon-name` format from `@iconify-json/tabler`
