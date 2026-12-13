const archwoodRubberVariants = ['Blazing', 'Cascading', 'Vexing', 'Flourishing', 'Flashing']

StartupEvents.registry('item', event => {
    archwoodRubberVariants.forEach(variant => {
        const path = `${variant.toLowerCase()}_rubber`
        event.create(`industrialforegoing:${path}`)
            .displayName(`${variant} Rubber`)
            .textures({
                layer0: 'industrialforegoing:item/rubber',
                layer1: `industrialforegoing:item/${path}`
            })
        event.create(`industrialforegoing:${path}_sheet`)
            .displayName(`${variant} Rubber Sheet`)
            .texture(`industrialforegoing:item/${path}_sheet`)
    })
})

StartupEvents.registry('block', event => {
    archwoodRubberVariants.forEach(variant => {
        const path = `${variant.toLowerCase()}_rubber_block`
        const texture = `industrialforegoing:block/${path}`
        event.create(`industrialforegoing:${path}`)
            .displayName(`${variant} Rubber Block`)
            .texture(texture)
    })
})
