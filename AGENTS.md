# Architecture rules
- Keep the commercial landing in a separate `/sites` leaf route and `components/commercial` modules; the institutional route and global design system remain untouched to preserve the published experience.
- Centralize commercial demo URLs in `src/lib/commercial-sites.ts`; both product links read this configuration so replacements happen in one place.
- Use existing UI primitives and landing utilities for commercial controls and surfaces; local header/footer variants keep commercial navigation and copy isolated from the institutional page.
- Type route error boundaries with the router's `ErrorComponentProps`; framework errors are unknown and the canonical type preserves compatibility without runtime changes.
- Embed the commercial demos from their canonical URLs in sandboxed frames; size the viewport before scaling so the previews show the actual responsive layouts without duplicating demo content.
- Keep quote requests private: validate with a shared schema and persist through a server-only insert before navigating to WhatsApp.
- Keep confirmed commercial prices and delivery terms in the shared offer module with value-based tests; unconfirmed terms remain commented JSX so visitors never see invented conditions.
- Keep the privacy notice in its own leaf route, linked from the commercial form and footer; it must describe the actual form, hosting, analytics and third-party embeds.
- Keep commercial photo backgrounds in a scoped CSS module with decorative cover images; native loading priority and lazy loading preserve readability and avoid affecting the institutional design.