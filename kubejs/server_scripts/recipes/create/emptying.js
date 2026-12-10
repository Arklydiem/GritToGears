// KubeJS Create example inside serverevents.recipes.
// event.recipes.create.emptying(['minecraft:glass_bottle', Fluid.of('create:honey', 250)], ['minecraft:honey_bottle'])

ServerEvents.recipes(event => {
    const type = 'create:emptying'

    // Fields: inputs.items, outputs.items, options.time, outputs.fluids.
    function emptying(inputs, outputs, options) {
        if (options === undefined) options = {}
        const input = inputs.items[0]
        const outItems = outputs.items || []
        const processingOptions = { time: options.time, fluids: outputs.fluids }
        return global.gtgCreateRecipe(event, type, [input], outItems, processingOptions)
    }

    function removeRecipe(id) {
        event.remove({ type: type, id: id })
    }
})
