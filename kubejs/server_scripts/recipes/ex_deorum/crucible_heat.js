ServerEvents.recipes(event => {
    for (const type of ['exdeorum:crucible_heat_source', 'exdeorum:lava_crucible']) {
        event.remove({ type: type, not: { id: /^[^:]+:grittogears\// } })
    }
})

ServerEvents.generateData('after_mods', event => {
    for (const [block, heat] of [['minecraft:torch', 1], ['grittogears:primitive_catalyst', 8]]) {
        const [namespace, path] = block.split(':')
        event.json(`${namespace}:recipe/grittogears/crucible_heat_source/${path}.json`, {
            type: 'exdeorum:crucible_heat_source',
            block_predicate: { block: block },
            heat_value: heat
        })
    }
    event.json('minecraft:recipe/grittogears/lava_crucible/primitive_enriched_cobblestone.json', {
        type: 'exdeorum:lava_crucible',
        ingredient: { item: 'grittogears:primitive_enriched_cobblestone' },
        fluid: { id: 'minecraft:lava', amount: 250 }
    })
})
