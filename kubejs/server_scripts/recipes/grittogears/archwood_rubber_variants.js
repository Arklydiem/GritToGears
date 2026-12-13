ServerEvents.recipes(event => {
    global.archwoodRubberVariants.forEach(variant => {
        const recipe = `grittogears:archwood_rubber/${variant.key}`
        const legacyIds = variant.key === 'blazing' ? {
            cokeOven: 'immersiveengineering:coke_oven/inactive_blazing_charcoal_from_red_archwood_logs',
            resin: 'industrialforegoing:grittogears/blazing_resin_from_red_archwood_wood',
            crafting: 'industrialforegoing:blazing_rubber',
            block: 'create:compacting/blazing_rubber_block_from_blazing_rubber'
        } : {}

        event.recipes.ars_nouveau.imbuement(variant.sapling, variant.archwoodSapling, 100, [])
            .id(`${recipe}/sapling`)

        // Ars Nouveau's original wood recipes are removed by the pack.
        if (variant.mod === 'ars_nouveau') {
            event.shaped(Item.of(variant.wood, 3), ['LL', 'LL'], { L: variant.log })
                .id(`${recipe}/wood`)
        }

        event.recipes.immersiveengineering.coke_oven({
            creosote: 250,
            input: { basePredicate: { item: variant.wood }, count: 4 },
            result: { id: variant.inactiveCharcoal, count: 1 },
            time: 1200
        }).id(legacyIds.cokeOven || `${recipe}/coke_oven`)

        event.recipes.ars_nouveau.imbuement(variant.inactiveCharcoal, variant.charcoal, 100, [])
            .id(`${recipe}/activate_charcoal`)

        event.recipes.industrialforegoing.fluid_extractor(
            variant.wood, 'minecraft:air', 0.1, Fluid.of(variant.resin, 50)
        ).id(legacyIds.resin || `${recipe}/resin`)

        event.recipes.create.mixing(
            [Fluid.of(variant.latex, 1000)],
            [Fluid.of(variant.resin, 1000), Fluid.of('immersiveengineering:creosote', 1000), variant.charcoal]
        ).id(`${recipe}/latex`)

        event.shaped(variant.rubber, ['BBB', 'CLC', 'BBB'], {
            B: variant.charcoal,
            C: 'immersiveengineering:creosote_bucket',
            L: 'minecraft:lava_bucket'
        }).id(legacyIds.crafting || `${recipe}/rubber_crafting`)

        const rubberBlock = `${variant.rubber}_block`
        event.recipes.create.compacting(rubberBlock, Array(4).fill(variant.rubber))
            .id(legacyIds.block || `${recipe}/rubber_block`)
        event.recipes.create.cutting(`2x ${variant.rubber}_sheet`, rubberBlock)
            .id(`${recipe}/rubber_sheet`)
    })
})
