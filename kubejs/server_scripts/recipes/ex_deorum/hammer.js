ServerEvents.recipes(event => {
    event.remove({ type: 'exdeorum:hammer', not: { mod: 'grittogears' } })
    event.remove({ type: 'exdeorum:compressed_hammer' })
})

ServerEvents.generateData('after_mods', event => {
    for (const [input, output] of [
        ['grittogears:primitive_cobblestone', 'grittogears:primitive_gravel'],
        ['grittogears:primitive_enriched_cobblestone', 'grittogears:primitive_enriched_gravel']
    ]) {
        event.json(`grittogears:recipe/hammer/${input.split(':')[1]}.json`, {
            type: 'exdeorum:hammer',
            ingredient: { item: input },
            result: { id: output, count: 1 },
            result_amount: 1
        })
    }
})
