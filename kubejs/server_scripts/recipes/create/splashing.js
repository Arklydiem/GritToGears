ServerEvents.recipes(event => {
    const type = 'create:splashing'

    // Fields: inputs.items, outputs.items.
    function splashing(inputs, outputs) {
        const input = inputs.items[0]
        const outItems = outputs.items || []
        return global.gtgCreateRecipe(event, type, [input], outItems)
    }

    function removeRecipe(id) {
        event.remove({ type: type, id: id })
    }
})
