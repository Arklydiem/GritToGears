ServerEvents.recipes(event => {
    // Cobblestone and pebbles --------------------------------------------------
    event.remove({ id: /^havenpebbles:pebble_to_.*$/ })
    event.shaped('grittogears:primitive_cobblestone', ['PP', 'PP'], {
        P: 'grittogears:primitive_pebble'
    }).id('grittogears:primitive_cobblestone')

    const keys = 'ABCDEFGH'
    const rocks = { P: 'grittogears:primitive_cobblestone' }
    global.primitiveRocks.forEach((rock, index) => {
        rocks[keys[index]] = rock.block
        event.shaped(rock.block, ['PP', 'PP'], { P: `havenpebbles:${rock.pebble}_pebble` })
            .id(`${rock.block.split(':')[0]}:pebbles_to_${rock.pebble}_cobblestone`)
    })
    event.shaped('4x grittogears:primitive_enriched_cobblestone', ['ABC', 'DPE', 'FGH'], rocks)
        .id('grittogears:primitive_enriched_cobblestone')

    // Raw iron -----------------------------------------------------------------
    event.shaped('minecraft:raw_iron', ['FF', 'FF'], { F: 'exdeorum:iron_ore_chunk' }).id('minecraft:raw_iron_from_chunks')

    // Furnace ------------------------------------------------------------------
    event.remove({ output: 'minecraft:furnace' })
    event.shaped('minecraft:furnace', ['CCC', 'CFC', 'CCC'], {
        C: 'minecraft:cobblestone',
        F: 'minecraft:flint'
    }).id('minecraft:grittogears/furnace')
})
