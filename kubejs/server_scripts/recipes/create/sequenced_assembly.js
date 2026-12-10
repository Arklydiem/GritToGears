// KubeJS Create example inside serverevents.recipes.
// event.recipes.create.sequenced_assembly(['create:precision_mechanism'], 'create:golden_sheet', [
//     event.recipes.create.deploying(
//         ['create:incomplete_precision_mechanism'],
//         ['create:incomplete_precision_mechanism', 'create:cogwheel']
//     )
// ]).transitionalItem('create:incomplete_precision_mechanism').loops(5)

ServerEvents.recipes(event => {
    const type = 'create:sequenced_assembly'

    // Fields: inputs.items, options.transitionalItem, options.loops, options.steps, outputs.items.
    function sequenced_assembly(inputs, outputs, options) {
        if (options === undefined) options = {}
        const input = inputs.items[0]
        const transitionalItem = options.transitionalItem
        const loops = options.loops
        const steps = options.steps
        const outItems = outputs.items
        const sequence = steps.map(step => global.gtgCreateProcessing(
            `create:${step.operation}`, [transitionalItem].concat(step.appliedItem ? [step.appliedItem] : []),
            [{ id: transitionalItem }], step
        ))
        return event.custom({
            type: type,
            ingredient: global.gtgRecipeIngredient(input),
            transitional_item: { id: transitionalItem },
            loops: loops,
            sequence: sequence,
            results: outItems
        })
    }

    function removeRecipe(id) {
        event.remove({ type: type, id: id })
    }
})
