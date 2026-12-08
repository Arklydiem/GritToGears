global.enrichedCobblestones = {
    granite: { id: 'grit_to_gears:granite_enriched_cobblestone', name: 'Granite' },
    deepslate: { id: 'grit_to_gears:deepslate_enriched_cobblestone', name: 'Deepslate' },
    andesite: { id: 'grit_to_gears:andesite_enriched_cobblestone', name: 'Andesite' },
    tuff: { id: 'grit_to_gears:tuff_enriched_cobblestone', name: 'Tuff' },
    diorite: { id: 'grit_to_gears:diorite_enriched_cobblestone', name: 'Diorite' },
    calcite: { id: 'grit_to_gears:calcite_enriched_cobblestone', name: 'Calcite' },
    dripstone: { id: 'grit_to_gears:dripstone_enriched_cobblestone', name: 'Dripstone', rock: 'minecraft:dripstone_block' }
}

StartupEvents.registry('block', event => {
    Object.keys(global.enrichedCobblestones).forEach(material => {
        const definition = global.enrichedCobblestones[material]
        const texture = `grit_to_gears:block/${material}_cobblestone`
        event.create(definition.id)
            .displayName(`${definition.name} Cobblestone`)
            .textures({ all: texture, particle: texture })
            .stoneSoundType()
            .hardness(2)
            .resistance(6)
            .requiresTool(true)
            .tagBlock('minecraft:mineable/pickaxe')

    })
})
