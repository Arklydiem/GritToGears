ServerEvents.recipes(event => {
    const type = 'functionalstorage:custom_compacting'

    // Fields: inputs.items, outputs.items.
    function compact(inputs, outputs) {
        const input = inputs.items[0].id
        const inputCount = inputs.items[0].count
        const packedItem = outputs.items[0].id
        let packedCount = outputs.items[0].count
        if (packedCount === undefined) packedCount = 1
        return event.custom({
            type: type,
            lower_input: { id: input, count: inputCount },
            higher_input: { id: packedItem, count: packedCount }
        })
    }

    function removeRecipe(id) {
        event.remove({ type: type, id: id })
    }
})
