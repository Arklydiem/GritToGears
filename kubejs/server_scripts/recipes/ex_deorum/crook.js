// KubeJS Ex Deorum example inside serverevents.recipes.
// event.recipes.exdeorum.crook({
//     result: { id: 'exdeorum:silkworm', count: 1 },
//     block_predicate: { block: 'exdeorum:infested_leaves', state: { fully_infested: 'true' } },
//     chance: 0.01
// })

ServerEvents.generateData('after_mods', event => {
    // Fields: inputs.blockPredicate, outputs.items.
    function crook(inputs, outputs) {
        let blockPredicate = inputs.blockPredicate
        const chance = outputs.items[0].chance
        const output = outputs.items[0].id
        let count = outputs.items[0].count
        if (count === undefined) count = 1
        global.gtgRecipeData(event, {
            type: 'exdeorum:crook',
            block_predicate: typeof blockPredicate === 'string' ? { block: blockPredicate } : blockPredicate,
            chance: chance,
            result: { id: output, count: count }
        })
    }
})

ServerEvents.recipes(event => {
    function removeRecipe(id) {
        event.remove({ type: 'exdeorum:crook', id: id })
    }
})
