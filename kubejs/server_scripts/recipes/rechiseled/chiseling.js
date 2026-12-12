ServerEvents.generateData('after_mods', event => {
    function writeChiseling(id, recipe) {
        const parts = id.split(':')
        event.json(`${parts[0]}:chiseling_recipes/${parts[1]}.json`, recipe)
    }

    function chiseling(entries) {
        const recipe = {
            type: 'rechiseled:chiseling',
            entries: entries,
            overwrite: false
        }
        writeChiseling(global.gtgRecipeId(recipe), recipe)
    }

    function removeRecipe(id) {
        writeChiseling(id, { type: 'rechiseled:chiseling', entries: [], overwrite: true })
    }

    chiseling(['immersiveengineering:treated_wood_horizontal', 'immersiveengineering:treated_wood_vertical', 'immersiveengineering:treated_wood_packaged'])

})
