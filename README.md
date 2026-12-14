# Orbitly Docs: A docs-as-code portfolio project

[![Docs CI](../../actions/workflows/docs-ci.yml/badge.svg)](../../actions/workflows/docs-ci.yml)
[![Deploy](../../actions/workflows/deploy.yml/badge.svg)](../../actions/workflows/deploy.yml)

Source for a complete developer documentation site, built and published the way engineering teams ship code: Markdown in Git, pull requests with automated checks, and publishing to GitHub Pages on every merge.

> **Portfolio sample.** Orbitly Edge is a fictitious product. All names, data, and URLs are for illustration only. Built by Sandeep Kumar Debnath to demonstrate hands-on documentation engineering.

**Live site:** <https://sandeepdebnathtw75.github.io/orbitly-docs/>

## What this project shows

| Skill | Where to look |
| :--- | :--- |
| Docs-as-code with Git and GitHub | Branching and cherry-pick rules in `docs/contributing/docs-workflow.md`, pull request and issue templates in `.github/` |
| Automated checks and publishing | `.github/workflows/docs-ci.yml` (pull requests) and `.github/workflows/deploy.yml` (GitHub Pages) |
| Advanced Markdown and MDX | Front matter, partials, admonitions, tabs, and code highlighting in `docs/guides/` |
| HTML, CSS, and site components | `docusaurus.config.js`, `sidebars.js`, `src/pages/index.js`, `src/components/ApiStatus.jsx` |
| Versioned documentation | `versioned_docs/version-2.3/` and the version menu on the site |
| API reference from OpenAPI | `openapi/devices-v2.yaml`, linted with Spectral (`.spectral.yaml`), rendered with Redocly |
| C SDK reference with Doxygen | `sdk/include/orbitly_sensor.h` and `Doxyfile` (warnings fail the build) |
| Style as code | `.vale.ini` and `styles/Orbitly/` (Microsoft style plus house rules), `.markdownlint.yaml` |
| Script review | `scripts/publish-docs.sh` and `scripts/check_links.py`, both written to stop on errors |
| VS Code setup | `.vscode/settings.json` and recommended extensions |

## Run it locally

Prerequisites: Node.js 20 or later, Doxygen, and optionally [Vale](https://vale.sh).

```bash
git clone https://github.com/SandeepDebnathTW75/orbitly-docs.git
cd orbitly-docs
npm ci
npm start                 # live preview at http://localhost:3000/orbitly-docs/
```

Run the same checks that CI runs:

```bash
npm run lint:md           # markdownlint
npm run lint:api          # Spectral rules for the OpenAPI spec
vale sync && vale docs    # house style
npm run build             # API reference, Doxygen, site build, broken-link check
python3 scripts/check_links.py build
```

## Repository layout

```text
.github/                  workflows, CODEOWNERS, pull request and issue templates
docs/                     Markdown and MDX content for the current version (2.4)
versioned_docs/           frozen content for version 2.3
openapi/devices-v2.yaml   Devices API source of truth
sdk/include/              C header with Doxygen comments
sdk/examples/             example code included in the SDK reference
src/                      home page, custom component, and CSS
styles/                   Vale rules and vocabulary
scripts/                  publishing and link-check scripts
Doxyfile                  Doxygen settings
docusaurus.config.js      site configuration
```

## How changes are made

1. Create a branch: `git switch -c docs/my-topic`.
2. Edit in VS Code, and run the checks above.
3. Open a pull request. The template asks what changed, why, and how it was tested.
4. CI runs markdownlint, Spectral, Vale, Doxygen, the site build, and the link check.
5. After review and green checks, squash and merge. The deploy workflow publishes the site.

## License

MIT. See [LICENSE](LICENSE).
