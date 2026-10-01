# Give Signal Connect Africa true separate pages

## What will change
- Restore Home as its own focused page, retaining the original Home content and removing About, FAQs, and Contact content from it.
- Create dedicated About, FAQs, and Contact pages, each with its own URL, layout, content, and unique page metadata.
- Replace anchor navigation with real page links and keep the menu and footer consistent across pages.
- Check that each navigation choice opens the correct page and that the pages fit phone screens without horizontal overflow.

## Technical details
- Use TanStack file-based routes for `/`, `/about`, `/faqs`, and `/contact`.
- Share the site header and footer across route pages; keep page-specific content in its own route file.
