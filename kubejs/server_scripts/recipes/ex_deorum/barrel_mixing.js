ServerEvents.recipes(event => {
    function removeBarrelMixing(id) {
        event.remove({ type: 'exdeorum:barrel_mixing', id: id })
    }
})

ServerEvents.generateData('after_mods', event => {
    // Fields: inputs.items, inputs.fluids, outputs.items.
    function barrelMixing(inputs, outputs) {
        const input = inputs.items[0]
        const fluid = Object.keys(inputs.fluids)[0]
        const amount = inputs.fluids[fluid]
        const output = outputs.items[0].id
        let count = outputs.items[0].count
        if (count === undefined) count = 1
        global.gtgRecipeData(event, {
            type: 'exdeorum:barrel_mixing',
            fluid: { amount: amount, fluid: fluid },
            ingredient: global.gtgRecipeIngredient(input),
            result: { id: output, count: count }
        })
    }

    event.json('minecraft:recipe/grittogears/barrel_mixing/clay_ball.json', {
        type: 'exdeorum:barrel_mixing',
        fluid: { amount: 1000, fluid: 'minecraft:water' },
        ingredient: { item: 'grittogears:primitive_enriched_gravel' },
        result: { id: 'minecraft:clay_ball', count: 1 }
    })
})
