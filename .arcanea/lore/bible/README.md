# Arcanea Canon Bible

> **Status**: STAGING ⏳ — version 0.1.0, proposed for Creator review; nothing here is canon until `/lock-decision`
> **Last Updated**: 2026-12-10
> **Purpose**: Index, the decisions the Creator owns, and the commands that keep the bible honest.
> **Touches LOCKED canon**: No. `.arcanea/lore/CANON_LOCKED.md` was read and not edited. Founder approval is required before any major canonical change becomes authoritative.

---

## What this is

A versioned, checkable canon bible: a constitution, ten chapters, a ledger of twenty-six contradictions with proposals, and six data files: five generate the graph, registry, timeline, pronunciation dictionary and mystery ledger, and one holds the name evaluation. The spine is one idea: **the Gates are the capacity to ask the world for exceptions**, and the sovereign's answer is to abolish asking.

## Contents

| File | What it holds |
|---|---|
| `00_EDITORIAL_CONSTITUTION.md` | Authority, founder gate, rules, layers, naming procedure, fiction and religion, IP, versioning |
| `01_COSMOGONY_AND_EARTH.md` | Origin; the exception principle; Arcanea and Earth; the Parting |
| `02_LAWS_OF_WORKING.md` | Limits of magic; the ledger; the Open Hand; why Luminors are rare |
| `03_GATES_GUARDIANS_GODBEASTS.md` | The ladder; bond fault lines; the cage reading; the Ten's silence |
| `04_HISTORIES_AND_LOST_CIVILIZATIONS.md` | Two clocks; the Ages; lost peoples; fossil names |
| `05_TRADITIONS_AND_MORAL_ARCHITECTURE.md` | Competing traditions; the Seven Resolutions; moral principles |
| `06_THE_SOVEREIGN.md` | Motive, doctrine, followers, influence |
| `07_NAME_EVALUATION.md` | Vaelor, Navor, Avarn and originals, scored |
| `08_PROTAGONISTS.md` | The cast as answers to one question |
| `09_NARRATIVE_FOUNDATIONS.md` | Spine; novel, anime, game, children's |
| `10_INCONSISTENCY_PROPOSALS.md` | Twenty-two contradictions, each with a proposal |
| `11_PRODUCT_CANON_BRIDGE.md` | What public copy, onboarding and the shop may say; the one story in public voice |
| `FRAGMENTS_THE_SOVEREIGN.md` | Layer 2 fragments from narrators who disagree |
| `CHARACTER_REGISTRY.md`, `COSMOLOGY_GRAPH.md`, `TIMELINE.md`, `PRONUNCIATION.md`, `MYSTERY_LEDGER.md` | Generated views |
| `data/*.json` | The source of the views and of the name evaluation |
| `music/*.abc` | Cadence chorale and name motifs, text only |

## Decisions the Creator owns

| # | Decision | Recommendation |
|---|---|---|
| D1 | Antagonist name | Keep Malachar; add the epithet Evenhand, accepting its IP overlap |
| D2 | A second throne-name | Anmorach, only if wanted |
| D3 | The exception principle as the Gates' purpose | Adopt |
| D4 | The Open Hand as a law of working | Adopt |
| D5 | Two clocks: cosmic Ages, local year-counts | Adopt (I-01) |
| D6 | Nine Gates paid and the tenth opened on credit | Adopt option A (I-03) |
| D7 | The cage reading and the three readings of silence | Adopt, keep M-02 open |
| D8 | Shinkami as one being | Adopt (I-08, touches vault) |
| D9 | Replace real-tradition names in Legend I | Adopt (I-10) |
| D10 | The Seven Resolutions replacing the Thirteen | Adopt (I-11) |
| D11 | The Fallow Houses | Adopt as a PROPOSED institution |
| D12 | Promote any item from STAGING | Only through `/lock-decision` |

## Commands

```bash
node .arcanea/lore/bible/tools/bible.mjs check            # validate data and cross-references
node .arcanea/lore/bible/tools/bible.mjs build            # regenerate the five views
node .arcanea/lore/bible/tools/bible.mjs build --check    # fail if a view is stale
node .arcanea/lore/bible/tools/bible.mjs names Name ...   # collision report for candidate names
node .claude/ci/lore-lint.mjs .arcanea/lore/bible/*.md    # canon lint
```

## Limits

- The IP screen is a search-engine screen, not legal clearance.
- Pronunciations are proposed defaults; the vault records none.
- The music is unrendered and unauditioned.
- Open pull requests #76 and #167 were not checked for overlap.

---

## Canon evaluation

Rubric: `.claude/skills/canon-evaluation/SKILL.md`. Scored by the drafter after an independent adversarial review; the scores are the drafter's, not a clearance.
Lint: `lore-lint.mjs` exit 0 (24 files). `bible.mjs check` and `build --check` pass.

**Composite: 36/50, band 34 to 41: stage with the weak dimensions named.**

| # | Dimension | Score | Evidence |
|---|---|---|---|
| 1 | Canon fit | 3 | No vault contradiction known after revision; three items still touch the vault if adopted as written (I-03 option B, I-08, I-13), and I-18 is a reading. |
| 2 | Mechanism | 4 | Four limits; the Open Hand and its persuasion loophole predict who can and cannot end a will (`02_LAWS_OF_WORKING.md`). |
| 3 | Cost | 4 | Per-Gate prices with a named payer; the Source row prices a refusal. Prices are illustrative. |
| 4 | Consequence | 4 | The exception principle reframes the Gates; the cage reading reframes the Ten's silence. |
| 5 | Naming | 3 | Every coined name has an etymology; Evenhand has stated IP overlap (`07_NAME_EVALUATION.md`). |
| 6 | Voice | 3 | Contrast formulas remain in prose chapters; the fragments are cleaner. |
| 7 | Viewpoint | 4 | Eight fragments from seven disagreeing narrators; five traditions each partly right. |
| 8 | Mystery budget | 4 | Thirteen logged items each name the story they generate. |
| 9 | IP distance | 3 | Nearest sources named; the ledger idea sits near one franchise's binding vow and needs counsel review. |
| 10 | Story surface | 4 | Pairs and scenes per relationship; four media foundations. |

**Adversarial pass (independent reviewer, then revision).** Hits accepted and fixed: nine Gates against the vault's Luminor rule (I-03 now option A); the Evened listed as Shadow; wrong citations (`THE_STILLING.md`, `FACTIONS.md`, Amaterasu lines, `VOID_ASCENDANTS.md:138`); Wisdom glosses; Vaerith as a Godbeast; the year-count contradiction; real-world and Earth claims; Evenhand's missing IP screen; Serevyn against Selvyn. Hits logged as new ledger items: I-17 to I-22.

**Findings not fixed, accepted for the Creator.** Contrast formulas remain in `01`, `02`, `06` and `07`. `07_NAME_EVALUATION.md` may belong in `tools/`. Beats 1 and 4 of `09` have no face. Hard Earth-side year anchors remain in the Library, not in the bible. Stellaris's origin class has no playable answer. The I-17 placement is unresolved by design.

## STAGING LOG

| Date | Entry | Status |
|------|-------|--------|
| 2026-12-10 | Bible v0.1.0 assembled: constitution, ten chapters, ledger, fragments, six data files, two ABC files. Revised after an independent adversarial review. | STAGING ⏳ |
