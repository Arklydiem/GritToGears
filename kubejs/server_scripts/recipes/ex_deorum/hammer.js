ServerEvents.recipes(event => {
    function removeHammer(id) {
        event.remove({ type: 'exdeorum:hammer', id: id })
    }

    event.remove({ type: 'exdeorum:hammer', not: { mod: 'grittogears' } })
    event.remove({ type: 'exdeorum:compressed_hammer', not: { mod: 'grittogears' } })
})

ServerEvents.generateData('after_mods', event => {
    // Fields: inputs.items, outputs.items.
    function hammer(inputs, outputs) {
        const input = inputs.items[0]
        const output = outputs.items[0].id
        let amount = outputs.items[0].count
        if (amount === undefined) amount = 1
        global.gtgRecipeData(event, {
            type: 'exdeorum:hammer',
            ingredient: global.gtgRecipeIngredient(input),
            result: { id: output, count: 1 },
            result_amount: amount
        })
    }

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
