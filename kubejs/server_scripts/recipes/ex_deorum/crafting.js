ServerEvents.recipes(event => {
    for (const mesh of ['flint', 'iron', 'golden', 'diamond', 'netherite']) {
        event.remove({ output: `exdeorum:${mesh}_mesh`, not: { id: 'exdeorum:compacting/primitive_alloy_mesh' } })
    }
    event.remove({ output: 'exdeorum:unfired_porcelain_crucible' })
    event.remove({ output: 'exdeorum:porcelain_crucible', not: { id: 'exdeorum:primitive_alloy_crucible' } })
    event.shaped('exdeorum:porcelain_crucible', ['P P', 'P P', 'AAA'], {
        P: 'exdeorum:porcelain_clay_ball',
        A: 'grittogears:primitive_alloy'
    }).id('exdeorum:primitive_alloy_crucible')
})
