ServerEvents.recipes(event => {
    event.remove({ id: 'immersiveengineering:alloysmelter/brass' })
    event.remove({ id: 'alltheores:alloysmelter/brass/ingot' })

    event.recipes.immersiveengineering.alloy({
        input0: {basePredicate: {tag: 'c:ingots/copper'}, count: 3},
        input1: {tag: 'c:ingots/zinc'},
        result: {basePredicate: {tag: 'c:ingots/brass'}, count: 2}
    }).id('grittogears:alloy/brass')
})
