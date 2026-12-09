ServerEvents.generateData('after_mods', event => {
    // Volume is the contribution of one ingredient to the barrel's fill level.
    function barrel_compost(input, volume) {
        global.gtgRecipeData(event, {
            type: 'exdeorum:barrel_compost',
            ingredient: global.gtgRecipeIngredient(input),
            volume: volume
        })
    }
})

ServerEvents.recipes(event => {
    function removeRecipe(id) {
        event.remove({ type: 'exdeorum:barrel_compost', id: id })
    }
})
