# Fern Docs

Private documentation and playground for the current alpha, intended to become Fern's official documentation. Run commands from the repository root; see the [root README](../../README.md) and [shared conventions](../../AGENTS.md).

`src/docs/app.tsx` assembles routes and pages. The app shell lives in `src/docs/layout/`, theme persistence in `theme.ts`, and page metadata in `navigation.ts`.

## Pages and examples

Pages live in `src/docs/pages/foundations/` and `src/docs/pages/components/`. Each MDX page has a neighboring `*-examples.tsx` file for samples, playgrounds, and demo imports, with standalone sources in `*-demos/`. Keep tests close to the pages they exercise.

Use YAML frontmatter for `title` and `description`, Markdown headings and paragraphs for structure, and static API tables in MDX. The app renders the intro and wraps the body in `.fern-docs-content`. Register the page module, route, and group in `src/docs/navigation.ts`. The build generates the table of contents from top-level H2 and H3 headings and their generated IDs. Headings nested inside examples are excluded.

For an interactive example:

1. Write a standalone TSX component in the page's `*-demos/` directory.
2. Import it normally and with Vite `?raw` in `*-examples.tsx`; export a `{ component, source }` pair.
3. Render it in MDX with `<Example demo={buttonVariantsExample} />`, placing headings and descriptions outside the frame.

The preview and Copy control use the same demo file, including its imports.

Add a playground when trying combinations of props helps explain the component. Keep its logic in TSX and generate the source from the selected props. Playground code usually shows a short JSX snippet with defaults omitted. Include imports and setup for complete examples, such as those that demonstrate app-managed state. Keep demo-specific behavior, such as focus management in the playground, in the demo.

Use `Prop | Type | Default | Description` for API tables. Wrap the table in `.fern-docs-api-table` and give the wrapper `role="region"`, `aria-labelledby` pointing to the API Reference heading, and `tabindex="0"` for keyboard scrolling. Use straight double quotes for string literal types and defaults. Keep defaults and descriptions concise and avoid repeating the type.

Choose line breaks based on how the Type column reads in the rendered table. When formatting with Prettier, preserve the author's grouping and explicit line breaks.

- Keep short unions in one code span, as in `` `"auto" \| "system"` ``. For longer unions, use one code span per line and start each continuation with a pipe, as in `` `"start"`<br />`\| "end"`<br />`\| "none"` ``. Escape pipes in Markdown tables.
- Put each object property on its own line and indent two spaces per level. Use `<code>` with `&nbsp;` to preserve indentation.
- Split long function signatures at parameter boundaries and keep the return type with `=>` when possible.

Write static code in fenced Markdown blocks. They render through `CodeBlock` with a language label and Copy control; unlabeled blocks use `TEXT`. Inline code stays inline. Build-time MDX plugins live in `plugins/`.

Markdown links to external websites open in a new tab and show an external link icon. Internal links and section fragments stay in the current tab.

`CodeBlock` highlights TSX, CSS, and HTML with a shared, lazy-loaded Shiki instance. GitHub Light/Dark Default syntax colors follow the Docs theme while the background stays in Fern's palette; muted syntax in Light uses Fern's subtle text color for contrast. Other languages remain plain text. Copy always uses the original source, including in reactive playgrounds.

## Styling

Docs consumes Fern through public package exports, bundles its own fonts, and owns global page layout. Use Tailwind utilities for layout and visual samples, and helpers in `src/docs/ui.tsx` for previews, frames, and code. In playgrounds, pair Fern's `Input` and `NativeSelect` with `Field` and `Label` for automatic label association. Wrap `<Checkbox />` and its text in `Label`.

The page body uses `.fern-prose` from the package for document typography and spacing. Preview helpers use `.fern-not-prose` to keep embedded UI independent. `src/docs/styles.css` owns shell defaults, code controls, API tables, and heading scroll offsets, allowing utility overrides. The package's Tailwind adapter maps Fern tokens to utilities without a prefix.

## Development

Development uses `http://127.0.0.1:4321/`. A busy port causes an error rather than selecting another port. Docs uses pathname routes such as `/components/button` and fragments such as `#accessibility`. The home page links to Colors and redirects there when JavaScript is available.

After changing package source, run `pnpm --filter @taxonlabs/fern build` before checking Docs in the browser. The app reads Fern's built public exports. If Vite still cannot resolve a new package subpath after the build, restart the Docs dev server.

## Deployment

Build and run the static production app from the repository root:

```sh
pnpm install --frozen-lockfile
pnpm build
PORT=8000 pnpm --filter fern-docs start
```

During the build, `prerender-crawler` follows the navigation links rendered from `navigation.ts` to write a static HTML file per route. The build also generates `404.html`. Solid hydrates the interactive controls in the browser.

For demos that store state in the query string, prerender the default state and read the query after hydration. The sidebar identifies the current page by `pathname`. When changing these demos, check a direct URL with query parameters, reload, and Back/Forward.

`serve` reads `PORT` and serves `apps/docs/dist/client`. Check direct URLs and reloads at `/components/button` and `/foundations/colors`, and confirm that an unknown URL returns HTTP 404. With JavaScript disabled, content and page links should still work. With JavaScript enabled, check the playgrounds, theme controls, and syntax highlighting.

After changing the shared Docs layout, theme, or prerendering, open a page directly in the production build at a narrow viewport with JavaScript disabled. Check that the content is readable and the **Browse docs** links work. Then enable JavaScript, select Dark, and reload to check that the first paint uses the saved theme.

For [Toolforge Build Service](https://wikitech.wikimedia.org/wiki/Help:Toolforge/Build_service), the root `Procfile` starts Docs after the buildpack installs dependencies and runs the root build script. After committing and pushing the changes, run these commands on Toolforge as the `fern` tool:

```sh
toolforge build start https://github.com/plantaest/fern.git
toolforge build show
```

Once the build reports `ok(Succeeded)`, start the webservice:

```sh
toolforge webservice buildservice start --mount=none
```

Verify direct routes and reloads at `https://fern.toolforge.org/`. On Toolforge, save `type: buildservice` and `mount: none` in `~/service.template`. For later deployments, build again, wait for success, and run `toolforge webservice restart`. Inspect runtime logs with `toolforge webservice buildservice logs -f`.

Fern Docs runs on Toolforge. The deployed Button and Colors routes return prerendered HTML, and unknown routes return HTTP 404.
