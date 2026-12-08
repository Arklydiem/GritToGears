const pebbleHarvestingCategory = 'grit_to_gears:pebble_harvesting'
const pebbleHarvestingIcon = 'grit_to_gears:primitive_pebble'

RecipeViewerEvents.addEntries('item', event => {
    event.add([Item.of('havenpebbles:granite_pebble')])
})
const pebbleLabelMethod = 'drawString(net.minecraft.client.gui.Font,net.minecraft.network.chat.Component,int,int,int,boolean)'
const pebbleHarvestingEntries = [
    { source: 'minecraft:dirt', output: pebbleHarvestingIcon, count: 1, chance: '100%' }
]

KubeJEIEvents.registerCategories(event => {
    const guiHelper = event.registration.jeiHelpers.guiHelper

    event.custom(pebbleHarvestingCategory, category => {
        category.title = Text.of('Pebble Harvesting')
        category.icon = guiHelper.createDrawableItemStack(Item.of(pebbleHarvestingIcon))
        category.background = guiHelper.createBlankDrawable(160, 83)

        category.recipeSetHandler = (layout, recipe) => {
            const data = recipe.data
            layout.addInputSlot(8, 27).addItemStack(Item.of(data.source))
            layout.addOutputSlot(80, 27).addItemStack(Item.of(data.output, data.count))

        }

        category.drawHandler = (recipe, graphics) => {
            const font = Client.font
            const data = recipe.data
            // Select the Java overload explicitly because Rhino can coerce components to strings.
            const drawLabel = (label, x, y) => graphics[pebbleLabelMethod](font, Text.of(label), x, y, 0x404040, false)
            drawLabel('Sneak + right-click', 8, 3)
            drawLabel('Primary output', 79, 15)
            guiHelper.slotDrawable.draw(graphics, 7, 26)
            guiHelper.recipeArrow.draw(graphics, 39, 26)
            guiHelper.slotDrawable.draw(graphics, 79, 26)
            drawLabel(data.chance, 103, 31)

        }
    })
})

KubeJEIEvents.registerRecipes(event => {
    event.custom(pebbleHarvestingCategory).addAll(pebbleHarvestingEntries)
})

KubeJEIEvents.registerRecipeCatalysts(event => {
    event.addItemCatalyst([Item.of(pebbleHarvestingIcon)], pebbleHarvestingCategory)
})
