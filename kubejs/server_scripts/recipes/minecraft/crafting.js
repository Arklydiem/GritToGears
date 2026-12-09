ServerEvents.recipes(event => {
    // Recipe examples ----------------------------------------------------------
    // Remove one vanilla recipe by its recipe ID.
    // event.remove({ id: 'minecraft:iron_pickaxe' })

    // Replace the vanilla ladder recipe. Uncomment this entire block to try it.
    /*
    event.remove({ id: 'minecraft:ladder' })
    event.shaped('4x minecraft:ladder', [
        'S S',
        'SPS',
        'S S'
    ], {
        S: 'minecraft:stick',
        P: '#minecraft:planks'
    }).id('minecraft:grittogears/ladder')
    */

    // Iron tools ---------------------------------------------------------------
    for (const tool of ['pickaxe', 'axe', 'shovel', 'hoe', 'sword']) {
        event.replaceInput({ id: `minecraft:iron_${tool}` }, 'minecraft:iron_ingot', 'alltheores:iron_plate')
    }

    // Iron armor ---------------------------------------------------------------
    for (const piece of ['helmet', 'chestplate', 'leggings', 'boots']) {
        event.replaceInput({ id: `minecraft:iron_${piece}` }, 'minecraft:iron_ingot', 'alltheores:iron_plate')
    }
})
