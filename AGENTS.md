# Iganõmme · shared instructions

This file is the single source of truth for any model or agent (Antigravity/Gemini, Claude, Codex/GPT). Ain holds final decisions on genealogical conclusions, privacy, PR merges and deployment.

## Work together

This workflow is model-agnostic: it works the same inside Antigravity (model switching, Orchestrator, `/swarm`, or `/automation`) and on staggered external schedules. There is no handoff bus, custom comment markers, or `to-do` file.

### Pick one bounded step per session

1. **Review open PRs first** (`gh pr list --state open`). If an open PR was authored by another model/agent, review and fact-check it (sources, confidence labels, privacy, links) in a PR comment.
2. **Verify peer findings** (`gh issue list --label needs-verify`). Independently verify the latest findings from another model/agent, post your check in the issue, and switch the label to `ready` (if further agent work remains) or `needs-human` (if only manual Saaga/Kivike login or owner decisions remain).
3. **Take one ready issue** (`gh issue list --label ready`). Prefer `web` for site/UI work and `research` for genealogy, local history or mapping (see `#10` for the long-term research and mapping program). Post a brief claim comment naming the exact records or files you plan to check so concurrent runs do not overlap.

### Issues vs. Pull Requests

- Keep research notes, negative search results, reviews and 6-field **Tõendusrada** entries in GitHub Issue comments. Do **not** open a PR solely to update `RESEARCH_LOG.md` or record coordination.
- Reserve branches and PRs strictly for repository/site changes (`data.js`, HTML/CSS/JS, map data, docs).
- **PR queue guardrail:** Never commit or push to `main`, never auto-merge a PR, and never change deployment settings. If **2 or more PRs** are already open awaiting review, stay strictly read-only (review PRs or continue research in GitHub Issues).
- Start from current `main` on a descriptive branch (e.g. `feat/toendusrada-ui`, `data/bridge-1-sources`). Link the issue, keep research/copy/UI separately reviewable, and include a brief **Audit Checklist** (confidence labels, living-person privacy check, unresolved `[vajab kontrolli Saagas]` / `[vajab kontrolli Kivikes]`).
- Append one concise, privacy-safe row to `RESEARCH_LOG.md` **only** in PRs that modify repository files (never include living-person or private DNA details).
- Never claim to launch another agent or treat another agent's comment as primary archival proof.

### Standard session prompt

```text
Read AGENTS.md in iganomme/iganomme.github.io. Follow the pull-based GitHub workflow (open PRs → needs-verify → ready), complete one bounded step, and update the issue label or open a PR if site files changed.
```

## Site and preview

This is a static Estonian family history site. GitHub Pages builds and deploys from `main`. The inspected root is flat, with no checked-in build workflow, package manifest, Jekyll or Hugo templates. HTML files are the page shells. No local build or dependency install is required. Suggested preview from the repository root:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/ and check affected views at desktop and mobile widths. Check the console, links and versioned script references. Different shells use different cache query strings.

- `data.js` defines `window.DATA`. Preserve stable IDs in `people`, evidence in `items` and section text in `site`. Follow existing rich text conventions such as `[[r3|Pükso Jaak]]`, `**emphasis**` and Markdown links. Check how both renderers handle edits.
- Keep `data.js` formatted with **one record per line** (`people`, `items`, `events`, `names`, `site`, `pics`, `photos`, `books`, `trails`) so concurrent PRs diff and merge cleanly. Run `node format_data_js.js data.js --check` before opening a PR that modifies `data.js`.
- Reserve `kind: "Lugu"` strictly for curated, human-readable stories (folklore, notable people, interesting places/history, with `storyGroup` set to `"pärimus"`, `"inimesed"`, or `"kohad"`) meant for `lood.html`. Use `"Kirikuraamat või loend"` for church/census/death-register records, `"Veeb või nimekiri"` for Geni leads, `"Foto"` for photos, and `"Selgitus"` for research, etymology, or reconciliation notes.
- `site.js` powers `index.html`, `inimesed.html`, `inimene.html?id=…`, `lood.html`, `fotod.html` and `allikad.html`. The shared profile renders years, confidence, story, alternatives (`alt`, “Võimalik ka”) and related records. Inspect these profile IDs for formatting only:

  | Profile | ID |
  | --- | --- |
  | I1 esiisa | u59 |
  | Ketu Kaupi | r5 |
  | Ketu Matz | r4 |
  | Ketu Maddis | zm |
  | Pükso Jaak | r3 |

