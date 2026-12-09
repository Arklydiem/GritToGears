// Item inputs are a list of IDs or a map of IDs to counts. Prefix tags with #.
// Item outputs use { id, count, chance }. Chance defaults to 1.
// options.fluidInputs and options.fluids map fluid IDs to mB.
// options.time is in ticks. options.heat is 'heated' or 'superheated'.
global.gtgCreateProcessing = function (type, items, outputs, options) {
    if (options === undefined) options = {}
    const ingredients = []
    if (Array.isArray(items)) {
        for (const item of items) ingredients.push(global.gtgRecipeIngredient(item))
    } else {
        for (const [item, count] of Object.entries(items)) {
            if (!Number.isInteger(count) || count < 1) {
                throw new Error(`Invalid item count for ${type}: ${item} × ${count}`)
            }
            for (let index = 0; index < count; index++) {
                ingredients.push(global.gtgRecipeIngredient(item))
            }
        }
    }

    Object.entries(options.fluidInputs || {}).forEach(([fluid, amount]) => {
        if (!Number.isInteger(amount) || amount < 1) {
            throw new Error(`Invalid fluid amount for ${type}: ${fluid} × ${amount} mB`)
        }
        ingredients.push(fluid.startsWith('#')
            ? { type: 'neoforge:tag', tag: fluid.slice(1), amount: amount }
            : { type: 'neoforge:single', fluid: fluid, amount: amount })
    })

    const results = outputs.concat(Object.entries(options.fluids || {}).map(
        ([id, amount]) => ({ id: id, amount: amount })
    ))
    const recipe = { type: type, ingredients: ingredients, results: results }
    if (options.time !== undefined) recipe.processing_time = options.time
    if (options.heat !== undefined) recipe.heat_requirement = options.heat
    if (options.keepHeldItem) recipe.keep_held_item = true
    return recipe
}

global.gtgCreateRecipe = function (event, type, items, outputs, options) {
    return event.custom(global.gtgCreateProcessing(type, items, outputs, options))
}
