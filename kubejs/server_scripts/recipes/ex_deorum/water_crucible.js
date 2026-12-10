// KubeJS Ex Deorum example inside serverevents.recipes.
// event.recipes.exdeorum.water_crucible(Fluid.of('minecraft:water', 150), 'minecraft:moss_block')

ServerEvents.generateData('after_mods', event => {
    // Fields: inputs.items, outputs.fluids.
    function water_crucible(inputs, outputs) {
        const input = inputs.items[0]
        const fluid = Object.keys(outputs.fluids)[0]
        const amount = outputs.fluids[fluid]
        global.gtgRecipeData(event, {
            type: 'exdeorum:water_crucible',
            ingredient: global.gtgRecipeIngredient(input),
            fluid: { id: fluid, amount: amount }
        })
    }
})

ServerEvents.recipes(event => {
    function removeRecipe(id) {
        event.remove({ type: 'exdeorum:water_crucible', id: id })
    }
})
