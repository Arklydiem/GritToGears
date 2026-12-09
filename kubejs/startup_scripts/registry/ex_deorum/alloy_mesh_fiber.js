StartupEvents.registry('item', event => {
    event.create('exdeorum:alloy_mesh_fiber').displayName('Primitive Alloy Mesh Fiber').texture('minecraft:item/string')
})

StartupEvents.modifyCreativeTab('exdeorum:main', event => {
    event.add([Item.of('exdeorum:alloy_mesh_fiber')])
})

StartupEvents.modifyCreativeTab('kubejs:tab', event => {
    event.removeFromParent('exdeorum:alloy_mesh_fiber')
})
