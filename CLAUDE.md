# Firecrawl Docs

Documentation for Firecrawl, powered by [Mintlify](https://mintlify.com/). Source for
[docs.firecrawl.dev](https://docs.firecrawl.dev). Content is plain MDX + JSON — there is no
app code, build step to compile, or test suite in this repo.

## Local development

```bash
npm install -g mintlify   # or: yarn global add mintlify
mintlify dev               # serves at http://localhost:3000
mintlify dev --port 3333   # if 3000 is taken
```

Requires Node.js 19+. Update the CLI (`npm i -g mintlify@latest`) if the local preview looks
out of date compared to production. There is no lint/test/build command in this repo — verify
changes by running `mintlify dev` and checking the page renders.

## Repository structure

- **`docs.json`** — the Mintlify site config: theme, colors, and the entire navigation tree
  (`navigation.languages[].versions[].tabs[]...`). Adding a new page does nothing until it's
  also added here; pages not listed are only reachable via search or direct link.
- **Two doc versions**, each localized into 6 languages: `v2` (current, the root-level MDX
  files: `introduction.mdx`, `features/`, `api-reference/`, `sdks/`, `quickstarts/`,
  `agent-source-of-truth/`, `developer-guides/`, `use-cases/`, `webhooks/`, `integrations/`,
  etc.) and `v1` (frozen under `v1/` and `v0/` at the root, mirroring the same shape). When
  editing current docs, edit the root-level files, not `v1/`/`v0/`, unless the change is
  specifically about the old API version.
- **`snippets/`** — reusable MDX fragments imported into pages. `snippets/shared/` is
  version/locale-independent; `snippets/v1/` and `snippets/v2/` hold version-specific
  snippets (e.g. `scrape`, `crawl`, `extract`, `webhook-config`); localized copies live under
  `snippets/{es,fr,ja,pt-BR,zh}/`.
- **`api-reference/`** — OpenAPI specs (`v1-openapi.json`, `v2-openapi.json`,
  `webhooks-openapi.json`) that drive the generated API reference pages, plus hand-written
  `introduction.mdx` / `v2-introduction.mdx`.
- **`_essentials/`** — generic Mintlify authoring reference (markdown syntax, code blocks,
  images, navigation, reusable snippets, page settings) — background reading on MDX/Mintlify
  conventions, not Firecrawl-specific content.
- **`{es,fr,ja,pt-BR,zh}/`** — machine-generated translations mirroring the root structure,
  managed by [Locadex](https://generaltranslation.com) (see `.locadex/LOCADEX.md`,
  `gt.config.json`). **Never hand-edit these** — see Guidelines below.

## Guidelines

1. **Do not modify localized files** - When making changes, do not touch localized/translated files. This includes:
   - Files with locale suffixes (e.g., `*.de.mdx`, `*.es.json`)
   - Files in locale-specific directories (e.g., `/[locale]/`, `/en/`, `/de/`, `/es/`)
   - Translation/dictionary JSON files
   - Any i18n-related content files

   Only modify the base/source files. Translations are managed separately. Locadex watches
   this repo and generates/updates the `es/`, `fr/`, `ja/`, `pt-BR/`, `zh/` trees and their
   entries in `docs.json` automatically after base-file changes land — don't do this by hand.

2. **New pages must be registered in `docs.json`** under the correct `version`/`tab`/`group`,
   or they won't appear in navigation.

3. **Every MDX page needs frontmatter** with at minimum `title` and `description` (commonly
   also `og:title`, `og:description`, and sometimes `sidebarTitle`, `icon`) — see any existing
   page (e.g. `development.mdx`, `contributing/guide.mdx`) for the pattern.

4. **Internal links should be root-relative** (e.g. `/features/scrape`, not `../features/scrape`)
   — relative links can't be optimized by Mintlify and load slower.

5. **`v1`/`v0` content is frozen legacy documentation** for older API versions; prefer editing
   the current (`v2`, root-level) docs unless a change specifically concerns the legacy
   behavior described in those folders.
