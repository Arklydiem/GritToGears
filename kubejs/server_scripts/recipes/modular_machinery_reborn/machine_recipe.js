ServerEvents.recipes(event => {
    const type = 'modular_machinery_reborn:machine_recipe'

    // options.machine is a registered machine ID, and options.ticks is the duration.
    // Each side accepts items (KubeJS stacks), fluids (ID to mB), energy and energyPerTick.
    // Set inputs.stress for kinetic input or outputs.rotation for kinetic output.
    function machineRecipe(inputs, outputs, options) {
        const recipe = event.recipes.modular_machinery_reborn.machine_recipe(options.machine, options.ticks)

        for (const input of inputs.items || []) recipe.requireItem(input)
        for (const output of outputs.items || []) recipe.produceItem(output)
        for (const [fluid, amount] of Object.entries(inputs.fluids || {})) {
            recipe.requireFluid(Fluid.of(fluid, amount))
        }
        for (const [fluid, amount] of Object.entries(outputs.fluids || {})) {
            recipe.produceFluid(Fluid.of(fluid, amount))
        }

        if (inputs.energy !== undefined) recipe.requireEnergy(inputs.energy)
        if (outputs.energy !== undefined) recipe.produceEnergy(outputs.energy)
        if (inputs.energyPerTick !== undefined) recipe.requireEnergyPerTick(inputs.energyPerTick)
        if (outputs.energyPerTick !== undefined) recipe.produceEnergyPerTick(outputs.energyPerTick)
        if (inputs.stress !== undefined) recipe.requireKinetic(inputs.stress)
        if (outputs.rotation !== undefined) {
            recipe.produceKinetic(outputs.rotation.stress, outputs.rotation.rpm)
        }

        return recipe
    }

    function removeRecipe(id) {
        event.remove({ type: type, id: id })
    }
})
