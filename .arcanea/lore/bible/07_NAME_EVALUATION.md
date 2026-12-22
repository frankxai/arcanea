# Name Evaluation: The Sovereign

> **Status**: STAGING ⏳ — proposed for Creator review; nothing here is canon until `/lock-decision`
> **Last Updated**: 2026-12-10
> **Purpose**: Evaluate Vaelor, Navor, Avarn and original alternatives for the antagonist by phonetics, dialogue, music, culture and preliminary IP screening, and recommend.
> **Layer**: 1 (vault voice)
> **Design lineage**: The naming procedure is `00_EDITORIAL_CONSTITUTION.md`, section 6. This chapter adds a sound test beside the registry's spelling test.
> **Touches LOCKED canon**: No. Malachar is locked and appears here only as a baseline. A rename would need `/lock-decision`.

---

## 1. Decision

**Keep Malachar. Add the epithet Evenhand.** None of Vaelor, Navor or Avarn passes. If a second antiquity-register throne-name is wanted, Anmorach is the only original that passes both gates.

Disagreement, once: the three supplied names each fail a gate that the registry or the web raises. Vaelor sits two letters from the locked Wisdom Valora. Navor sounds like Nero. Avarn is a live game brand. They are not recommended; they are built out below so the Creator can see why.

## 2. Method

Eight dimensions, each scored 1 to 5, in `data/name-evaluation.json`: Phonetics, Collision, Dialogue, Music, Cultural, IP, Etymology, Story. Totals and verdicts are derived by `tools/bible.mjs`, never typed.

| Band | Verdict |
|---|---|
| 32 to 40 | adopt |
| 26 to 31 | conditional |
| 25 or below | reject |

A score of 1 on **Collision** or **IP** is a hard gate: reject regardless of total.

**The sound test (new).** The registry's rule is edit distance 2 on spelling. A name can pass on spelling and fail on the ear. So each candidate also gets a consonant-skeleton distance against the locked names (vowels dropped). `node tools/bible.mjs names <Name>` reports both. A skeleton within 1 of a locked name fails Collision.

## 3. Results

| Name | Kind | Total | Verdict | Deciding fact |
|---|---|---|---|---|
| **Malachar** | baseline (locked) | 33/40 | baseline | Locked. Scattered fan use; not cleared. |
| **Vaelor** | supplied | 17/40 | reject | Edit distance 2 from Valora; skeleton equals Veloura's; 9-member Vael- family. |
| **Navor** | supplied | 18/40 | reject | Skeleton one step from Nero; King Navor in a published series. |
| **Avarn** | supplied | 16/40 | reject | Active fantasy RPG brand. Reads as Avernus and avarice. |
| **Anmorach** | original | 34/40 | adopt | Clean skeleton; zero web results; strong etymology. |
| **Esmarach** | original | 29/40 | conditional | Clean, but shares Anmorach's suffix and is weaker on story. |
| **Halmorar** | original | 28/40 | conditional | Clean, but three open vowels cannot be spat in anger. |
| **Imarhal** | original | 24/40 | reject | Said aloud it is a sentence: "I'm Arhal". Kept as a worked failure. |
| **Voranthal** | original | 23/40 | reject | Active Turkish series title; echoes Vorath. |
| **Evenhand** | epithet | 35/40 | adopt | English compound; touches no locked name; says the doctrine. Collides with a Forgotten Realms family, a game character and a games shop. |

## 4. Why each supplied name fails, in the ear

**Vaelor.** Said aloud: *VAY-lor*. The locked Wisdom Valora is *vah-LOR-ah*, and the locked godbeast Veloura is *veh-LOO-rah*. The Vael- prefix already marks eight other corpus names (Vaelith, Vaelen, Vaelora and others). A reader hears a relative, not an enemy. He would sound like he belongs to the Ten.

**Navor.** Said aloud: *NAY-vor*. In a whisper the first syllable is Nero's. The tragedy of Malachar is that he is Lumina's, not Nero's, and the vault insists Nero is not evil. A name that echoes Nero blurs the one distinction the vault protects hardest.

**Avarn.** *AH-varn* or *AV-arn*. Spoken in anger it rhymes with the thing it should not rhyme with, and it names a game that already has a domain and an audience.

## 5. Why Evenhand works

- **Dialogue.** It can be hissed, whispered, or sung. "The Evenhand has asked."
- **Music.** Two strong beats, an open vowel, a nasal close: a four-note motif (`music/name-motifs.abc`, unrendered).
- **Culture.** An English compound; no real-language trap found.
- **IP.** Not clear of use. An independent screen and a re-check found a Forgotten Realms family named Evenhand, Auric Evenhand in the game Malediction, an item called Evenhand Blade and a games shop. None is a major franchise element, and the word is common English, so it passes the gate at 3. The Creator should decide whether that overlap matters. "The Evened" returned nothing.
- **Story.** It reads as fairness and means levelling; the reader learns to hear the second meaning, which is the sovereign's whole movement.
- **Collision.** It touches no locked name and rhymes with nothing in the corpus.

Its limit: it is an epithet, not a throne-name. The inner doctrine says it; the Library's tellers say Malachar. Two names for two registers is the cheaper structure than renaming.

## 6. Anmorach, if a second name is wanted

**Etymology.** *an*, "one" + *mor*, "measure" + *-ach*, "holder," in an Eldrian register invented here. "The holder of the one measure." It fits the Cadence: one measure, held.

**Pronunciation (proposed).** *AN-mo-rakh*, three syllables, stress on the first. Entered in `data/pronunciation-dictionary.json` only if the Creator adopts it.

## 7. Limits of this screen

The IP column is a search-engine screen run on 2026-12-10, not legal clearance. The Evenhand screen was first missed and then run after an independent review caught it. Zero web results is weak negative evidence, not a finding of no conflict. Scores are the drafter's judgment. Open pull requests (#76 Nethyssa, #167 the Synth faction "the Declared") are not in-tree and were not checked for overlap with any name here.

---

## STAGING LOG

| Date | Entry | Status |
|------|-------|--------|
| 2026-12-10 | Name evaluation drafted: ten candidates over eight dimensions; hard gates; sound test; recommendation (keep Malachar, add Evenhand; Anmorach as second). Totals checked by `tools/bible.mjs check`. | STAGING ⏳ |
