# Namespace conventions

Use the installed mod ID for a direct extension and grittogears for original pack content. Assign ownership by gameplay role. Use lowercase paths with underscores. Check the installed registries and generated families before choosing an ID.

Register content under kubejs/startup_scripts/registry/ by owner. Place automatically located models, blockstates and translations under the registered namespace. Explicit texture references may keep their asset IDs. Update consumers by type. Preserve independent recipe, tag, JEI category and worldgen IDs.

Declare legacy aliases in kubejs/startup_scripts/registry/grittogears/registry_aliases.js. Point at the final registered ID and check the source is unoccupied. Use ITEM for items and BLOCK plus ITEM for blocks with an item form. Verify a migration on a copy of the world. Registry aliases do not migrate dimension, structure, FTB Team Bases or arbitrary persistent keys.

## This migration

| Previous ID | Current ID | Registry |
| --- | --- | --- |
| grittogears:primitive_alloy | create:primitive_alloy | ITEM |
| grittogears:primitive_alloy_block | create:primitive_alloy_block | BLOCK and ITEM |
| grittogears:alloy_mesh_fiber | exdeorum:alloy_mesh_fiber | ITEM |

The Primitive Alloy Casing already uses create:primitive_alloy_casing. Construction Sticks and Ex Deorum retain their native copper_stick, iron_mesh and porcelain_crucible IDs. The 54 compressed stones remain in allthecompressed. The shared Primitive Catalyst stays in grittogears. Registry changes require a full restart.

## Persistent world references

Before renaming any worldgen, template, or dimension key, inspect the referenced resources, runtime configuration, and world data from before the rename. Validate upgrades on a copy of an affected world as well as a fresh world.

FTB Team Bases 21.1.18 uses grittogears:starter_island both as a base definition ID and as the structure template location. The base still targets ftbteambases:bases. FTB Team Bases also takes grittogears:void from config/ftbteambases-server.snbt as its noise settings. The minecraft:normal preset remains independent of these two resource IDs.

Testing World contains the ftbteambases:bases dimension and a saved base pointing to it. Its level.dat, level.dat_old, ftbteambases_bases.dat and KubeJS persistent NBT contained neither of the old grit_to_gears keys. This cannot establish that earlier saves or pending construction do not reference them.

Where a legacy structure or noise-settings key is actually persisted, restoring that key with an identical structure or noise settings resource is a candidate for a migration datapack. A second FTB base definition would be a separate selectable definition: FTB Team Bases indexes definitions by their ID and enumerates them. Treat legacy definition references separately. No compatibility resources have been added. Reproduce the upgrade on a copy of a pre-rename world before shipping a shim, checking base visits, base creation, and newly generated chunks.
