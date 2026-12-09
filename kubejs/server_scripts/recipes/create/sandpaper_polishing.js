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
