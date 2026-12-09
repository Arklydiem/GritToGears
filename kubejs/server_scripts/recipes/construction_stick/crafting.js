ServerEvents.recipes(event => {
    for (const tier of ['copper', 'iron', 'diamond', 'netherite']) {
        event.remove({ id: `constructionstick:${tier}_stick` })
    }

    event.shaped('constructionstick:copper_stick', ['  A', ' S ', 'A  '], {
        A: 'grittogears:primitive_alloy',
        S: 'constructionstick:wooden_stick'
    }).id('constructionstick:primitive_alloy_stick')
})
