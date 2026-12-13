StartupEvents.registry('item', event => {
    event.create('ars_nouveau:blazing_charcoal')
        .displayName('Blazing Charcoal')
        .textures({
            layer0: 'minecraft:item/charcoal',
            layer1: 'ars_nouveau:item/blazing_charcoal'
        })

    event.create('ars_nouveau:inactive_blazing_charcoal')
        .displayName('Inactive Blazing Charcoal')
        .textures({
            layer0: 'minecraft:item/charcoal',
            layer1: 'ars_nouveau:item/inactive_blazing_charcoal'
        })
})
