ServerEvents.generateData('after_mods', event => {
    // Fields: inputs.fluids, inputs.additiveFluid, outputs.items.
    function barrel_fluid_mixing(inputs, outputs) {
        const baseFluid = Object.keys(inputs.fluids)[0]
        const baseAmount = inputs.fluids[baseFluid]
        const additiveFluid = inputs.additiveFluid
        const output = outputs.items[0].id
        let count = outputs.items[0].count
        if (count === undefined) count = 1
        global.gtgRecipeData(event, {
            type: 'exdeorum:barrel_fluid_mixing',
            base_fluid: { fluid: baseFluid, amount: baseAmount },
            additive_fluid: { fluid: additiveFluid },
            result: { id: output, count: count }
        })
    }
})

ServerEvents.recipes(event => {
    function removeRecipe(id) {
        event.remove({ type: 'exdeorum:barrel_fluid_mixing', id: id })
    }
})
