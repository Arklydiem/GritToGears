// KubeJS Ex Deorum example inside serverevents.recipes.
// event.recipes.exdeorum.hammer('grittogears:primitive_gravel', 'grittogears:primitive_cobblestone', 1)
//     .id('grittogears:hammer/primitive_cobblestone')

ServerEvents.recipes(event => {
    event.remove({ type: 'exdeorum:hammer', not: { mod: 'grittogears' } })
    event.remove({ type: 'exdeorum:compressed_hammer', not: { mod: 'grittogears' } })

    for (const [input, output] of [
        ['grittogears:primitive_cobblestone', 'grittogears:primitive_gravel'],
        ['grittogears:primitive_enriched_cobblestone', 'grittogears:primitive_enriched_gravel']
    ]) {
        event.recipes.exdeorum.hammer(output, input, 1)
            .id(`grittogears:hammer/${input.split(':')[1]}`)
    }
})
