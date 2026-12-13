ServerEvents.recipes(event => {

    for (const ore of ['copper', 'iron', 'gold', 'zinc', 'tin', 'nickel', 'lead', 'osmium', 'aluminum', 'silver']) {
        event.custom({
            type: 'createaddition:rolling',
            ingredients: [
                { item: `alltheores:${ore}_plate` }
            ],
            results: [
                { id: `alltheores:${ore}_rod`, count: 1 }
            ]
        }).id(`createaddition:rolling/${ore}_rod_from_plate`)
    }
})