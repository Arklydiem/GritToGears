StartupEvents.registry('fluid', event => {
    event.create('ars_nouveau:red_archwood_resin', 'thin')
        .displayName('Blazing Resin')
        .tint(Color.rgba(165, 87, 92, 170))
        .tickRate(30)
        .slopeFindDistance(2)
        .levelDecreasePerBlock(2)
        .type(type => {
            type.descriptionId('fluid.ars_nouveau.red_archwood_resin')
                .viscosity(6000)
                .canConvertToSource(false)
        })
})
