// KubeJS Create example inside serverevents.recipes.
// event.recipes.create.sandpaper_polishing(['create:polished_rose_quartz'], ['create:rose_quartz'])

ServerEvents.recipes(event => {
    const type = 'create:sandpaper_polishing'

    // Fields: inputs.items, outputs.items.
    function sandpaper_polishing(inputs, outputs) {
        const input = inputs.items[0]
        const outItems = outputs.items || []
        return global.gtgCreateRecipe(event, type, [input], outItems)
    }

    function removeRecipe(id) {
        event.remove({ type: type, id: id })
    }
})
