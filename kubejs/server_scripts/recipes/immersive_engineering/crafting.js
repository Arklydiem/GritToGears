// KubeJS Create example inside serverevents.recipes.
// event.recipes.create.item_application({
//     results: [{ id: 'create:primitive_alloy_casing' }],
//     ingredients: [{ item: 'minecraft:stripped_oak_log' }, { item: 'create:primitive_alloy' }]
// })

ServerEvents.recipes(event => {
    event.remove({ mod: 'immersiveengineering' })

    event.shapeless('minecraft:string', ['9x immersiveengineering:hemp_fiber'])
        .id('immersiveengineering:crafting/string_from_hemp_fiber')

    event.shaped('immersiveengineering:hammer', [' IA', ' SI', 'S  '], {
        I: 'alltheores:iron_plate',
        S: 'minecraft:stick',
        A: 'create:primitive_alloy'
    }).id('immersiveengineering:hammer')
})

RecipeViewerEvents.removeEntriesCompletely('item', event => {
    // event.remove('create:andesite_alloy')
    // event.remove('create:andesite_alloy_block')
    // event.remove('create:andesite_casing')
})

ServerEvents.tags('block', event => {
    // event.remove('create:casing', 'create:andesite_casing')
    // event.add('create:casing', 'create:primitive_alloy_casing')
    // event.add('minecraft:mineable/axe', 'create:primitive_alloy_casing')
    // event.add('minecraft:mineable/pickaxe', 'create:primitive_alloy_casing')
})

ServerEvents.tags('item', event => {
    // event.remove('create:casing', 'create:andesite_casing')
    // event.add('create:casing', 'create:primitive_alloy_casing')
})
