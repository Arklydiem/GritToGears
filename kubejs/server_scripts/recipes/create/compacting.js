// The press uses the basin for both multi-input mesh operations.
ServerEvents.recipes(event => {
    const alloy = 'grittogears:primitive_alloy'
    const fiber = 'grittogears:alloy_mesh_fiber'
    const stringMesh = 'exdeorum:string_mesh'

    function pressMesh(id, input, result) {
        event.custom({
            type: 'create:compacting',
            ingredients: input.map(item => ({ item: item })),
            results: [{ id: result, count: 1 }]
        }).id(`${result.split(':')[0]}:compacting/${id}`)
    }

    pressMesh('alloy_mesh_fiber', [stringMesh].concat(Array(4).fill(alloy)), fiber)
    pressMesh('primitive_alloy_mesh', Array(4).fill(fiber).concat(Array(5).fill(stringMesh)), 'exdeorum:iron_mesh')
})
