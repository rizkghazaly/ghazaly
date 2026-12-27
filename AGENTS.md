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

- Enlarged-view videos are opt-in through `LightboxItem.video` and start only on explicit play. Every photo with a hover clip must also pass `video` in its Lightbox item, so the enlarged view shows the corner "Play video" pill (LightboxVideo in src/components/lightbox.tsx) — never leave a video photo photo-only in the enlarged view.
- The About route reuses the uploaded house scene as deterministic React/SVG components in `house-construction`, driven by a visibility-aware client clock and semantic material tokens; this keeps construction integrated with the page rather than introducing video playback or importing the standalone app.
- Render the About scene's sun in a separate unmasked SVG layer sharing the scenery's viewBox and clock, so the soft scenery edges cannot hide its sunrise-to-sunset arc.
- Exterior project content lives in src/components/exterior/* (with an `embedded` prop) so the homepage Exterior tab shows every exterior project in full while /projects/* routes stay as standalone pages; add new exterior projects there and list them in index.tsx.
- Keep the supplied Mandara Villa presentation unchanged in public/mandara-villa.html and its cover in public/mandara-villa-cover.jpg; open it through plain anchors, not the React router or an iframe, to preserve its self-contained viewer.

- Main website navigation is rendered once by the root layout through SiteHeader; the standalone AI ribbon mirrors its grid measurements so links remain aligned across pages.
