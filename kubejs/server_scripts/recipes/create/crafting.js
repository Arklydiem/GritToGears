// KubeJS Create example inside serverevents.recipes.
// event.recipes.create.item_application({
//     results: [{ id: 'create:primitive_alloy_casing' }],
//     ingredients: [{ item: 'minecraft:stripped_oak_log' }, { item: 'create:primitive_alloy' }]
// })

ServerEvents.recipes(event => {

    // Recipe allowlist ---------------------------------------------------------
    const keptKinetics = [
        'cogwheel', 'large_cogwheel', 'large_cogwheel_from_little', 'water_wheel', 'hand_crank',
        'mechanical_mixer', 'fluid_pipe', 'mechanical_pump', 'fluid_tank', 'chute',
        'gearbox', 'vertical_gearbox', 'gearbox_from_conversion', 'vertical_gearbox_from_conversion'
    ]
    const keptKineticsIds = new RegExp('^create:crafting/kinetics/(?:' + keptKinetics.join('|') + ')$')
    const kept = [
        { id: keptKineticsIds },
        { id: /^create:grittogears\// }
    ]
    event.remove({ mod: 'create', not: kept })
    event.remove({ mod: 'createaddition'})
    event.remove({ mod: 'create_mechanical_extruder' })
    event.remove({ mod: 'mechanicalexdeorum' })

    // Andesite Alloy replacement -----------------------------------------------
    event.remove({ output: 'create:andesite_alloy' })
    event.remove({ output: 'create:andesite_alloy_block' })
    event.replaceInput({}, 'create:andesite_alloy', 'create:primitive_alloy')
    event.replaceInput({}, 'create:andesite_alloy_block', 'create:primitive_alloy_block')

    // Fluid Pipe
    event.remove({ id: 'create:crafting/kinetics/fluid_pipe' })
    event.shaped('create:fluid_pipe', ['   ', 'CAC', '   '], {
        A: 'create:primitive_alloy',
        C: 'alltheores:copper_plate'
    }).id('create:grittogears/fluid_pipe')

    // Primitive Casing ---------------------------------------------------------
    const primitiveCasing = 'create:primitive_alloy_casing'
    event.replaceInput({}, 'create:andesite_casing', primitiveCasing)
    event.replaceOutput({}, 'create:andesite_casing', primitiveCasing)
    for (const [material, tag] of [['log', 'c:stripped_logs'], ['wood', 'c:stripped_woods']]) {
        event.custom({
            type: 'create:item_application',
            ingredients: [{ tag: tag }, { item: 'create:primitive_alloy' }],
            results: [{ id: primitiveCasing }]
        }).id(`create:grittogears/primitive_casing_from_${material}`)
    }

    // Primitive Alloy ----------------------------------------------------------
    event.shaped('1x create:primitive_alloy', ['PFP', 'FIF', 'PFP'], {
        P: 'grittogears:primitive_enriched_cobblestone',
        F: 'minecraft:flint',
        I: 'minecraft:iron_ingot'
    }).id('create:grittogears/primitive_alloy')

    // Shafts and alloy blocks --------------------------------------------------
    event.shaped('8x create:shaft', ['A', 'A'], {
        A: 'create:primitive_alloy'
    }).id('create:grittogears/shaft')
    event.shaped('create:primitive_alloy_block', ['AAA', 'AAA', 'AAA'], {
        A: 'create:primitive_alloy'
    }).id('create:grittogears/primitive_alloy_block')
    event.shapeless('9x create:primitive_alloy', ['create:primitive_alloy_block'])
        .id('create:grittogears/unpack_primitive_alloy_block')

    // Machines and fluid transport ---------------------------------------------
    event.shaped('create:mechanical_press', ['S', 'I', 'C'], {
        S: 'create:shaft', I: 'create:primitive_alloy_block', C: primitiveCasing
    }).id('create:grittogears/mechanical_press')
    event.shaped('create:basin', ['A A', 'A A', 'AAA'], {
        A: 'create:primitive_alloy'
    }).id('create:grittogears/basin')
    event.shaped('create:whisk', [' NA', 'CIC', 'AN '], {
        A: 'create:primitive_alloy',
        C: 'alltheores:copper_plate',
        N: 'alltheores:zinc_plate',
        I: 'alltheores:iron_plate'
    }).id('create:grittogears/whisk')
    event.shaped('create:depot', ['A  ', 'C  ', '   '], {
        A: 'create:primitive_alloy',
        C: primitiveCasing
    }).id('create:grittogears/depot')
    event.shaped('create:mechanical_drill', [' N ', 'CAC', 'BBB'], {
        A: 'create:primitive_alloy_block',
        N: 'alltheores:zinc_ingot',
        C: 'minecraft:copper_ingot',
        B: primitiveCasing
    }).id('create:grittogears/mechanical_drill')

    // Rolling Mill ---------------------------------------------
    event.shaped('createaddition:rolling_mill', ['ISI', 'CSC', 'AAA'], {
        A: 'create:primitive_alloy_casing',
        I: 'alltheores:iron_plate',
        C: 'alltheores:copper_plate',
        S: 'create:shaft'
    })

    // Mill Stone ---------------------------------------------
    event.shaped('create:millstone', ['MMM', 'ZGZ', 'CCC'], {
        M: 'exdeorum:string_mesh',
        Z: 'alltheores:zinc_plate',
        G: 'create:cogwheel',
        C: 'create:primitive_alloy_casing'
    })

})

RecipeViewerEvents.removeEntriesCompletely('item', event => {
    event.remove('create:andesite_alloy')
    event.remove('create:andesite_alloy_block')
    event.remove('create:andesite_casing')
})

ServerEvents.tags('block', event => {
    event.remove('create:casing', 'create:andesite_casing')
    event.add('create:casing', 'create:primitive_alloy_casing')
    event.add('minecraft:mineable/axe', 'create:primitive_alloy_casing')
    event.add('minecraft:mineable/pickaxe', 'create:primitive_alloy_casing')
})

ServerEvents.tags('item', event => {
    event.remove('create:casing', 'create:andesite_casing')
    event.add('create:casing', 'create:primitive_alloy_casing')
})
