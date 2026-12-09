ServerEvents.generateData('after_mods', event => {
    function addSieveDrop(input, mesh, output, amount) {
        const path = `${input.split(':')[1]}/${mesh.split(':')[1]}/${output.split(':')[1]}`
        event.json(`${output.split(':')[0]}:recipe/grittogears/sieve/${path}.json`, {
            type: 'exdeorum:sieve',
            ingredient: { item: input },
            mesh: { item: mesh },
            result: { id: output, count: 1 },
            result_amount: amount
        })
    }

    const meshes = {
        stringMesh: 'exdeorum:string_mesh',
        alloyMesh: 'exdeorum:iron_mesh'
    }

    const dirtDrops = [
        'minecraft:oak_sapling',
        'minecraft:spruce_sapling',
        'minecraft:birch_sapling',
        'minecraft:jungle_sapling',
        'minecraft:acacia_sapling',
        'minecraft:dark_oak_sapling',
        'minecraft:cherry_sapling',
        'minecraft:mangrove_propagule',
        'minecraft:azalea',
        'minecraft:flowering_azalea',
        'minecraft:carrot',
        'minecraft:potato',
        'minecraft:beetroot',
        'minecraft:sugar_cane',
        'minecraft:bamboo'
    ]

    for (const drop of dirtDrops) {
        addSieveDrop('minecraft:dirt', meshes.stringMesh, `${drop}`, {
            type: 'minecraft:uniform', min: 0, max: 1
        })
    }

    for (const rock of global.primitiveRocks) {
        addSieveDrop('grittogears:primitive_gravel', meshes.stringMesh, `havenpebbles:${rock.pebble}_pebble`, {
            type: 'minecraft:uniform', min: 0, max: 1
        })
    }

    for (const mesh of [meshes.stringMesh, meshes.alloyMesh]) {
        addSieveDrop('grittogears:primitive_enriched_gravel', mesh, 'minecraft:flint', {type: 'minecraft:uniform', min: 0, max: 1})
        addSieveDrop('grittogears:primitive_enriched_gravel', mesh, 'exdeorum:iron_ore_chunk', {type: 'minecraft:uniform', min: 0, max: 2})
    }
    addSieveDrop('grittogears:primitive_enriched_gravel', meshes.alloyMesh, 'alltheores:raw_zinc', 1)
    // Copper supplies the pipes that feed lava into the final mixer.
    addSieveDrop('grittogears:primitive_enriched_gravel', meshes.alloyMesh, 'minecraft:raw_copper', 1)
})
