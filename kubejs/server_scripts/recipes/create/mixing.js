ServerEvents.recipes(event => {
    // Items use unit counts; fluids use mB. Pass {} for either unused input type.
    function mix(recipeId, items, fluids, output, count) {
        const itemEntries = Object.entries(items)
        const fluidEntries = Object.entries(fluids)
        if (itemEntries.length > 9 || fluidEntries.length > 2) {
            throw new Error(`Mixing recipe ${recipeId} allows up to 9 item types and 2 fluids.`)
        }

        const ingredients = []
        for (const [item, quantity] of itemEntries) {
            if (!Number.isInteger(quantity) || quantity < 1 || ingredients.length + quantity > 64) {
                throw new Error(`Mixing recipe ${recipeId}: invalid quantity for ${item} or more than 64 items total.`)
            }
            for (let index = 0; index < quantity; index++) {
                ingredients.push({ item: item })
            }
        }
        for (const [fluid, amount] of fluidEntries) {
            if (!Number.isInteger(amount) || amount < 1) {
                throw new Error(`Mixing recipe ${recipeId}: ${fluid} requires a positive whole number of mB.`)
            }
            ingredients.push({ type: 'neoforge:single', fluid: fluid, amount: amount })
        }
        event.custom({
            type: 'create:mixing',
            ingredients: ingredients,
            results: [{ id: output, count: count }]
        }).id(recipeId)
    }

    mix('create:grittogears/mixing/primitive_alloy', {
        'grittogears:primitive_enriched_cobblestone': 16
    }, { 'minecraft:lava': 1000 }, 'grittogears:primitive_alloy', 8)

    mix('grittogears:mixing/primitive_catalyst',
        {
            'grittogears:primitive_alloy_block': 8,
            'alltheores:raw_zinc_block': 4,
            'minecraft:raw_copper_block': 4,
            'minecraft:raw_iron_block': 4
        },
        { 'minecraft:lava': 8000 },
        'grittogears:primitive_catalyst', 1)
})
