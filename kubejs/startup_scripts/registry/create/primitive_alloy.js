StartupEvents.registry('item', event => {
    event.create('create:primitive_alloy').displayName('Primitive Alloy').texture('grittogears:item/primitive_alloy')
})

StartupEvents.registry('block', event => {
    event.create('create:primitive_alloy_block').displayName('Primitive Alloy Block')
        .textures({ all: 'grittogears:block/primitive_alloy_block', particle: 'grittogears:block/primitive_alloy_block' })
        .hardness(3).tagBlock('minecraft:mineable/pickaxe')
})

const primitiveAlloyItems = ['create:primitive_alloy', 'create:primitive_alloy_block']

StartupEvents.modifyCreativeTab('create:base', event => {
    event.add(primitiveAlloyItems.map(id => Item.of(id)))
})

StartupEvents.modifyCreativeTab('kubejs:tab', event => {
    for (const id of primitiveAlloyItems) event.removeFromParent(id)
})
