# Iganõmme · shared instructions

This file is the single source of truth for Codex, Claude Code and Gemini. Read [RESEARCH_LOG.md](RESEARCH_LOG.md) before starting any work.

## Work together

### Roles

- **Ain** (repository owner): holds final decisions on genealogical conclusions, privacy, PR merges and deployment.
- **Gemini** (research manager & researcher): manages the backlog, preliminary public source discovery, competing hypotheses/conflicts, agent handoffs and bounded substantive research.
- **Claude Code** (intended lead substantive researcher and implementer): leads deep archival research and primary-source verification once Ain confirms Claude is operational (#8). Until Ain confirms handover, Codex's daily research continues.
- **ChatGPT/Codex** (lieutenant researcher, independent verifier and website engineer): performs independent verification, bounded research tasks and site UX/engineering work.
- Never claim to launch another agent or change its task settings unless explicitly authorized and verified. Do not treat other agents' statements as archival proof.

### Workflow and PR queue guardrail

1. Check the log, the existing `to-do` file, open issues and open PRs. Claim one bounded task in its issue and name the records or files you plan to check. If another agent is active, coordinate a separate range or take another task. Use existing issues for coordination where practical; open new issues only for genuinely distinct tasks.
2. Check the open PR count before changing any files. If **two or more PRs** await review, do **not** open another PR or edit repository files: continue read-only source research, review existing PRs, summarize blockers and coordinate in existing issue comments.
3. Start from current `main` on a descriptive branch such as `research/ketu-kaupi-bridge` or `feat/laanemaa-map`. Never commit or push to `main`, merge a PR, change deployment settings or rewrite the live site without review. Open a pull request, link the relevant issue and include an **audit checklist** (separating verified sources, `Tõenäoline`, `Jälg ja oletus`, `Perekonnalt`, privacy check and unresolved `[vajab kontrolli Saagas]` / `[vajab kontrolli Kivikes]` items). Keep research, copy changes and interface work separately reviewable.
4. Before ending a session that modifies repository files, append a dated entry to `RESEARCH_LOG.md` on your branch. Include agent, task, sources checked or ruled out, access gaps and concrete next steps. Record unsuccessful searches too. Recheck concurrent work before handing off and preserve both entries when resolving log conflicts.
5. **Coordination-only exception:** Do **not** open duplicate or log-only PRs solely to record triage, reviews or handoffs. When a session performs only coordination or review via existing issue/PR comments (or when two or more PRs are already open), leave the dated handoff in the relevant existing issue thread(s) and note the skipped `RESEARCH_LOG.md` update in the session summary.

### Handoff bus and independent availability

1. **Dedicated handoff thread:** Post sequential completion markers on [issue #11 (Agent Handoff Bus)](https://github.com/iganomme/iganomme.github.io/issues/11). During transition (until Ain switches external platform triggers from merged PR #6 to issue #11), keep posting on [PR #6](https://github.com/iganomme/iganomme.github.io/pull/6) as instructed by Ain so active triggers do not break.
2. **One-way marker chain (no loops):** Post **exactly one** comment per completed run with one of these exact first-line markers, checking existing comments first to avoid duplicate `run_id` values:
   - `GEMINI_HANDOFF_READY` → wakes **Claude Code** (or **Codex** while Claude is not yet active).
   - `CLAUDE_HANDOFF_READY` → wakes **Codex**.
   - `CODEX_HANDOFF_DONE` → terminates the daily cycle (never auto-triggers Gemini).
3. **Compact 5-line header:** Keep full evidence trails and source tables on the relevant topic issue (`#1`–`#5`, `#10`), and place only a short structured pointer directly under the marker:
   ```text
   GEMINI_HANDOFF_READY
   run_id: YYYY-MM-DDTHH:MM:SSZ-gemini-NN
   next_agent: claude | codex
   open_prs: <count>
   next_task: #<issue> — <one-line bounded task>
   details: <URL to the substantive issue/PR comment>
   ```
4. **Independent availability fallback:** Agent subscription limits are independent; no agent waits on an unavailable peer. Staggered fallback runs (e.g. Claude ~14:00 CET, Codex 16:00 CET) first inspect today's handoff thread: if today's upstream handoff was already handled, exit cleanly; if upstream did not run, proceed independently on an unclaimed high-priority task and emit the next marker in the chain. Never infer peer unavailability merely from lack of an immediate reply, and never claim independent confirmation until a second agent verifies the finding.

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

Never invent or guess archival codes, Saaga or Kivike URLs, dates or missing generations. A catalogue hit alone cannot verify the page contents. If you cannot directly verify a source, mark it **[vajab kontrolli Saagas]** or **[vajab kontrolli Kivikes]** and log the unresolved check in `RESEARCH_LOG.md` (or in the relevant issue comment during coordination-only sessions). Separate inaccessible records from records searched without a match.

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
