# The Golden Triangle — Sea Ratings

Nine seafaring specialty backgrounds ("Sea Ratings") for D&D 5e on Foundry VTT,
from the Golden Triangle setting: **Wayfinder, Lookout, Helmsman, Free-Diver,
Boatswain, Boatwright, Tidewarden, Reef-Provisioner, Salvager.**

A Sea Rating is the rated craft a mariner brings to a crew, usually taken
alongside a standard background. Each grants **its feature and one tool
proficiency only** (no bonus skills); the Free-Diver instead gains a swimming
speed equal to walking speed (delivered as an Active Effect).

Content only — one Item compendium, no scripts. Everything applies
automatically through dnd5e advancement data (ItemGrant + Trait), and the
feature feats are included as separate items so they can be dropped onto a
sheet individually. Pairs with, but does not require, the Genesis character
creator (whose Sea Ratings step uses the same canonical text).

## Install

**Manifest URL** (Foundry → Install Module):

    https://raw.githubusercontent.com/Sam-W-Jones/golden-triangle-sea-ratings/main/module.json

**Or sideload:** download a release, extract into `Data/modules/golden-triangle-sea-ratings/`.

## Repo layout

| Path | What |
|---|---|
| `module.json` | Foundry manifest |
| `packs/sea-ratings/` | Compiled LevelDB compendium (what Foundry reads) |
| `packs-source/sea-ratings/` | Human-readable source JSON per document — **edit these** |
| `data.json` | The canonical prose (extracted from Genesis) |
| `build-docs.js`, `addkeys.js`, `compile.js` | Build pipeline |

## Editing content

1. Edit files in `packs-source/sea-ratings/` (or `data.json` + `npm run build` to regenerate from scratch — note this overwrites manual pack-source edits).
2. `npm install` (first time), then `node addkeys.js && node compile.js` to recompile `packs/`.
3. Commit both source and compiled pack.

## Release ritual

1. Bump `version` and the `download` URL in `module.json`; commit to `main`.
2. Zip **the contents** (module.json + packs/ at the zip root — not the folder itself).
3. GitHub release: tag = plain version (e.g. `1.0.1`), attach the zip named exactly `module.zip`.
4. Wait a minute for the CDN before updating in Foundry.
