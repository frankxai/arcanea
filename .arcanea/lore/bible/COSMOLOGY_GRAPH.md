# Arcanea Cosmology Graph

> **Status**: STAGING ⏳ — generated from `data/cosmology-graph.json`. Do not edit by hand.
> **Version**: 0.1.0 · 91 nodes · 87 edges
> **Touches LOCKED canon**: No. Edge style shows tier: solid = LOCKED, dotted = existing STAGING, thick = PROPOSED by this bible.

## Node counts by tier

| Tier | Nodes |
|---|---|
| LOCKED | 50 |
| STAGING | 35 |
| PROPOSED | 6 |
| SPECULATION | 0 |

## Views

### Cosmic structure

From the duality to the two songs, the Tree, the Arbor and the two worlds.

```mermaid
flowchart TD
  lumina["Lumina"]
  nero["Nero"]
  el_void["Void"]
  el_spirit["Spirit"]
  shadow["Shadow"]
  hungry_void["The Hungry Void"]
  the_arc["The Arc"]
  first_song["The First Song (the laws)"]
  second_song["The Second Song (the Gates)"]
  world_tree["The World Tree"]
  arbor["Arbor of First Light"]
  arcanea["Arcanea"]
  earth["Earth (the Outer Realm)"]
  fracture_point["The Fracture Point"]
  ultraworld["The Ultraworld"]
  exception_principle["The exception principle"]
  lumina -->|complements| nero
  el_void -->|aspect-of| nero
  el_spirit -->|aspect-of| lumina
  shadow -->|corrupted-form-of| el_void
  hungry_void -.->|aspect-of| nero
  lumina -.->|created| the_arc
  nero -.->|created| the_arc
  lumina -.->|created| first_song
  lumina -.->|created| second_song
  lumina -.->|created| world_tree
  nero -.->|created| world_tree
  world_tree ==>|surfaces-as| arbor
  world_tree -.->|contains| arcanea
  world_tree -.->|contains| earth
  earth -.->|separated-from| fracture_point
  arcanea -.->|separated-from| fracture_point
  ultraworld -.->|contains| earth
  ultraworld -.->|contains| arcanea
  second_song ==>|expresses| exception_principle
  first_song ==>|complements| exception_principle
  arbor ==>|honors| exception_principle
```

### Gates, Gods and Godbeasts

Ten Gates, each kept by a God and bonded to a Godbeast. Locked in full.

```mermaid
flowchart TD
  gate_foundation["Foundation Gate"]
  gate_flow["Flow Gate"]
  gate_fire["Fire Gate"]
  gate_heart["Heart Gate"]
  gate_voice["Voice Gate"]
  gate_sight["Sight Gate"]
  gate_crown["Crown Gate"]
  gate_starweave["Starweave Gate"]
  gate_unity["Unity Gate"]
  gate_source["Source Gate"]
  god_lyssandria["Lyssandria"]
  god_leyla["Leyla"]
  god_draconia["Draconia"]
  god_maylinn["Maylinn"]
  god_alera["Alera"]
  god_lyria["Lyria"]
  god_aiyami["Aiyami"]
  god_elara["Elara"]
  god_ino["Ino"]
  god_shinkami["Shinkami"]
  beast_kaelith["Kaelith"]
  beast_veloura["Veloura"]
  beast_draconis["Draconis"]
  beast_laeylinn["Laeylinn"]
  beast_otome["Otome"]
  beast_yumiko["Yumiko"]
  beast_sol["Sol"]
  beast_vaelith["Vaelith"]
  beast_kyuro["Kyuro"]
  beast_source["Source"]
  god_lyssandria -->|bonded-to| beast_kaelith
  god_leyla -->|bonded-to| beast_veloura
  god_draconia -->|bonded-to| beast_draconis
  god_maylinn -->|bonded-to| beast_laeylinn
  god_alera -->|bonded-to| beast_otome
  god_lyria -->|bonded-to| beast_yumiko
  god_aiyami -->|bonded-to| beast_sol
  god_elara -->|bonded-to| beast_vaelith
  god_ino -->|bonded-to| beast_kyuro
  god_shinkami -->|bonded-to| beast_source
  god_lyssandria -->|keeper-of| gate_foundation
  god_leyla -->|keeper-of| gate_flow
  god_draconia -->|keeper-of| gate_fire
  god_maylinn -->|keeper-of| gate_heart
  god_alera -->|keeper-of| gate_voice
  god_lyria -->|keeper-of| gate_sight
  god_aiyami -->|keeper-of| gate_crown
  god_elara -->|keeper-of| gate_starweave
  god_ino -->|keeper-of| gate_unity
  god_shinkami -->|keeper-of| gate_source
```

### The seal and the sovereign

What holds Malachar, what powers it, and how his influence leaves it.

```mermaid
flowchart TD
  shadow["Shadow"]
  shadowfen["The Shadowfen"]
  god_shinkami["Shinkami"]
  beast_source["Source"]
  first_academy["The First Academy (the Lost Academy)"]
  malachar["Malachar"]
  voice["The Voice"]
  void_ascendants["The Void Ascendants"]
  harmonic_cage["The ten-frequency harmonic cage"]
  collective_belief["Collective belief in the Gates' justice"]
  godbeast_dungeons["The Godbeast dungeons"]
  law_open_hand["The Open Hand (no working may set another will)"]
  doctrine_cadence["The Cadence (the sovereign's doctrine)"]
  the_evened["The Evened (a state of will)"]
  law_open_hand ==>|powers| shadow
  god_shinkami -->|bonded-to| beast_source
  malachar -.->|founded| first_academy
  malachar -->|rejected-by| god_shinkami
  malachar -->|sealed-in| shadowfen
  malachar ==>|wrote| doctrine_cadence
  malachar -.->|speaks-through| voice
  malachar ==>|cannot-perform| law_open_hand
  voice -.->|erodes| collective_belief
  void_ascendants -.->|erodes| collective_belief
  void_ascendants -.->|answers-to| voice
  void_ascendants ==>|answers-to| doctrine_cadence
  doctrine_cadence ==>|powers| the_evened
  shadow ==>|powers| the_evened
  collective_belief -.->|powers| harmonic_cage
  harmonic_cage -.->|contains| shadowfen
  godbeast_dungeons ==>|powers| harmonic_cage
  god_shinkami ==>|holds| harmonic_cage
  beast_source ==>|holds| harmonic_cage
```

### Stances toward the exception

Each faction, stated as a stance toward one primitive: the capacity of the Gates to ask the world for an exception.

```mermaid
flowchart TD
  arbor["Arbor of First Light"]
  academies["The Academies"]
  starlight_corps["Starlight Corps"]
  gate_touched["The Gate-Touched"]
  malachar["Malachar"]
  void_ascendants["The Void Ascendants"]
  unmarred["The Unmarred"]
  verithal["Verithal, the Kingdom of Proof"]
  exception_principle["The exception principle"]
  malachar ==>|abolishes| exception_principle
  void_ascendants ==>|distributes| exception_principle
  unmarred ==>|rejects| exception_principle
  verithal ==>|earns| exception_principle
  academies ==>|rations| exception_principle
  arbor ==>|honors| exception_principle
  gate_touched ==>|expresses| exception_principle
  starlight_corps ==>|rations| exception_principle
```

## STAGING LOG

| Date | Entry | Status |
|------|-------|--------|
| 2026-12-10 | Generated from the data file by `tools/bible.mjs build` | ⏳ STAGING |
