ServerEvents.recipes(event => {

    // Iron tools ---------------------------------------------------------------
    for (const tool of ['pickaxe', 'axe', 'shovel', 'hoe', 'sword']) {
        event.replaceInput({ id: `minecraft:iron_${tool}` }, 'minecraft:iron_ingot', 'alltheores:iron_plate')
    }

    // Iron armor ---------------------------------------------------------------
    for (const piece of ['helmet', 'chestplate', 'leggings', 'boots']) {
        event.replaceInput({ id: `minecraft:iron_${piece}` }, 'minecraft:iron_ingot', 'alltheores:iron_plate')
    }

    event.shapeless('minecraft:beetroot_seeds', ['minecraft:beetroot'])
        .id('minecraft:beetroot_seeds')
})
