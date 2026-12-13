global.archwoodRubberVariants = [
    { name: 'Blazing', key: 'blazing', mod: 'ars_nouveau', color: 'red', sapling: 'minecraft:dark_oak_sapling' },
    { name: 'Cascading', key: 'cascading', mod: 'ars_nouveau', color: 'blue', sapling: 'minecraft:birch_sapling', tint: [80, 135, 205] },
    { name: 'Vexing', key: 'vexing', mod: 'ars_nouveau', color: 'purple', sapling: 'minecraft:spruce_sapling', tint: [146, 97, 193] },
    { name: 'Flourishing', key: 'flourishing', mod: 'ars_nouveau', color: 'green', sapling: 'minecraft:oak_sapling', tint: [87, 155, 94] },
    { name: 'Flashing', key: 'flashing', mod: 'ars_elemental', color: 'yellow', sapling: 'minecraft:acacia_sapling', tint: [211, 170, 72] }
].map(variant => {
    const archwood = `${variant.mod}:${variant.color}_archwood`
    return {
        name: variant.name,
        key: variant.key,
        mod: variant.mod,
        sapling: variant.sapling,
        tint: variant.tint,
        log: `${archwood}_log`,
        wood: variant.color === 'yellow' ? archwood : `${archwood}_wood`,
        archwoodSapling: `${archwood}_sapling`,
        resin: `${archwood}_resin`,
        charcoal: `ars_nouveau:${variant.key}_charcoal`,
        inactiveCharcoal: `ars_nouveau:inactive_${variant.key}_charcoal`,
        latex: `industrialforegoing:${variant.key}_latex`,
        rubber: `industrialforegoing:${variant.key}_rubber`
    }
})

StartupEvents.registry('item', event => {
    global.archwoodRubberVariants.filter(variant => variant.tint).forEach(variant => {
        event.create(variant.charcoal)
            .displayName(`${variant.name} Charcoal`)
            .textures({ layer0: 'minecraft:item/charcoal', layer1: `ars_nouveau:item/${variant.key}_charcoal` })

        event.create(variant.inactiveCharcoal)
            .displayName(`Inactive ${variant.name} Charcoal`)
            .textures({ layer0: 'minecraft:item/charcoal', layer1: `ars_nouveau:item/inactive_${variant.key}_charcoal` })
    })
})

StartupEvents.registry('fluid', event => {
    global.archwoodRubberVariants.filter(variant => variant.tint).forEach(variant => {
        const [red, green, blue] = variant.tint
        event.create(variant.resin, 'thin')
            .displayName(`${variant.name} Resin`)
            .tint(Color.rgba(red, green, blue, 170))
            .tickRate(30)
            .slopeFindDistance(2)
            .levelDecreasePerBlock(2)
            .type(type => {
                type.descriptionId(`fluid.${variant.resin.replace(':', '.')}`)
                    .viscosity(6000)
                    .canConvertToSource(false)
            })

        event.create(variant.latex, 'thick')
            .displayName(`${variant.name} Latex`)
            .stillTexture('industrialforegoing:block/fluids/latex_still')
            .flowingTexture('industrialforegoing:block/fluids/latex_flow')
            .tint(Color.rgba(red, green, blue, 255))
            .type(type => {
                type.descriptionId(`fluid.${variant.latex.replace(':', '.')}`)
                    .canConvertToSource(false)
            })
    })
})
