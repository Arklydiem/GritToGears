const primitiveGeneratorCategory = 'grit_to_gears:primitive_rock_generation'
const primitiveGeneratorLabel = 'drawString(net.minecraft.client.gui.Font,net.minecraft.network.chat.Component,int,int,int,boolean)'

KubeJEIEvents.registerCategories(event => {
    const guiHelper = event.registration.jeiHelpers.guiHelper

    event.custom(primitiveGeneratorCategory, category => {
        category.title = Text.of('Rock Generation')
        category.icon = guiHelper.createDrawableItemStack(Item.of('minecraft:cobblestone'))
        category.background = guiHelper.createBlankDrawable(176, 107)

        category.recipeSetHandler = (layout, recipe) => {
            layout.addInputSlot(53, 22).addItemStack(Item.of('minecraft:water_bucket'))
            layout.addInputSlot(107, 22).addItemStack(Item.of('minecraft:lava_bucket'))
            if (recipe.data.base) {
                layout.addInputSlot(80, 46).addItemStack(Item.of(recipe.data.base))
            }
            recipe.data.rocks.forEach((rock, index) => {
                layout.addOutputSlot(9 + index * 18, 86).addItemStack(Item.of(rock))
            })
        }

        category.drawHandler = (recipe, graphics) => {
            const drawLabel = (label, x, y) => graphics[primitiveGeneratorLabel](Client.font, Text.of(label), x, y, 0x404040, false)
            drawLabel('Water meets flowing lava', 11, 6)
            guiHelper.slotDrawable.draw(graphics, 52, 21)
            guiHelper.slotDrawable.draw(graphics, 79, 21)
            guiHelper.slotDrawable.draw(graphics, 106, 21)
            if (recipe.data.base) {
                guiHelper.slotDrawable.draw(graphics, 79, 45)
                drawLabel('Base below', 99, 50)
            }
            drawLabel(recipe.data.outputLabel, 11, 71)
            recipe.data.rocks.forEach((rock, index) => {
                guiHelper.slotDrawable.draw(graphics, 8 + index * 18, 85)
            })
        }
    })
})

KubeJEIEvents.registerRecipes(event => {
    event.custom(primitiveGeneratorCategory).addAll([
        {
            rocks: ['minecraft:cobblestone'],
            outputLabel: 'One Cobblestone'
        },
        {
            base: 'grit_to_gears:primitive_enriched_cobblestone',
            rocks: global.primitiveGeneratorRocks,
            outputLabel: 'One block, equal chances'
        },
        {
            base: 'grit_to_gears:primitive_catalyst',
            rocks: ['grit_to_gears:primitive_enriched_cobblestone'],
            outputLabel: 'Primitive Enriched Cobblestone'
        }
    ])
})

KubeJEIEvents.registerRecipeCatalysts(event => {
    event.addItemCatalyst([Item.of('grit_to_gears:primitive_enriched_cobblestone'), Item.of('grit_to_gears:primitive_catalyst')], primitiveGeneratorCategory)
})
