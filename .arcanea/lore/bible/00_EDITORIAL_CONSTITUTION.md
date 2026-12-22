# The Editorial Constitution

> **Status**: STAGING ⏳ — proposed for Creator review; nothing here is canon until `/lock-decision`
> **Last Updated**: 2026-12-10
> **Version**: 0.1.0
> **Purpose**: The rules every file in this bible, and every contribution to it, answers to.
> **Layer**: 1 (vault voice: terse, declarative, what is true)
> **Design lineage**: Three-layer knowledge architecture and tier ladder from `docs/worldbuilding/SYSTEM.md`; the proposal-not-rewrite discipline from the Godbeast rename precedent in `CANON_LOCKED.md`. Re-derived for Arcanea; no external text used.
> **Touches LOCKED canon**: No. This file governs process. It adds no truth to the vault and removes none.

---

## 1. Authority

1. `.arcanea/lore/CANON_LOCKED.md` outranks every file in this bible. Where they disagree, the vault is right and the bible has a defect.
2. Mirrors (`arcanea-lore/`, `sync/aios/lore/`, agent prompts, package constants) are stale copies. They are never evidence of canon.
3. The Library (`book/`) is the fragment surface. It may contradict itself, because narrators lie. It may not contradict the vault.
4. Everything in this bible is STAGING. Items this bible introduces or reconciles carry the sub-marker **PROPOSED**. PROPOSED is not a fifth tier; it tells the Creator which STAGING items are new in this pass.

## 2. The founder gate

Agents propose. The Creator decides. Promotion to LOCKED happens only through `/lock-decision`, and an agent never performs it.

A change is **major** if it does any of these:

- alters a LOCKED name, pairing, frequency, rank, or truth;
- renames or rewrites a published Library text;
- answers a mystery whose budget is `never-answer` or `oblique-only`;
- adds a primitive (the vault's small ontology: Lumina and Nero, the Five Elements, the Ten Gates, the Arc, the Seven Wisdoms, Malachar's corruption, the Gate-rank ladder);
- opens a ninth origin class (the eight are closed);
- replaces a name that appears in the vault.

A major change is written as an entry in `10_INCONSISTENCY_PROPOSALS.md` with options and a recommendation. It is never made in place. A change that is not major may be proposed as a STAGING detail inside an existing concept.

## 3. The seven rules

1. **The vault wins.** Read it before writing. Memory is authoritative for intent, never for what is currently true in the world.
2. **Propose, do not rewrite.** A contradiction becomes a ledger entry with a recommended resolution. No file is silently corrected.
3. **Every power has a bill and a payer.** A power with no named payer is cut or priced before it is staged.
4. **The antagonist is right about something.** Malachar's observations stand. His remedy is the error. A reconstruction in which he is wrong about everything is rewritten.
5. **Every faction has a fault line.** No group believes one thing in one voice.
6. **Mysteries are budgeted.** Each withheld answer is a ledger entry that names the story the withholding generates. A mystery that generates nothing is a gap, and gets answered or cut.
7. **Fiction stays fiction.** See section 7.

## 4. The three layers

| Layer | What it is | Voice | Where it lives here |
|---|---|---|---|
| 1. Vault | What is true | Terse, declarative | Files `00` to `10`, the data files, the generated views |
| 2. Fragments | What someone in the world says, with a bias | Narrated, partial, may be wrong | `FRAGMENTS_THE_SOVEREIGN.md` |
| 3. Encyclopedia | What a reader can look up, citing fragments | Neutral, out-of-universe | Not part of this bible |

A file belongs to one layer. Blending layers in one file is the first thing a reviewer checks.

## 5. Voice

Arcanean register: elevated but accessible, mythic but practical. Say "arcane", not "magical". Say "living universe", not "mythology". Say "Creator", not "user". Warmth is canon. Darkness is real and the house bet is on making; grimdark is off-register.

Refuse on sight (`docs/worldbuilding/TASTE.md`, `patterns/LANGUAGE_CRAFT.md` section 5): the Chosen One with no bill; prophecy as plot glue; elder-thing-behind-the-elder-thing; escalation by innate spike; faction homogeneity; synonym-lore; wonder narrated instead of witnessed; trauma as decoration; the tidy answer. Refuse the prose tells: the tricolon reflex, "not just X but Y", hedged abstraction, symmetrical paragraphs, the summarising recap, signposted transitions, paired adjectives, the uplifting last line.

## 6. Naming

1. Identify the register (`NAMING_REGISTRY.md` section 2).
2. Draft three candidates.
3. Run the machine check: `node .arcanea/lore/bible/tools/bible.mjs names <candidates>`. It reports edit distance to every locked name, consonant-skeleton distance, near neighbours in the corpus, and the size of the prefix family.
4. Read the candidate aloud in a sentence with three locked names.
5. Check the superseded list (Amaterasu, Thessara).
6. Search the web for the exact string. Record what was found and what was not.
7. Write the etymology note. A name without one fails review.

The registry's rule is orthographic: no new name within edit distance 2 of a locked name. This bible adds a second test, because the ear does not read spelling: **no new name whose consonant skeleton is within 1 of a locked name's.** Navor passes the first test and fails the second against Nero.

## 7. Fiction and religion

- Arcanea transforms functions and structures. It does not claim a real tradition was secretly Arcanean.
- A name that belongs to a real tradition or to a literary source does not appear in canon as an Arcanean thing. It may appear in a research note, labelled.
- Gate frequencies are fictional constants. No file makes an acoustic, medical or therapeutic claim about real frequencies.
- Arcanea's Earth is the reader's world. Earth-side beliefs are not commented on. A character from Earth holds the beliefs a person on Earth holds.
- Library Teachings describe creative practice. They do not describe treatment.

## 8. Intellectual property

Copy the architecture, never the bricks (`BEST_PRACTICES.md` section IV). A mechanic that would be recognisable as one franchise's signature with the nouns changed fails. Each staged concept carries a design lineage line stating what archetype it adapts and how it was re-derived. A name that is in active use as a game, series or product title is rejected regardless of its sound.

## 9. Versioning and verification

- Bible versions follow semantic versioning. MAJOR: a LOCKED truth changes (requires `/lock-decision`). MINOR: a new STAGING concept. PATCH: wording.
- The JSON files in `data/` are the source of the graph, timeline, registry, pronunciation dictionary and mystery ledger. The generated markdown views are never edited by hand.
- Before any change is committed:
  - `node .arcanea/lore/bible/tools/bible.mjs check`
  - `node .arcanea/lore/bible/tools/bible.mjs build --check`
  - `node .claude/ci/lore-lint.mjs` on every changed lore file
- A new concept is scored with `canon-evaluation` and the score is attached to the change. A composite is not computed with any dimension unscored.

## 10. Promotion

1. The proposal sits in STAGING with its ledger entry and evaluation.
2. The Creator reviews it. A decision is one of: approve, revise, decline.
3. On approval, `/lock-decision` writes the vault change and its approval-log row.
4. Dependent files are updated in one change that names the vault row.
5. A declined proposal stays in the ledger with the decision and the date, so the next author does not re-propose it.

---

## STAGING LOG

| Date | Entry | Status |
|------|-------|--------|
| 2026-12-10 | Editorial constitution drafted: authority, founder gate, seven rules, layers, voice, naming (with the consonant-skeleton test), fiction and religion, IP, versioning, promotion | ⏳ STAGING |
