ServerEvents.recipes(event => {
    const type = 'create:filling'

    // Fields: inputs.items, outputs.items, inputs.fluids.
    function filling(inputs, outputs) {
        const input = inputs.items[0]
        const output = outputs.items[0].id
        let count = outputs.items[0].count
        const fluid = Object.keys(inputs.fluids)[0]
        const amount = inputs.fluids[fluid]
        if (count === undefined) count = 1
        const fluidInputs = {}
        fluidInputs[fluid] = amount
        return global.gtgCreateRecipe(event, type, [input], [{ id: output, count: count }],
            { fluidInputs: fluidInputs })
    }

    function removeRecipe(id) {
        event.remove({ type: type, id: id })
    }
})
