ServerEvents.recipes(event => {
    // Plates -------------------------------------------------------------------
    event.remove({ mod: 'alltheores' })
    event.remove({ id: /^alltheores:crafting\/[a-z_]+\/plate$/ })
    event.remove({ id: /^alltheores:crafting\/+[a-z_]+\/rod$/ })

    // Ore hammers --------------------------------------------------------------
    event.remove({ id: /^alltheores:[a-z_]+_ore_hammer$/ })

    event.shaped('alltheores:copper_ore_hammer', [' AR', ' RA', 'R  '], {
        A: 'create:primitive_alloy',
        R: 'alltheores:iron_rod',
    }).id('alltheores:copper_ore_hammer')

    // Ore Dust and Ore -----------------------------------------------------------------
    event.remove({ id: /^alltheores:crafting\/hammer\/+[a-z_]+\/dust_from_raw$/ })
    event.remove({ id: /^alltheores:crafting\/hammer\/+[a-z_]+\/dust_from_ore$/ })
    event.remove({ id: /^alltheores:crafting\/hammer\/+[a-z_]+\/gem_from_ore$/ })
    event.remove({ id: /^alltheores:crafting\/hammer\/+[a-z_]+\/dust_from_ingot$/ })
    event.remove({ id: /^alltheores:crafting\/hammer\/+[a-z_]+\/dust_from_gem$/ })
    event.remove({ id: /^alltheores:crafting\/hammer\/+[a-z_]+\/scrap_from_debris$/ })
    event.remove({ id: /^alltheores:crafting\/+[a-z_]+\/alloy_blending_from_dust$/ })

    // Raw zinc storage ---------------------------------------------------------
    event.remove({ id: 'create:crafting/materials/raw_zinc_block' })
    event.remove({ id: 'create:crafting/materials/raw_zinc' })
    event.shaped('alltheores:raw_zinc_block', ['ZZZ', 'ZZZ', 'ZZZ'], {
        Z: '#c:raw_materials/zinc',
    }).id('grittogears:crafting/raw_zinc_block')
    event.shapeless('9x alltheores:raw_zinc', ['#c:storage_blocks/raw_zinc'])
        .id('grittogears:crafting/raw_zinc_from_block')

    // Zinc nuggets -------------------------------------------------------------
    event.remove({ id: 'create:crafting/materials/zinc_nugget_from_decompacting' })
    event.remove({ id: 'alltheores:crafting/zinc/nugget_from_ingot' })
    event.shapeless('9x alltheores:zinc_nugget', ['#c:ingots/zinc'])
        .id('alltheores:zinc_nuggets_from_ingot')

    for (const ore of ['copper', 'iron', 'gold', 'zinc', 'tin', 'nickel', 'lead', 'osmium', 'aluminum', 'silver']) {
        event.shapeless(`4x alltheores:${ore}_dust`,
            ['#alltheores:ore_hammers',`3x #c:raw_materials/${ore}`])
            .id(`alltheores:crafting/hammer/${ore}/dust_from_raw`)
    }
})
