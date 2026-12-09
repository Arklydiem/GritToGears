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
