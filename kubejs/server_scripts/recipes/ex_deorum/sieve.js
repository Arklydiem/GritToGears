// KubeJS Ex Deorum example inside serverevents.recipes. This is a single fixed-quantity drop. See the pack helper for variable quantities.
// event.recipes.exdeorum.sieve('minecraft:carrot', 'minecraft:dirt', 'exdeorum:string_mesh').chance(0.25)

ServerEvents.recipes(event => {
    function removeSieve(id) {
        event.remove({ type: 'exdeorum:sieve', id: id })
    }
})

ServerEvents.generateData('after_mods', event => {
    // Each outputs.items entry accepts id, min, max, chance (0 to 100%) or count.
    function sieve(inputs, outputs) {
        global.gtgSieveDrops(event, 'exdeorum:sieve', inputs, outputs)
    }

    const meshes = {
        stringMesh: 'exdeorum:string_mesh',
        alloyMesh: 'exdeorum:iron_mesh'
    }

    // Dirt String Mesh ------------------------------------------------------------------------------------------------
    sieve({ mesh: meshes.stringMesh, item: 'minecraft:dirt' },
        [
            { id: 'minecraft:oak_sapling', chance: 1 },
            { id: 'minecraft:spruce_sapling', chance: 1 },
            { id: 'minecraft:birch_sapling', chance: 1 },
            { id: 'minecraft:jungle_sapling', chance: 1 },
            { id: 'minecraft:acacia_sapling', chance: 1 },
            { id: 'minecraft:dark_oak_sapling', chance: 1 },
            { id: 'minecraft:cherry_sapling', chance: 1 },
            { id: 'minecraft:mangrove_propagule', chance: 1 },
            { id: 'minecraft:azalea', chance: 1 },
            { id: 'minecraft:flowering_azalea', chance: 1 },
            { id: 'minecraft:carrot', chance: 25 },
            { id: 'minecraft:potato', chance: 25 },
            { id: 'minecraft:beetroot', chance: 25 },
            { id: 'minecraft:sugar_cane', chance: 25 },
            { id: 'minecraft:bamboo', chance: 25 },
            { id: 'immersiveengineering:seed', chance: 25 }
        ]
    )

    // Primitive Gravel String Mesh ------------------------------------------------------------------------------------
    sieve({mesh: meshes.stringMesh, item: 'grittogears:primitive_gravel'},
        [
            {id: `havenpebbles:stone_pebble`, min: 0 , max: 2},
            {id: `havenpebbles:andesite_pebble`, min: 0 , max: 2},
            {id: `havenpebbles:granite_pebble`, min: 0 , max: 2},
            {id: `havenpebbles:diorite_pebble`, min: 0 , max: 2},
            {id: `havenpebbles:tuff_pebble`, min: 0 , max: 2},
            {id: `havenpebbles:calcite_pebble`, min: 0 , max: 2},
            {id: `havenpebbles:dripstone_pebble`, min: 0 , max: 2},
            {id: `havenpebbles:deepslate_pebble`, min: 0 , max: 2},
        ]
    )

    // Primitive Enriched Gravel String Mesh ---------------------------------------------------------------------------
    sieve({mesh: meshes.stringMesh, item: 'grittogears:primitive_enriched_gravel'},
        [
            {id: 'minecraft:flint', min: 0 , max: 1},
            {id: 'exdeorum:iron_ore_chunk', min: 0 , max: 3},
        ]
    )

    // Primitive Enriched Gravel PrimitiveAlloy Mesh -------------------------------------------------------------------
    sieve({mesh: meshes.alloyMesh, item: 'grittogears:primitive_enriched_gravel'},
        [
            {id: 'minecraft:flint', min: 1 , max: 2},
            {id: 'exdeorum:iron_ore_chunk', min: 1 , max: 4},
            {id: 'exdeorum:zinc_ore_chunk', min: 1 , max: 4},
            {id: 'exdeorum:copper_ore_chunk', min: 1 , max: 4},
        ]
    )

    // Primitive Enriched Gravel PrimitiveAlloy Mesh -------------------------------------------------------------------
    sieve({mesh: meshes.stringMesh, item: 'minecraft:sand'},
        [
            {id: 'minecraft:cactus', chance: 25, min: 1 , max: 4},
            {id: 'minecraft:kelp', chance: 25, min: 1 , max: 4},
        ]
    )
})
