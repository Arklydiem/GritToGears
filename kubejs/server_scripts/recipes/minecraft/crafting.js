ServerEvents.recipes(event => {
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

    const tools = [
        'pickaxe', 'axe', 'shovel', 'hoe', 'sword'
    ]
    const armors = [
        'helmet', 'chestplate', 'leggings', 'boots'
    ]

    for (const tool of tools) {
        event.replaceInput({ id: `minecraft:iron_${tool}` },`minecraft:iron_ingot`,`alltheores:iron_plate`)
    }
    for (const armor of armors) {
        event.replaceInput({ id: `minecraft:iron_${armor}` },`minecraft:iron_ingot`,`alltheores:iron_plate`)
    }


})
