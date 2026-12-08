ServerEvents.recipes(event => {
    const keptKinetics = [
        'cogwheel', 'large_cogwheel', 'large_cogwheel_from_little', 'water_wheel', 'hand_crank',
        'mechanical_mixer', 'fluid_pipe', 'mechanical_pump', 'fluid_tank', 'chute',
        'gearbox', 'vertical_gearbox', 'gearbox_from_conversion', 'vertical_gearbox_from_conversion'
    ]
    const keptKineticsIds = new RegExp('^create:crafting/kinetics/(?:' + keptKinetics.join('|') + ')$')
    const kept = [{ id: keptKineticsIds }, { id: /^create:pressing\/(?:iron|copper)_ingot$/ }]
    event.remove({ mod: 'create', not: kept })
    event.remove({ mod: 'create_mechanical_extruder' })
    event.remove({ mod: 'mechanicalexdeorum' })
    event.replaceInput({ id: keptKineticsIds }, 'create:andesite_alloy', 'grit_to_gears:primitive_alloy')

    event.shaped('grit_to_gears:primitive_alloy', ['PFP', 'FIF', 'PFP'], {
        P: 'grit_to_gears:primitive_enriched_cobblestone', F: 'minecraft:flint', I: 'minecraft:iron_ingot'
    }).id('grit_to_gears:primitive_alloy')
    event.shaped('8x create:shaft', ['A', 'A'], {
        A: 'grit_to_gears:primitive_alloy'
    }).id('grit_to_gears:shaft')
    event.shaped('grit_to_gears:primitive_alloy_block', ['AAA', 'AAA', 'AAA'], {
        A: 'grit_to_gears:primitive_alloy'
    }).id('grit_to_gears:primitive_alloy_block')
    event.shapeless('9x grit_to_gears:primitive_alloy', ['grit_to_gears:primitive_alloy_block'])
        .id('grit_to_gears:unpack_primitive_alloy_block')
    event.shaped('create:mechanical_press', ['S', 'I', 'C'], {
        S: 'create:shaft', I: 'grit_to_gears:primitive_alloy_block', C: 'create:andesite_casing'
    }).id('grit_to_gears:mechanical_press')
    event.shaped('create:basin', ['A A', 'A A', 'AAA'], {
        A: 'grit_to_gears:primitive_alloy'
    }).id('grit_to_gears:basin')
    event.shaped('create:whisk', [' NA', 'CIC', 'AN '], {
        A: 'grit_to_gears:primitive_alloy',
        C: 'alltheores:copper_plate',
        N: 'alltheores:nickel_plate',
        I: 'alltheores:iron_plate'
    }).id('grit_to_gears:whisk')
    event.shaped('create:depot', ['A  ', 'C  ', '   '], {
        A: 'grit_to_gears:primitive_alloy',
        C: 'create:andesite_casing'
    }).id('grit_to_gears:depot')
    event.shaped('create:mechanical_drill', [' N ', 'CAC', 'BBB'], {
        A: 'grit_to_gears:primitive_alloy_block',
        N: 'alltheores:nickel_ingot',
        C: 'minecraft:copper_ingot',
        B: 'create:andesite_casing'
    }).id('grit_to_gears:mechanical_drill')
})
