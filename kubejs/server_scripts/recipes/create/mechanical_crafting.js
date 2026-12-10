// KubeJS Create example inside serverevents.recipes.
// event.recipes.create.mechanical_crafting('create:cogwheel', [' A ', 'ASA', ' A '], {
//     A: 'create:primitive_alloy',
//     S: 'create:shaft'
// })

ServerEvents.recipes(event => {
    const type = 'create:mechanical_crafting'

    // Fields: inputs.pattern, inputs.key, outputs.items, options.mirrored.
    function mechanical_crafting(inputs, outputs, options) {
        if (options === undefined) options = {}
        const pattern = inputs.pattern
        const key = inputs.key
        const output = outputs.items[0].id
        let count = outputs.items[0].count
        let mirrored = options.mirrored
        if (count === undefined) count = 1
        if (mirrored === undefined) mirrored = true
        const ingredients = {}
        for (const [symbol, input] of Object.entries(key)) {
            ingredients[symbol] = global.gtgRecipeIngredient(input)
        }
        return event.custom({
            type: type,
            pattern: pattern,
            key: ingredients,
            result: { id: output, count: count },
            accept_mirrored: mirrored
        })
    }

    function removeRecipe(id) {
        event.remove({ type: type, id: id })
    }
})
