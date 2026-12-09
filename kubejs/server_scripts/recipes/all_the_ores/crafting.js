ServerEvents.recipes(event => {
    // Plates -------------------------------------------------------------------
    event.remove({ id: /^alltheores:crafting\/[a-z_]+\/plate$/ })

    // Ore hammers --------------------------------------------------------------
    event.remove({ id: /^alltheores:[a-z_]+_ore_hammer$/ })

    // Zinc nuggets -------------------------------------------------------------
    event.remove({ id: 'create:crafting/materials/zinc_nugget_from_decompacting' })
    event.remove({ id: 'alltheores:crafting/zinc/nugget_from_ingot' })
    event.shapeless('9x alltheores:zinc_nugget', ['#c:ingots/zinc'])
        .id('alltheores:zinc_nuggets_from_ingot')
})
