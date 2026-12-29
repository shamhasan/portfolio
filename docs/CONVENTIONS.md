# Conventions

- **Language:** Code, IDs, CSS classes, file names, and comments in English. UI copy supports `en` (default) and `id`.
- **DOM Hooks:** Keep semantic IDs consistent (`#hero-sticky`, `#doc-rack`, `#about`, `#contact`, `#shared-morph`, `#detail-view`, `#close-detail`, `#copy-email-btn`, `#lang-toggle`).
- **Security:** Every external link uses `rel="noopener noreferrer"` or `window.open(url, '_blank', 'noopener,noreferrer')`.
- **Cleanliness:** Zero unused CSS, zero `console.log` left in production, zero `mailto:` links.