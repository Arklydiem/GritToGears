// KubeJS Create example inside serverevents.recipes.
// event.recipes.create.cutting(['minecraft:stripped_oak_log'], ['minecraft:oak_log'], 50)

ServerEvents.recipes(event => {
    const type = 'create:cutting'

    // Fields: inputs.items, outputs.items, options.time.
    function cutting(inputs, outputs, options) {
        if (options === undefined) options = {}
        const input = inputs.items[0]
        const outItems = outputs.items || []
        const processingOptions = { time: options.time }
        return global.gtgCreateRecipe(event, type, [input], outItems, processingOptions)
    }

    function removeRecipe(id) {
        event.remove({ type: type, id: id })
    }
})
