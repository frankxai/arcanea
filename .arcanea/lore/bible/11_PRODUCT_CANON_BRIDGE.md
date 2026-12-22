# Product Canon Bridge

> **Status**: STAGING ⏳ — version 0.1.0, proposed for Creator review; nothing here is canon until `/lock-decision`
> **Last Updated**: 2026-12-22
> **Purpose**: What the website, onboarding, shop and galleries may say about Arcanea's lore, and how the bible's spine becomes the product's one story.
> **Layer**: 1 (vault voice) with Layer 3 hooks
> **Design lineage**: The claim-status discipline from `00_EDITORIAL_CONSTITUTION.md` section 2 applied to commerce: a sold object never carries more canon than it has. Re-derived for Arcanea; no external text used.
> **Touches LOCKED canon**: No. This file governs how staged and locked material is described to the public.

---

## 1. The rule

A product surface states a lore claim at the status the claim holds, and never higher. Four statuses exist in public copy:

| Public wording | Source status | May be sold | May be called canon |
|---|---|---|---|
| **Canon** | LOCKED in `CANON_LOCKED.md` | Yes, as art and story of the world | Yes |
| **Staged** | STAGING in the vault or this bible | Yes, as "proposed for the Arcanean canon" | No |
| **Exhibition fiction** | Written for a gallery or campaign, tied to no vault entry | Yes, as fiction set in Arcanea | No |
| **Proposal** | Offered by a Creator or owner, unreviewed | Yes, as the owner's work | No, until `/lock-decision` |

Wording that fails the rule: "official", "canonical" or "part of the lore" on anything that is not LOCKED. Wording that passes: "set in Arcanea", "proposed for the canon", "an original character in the world of Arcanea".

This binds the Galleries of Hope (`collection.json` carries `canonState: proposal`) and every edition sold from it. A collector buys the object and the licence the shop states. A collector does not buy a place in the canon.

## 2. The one story, in public voice

The bible's spine (`09_NARRATIVE_FOUNDATIONS.md`) is private. Its public form is one idea, short enough for a hero line and true to the vault:

> The Gates are the capacity to ask the world for something it would not have given alone.

Public lines that follow from it, none of which names the sovereign or any STAGING figure:

| Surface | Line | Why it holds |
|---|---|---|
| Hero (candidate) | A world that remembers what you asked of it. | Matches the homepage promise "Build a world that remembers" and the exception principle. |
| Onboarding, first screen | What would you ask a world to give you? | The first act is an ask. The Gates are asks. |
| Onboarding, after the draft | Every Gate has a price. Here is the one you named. | Rule 3 of the constitution: every power has a bill and a payer. |
| Shop | Own a piece of a world that is still being asked into being. | True of proposals, and claims no canon. |

## 3. Onboarding as the Ultraworld door

The bible makes the Ultraworld the only door from Earth (`09_NARRATIVE_FOUNDATIONS.md`, section 3): the Creator arrives, and arrival continues the Parting. The product's first run can be that door without a cutscene, because the product already holds the structure. `apps/web/lib/worlds/draft.ts` (`worldDraftSchema`) carries exactly the vault's primitives:

| Draft field | Vault primitive | First-run beat |
|---|---|---|
| `elements` | The Five Elements | Name what the world is made of. |
| `laws` | The First Song (what the world already agreed to) | State what cannot be asked for. |
| `systems` | The Gates and their prices | State what can, and what it costs. |
| `characters` (with `origin_class`) | The Eight Origin Classes (STAGING) | Say who will ask. |
| `locations` | The Realms (STAGING in the app vault) | Say where it is asked. |
| `first_event` | The first exception | The thing that was asked for and is now different. |

`laws` against `systems` is the exception principle as a form: two lists, one of what holds and one of what bends. A draft with no law and no price fails the constitution's third rule, and the product can say so in the Creator's own words.

`origin_class` is a free string in the schema. The eight classes are closed (constitution, section 2). The field should offer the eight and accept free text labelled "your own".

## 4. What the shop may promise about lore

- A **door** (the open story seed on each Hope plate) is the owner's licence to continue that character's story in their own work. It is not a seat in the canon.
- A **Canon Petition** is a candidate product, not built: an owner of a Keystone or Archive plate may submit their character to the Creator's review queue. The Creator approves, revises or declines (constitution, section 10). Approval is rare by design, goes through `/lock-decision`, and is never sold as an outcome. What is sold is the submission and a written decision. Pricing and legal terms belong to the shop and IP threads.
- A declined petition stays in the ledger with a date (constitution, section 10), so the owner is told why.
- No edition copy may claim a character "will become canon".

## 5. Names in public copy

Every name that reaches a public page passes `node .arcanea/lore/bible/tools/bible.mjs names <Name>` first (constitution, section 6). Hope-plate and Declared names were screened on 2026-12-22. One real collision and one rule failure came back; they are ledger item I-25 in `10_INCONSISTENCY_PROPOSALS.md`.

## 6. What stays out of public copy until decided

- The sovereign's doctrine, Evenhand, Anmorach and any D1 to D12 option (README).
- The nine-versus-twelve dungeon count (I-24).
- Any year-count for Arcanea in the vault. "2126" may be used as a frame label on Hope plates only, as Earth-side time (I-23).
- Pronunciations. They are proposed defaults.

---

## STAGING LOG

| Date | Entry | Status |
|------|-------|--------|
| 2026-12-22 | Product canon bridge drafted: four public statuses, the public form of the spine, onboarding mapped to `worldDraftSchema`, what the shop may promise (door, Canon Petition), name screening, withheld items. | STAGING ⏳ |
