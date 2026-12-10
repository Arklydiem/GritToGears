ServerEvents.recipes(event => {
    const ingotMaterials = [
        'aluminum', 'brass', 'bronze', 'constantan', 'copper', 'electrum',
        'enderium', 'gold', 'invar', 'iridium', 'iron', 'lead', 'lumium',
        'netherite', 'nickel', 'osmium', 'platinum', 'signalum', 'silver',
        'steel', 'tin', 'uranium', 'zinc'
    ]

    function pressPlate(material, ingredientTag) {
        // The positional Create builder interprets bare tag strings as fluid inputs.
        event.custom({
            type: 'create:pressing',
            ingredients: [{ tag: ingredientTag }],
            results: [{ id: `alltheores:${material}_plate` }]
        }).id(`create:grittogears/pressing/${material}_plate`)
    }

    for (const material of ingotMaterials) {
        pressPlate(material, `c:ingots/${material}`)
    }
    pressPlate('diamond', 'c:gems/diamond')
})
