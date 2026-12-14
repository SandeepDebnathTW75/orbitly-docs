---
title: How these docs are built
description: Branching, pull requests, automated checks, and publishing for this repository.
---

# How these docs are built

This site is built with a docs-as-code workflow. Content is Markdown and MDX in Git, every change goes through a pull request, and GitHub Actions checks and publishes the site.

## Branching

| Branch | Purpose |
| :--- | :--- |
| `main` | Always publishable. Docs for the current release (2.4). |
| `docs/*`, `fix/*` | Short-lived topic branches. One topic per pull request. |
| `release/x.y` | Created at release candidate. Receives only reviewed fixes. |
| `hotfix/*` | Urgent fixes to a shipped version, then forward-ported to `main`. |

## Make a change

```bash
git switch main && git pull --ff-only
git switch -c docs/my-topic
# edit files in VS Code
npm run lint:md
vale docs
npm run build
git add -p
git commit -m "docs(guides): describe my change"
git push -u origin docs/my-topic
```

Then open a pull request. The template asks what changed, why, and how you tested it.

## Copy a fix into a release branch

```bash
git fetch origin
git switch -c fix/2.4-my-fix origin/release/2.4
git cherry-pick -x <commit-sha>
npm run build
git push -u origin fix/2.4-my-fix
```

Open the pull request against `release/2.4`, not `main`. The `-x` flag records the source commit.

## Automated checks

| Check | Tool | Fails when |
| :--- | :--- | :--- |
| Markdown structure | markdownlint | Headings, lists, or code fences are malformed |
| House style | Vale | A banned term or product name error appears |
| API spec quality | Spectral | An operation lacks a summary, description, or example |
| SDK reference | Doxygen | A public function or parameter is undocumented |
| Build and links | Docusaurus | A page fails to compile or a link is broken |

When all checks pass on `main`, the deploy workflow publishes the site to GitHub Pages.
