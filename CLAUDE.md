# Firecrawl Docs

Documentation for Firecrawl (the source for [docs.firecrawl.dev](https://docs.firecrawl.dev)),
built with [Mintlify](https://mintlify.com/). Firecrawl is an API platform
that helps AI systems search, scrape, and interact with the web.

## Guidelines

1. **Do not modify localized files** - When making changes, do not touch localized/translated files. This includes:
   - Files with locale suffixes (e.g., `*.de.mdx`, `*.es.json`)
   - Files in locale-specific directories (e.g., `/[locale]/`, `/en/`, `/de/`, `/es/`)
   - Translation/dictionary JSON files
   - Any i18n-related content files

   Only modify the base/source files. Translations are managed separately.

## Repository structure

- Content lives as **MDX** files at the repo root and in topic directories:
  `_essentials/`, `agents/`, `agent-source-of-truth/`, `api-reference/`,
  `contributing/`, `developer-guides/`, `features/`, `integrations/`,
  `learn/`, `notebooks/`, `quickstarts/`, `sdks/`, `use-cases/`, `webhooks/`,
  plus version-specific docs under `v0/` and `v1/` (the current/default
  version is unversioned — `v2` — at the root; see `docs.json`'s
  `navigation.languages[].versions`).
- `snippets/` holds reusable MDX partials (`snippets/shared/`,
  `snippets/v1/`, `snippets/v2/`), imported into pages.
- `api-reference/` and `v0/`, `v1/` API-reference dirs contain the OpenAPI
  specs (`*-openapi.json`) that generate the API reference pages.
- `docs.json` is the Mintlify site config: theme, colors, integrations, SEO,
  and the full `navigation` tree (including the per-locale navigation under
  `navigation.languages`). This is the file to edit when adding, moving, or
  renaming pages in the nav.
- `images/` holds static image assets (`articles/`, `guides/`,
  `integrations/`, `launch-week/`); `logo/` holds site logo assets.
- **Locale directories/files are auto-generated translations** — `es/`,
  `fr/`, `ja/`, `pt-BR/`, `zh/` (mirroring the English tree), plus
  `snippets/es/`, `snippets/fr/`, etc. These are produced by
  [General Translation / Locadex](https://generaltranslation.com) (see
  `.locadex/LOCADEX.md` and `gt.config.json`) and must never be hand-edited
  — see Guideline 1 above. `gt.config.json` defines which files are
  translatable and how locale paths are derived from the base (`en`) files.
- `style.css`, `decimal-widget.js`, `ready-to-book-cta.js` /
  `ready-to-build-cta.js` are custom site assets referenced by `docs.json`.

## Development workflow

- Requires Node.js 19+ (per README) — `development.mdx` says 18.10.0+, prefer
  the higher bar from README.
- Install the Mintlify CLI globally: `npm i -g mintlify` (or
  `yarn global add mintlify`).
- Run a local preview from the repo root (where `docs.json` lives):
  `mintlify dev` (default port 3000; use `--port <n>` to change it).
- If the local preview looks out of date vs. production, update the CLI:
  `npm i -g mintlify@latest`.
- Formatting: Prettier is configured via `.prettierrc`
  (`trailingComma: all`, 2-space indent, no tabs) — match this style in any
  JS/JSON you touch.

## Content conventions

- Every page starts with Mintlify frontmatter: `title`, `description`, and
  typically `og:title` / `og:description` matching the title/description
  (see `development.mdx` for the pattern).
- Use Mintlify's built-in MDX components where applicable instead of plain
  markdown equivalents: `<Info>`, `<Tip>`, `<Warning>`, `<CodeGroup>` (for
  multi-language code tabs), `<Frame>` (for images), `<AccordionGroup>` /
  `<Accordion>` (for FAQ/troubleshooting sections).
- New or moved pages must be added to the correct `pages` array in
  `docs.json`'s `navigation` tree (under the right tab/group/version), or
  they won't appear in the site nav.
- Keep documentation clear and concise, follow the existing structure of
  neighboring pages, and verify locally with `mintlify dev` before treating
  a change as done.

## Localization pipeline (context only — do not edit outputs)

- `gt.config.json` drives an automated translation pipeline: `defaultLocale`
  is `en`; target locales are `en`, `es`, `fr`, `ja`, `pt-BR`, `zh`. It
  declares which JSON files (`docs.json`, the `*-openapi.json` specs) and
  which MDX globs are translatable, and how each maps to its per-locale
  output path.
- `gt-lock.json` is a generated lockfile for this pipeline — treat it as a
  build artifact, not something to hand-edit.
- `.locadex/LOCADEX.md` and `.locadex/RETRANSLATE.md` document the Locadex
  automation itself (branch prefix `locadex/`, when it runs, how
  retranslation is triggered). Only touch base (`en`) source files; the
  translation service is responsible for regenerating everything else.
