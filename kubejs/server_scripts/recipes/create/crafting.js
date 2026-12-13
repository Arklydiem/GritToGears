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
    event.remove({ mod: 'dndesires' })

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

    event.custom({
        type: 'create:item_application',
        ingredients: [{ item: primitiveCasing }, { item: 'alltheores:copper_plate' }],
        results: [{ id: 'create:copper_casing' }]
    }).id('create:grittogears/copper_casing_from_primitive_casing')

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

    // Mechanical Saw ---------------------------------------------
    event.shaped('create:mechanical_saw', [' I ', 'ISI', 'CCC'], {
        I: 'alltheores:iron_plate',
        S: 'create:shaft',
        C: 'create:primitive_alloy_casing'
    })

    // Chute
    event.remove({ id: 'create:crafting/kinetics/chute' })
    event.shaped('2x create:chute', ['P', 'H', 'P'], {
        P: '#c:plates/iron',
        H: 'minecraft:hopper'
    })

    // Smart Chute  ---------------------------------------------
    event.shaped('create:smart_chute', ['BMB', 'BCB', 'B B'], {
        C: 'create:chute',
        B: 'alltheores:brass_plate',
        M: 'exdeorum:string_mesh',
    })

    // Brass Hand ---------------------------------------------
    event.shaped('create:brass_hand', [' B ', 'BBB', 'AAA'], {
        B: 'alltheores:brass_plate',
        A: 'create:primitive_alloy',
    })

    // Deployer ---------------------------------------------
    event.shaped('create:deployer', [' H ', 'BSB', 'CCC'], {
        H: 'create:brass_hand',
        B: 'alltheores:brass_plate',
        S: 'create:shaft',
        C: 'create:primitive_alloy_casing',
    })

    // Portable Storage Interface  ---------------------------------------------
    event.shapeless('create:portable_storage_interface', ['create:primitive_alloy_casing', 'create:chute'])
        .id('create:portable_storage_interface')

    // Glue  ---------------------------------------------
    event.shapeless('create:super_glue', ['alltheores:iron_plate', 'industrialforegoing:flourishing_rubber'])
        .id('create:super_glue')

    // Large Water Wheel  ---------------------------------------------
    event.shaped('create:large_water_wheel', ['TTT', 'TWT', 'TTT'], {
        W: 'create:water_wheel',
        T: 'immersiveengineering:treated_wood_horizontal',
    })

    // Mechanical Belt  ---------------------------------------------
    event.shaped('create:belt_connector', ['KKK', 'KKK'], {
        K: 'minecraft:dried_kelp'
    })

    // Andesite Funnel  ---------------------------------------------
    event.shaped('2x create:andesite_funnel', ['AAA', 'AKA', 'AKA'], {
        K: 'minecraft:dried_kelp',
        A: 'create:primitive_alloy',
    })

    // Brass Funnel  ---------------------------------------------
    event.shaped('create:brass_funnel', ['BMB', 'BFB', 'B B'], {
        F: 'create:andesite_funnel',
        B: 'alltheores:brass_plate',
        M: 'exdeorum:string_mesh',
    })

    // Wrench  ---------------------------------------------
    event.shaped('create:wrench', [' CC', ' WC', ' S '], {
        W: 'create:cogwheel',
        C: 'alltheores:copper_plate',
        S: 'minecraft:stick',
    })

    // Filter  ---------------------------------------------
    event.shaped('create:filter', ['AMA'], {
        M: 'exdeorum:string_mesh',
        A: 'create:primitive_alloy',
    })

    // Spout  ---------------------------------------------
    event.shaped('create:spout', ['C  ', 'P  '], {
        P: 'create:fluid_pipe',
        C: 'create:copper_casing',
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
