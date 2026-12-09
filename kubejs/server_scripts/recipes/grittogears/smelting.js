ServerEvents.recipes(event => {
    Object.keys(global.enrichedCobblestones).forEach(material => {
        const definition = global.enrichedCobblestones[material]
        const output = definition.rock || `minecraft:${material}`
        event.smelting(output, definition.id)
            .id(`${output.split(':')[0]}:grittogears/${material}_from_enriched_cobblestone`)
    })
})
