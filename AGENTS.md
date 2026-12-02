<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project architecture

- Read `REGLES_PROJET.md` and `REGLES_DESIGN.md` before every task; they are the owner's mandatory project references.
- Keep the generated TanStack Start router and native file routes; preserving the existing framework avoids an unapproved migration.
- Render shared navigation and footer in the root around an unconditional Outlet; all public pages must share a consistent shell.
- Reuse public section components for the overview and dedicated content routes, with project data in a browser-safe module; this avoids duplicated content.
- Keep contact validation client-only and in-memory in the mockup, without network submission or persistence; sending and storing messages belongs to a later approved stage.
- Use explicitly labelled source-code placeholders for missing authentic media; do not replace the owner's portrait, logo or work with invented assets.
- Store supplied media as CDN asset pointers and render them through shared visual components; this keeps original artwork unchanged and consistent across public pages. Frame only the logo’s transparent margins in CSS, and preserve full project images in detail views.
