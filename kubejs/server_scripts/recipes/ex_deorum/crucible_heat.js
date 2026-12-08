ServerEvents.recipes(event => {
    for (const type of ['exdeorum:crucible_heat_source', 'exdeorum:lava_crucible']) {
        event.remove({ type: type, not: { mod: 'grit_to_gears' } })
    }
})

ServerEvents.generateData('after_mods', event => {
    for (const [block, heat] of [['minecraft:torch', 1], ['grit_to_gears:primitive_catalyst', 8]]) {
        event.json(`grit_to_gears:recipe/crucible_heat_source/${block.split(':')[1]}.json`, {
            type: 'exdeorum:crucible_heat_source',
            block_predicate: { block: block },
            heat_value: heat
        })
    }
    event.json('grit_to_gears:recipe/lava_crucible/primitive_enriched_cobblestone.json', {
        type: 'exdeorum:lava_crucible',
        ingredient: { item: 'grit_to_gears:primitive_enriched_cobblestone' },
        fluid: { id: 'minecraft:lava', amount: 250 }
    })
})
