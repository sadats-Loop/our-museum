# Assets

Rule: write an asset's source and license in the table before it goes into `public/`.
No license written here means it does not ship.

All characters must share ONE humanoid skeleton so every animation clip plays on both of them.

| Asset | Needed for | Source | License | Format | Status |
|---|---|---|---|---|---|
| Base character (you) | M3 | choose an option below | | GLB, humanoid skeleton | needed |
| Base character (her) | M3 | same option and skeleton as above | | GLB, same skeleton | needed |
| Clips: idle, walk, run, turn, sit down, sit idle, stand up, look around | M3-M6 | | | in-place GLB clips | needed |
| Paired clips: hold hands, kiss, flower, kneel and propose | M7 | none known to exist for free; see below | | | needed |
| PBR textures (marble, wood, plaster) | M2 | Poly Haven or ambientCG | CC0 | | needed |
| Environment lighting (HDRI) | M2 | Poly Haven | CC0 | | needed |

## Character options

- **Microsoft Rocketbox.** 115 rigged avatars, face blendshapes, MIT license, FBX files (convert to GLB in Blender).
  Realistic proportions, 2010-2015 era textures. github.com/microsoft/Microsoft-Rocketbox
- **Mixamo.** Characters and a large animation library, free with an Adobe login. Quickest start.
  Characters are fixed (not modular). Read Adobe's current terms before publishing.
- **MakeHuman / MPFB2 (Blender add-on).** Build custom bodies, faces, clothes and hair, then export GLB.
  Most customizable, needs Blender work. Check each clothing and hair asset's license.
- **Paid:** Reallusion Character Creator, MetaHuman. Check that the license allows web delivery first.
- **Not available:** Ready Player Me shut down on 31 January 2026.

## Animations

Paired animations (hold hands, kiss, flower, proposal) are the hard part. I have not found free paired
motion-capture clips. Plan: author them in Blender, or buy a couple-animation pack and retarget it,
and use IK so hands meet exactly. Nothing is promised until a clip is in this table.

## Download notes

Mixamo, Sketchfab and similar sites need a login, so these files have to be downloaded in your own browser
and dropped into `public/models` or `public/animations`.
