# Feature Specification: Public teaching, easier publishing, better reading

**Feature Branch**: `claude/pensive-hawking-ncjsuc`

**Created**: 2026-12-04

**Status**: Implemented

**Input**: The author asked to improve the whole site for scalability, reading, a LinkedIn
connection, adding bookmarks without changing code, "a good database to store everything",
look, wording and search. A proposal was written, and the author replied: "we can remove the
password for teaching and apply the other proposed changes".

**How this spec was written**: the proposal came first and was approved by the author; this
document was written in the same session as the build, not before it. Per the constitution's
"Specifying before building", it does not claim to have constrained the work.

## Decisions taken from the proposal

| Asked for | Decision | Why |
|---|---|---|
| A good database | **No separate database.** Content stays in the repository, now one file per bookmark and per publication. | The repository is already versioned, free and fast enough for thousands of entries. A hosted database would be fetched at page load (Principle IV) or need a build step (Principle III). One file per entry is what actually scales: no long shared list, and a form can add a file. |
| Add bookmarks without code | **GitHub issue form + workflow.** | No editor on the site, no script, no outside service. Works from a phone. |
| Connection to LinkedIn | **Share links now; no automatic posting.** | A plain link loads nothing from LinkedIn. Automatic posting needs a LinkedIn developer app and an expiring token; left for later if wanted. |
| Reading | Larger, softer body text, about 68 characters a line, reading time. | Story text was 16px, about 84 characters a line, near white on near black. |
| Search and sharing | A page per publication with Google Scholar tags. | The backlog named it the change most likely to help an academic site be found. |
| Look | Top-left home link shows the author's name instead of "main". | |
| Teaching password | Removed. | The author's decision, after the password stopped working. |

Not done, by design: a light theme (taste, left for the author to decide); rewriting page
wording (the author's own voice); a per-story share image (already supported through a
story's `image` front matter, so no change was needed).

## Requirements

- **FR-001** `/teaching/` MUST be public and list the course tools from `_data/teaching.yml`.
- **FR-002** The review game host MUST move to `/teaching/host/`, marked `noindex` and left out
  of the sitemap. Its answer key is therefore in a public page's source (accepted cost).
- **FR-003** `tools/private-pages.rb` MUST lock `research` only; `_data/locked.json` MUST NOT
  carry a `teaching` entry.
- **FR-004** Each bookmark MUST be one file in `_bookmarks/`, with the same fields as before.
  Bookmarks have no page of their own.
- **FR-005** A GitHub issue form MUST collect a bookmark. A workflow MUST publish it only when
  the issue was opened by the repository owner and the checker passes; otherwise it MUST
  comment the problems and publish nothing.
- **FR-006** The form's Type choices MUST match `_data/bookmark_types.yml`; the checker MUST
  fail when they differ.
- **FR-007** Each publication MUST be one file in `_publications/` with its own page at
  `/publications/<file name>/`, carrying `citation_title`, one `citation_author` per author,
  `citation_publication_date`, `citation_conference_title` and `citation_abstract_html_url`,
  and a `ScholarlyArticle` in structured data. Publication pages MUST be in the sitemap.
- **FR-008** Stories, publications and bookmarks MUST show share links from `_data/share.yml`
  as plain links, with no script and nothing loaded from another host.
- **FR-009** Story body text MUST be 1.125rem, line height 1.75, at most 68ch wide, in
  `#c9d1d9`, and each story MUST show an estimated reading time (words / 200, rounded up).
- **FR-010** The navigation's home link MUST read the name from `_data/profile.yml`.

## Verification (4 December 2026, local build)

- `bundle exec jekyll build`: no errors or warnings.
- `ruby tools/check-data.rb --links`: all content good, every internal link resolves in one hop
  (run with a UTF-8 locale; in a US-ASCII shell the checker stops on an emoji in the footer,
  which predates this feature).
- Checker negative tests: a bookmark with missing fields fails; a form whose Type list drops
  `dataset` fails; a bookmark written from a sample form with a placeholder link fails.
- All 8 bookmarks render on `/bookmarks/`; filter pages count correctly (course: 2).
- 5 publication pages built; Scholar tags present (5 authors split correctly on
  `ai-affirmation-momentum`); all `application/ld+json` blocks parse as JSON.
- Sitemap: 22 addresses, including the 5 publication pages and `/teaching/`; not `/teaching/host/`.
- Screenshots of teaching, a publication, a story and bookmarks (phone width): no sideways
  scroll, no script errors.

**Not verified here**: the bookmark workflow itself has not run on GitHub yet. Its first real
run is the first form the author submits.
