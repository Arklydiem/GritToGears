ServerEvents.recipes(event => {

    event.shaped('ars_nouveau:imbuement_chamber', ['BAB', 'BAB', 'WWW'], {
        W: '#immersiveengineering:treated_wood',
        B: 'alltheores:brass_plate',
        A: 'create:primitive_alloy'
    }).id('ars_nouveau:imbuement_chamber')

    event.shaped('ars_elemental:yellow_archwood', ['LL ', 'LL '], {
        L: 'ars_elemental:yellow_archwood_log',
    }).id('ars_elemental:yellow_archwood')

})
