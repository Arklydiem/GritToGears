ServerEvents.recipes(event => {
    event.remove({ id: /^havenpebbles:pebble_to_.*$/ })
    event.shaped('grit_to_gears:primitive_cobblestone', ['PP', 'PP'], {
        P: 'grit_to_gears:primitive_pebble'
    }).id('grit_to_gears:primitive_cobblestone')

    const keys = 'ABCDEFGH'
    const rocks = { P: 'grit_to_gears:primitive_cobblestone' }
    global.primitiveRocks.forEach((rock, index) => {
        rocks[keys[index]] = rock.block
        event.shaped(rock.block, ['PP', 'PP'], { P: `havenpebbles:${rock.pebble}_pebble` })
            .id(`grit_to_gears:pebbles_to_${rock.pebble}_cobblestone`)
    })
    event.shaped('4x grit_to_gears:primitive_enriched_cobblestone', ['ABC', 'DPE', 'FGH'], rocks)
        .id('grit_to_gears:primitive_enriched_cobblestone')
    event.shaped('minecraft:raw_iron', ['FF', 'FF'], { F: 'exdeorum:iron_ore_chunk' }).id('grit_to_gears:raw_iron_from_chunks')

    event.remove({ output: 'minecraft:furnace' })
    event.shaped('minecraft:furnace', ['CCC', 'CFC', 'CCC'], {
        C: 'minecraft:cobblestone',
        F: 'minecraft:flint'
    }).id('grit_to_gears:furnace')
})
