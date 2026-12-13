StartupEvents.registry('fluid', event => {
    event.create('industrialforegoing:blazing_latex', 'thick')
        .displayName('Blazing Latex')
        .stillTexture('industrialforegoing:block/fluids/latex_still')
        .flowingTexture('industrialforegoing:block/fluids/latex_flow')
        .tint(Color.rgba(165, 87, 92, 255))
        .type(type => {
            type.descriptionId('fluid.industrialforegoing.blazing_latex')
                .canConvertToSource(false)
        })
})
