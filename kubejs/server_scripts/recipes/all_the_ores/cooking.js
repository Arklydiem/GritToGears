ServerEvents.recipes(event => {
    event.remove({ id: 'create:smelting/zinc_ingot_from_raw_ore' })
    event.remove({ id: 'create:blasting/zinc_ingot_from_raw_ore' })
    event.remove({ id: 'alltheores:smelting/zinc/raw_smelting' })
    event.remove({ id: 'alltheores:smelting/zinc/raw_blasting' })

    function addZincCooking(method, ticks) {
        event.custom({
            type: `minecraft:${method}`,
            category: 'misc',
            ingredient: { tag: 'c:raw_materials/zinc' },
            result: { id: 'alltheores:zinc_ingot', count: 1 },
            experience: 0.7,
            cookingtime: ticks
        }).id(`grit_to_gears:zinc_ingot_from_raw_${method}`)
    }

    addZincCooking('smelting', 200)
    addZincCooking('blasting', 100)
})
