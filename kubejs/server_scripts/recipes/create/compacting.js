// The press uses the basin for both multi-input mesh operations.
ServerEvents.recipes(event => {
    const alloy = 'grit_to_gears:primitive_alloy'
    const fiber = 'grit_to_gears:alloy_mesh_fiber'
    const stringMesh = 'exdeorum:string_mesh'

    function pressMesh(id, input, result) {
        event.custom({
            type: 'create:compacting',
            ingredients: input.map(item => ({ item: item })),
            results: [{ id: result, count: 1 }]
        }).id(`grit_to_gears:compacting/${id}`)
    }

    pressMesh('alloy_mesh_fiber', [stringMesh].concat(Array(4).fill(alloy)), fiber)
    pressMesh('primitive_alloy_mesh', Array(4).fill(fiber).concat(Array(5).fill(stringMesh)), 'exdeorum:iron_mesh')
})
