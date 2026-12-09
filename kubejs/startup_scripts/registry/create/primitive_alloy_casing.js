const PrimitiveCasingBlock = Java.loadClass('com.simibubi.create.content.decoration.encasing.CasingBlock')
const PrimitiveCasingAllBlocks = Java.loadClass('com.simibubi.create.AllBlocks')
const PrimitiveCasingProperties = Java.loadClass('net.minecraft.world.level.block.state.BlockBehaviour$Properties')
const PrimitiveCasingBlockItem = Java.loadClass('net.minecraft.world.item.BlockItem')
const PrimitiveCasingItemProperties = Java.loadClass('net.minecraft.world.item.Item$Properties')
const PrimitiveCasingRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
const PrimitiveCasingResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')

const primitiveCasingId = 'create:primitive_alloy_casing'

StartupEvents.registry('block', event => {
    event.createCustom(primitiveCasingId, () => {
        const original = PrimitiveCasingAllBlocks.ANDESITE_CASING.get()
        return new PrimitiveCasingBlock(PrimitiveCasingProperties.ofFullCopy(original))
    }).displayName('Primitive Alloy Casing')
        .tag('create:casing', 'minecraft:mineable/axe', 'minecraft:mineable/pickaxe')
})

StartupEvents.registry('item', event => {
    event.createCustom(primitiveCasingId, () => {
        const block = PrimitiveCasingRegistries.BLOCK['get(net.minecraft.resources.ResourceLocation)'](
            PrimitiveCasingResourceLocation.parse(primitiveCasingId)
        )
        return new PrimitiveCasingBlockItem(block, new PrimitiveCasingItemProperties())
    }).tag('create:casing')
})

for (const tab of ['create:base', 'create:palettes']) {
    StartupEvents.modifyCreativeTab(tab, event => {
        event.removeFromParent('create:andesite_casing')
        event.removeFromSearch('create:andesite_casing')
        if (tab === 'create:palettes') event.add(Item.of(primitiveCasingId))
    })
}
