ServerEvents.generateData('after_mods', event => {
    // Fields: inputs.template, inputs.base, inputs.addition, options.upgrade, outputs.items.
    function smithingUpgrade(inputs, outputs, options) {
        if (options === undefined) options = {}
        const template = inputs.template
        const base = inputs.base
        const addition = inputs.addition
        const upgrade = options.upgrade
        const output = outputs.items[0].id
        const components = outputs.items[0].components
        global.gtgRecipeData(event, {
            type: 'constructionstick:smithing_upgrade',
            template: global.gtgRecipeIngredient(template),
            base: global.gtgRecipeIngredient(base),
            addition: global.gtgRecipeIngredient(addition),
            upgrade: upgrade,
            result: { id: output, count: 1, components: components }
        })
    }
})

ServerEvents.recipes(event => {
    function removeRecipe(id) {
        event.remove({ type: 'constructionstick:smithing_upgrade', id: id })
    }
})
