// KubeJS Create example inside serverevents.recipes.
// event.recipes.create.crushing(['minecraft:sand'], ['minecraft:gravel'], 100)

ServerEvents.recipes(event => {
    const type = 'create:crushing'

    // Fields: inputs.items, outputs.items, options.time.
    function crushing(inputs, outputs, options) {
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
