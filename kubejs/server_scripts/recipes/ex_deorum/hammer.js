ServerEvents.recipes(event => {
    event.remove({ type: 'exdeorum:hammer', not: { mod: 'grit_to_gears' } })
    event.remove({ type: 'exdeorum:compressed_hammer' })
})

ServerEvents.generateData('after_mods', event => {
    for (const [input, output] of [
        ['grit_to_gears:primitive_cobblestone', 'grit_to_gears:primitive_gravel'],
        ['grit_to_gears:primitive_enriched_cobblestone', 'grit_to_gears:primitive_enriched_gravel']
    ]) {
        event.json(`grit_to_gears:recipe/hammer/${input.split(':')[1]}.json`, {
            type: 'exdeorum:hammer',
            ingredient: { item: input },
            result: { id: output, count: 1 },
            result_amount: 1
        })
    }
})
