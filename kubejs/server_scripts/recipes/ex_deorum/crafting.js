ServerEvents.recipes(event => {


    // Meshes ----------------------------------------------------------------------------------------------------------
    for (const mesh of ['flint', 'iron', 'golden', 'diamond', 'netherite']) {
        event.remove({ output: `exdeorum:${mesh}_mesh`, not: { id: 'exdeorum:compacting/primitive_alloy_mesh' } })
    }
    event.remove({ output: 'exdeorum:unfired_porcelain_crucible' })
    event.remove({ output: 'exdeorum:porcelain_crucible', not: { id: 'exdeorum:primitive_alloy_crucible' } })


    // Hammers ---------------------------------------------------------------------------------------------------------
    for (const type of ['golden', 'diamond', 'netherite']) {
        event.remove({ id: `exdeorum:${type}_hammer` })
    }
    event.replaceInput({ id: `exdeorum:wooden_hammer` },`#minecraft:planks`,`#minecraft:logs`)
    event.replaceInput({ id: `exdeorum:iron_hammer` },`minecraft:iron_ingot`,`alltheores:iron_plate`)
    event.remove({ id: /^exdeorum:compressed_+[a-z_]+_hammer$/ })


    // Crucible --------------------------------------------------------------------------------------------------------
    event.shaped('exdeorum:porcelain_crucible', ['P P', 'P P', 'AAA'], {
        P: 'exdeorum:porcelain_clay_ball',
        A: 'grittogears:primitive_alloy'
    }).id('exdeorum:primitive_alloy_crucible')


})
