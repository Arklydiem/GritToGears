// KubeJS Create example inside ServerEvents.recipes.
// event.recipes.create.milling({
//     results: [{ id: 'minecraft:wheat_seeds', chance: 0.25 }],
//     ingredients: [{ item: 'minecraft:short_grass' }],
//     processing_time: 50
// })

ServerEvents.recipes(event => {
    const type = 'create:milling'

    // Fields: inputs.items, outputs.items, options.time.
    function milling(inputs, outputs, options) {
        if (options === undefined) options = {}
        const input = inputs.items[0]
        const outItems = outputs.items || []
        const processingOptions = { time: options.time }
        return global.gtgCreateRecipe(event, type, [input], outItems, processingOptions)
    }

    function removeRecipe(id) {
        event.remove({ type: type, id: id })
    }

    event.recipes.create.milling({
        results: [{ id: 'minecraft:gravel', chance: 1 }, { id: 'minecraft:flint', chance: 0.25}],
        ingredients: [{ item: 'grittogears:primitive_enriched_gravel' }],
        processing_time: 50
    })

    event.recipes.create.milling({
        results: [{ id: 'minecraft:sand', chance: 1 }],
        ingredients: [{ item: 'minecraft:gravel' }],
        processing_time: 50
    })

    event.recipes.create.milling({
        results: [{ id: 'grittogears:primitive_enriched_gravel', chance: 1 }, { id: 'grittogears:primitive_enriched_gravel', chance: 0.5 }],
        ingredients: [{ item: 'grittogears:primitive_enriched_cobblestone' }],
        processing_time: 50
    })
})
