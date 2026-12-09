ServerEvents.generateData('after_mods', event => {
    // Each ingredient group enables conversions between its members.
    const recipeId = 'chipped:carpenters_table'

    function setGroups(groups) {
        global.gtgRecipeData(event, recipeId, {
            type: 'chipped:workbench',
            ingredients: groups.map(group => global.gtgRecipeIngredient(group))
        })
    }
})

ServerEvents.recipes(event => {
    function removeRecipe() {
        event.remove({ type: 'chipped:workbench', id: 'chipped:carpenters_table' })
    }
})
