const CokeOvenJeiScreenRender = Java.loadClass('net.neoforged.neoforge.client.event.ScreenEvent$Render$Post')
const CokeOvenJeiRecipesGui = Java.loadClass('mezz.jei.gui.recipes.RecipesGui')
const cokeOvenJeiDrawString = 'drawString(net.minecraft.client.gui.Font,net.minecraft.network.chat.Component,int,int,int,boolean)'

NativeEvents.onEvent(CokeOvenJeiScreenRender, event => {
    const screen = event.getScreen()
    if (!(screen instanceof CokeOvenJeiRecipesGui)) return

    const layouts = screen.getVisibleRecipeLayouts()
    const graphics = event.getGuiGraphics()
    const font = Client.font

    layouts.forEach(layout => {
        const typeId = layout.getRecipeCategory().getRecipeType().getUid()
        if (typeId.toString() !== 'immersiveengineering:coke_oven') return

        const ticks = layout.getRecipe().value().time
        const label = Text.translate('tooltip.grittogears.coke_oven_duration', Text.of(String(ticks)))
        const rect = layout.getRect()
        // The fluid tank starts at x=103. Center the text in the area to its left.
        const x = rect.getX() + Math.floor((99 - font.width(label)) / 2)
        const y = rect.getY() + 43
        graphics[cokeOvenJeiDrawString](font, label, x, y, 0xFFFFFF, true)
    })
})
