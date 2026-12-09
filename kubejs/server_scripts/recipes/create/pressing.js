ServerEvents.recipes(event => {
    // Fields: inputs.items, outputs.items.
    function pressing(inputs, outputs) {
        const input = inputs.items[0]
        const output = outputs.items[0].id
        let count = outputs.items[0].count
        if (count === undefined) count = 1
        return global.gtgCreateRecipe(event, 'create:pressing', [input], [{ id: output, count: count }])
    }

    function removeRecipe(id) {
        event.remove({ type: 'create:pressing', id: id })
    }

    const ingotMaterials = [
        'aluminum', 'brass', 'bronze', 'constantan', 'copper', 'electrum',
        'enderium', 'gold', 'invar', 'iridium', 'iron', 'lead', 'lumium',
        'netherite', 'nickel', 'osmium', 'platinum', 'signalum', 'silver',
        'steel', 'tin', 'uranium', 'zinc'
    ]

    function pressPlate(material, ingredientTag) {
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
