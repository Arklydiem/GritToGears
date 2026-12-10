// KubeJS Ex Deorum example inside serverevents.recipes.
// event.recipes.exdeorum.compressed_sieve('minecraft:bone', '#exdeorum:compressed/soul_sand', 'exdeorum:string_mesh')
//     .uniform(1, 3)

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
