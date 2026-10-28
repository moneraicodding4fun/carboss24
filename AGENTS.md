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

## Images
- Serve every app photo from `public/` with a root-absolute path (`/z1.jpg`, `/logo.png`) — the owner edits and version-controls photos there in the synced GitHub repository, so bundling them through `src/assets` imports or CDN asset pointers would take them out of their reach.

## Legal pages
- The regulamin/privacy-policy HTML lives in `src/content/*.html` and is served by the `/regulamin` and `/polityka-prywatnosci` routes via `?raw` imports — importing `?raw` from `public/` breaks the production build, so never move these files back to `public/`.

