<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep Home, About, FAQs, and Contact as distinct TanStack routes (`/`, `/about`, `/faqs`, `/contact`) with shared navigation and page-specific content; this matches the intended multi-page experience and prevents content from leaking onto Home.
- Put AI Gateway calls behind client-safe `*.functions.ts` wrappers and server-only `*.server.ts` helpers so credentials and prompts never enter browser code.
