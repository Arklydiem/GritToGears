// KubeJS Create example inside serverevents.recipes.
// event.recipes.create.splashing(['create:weathered_iron_window_pane'], ['create:industrial_iron_window_pane'])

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
