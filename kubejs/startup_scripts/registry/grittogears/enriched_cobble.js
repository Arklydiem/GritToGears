global.enrichedCobblestones = {
    granite: { id: 'grittogears:granite_enriched_cobblestone', name: 'Granite' },
    deepslate: { id: 'grittogears:deepslate_enriched_cobblestone', name: 'Deepslate' },
    andesite: { id: 'grittogears:andesite_enriched_cobblestone', name: 'Andesite' },
    tuff: { id: 'grittogears:tuff_enriched_cobblestone', name: 'Tuff' },
    diorite: { id: 'grittogears:diorite_enriched_cobblestone', name: 'Diorite' },
    calcite: { id: 'grittogears:calcite_enriched_cobblestone', name: 'Calcite' },
    dripstone: { id: 'grittogears:dripstone_enriched_cobblestone', name: 'Dripstone', rock: 'minecraft:dripstone_block' }
}

StartupEvents.registry('block', event => {
    Object.keys(global.enrichedCobblestones).forEach(material => {
        const definition = global.enrichedCobblestones[material]
        const texture = `grittogears:block/${material}_cobblestone`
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
