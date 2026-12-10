// KubeJS Ex Deorum example inside serverevents.recipes.
// event.recipes.exdeorum.compressed_hammer('exdeorum:crushed_deepslate', '#exdeorum:compressed/cobbled_deepslate', 9)

ServerEvents.generateData('after_mods', event => {
    // The pack removes compressed hammer recipes outside its own namespace.
    // Fields: inputs.items, outputs.items.
    function compressed_hammer(inputs, outputs) {
        const input = inputs.items[0]
        const output = outputs.items[0].id
        let amount = outputs.items[0].count
        if (amount === undefined) amount = 1
        global.gtgRecipeData(event, {
            type: 'exdeorum:compressed_hammer',
            ingredient: global.gtgRecipeIngredient(input),
            result: { id: output, count: 1 },
            result_amount: amount
        })
    }
})

ServerEvents.recipes(event => {
    function removeRecipe(id) {
        event.remove({ type: 'exdeorum:compressed_hammer', id: id })
    }
})
