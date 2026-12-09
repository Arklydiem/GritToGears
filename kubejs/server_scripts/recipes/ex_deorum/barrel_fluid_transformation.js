ServerEvents.generateData('after_mods', event => {
    // Fields: inputs.baseFluid, inputs.catalystBlock, options.duration, outputs.fluid, options.color, outputs.byproducts.
    function barrel_fluid_transformation(inputs, outputs, options) {
        if (options === undefined) options = {}
        const baseFluid = inputs.baseFluid
        const catalystBlock = inputs.catalystBlock
        const duration = options.duration
        const outputFluid = outputs.fluid
        const color = options.color
        let byproducts = outputs.byproducts
        if (byproducts === undefined) byproducts = {}
        global.gtgRecipeData(event, {
            type: 'exdeorum:barrel_fluid_transformation',
            base_fluid: { fluid: baseFluid },
            catalyst: { block: catalystBlock },
            duration: duration,
            result_fluid: outputFluid,
            result_color: color,
            byproducts: Object.entries(byproducts).map(([id, weight]) => ({ value: id, weight: weight }))
        })
    }
})

ServerEvents.recipes(event => {
    function removeRecipe(id) {
        event.remove({ type: 'exdeorum:barrel_fluid_transformation', id: id })
    }
})
