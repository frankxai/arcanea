# Arcanea Canon Bible

> **Status**: STAGING ⏳ — version 0.1.0, proposed for Creator review; nothing here is canon until `/lock-decision`
> **Last Updated**: 2026-12-10
> **Purpose**: Index, the decisions the Creator owns, and the commands that keep the bible honest.
> **Touches LOCKED canon**: No. `.arcanea/lore/CANON_LOCKED.md` was read and not edited. Founder approval is required before any major canonical change becomes authoritative.

---

## What this is

A versioned, checkable canon bible: a constitution, six chapters, a ledger of contradictions with proposals, and five data files that generate the graph, registry, timeline, pronunciation dictionary and mystery ledger. The spine is one idea: **the Gates are the capacity to ask the world for exceptions**, and the sovereign's answer is to abolish asking.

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
| `10_INCONSISTENCY_PROPOSALS.md` | Sixteen contradictions, each with a proposal |
| `FRAGMENTS_THE_SOVEREIGN.md` | Layer 2 fragments from narrators who disagree |
| `CHARACTER_REGISTRY.md`, `COSMOLOGY_GRAPH.md`, `TIMELINE.md`, `PRONUNCIATION.md`, `MYSTERY_LEDGER.md` | Generated views |
| `data/*.json` | The source of the views and of the name evaluation |
| `music/*.abc` | Cadence chorale and name motifs, text only |

## Decisions the Creator owns

| # | Decision | Recommendation |
|---|---|---|
| D1 | Antagonist name | Keep Malachar; add the epithet Evenhand |
| D2 | A second throne-name | Anmorach, only if wanted |
| D3 | The exception principle as the Gates' purpose | Adopt |
| D4 | The Open Hand as a law of working | Adopt |
| D5 | Two clocks: cosmic Ages, local year-counts | Adopt (I-01) |
| D6 | Nine Gates opened by Malachar | Adopt (I-03) |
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

## STAGING LOG

| Date | Entry | Status |
|------|-------|--------|
| 2026-12-10 | Bible v0.1.0 assembled: constitution, ten chapters, ledger, fragments, five data files, two ABC files. | STAGING ⏳ |
