ServerEvents.generateData('after_mods', event => {
    event.json('minecraft:recipe/grittogears/barrel_mixing/clay_ball.json', {
        type: 'exdeorum:barrel_mixing',
        fluid: { amount: 1000, fluid: 'minecraft:water' },
        ingredient: { item: 'grittogears:primitive_enriched_gravel' },
        result: { id: 'minecraft:clay_ball', count: 1 }
    })
})