- An item's `kind` must be one of: `Kirikuraamat või loend`, `Perekonna allikas`, `Arhiiviallikas`, `Ajaleht või teataja`, `Mälestus või päevik`, `Veeb või nimekiri`, `Foto`, `Lugu`, `Selgitus`. Any other value and `site.js` silently drops the item from the person page — it will not appear anywhere and nothing warns you.
- A person's `mother` field sets the mother; with `parent` it drives the tree's parents row and the „Esivanemad“ list on profiles. Wives are `line: "spouse"` with `near` = husband and `parent` = their own father.
- `app.js` powers the tree in `sugupuu.html` and the section-based `uurimus.html` (Uurimus). Inspect `#gap`, its `links` content and `#spec` alongside the profiles. Preserve section anchors and visibility logic.
- `atlas.html` (Kaart) holds every map behind three buttons: `kaart.js` (homes and manors) and, loaded only when its tab is opened, `data.js`, `app.js` and `map.js` (landmarks and old shoreline). The old-map gallery reads `vanad-kaardid.js`, one record per map; add new plans there. `kohad.html` and `muistised.html` only redirect there. Old spellings (`site.vars`) are searched in `inimesed.html` and shown on profiles. Shared styling lives in `style.css`. The root also contains `isaliin.html`, `suguvosa.html`, `404.html`, a favicon and local map and relief JPEGs. Many photos use shared Google Drive IDs.

## Evidence and privacy

Assign **every historical or genealogical claim** one of these labels. Rate each relationship independently of the records about either person.

| Kindlusaste | When to use it |
| --- | --- |
| Tõestatud | You read the fact directly on a cited primary source page, for example in Saaga, Kivike or Riigi Teataja. Cite the exact page or frame. |
| Tõenäoline | All evidence fits, but no single entry directly proves the claim. Explain the inference. |
| Jälg ja oletus | A speculative lead requiring verification. |
| Perekonnalt | Oral history or information supplied by family. |

The current UI distinguishes `Jälg` and `Oletus`. Both belong to **Jälg ja oletus** in research notes. Preserve existing stored values and renderer behavior until a separately reviewed migration. A shared farm name, proximity or Y-DNA haplogroup alone cannot establish fatherhood.

Never invent or guess archival codes, Saaga or Kivike URLs, dates or missing generations. A catalogue hit alone cannot verify the page contents. If you cannot directly verify a source, mark it **[vajab kontrolli Saagas]** or **[vajab kontrolli Kivikes]** and log the unresolved check in the relevant GitHub Issue (and in `RESEARCH_LOG.md` for repo-changing PRs). Separate inaccessible records from records searched without a match.

For living people publish **only their name**. Omit dates, locations, relationships, DNA results and other personal details everywhere, including data, filenames, logs, issues and PRs. If living status is unclear, apply the same protection.

Write public copy in clear, natural, grounded Estonian. Use concrete archival details and plain verbs. Avoid florid adjectives. Distinguish what the record says from your interpretation.

## Tõendusrada

Leave this explicit trail for **each** speculative connection or bridge. Include it with the research and reference it in the handoff. State unknowns openly.

- **Ühendus** — Person A → Person B, specifying the proposed relationship.
- **Kindlusaste** — one of the four labels above.
- **Allikad** — exact archival references, pages or other sources actually checked, including negative results.
- **Poolt** — observations supporting the link and why they matter.
- **Vastu ja lüngad** — contradictory evidence, missing generations, war or plague gaps, ambiguous names and competing explanations.
- **Kuidas edasi kontrollida** — next specific archival comparison or privacy-safe DNA check.
