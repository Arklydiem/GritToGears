// KubeJS Create example inside serverevents.recipes.
// event.recipes.create.deploying({
//     results: [{ id: 'create:cogwheel' }],
//     ingredients: [{ item: 'create:shaft' }, { tag: 'minecraft:planks' }]
// })

ServerEvents.recipes(event => {
    const type = 'create:deploying'

    // Fields: inputs.items, outputs.items, options.keepAppliedItem.
    function deploying(inputs, outputs, options) {
        if (options === undefined) options = {}
        const input = inputs.items[0]
        const output = outputs.items[0].id
        let count = outputs.items[0].count
        const appliedItem = inputs.items[1]
        let keepAppliedItem = options.keepAppliedItem
        if (count === undefined) count = 1
        if (keepAppliedItem === undefined) keepAppliedItem = false
        return global.gtgCreateRecipe(event, type, [input, appliedItem],
            [{ id: output, count: count }], { keepHeldItem: keepAppliedItem })
    }

    function removeRecipe(id) {
        event.remove({ type: type, id: id })
    }

})
