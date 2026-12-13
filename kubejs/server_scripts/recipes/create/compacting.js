// KubeJS Create example inside serverevents.recipes.
// event.recipes.create.compacting(['exdeorum:alloy_mesh_fiber'], [
//     'exdeorum:string_mesh',
//     '4x create:primitive_alloy'
// ])

// The press uses the basin for both multi-input mesh operations.
ServerEvents.recipes(event => {
    // inputs.items maps item IDs or #tags to counts.
    // outputs.items lists { id, count, chance } entries; count and chance are optional.
    // inputs.fluids and outputs.fluids map fluid IDs to mB. Omit unused fields.
    function compacting(inputs, outputs, options) {
        if (options === undefined) options = {}
        return global.gtgCreateRecipe(event, 'create:compacting',
            inputs.items || {},
            outputs.items || [],
            {
                fluidInputs: inputs.fluids,
                fluids: outputs.fluids,
                time: options.time,
                heat: options.heat
            }
        )
    }

    function removeRecipe(id) {
        event.remove({ type: 'create:compacting', id: id })
    }

    const alloy = 'create:primitive_alloy'
    const fiber = 'exdeorum:alloy_mesh_fiber'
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

    const alloyBrickInputs = Array(4).fill('minecraft:sandstone')
        .concat(Array(4).fill('minecraft:bricks'), alloy)
    event.recipes.create.compacting('4x immersiveengineering:alloybrick', alloyBrickInputs)
        .id('create:grittogears/alloybrick')

    const cokeBrickInputs = Array().concat(
        Array(4).fill('minecraft:sandstone'),
        Array(4).fill('minecraft:bricks'),
        Array(4).fill('minecraft:charcoal'),
        Array(1).fill('alltheores:brass_ingot'),
    )
    event.recipes.create.compacting('3x immersiveengineering:cokebrick', cokeBrickInputs)
        .id('create:grittogears/cokebrick')

})
