// KubeJS Create example inside serverevents.recipes.
// event.recipes.create.haunting(['minecraft:infested_stone'], ['minecraft:stone'])

ServerEvents.recipes(event => {
    const type = 'create:haunting'

    // Fields: inputs.items, outputs.items.
    function haunting(inputs, outputs) {
        const input = inputs.items[0]
        const outItems = outputs.items || []
        return global.gtgCreateRecipe(event, type, [input], outItems)
    }

    function removeRecipe(id) {
        event.remove({ type: type, id: id })
    }
})
