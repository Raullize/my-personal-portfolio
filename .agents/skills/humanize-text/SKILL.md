---
name: "humanize-text"
description: "Detects and rewrites AI-sounding prose in docs, notes and module content. Invoke when editing or reviewing English or Portuguese text, especially when em dashes, rhetorical contrasts or overly polished cadence make the copy sound generated."
---

# Humanize Text

<instructions>
Use this skill when editing prose in Markdown, MDX, docs, notes, UI copy or release notes. The goal is text that sounds written by a working engineer: direct, specific, varied and a little uneven in the way real notes are. Preserve every fact, technical term, command, link and component contract.

**What to look for (AI tells):**
- **Dash-heavy prose:** em dashes (`—`), en dashes used as separators, or `--` used as punctuation. Examples: `X — and why`, `not just X — it is Y`, `Sem fallback — cache, fila — o breaker...`. Use commas, periods, colons or parentheses instead. Target zero em dashes in prose.
- **Rhetorical contrasts:** `not just X, but Y`, `is not X — it is Y`, `isn't about X, it's about Y`, `not X; it's Y`, `by design, not by luck`, `turns X into Y`. In pt-BR: `não é X — é Y`, `não é sobre X, é sobre Y`, `não apenas X, mas Y`, `por design, não por sorte`, `transforma X em Y`, `o importante não é X — é Y`.
- **Formulaic cadence:** every paragraph ending in a punchline, repeated triads (`X, Y and Z` everywhere), mirrored list items with the same length and rhythm, overuse of “the point is”, “in other words”, “that is why”, “exactly”, “precisely”, “genuinely”, “real”, “explicit” as rhetorical filler. In pt-BR: `de forma explícita`, `de verdade`, `simplesmente`, `exatamente`, `o ponto é`.
- **Over-formatting:** bold on every key phrase, title-case slogans, dramatic one-line sections, lists that read like a slide deck instead of notes.
- **Symmetric summaries:** paragraphs that restate the previous paragraph with cleaner symmetry, or list items that all start with the same verb and have identical shape.
- **Generic intensifiers and vague claims:** “powerful”, “seamless”, “robust”, “crucial”, “game-changing”, “in today’s landscape”. Prefer concrete behavior, constraints and examples.

**What to do:**
1. Read the full piece first. Note the author's real voice, audience and domain terms. Identify the strongest 2–3 AI tells; do not mechanically flatten everything.
2. Preserve all technical facts, numbers, warnings, trade-offs, references, links, code blocks, inline code, MDX imports, component props, `<Term id="...">` ids, tables, headings structure and lab placement. Do not invent anecdotes, results or personal experience.
3. Rewrite naturally:
   - use short, direct sentences and mix lengths;
   - state the concrete behavior before the explanation;
   - replace dashes with normal punctuation or split the sentence;
   - turn rhetorical contrasts into plain cause/effect (`Retries can duplicate side effects. A key lets the server recognise the retry.`);
   - remove punchy triads when a simple list is clearer;
   - keep useful emphasis only where a reader would miss the point without it;
   - keep technical terms in English when that is how engineers say them in pt-BR, and keep terminology consistent with the rest of the module.
4. Keep the same language and tone as the source: English content stays English, pt-BR stays pt-BR. Do not translate or change meaning.
5. Re-read the result aloud. If it sounds like a slide, a marketing page or a model explaining itself, make it plainer.
6. Verify the diff: no factual loss, no new claims, no broken MDX or links, no changed component props, no removed exercises or warnings.

**Checklist (verifiable):**
- [ ] Prose has no `—`, `–` or `--` used as sentence punctuation (code blocks, CLI flags and ASCII arrows are exempt).
- [ ] No targeted contrast patterns remain (`not just`, `is not ... it is`, `não é ... é`, `não apenas`, `por design, não`).
- [ ] Lists vary naturally; no repeated rhetorical triplets or mirrored slogans.
- [ ] Bold/heading formatting is restrained; technical terms still stand out where needed.
- [ ] MDX imports, `<Term>` ids, component props, tables, code blocks, links and lab placements are unchanged.
- [ ] Facts and scope are unchanged; no invented personal stories or outcomes.
- [ ] The text reads naturally in the target language and matches the module’s voice.
- [ ] For module edits, run `pnpm verify` and record what was rewritten.

**Output:**
Report the files touched, the main AI tells removed, any content you intentionally kept for precision, and the verification result. Do not claim the text is “AI-free” based on style alone; show the concrete checks.

**Boundary — what this skill does NOT decide:**
- It does not change code, tests, UI behavior, information architecture or factual requirements.
- It does not translate between English and Portuguese or rewrite technical terminology without a separate decision.
- It does not remove warnings, caveats, references or review notes to make the text shorter.
- It does not edit frontmatter structure, links, commands, identifiers or component APIs except prose values when explicitly in scope.
- If a rewrite would change a claim or requires missing facts, stop and flag it instead of guessing.
</instructions>
