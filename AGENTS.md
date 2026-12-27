# Iganõmme · shared instructions

This file is the single source of truth for Codex, Claude Code and Gemini. Read [RESEARCH_LOG.md](RESEARCH_LOG.md) before starting any work.

## Work together

1. Check the log, the existing `to-do` file, open issues and PRs. Claim one bounded task in its issue and name the records or files you plan to check. If another agent is active, coordinate a separate range or take another task.
2. Start from current `main` on a descriptive branch such as `research/ketu-kaupi-bridge` or `feat/laanemaa-map`. Never commit or push to `main`. Open a pull request and link the issue. Keep research, copy changes and interface work separately reviewable.
3. Before ending **every session**, append a dated entry to `RESEARCH_LOG.md` on your branch. Include agent, task, sources checked or ruled out, access gaps and concrete next steps. Record unsuccessful searches too. Recheck concurrent work before handing off and preserve both entries when resolving log conflicts.

## Site and preview

This is a static Estonian family history site. GitHub Pages builds and deploys from `main`. The inspected root is flat, with no checked-in build workflow, package manifest, Jekyll or Hugo templates. HTML files are the page shells. No local build or dependency install is required. Suggested preview from the repository root:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/ and check affected views at desktop and mobile widths. Check the console, links and versioned script references. Different shells use different cache query strings.

- `data.js` defines `window.DATA`. Preserve stable IDs in `people`, evidence in `items` and section text in `site`. Follow existing rich text conventions such as `[[r3|Pükso Jaak]]`, `**emphasis**` and Markdown links. Check how both renderers handle edits.
- `site.js` powers `index.html`, `inimesed.html`, `inimene.html?id=…`, `lood.html`, `fotod.html` and `allikad.html`. The shared profile renders years, confidence, story, alternatives (`alt`, “Võimalik ka”) and related records. Inspect these profile IDs for formatting only:

  | Profile | ID |
  | --- | --- |
  | I1 esiisa | u59 |
  | Ketu Kaupi | r5 |
  | Ketu Matz | r4 |
  | Ketu Maddis | zm |
  | Pükso Jaak | r3 |

- `app.js` powers the tree in `sugupuu.html` and the section-based `uurimus.html` (Uurimus). Inspect `#gap`, its `links` content and `#spec` alongside the profiles. Preserve section anchors and visibility logic.
- `kohad.html` already loads local `leaflet.js`, `leaflet.css` and `map.js`. Extend this map. Shared styling lives in `style.css`. The root also contains `isaliin.html`, `suguvosa.html`, `404.html`, a favicon and local map and relief JPEGs. Many photos use shared Google Drive IDs.

## Evidence and privacy

Assign **every historical or genealogical claim** one of these labels. Rate each relationship independently of the records about either person.

| Kindlusaste | When to use it |
| --- | --- |
| Tõestatud | You read the fact directly on a cited primary source page, for example in Saaga, Kivike or Riigi Teataja. Cite the exact page or frame. |
| Tõenäoline | All evidence fits, but no single entry directly proves the claim. Explain the inference. |
| Jälg ja oletus | A speculative lead requiring verification. |
| Perekonnalt | Oral history or information supplied by family. |

The current UI distinguishes `Jälg` and `Oletus`. Both belong to **Jälg ja oletus** in research notes. Preserve existing stored values and renderer behavior until a separately reviewed migration. A shared farm name, proximity or Y-DNA haplogroup alone cannot establish fatherhood.

Never invent or guess archival codes, Saaga or Kivike URLs, dates or missing generations. A catalogue hit alone cannot verify the page contents. If you cannot directly verify a source, mark it **[vajab kontrolli Saagas]** and log the unresolved check in `RESEARCH_LOG.md`. Separate inaccessible records from records searched without a match.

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
