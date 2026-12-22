# Fragments: The Sovereign

> **Status**: STAGING ⏳ — proposed for Creator review; nothing here is canon until `/lock-decision`
> **Last Updated**: 2026-12-10
> **Purpose**: Layer 2 (diegetic) fragments about the sovereign. The narrators disagree. A contradiction between fragments is deliberate; the vault stays true (`docs/worldbuilding/SYSTEM.md`, section 4).
> **Layer**: 2 (fragment surface)
> **Design lineage**: Applies the fragment-atom pattern: 1 to 4 sentences, a named narrator, a bias, the vault claims it bears on. Rejects the omniscient lore dump.
> **Touches LOCKED canon**: No. Fragments make claims about locked facts without altering them. None is a vault entry.

---

```yaml
fragment:
  id: sovereign-rhyme-01
  narrator: "A counting-out rhyme, Verithal market streets"
  bias: "Children; no one remembers who first sang it"
  claims: [sovereign.epithet.evenhand]
  tier_basis: PROPOSED
  contradicts: []
```
One for the lamp and two for the stair,
three for the hand that is always fair.
Four for the table, five for the bread,
the Evenhand's even, so lie in your bed.

```yaml
fragment:
  id: sovereign-archive-02
  narrator: "Lorien Silkvoice, Herald of Silence, in a sealed lecture"
  bias: "Sympathetic; was reprimanded for reading what the Athenaeum sealed"
  claims: [malachar.motive.true-premise, malachar.fall.forced-fusion]
  tier_basis: STAGING
  contradicts: [sovereign-warden-03]
```
He did not hate the world. He read it to the end, and the end hurt, and no one had asked the world's permission to hurt. You may call that arrogance if you have not read it to the end.

```yaml
fragment:
  id: sovereign-warden-03
  narrator: "Kadmor Vale, Warden of the Unmarred, in a letter he did not send"
  bias: "Afraid of exceptions after the last spell fell on his street"
  claims: [malachar.doctrine.cadence, the-evened.state-of-will]
  tier_basis: STAGING
  contradicts: [sovereign-archive-02]
```
I have met two of them. They were kind to me. They said yes to everything I asked and they never once asked me anything, and I have not slept well since.

```yaml
fragment:
  id: sovereign-gate-04
  narrator: "A Gate-Touched potter in the Ember Sector"
  bias: "Distrusts the Corps and the Ascendants equally"
  claims: [gate-ledger.imposed-bill]
  tier_basis: STAGING
  contradicts: [sovereign-corps-05]
```
He offered the ones the Gates took without asking a place with no price. I took the place. It had no price and nothing in it either, and that is how I learned what the price had been paying for.

```yaml
fragment:
  id: sovereign-corps-05
  narrator: "Starlight Corps training pamphlet, Preservationist printing"
  bias: "Institutional; wants recruits to fear the Ascendants"
  claims: [malachar.fall.sealed-shadowfen]
  tier_basis: STAGING
  contradicts: [sovereign-gate-04]
```
The sovereign was a tyrant who sought the Source Gate for his own glory. He was refused and sealed. He has no followers worth the name, only the deceived.

```yaml
fragment:
  id: sovereign-thalmaris-06
  narrator: "A Thal'Marian scholar, depth-of-memory register"
  bias: "Unhurried; counts in tides"
  claims: [malachar.age.fifth, malachar.gates.nine]
  tier_basis: STAGING
  contradicts: [sovereign-grandmother-07]
```
Nine, we say. The tenth is the one he was refused and not the one he lacked. Surface tellers who say ten have counted the door.

```yaml
fragment:
  id: sovereign-grandmother-07
  narrator: "An Ironhold grandmother, in a bedtime telling"
  bias: "Protective; edits for children"
  claims: [malachar.gates.ten, malachar.fall.refused]
  tier_basis: STAGING
  contradicts: [sovereign-thalmaris-06]
```
He had ten keys, my dear, and wanted an eleventh, and the lady at the last door would not give it. Now go to sleep.

```yaml
fragment:
  id: sovereign-silence-08
  narrator: "Mireth, reality shaper, in her own margin"
  bias: "Withholds; may have helped build parts of the present system"
  claims: [harmonic-cage.reading, the-ten.silence]
  tier_basis: SPECULATION
  contradicts: []
```
Ask which reading of the silence leaves the most people free. I have asked it for years. I will not tell you which one I hold.

---

## Notes for editors

- **Claims** use dotted handles, not vault ids. They are working tags, not references into `CANON_LOCKED.md`.
- **Redundancy.** `sovereign.epithet.evenhand` appears once here (the rhyme) and is meant to spread. A story that uses it should seed it in at least three fragments before relying on it.
- **Never answered here.** M-01 and M-05 are never confirmed by any fragment.

---

## STAGING LOG

| Date | Entry | Status |
|------|-------|--------|
| 2026-12-10 | Eight fragments drafted: counting rhyme spreading Evenhand; seven narrators who disagree on his motive, his Gate count and his followers. | STAGING ⏳ |
