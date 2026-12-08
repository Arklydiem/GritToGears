ServerEvents.recipes(event => {
    Object.keys(global.enrichedCobblestones).forEach(material => {
        const definition = global.enrichedCobblestones[material]
        event.smelting(definition.rock || `minecraft:${material}`, definition.id)
            .id(`grit_to_gears:${material}_from_enriched_cobblestone`)
    })
})
