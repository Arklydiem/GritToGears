// A string is an item ID, or a tag ID prefixed with #. Arrays are alternatives.
global.gtgRecipeIngredient = function (input) {
    if (Array.isArray(input)) return input.map(entry => global.gtgRecipeIngredient(entry))
    if (typeof input !== 'string') return input
    return input.startsWith('#') ? { tag: input.slice(1) } : { item: input }
}

// Datapack entries need a path before Minecraft can load them.
global.gtgRecipeId = function (recipe) {
    const hash = JSON.stringify(recipe).split('').reduce(
        (value, character) => (value * 31 + character.codePointAt(0)) | 0, 0
    )
    return `grittogears:grittogears/${recipe.type.replace(':', '/')}/${(hash >>> 0).toString(16)}`
}

// An explicit path is used when overriding a built-in datapack entry.
global.gtgRecipeData = function (event, id, recipe) {
    if (recipe === undefined) {
        recipe = id
        id = global.gtgRecipeId(recipe)
    }
    const parts = id.split(':')
    event.json(`${parts[0]}:recipe/${parts[1]}.json`, recipe)
    return id
}
