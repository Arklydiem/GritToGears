// KubeJS Ex Deorum example inside serverevents.recipes.
// event.recipes.exdeorum.crucible_heat_source('grittogears:primitive_catalyst', 8)
//     .id('grittogears:grittogears/crucible_heat_source/grittogears/primitive_catalyst')

ServerEvents.recipes(event => {
    function removeCrucibleHeat(id) {
        event.remove({ type: 'exdeorum:crucible_heat_source', id: id })
    }

    function removeLavaCrucible(id) {
        event.remove({ type: 'exdeorum:lava_crucible', id: id })
    }

    for (const type of ['exdeorum:crucible_heat_source', 'exdeorum:lava_crucible']) {
        event.remove({ type: type, not: { id: /^[^:]+:grittogears\// } })
    }
})

ServerEvents.generateData('after_mods', event => {
    // Pass a block ID or a block predicate. Explicit IDs must use a grittogears/ path.
    function crucibleHeat(block, heat, id) {
        const predicate = typeof block === 'string' ? { block: block } : block
        if (id === undefined) {
            if (typeof predicate.block !== 'string') {
                throw new Error('A heat source predicate without a single block needs an explicit recipe ID.')
            }
            id = `grittogears:grittogears/crucible_heat_source/${predicate.block.replace(':', '/')}`
        }
        const parts = id.split(':')
        event.json(`${parts[0]}:recipe/${parts[1]}.json`, {
            type: 'exdeorum:crucible_heat_source',
            block_predicate: predicate,
            heat_value: heat
        })
    }

    // One fluid output in mB. The input item or tag determines the recipe ID.
    function lavaCrucible(input, fluid, amount) {
        const isTag = input.startsWith('#')
        const inputId = isTag ? input.slice(1) : input
        const ingredient = isTag ? { tag: inputId } : { item: inputId }
        const path = `${isTag ? 'tag' : 'item'}/${inputId.replace(':', '/')}`
        event.json(`grittogears:recipe/grittogears/lava_crucible/${path}.json`, {
            type: 'exdeorum:lava_crucible',
            ingredient: ingredient,
            fluid: { id: fluid, amount: amount }
        })
    }

    crucibleHeat('minecraft:torch', 1)
    crucibleHeat('grittogears:primitive_catalyst', 8)

    lavaCrucible('grittogears:primitive_enriched_cobblestone', 'minecraft:lava', 250)
})
