ServerEvents.recipes(event => {
    event.remove({ id: 'create:crafting/materials/zinc_nugget_from_decompacting' })
    event.remove({ id: 'alltheores:crafting/zinc/nugget_from_ingot' })

    event.shapeless('9x alltheores:zinc_nugget', ['#c:ingots/zinc'])
        .id('grit_to_gears:zinc_nuggets_from_ingot')
})
