ServerEvents.recipes(event => {

    event.recipes.immersiveengineering.coke_oven({
        creosote: 50,
        input: {basePredicate: {item: 'minecraft:oak_wood'}, count: 1},
        result: {id: 'minecraft:charcoal', count: 1},
        time: 1200
    }).id('immersiveengineering:coke_oven/charcoal_from_stripped_logs')

})
