ServerEvents.recipes(event => {

    event.shaped('industrialforegoing:machine_frame_pity', ['BAC', 'AFA', 'GAV'], {
        A: 'create:primitive_alloy_casing',
        B: 'industrialforegoing:blazing_rubber',
        C: 'industrialforegoing:cascading_rubber',
        V: 'industrialforegoing:vexing_rubber',
        F: 'industrialforegoing:flourishing_rubber',
        G: 'industrialforegoing:flashing_rubber',
    }).id('industrialforegoing:machine_frame_pity')

    event.shaped('industrialforegoing:fluid_extractor', ['ABA', 'PMP', 'AHA'], {
        M: 'industrialforegoing:machine_frame_pity',
        P: 'grittogears:primitive_enriched_cobblestone',
        A: 'create:primitive_alloy',
        B: 'alltheores:brass_plate',
        H: 'minecraft:hopper',
    }).id('industrialforegoing:fluid_extractor')

})
