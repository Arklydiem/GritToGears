ServerEvents.generateData('after_mods', event => {
    // Each outputs.items entry accepts id, min, max and chance (0 to 100%).
    function compressed_sieve(inputs, outputs) {
        global.gtgSieveDrops(event, 'exdeorum:compressed_sieve', inputs, outputs)
    }
})

ServerEvents.recipes(event => {
    function removeRecipe(id) {
        event.remove({ type: 'exdeorum:compressed_sieve', id: id })
    }
})
