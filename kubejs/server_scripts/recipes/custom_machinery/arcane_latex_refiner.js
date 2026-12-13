// Arcane Latex Refiner recipes.
// The duration is in ticks and fluid quantities are in mB.
// The latex tank accepts #c:latex. The reagent tank accepts any fluid.
// Add requireFunctionEachTick(sourceBoostFunction) to enable the optional Source boost.

const sourceBoostFunction = global.arcaneRefinerBoost.id

CustomMachineryEvents.recipeFunction(sourceBoostFunction, event => {
    event.setBaseSpeed(1)

    const remaining = event.getRemainingTime()
    if (remaining <= event.getModifiedSpeed()) return

    const boost = global.arcaneRefinerBoost
    const manager = event.getTile().getComponentManager()
    const source = manager
        .getComponent('custommachinery:source')
        .orElse(null)
    if (source == null || source.getSource() < boost.batchCost) return

    const data = event.getMachine().getData()
    const acceleratedTicks = data.getInt(boost.counterKey) + 1
    if (acceleratedTicks >= boost.ticksPerBatch) {
        source.setSource(source.getSource() - boost.batchCost)
        data.putInt(boost.counterKey, 0)
    } else {
        data.putInt(boost.counterKey, acceleratedTicks)
    }

    manager.markDirty()
    event.setBaseSpeed(2)
})

ServerEvents.recipes(event => {
    const SizedFluidIngredient = Java.loadClass('net.neoforged.neoforge.fluids.crafting.SizedFluidIngredient')

    function refineLatex(key, latex, rubber) {
        event.recipes.custommachinery.custom_machine('grittogears:arcana_latex_refiner', 200)
            .requireFluid(SizedFluidIngredient.of(Fluid.of(latex, 250)), ['latex'])
            .requireFluid(SizedFluidIngredient.of(Fluid.of('minecraft:lava', 250)), ['reagent'])
            .requireFunctionEachTick(sourceBoostFunction)
            .produceItem(Item.of(rubber), ['output'])
            .id(`grittogears:arcane_latex_refiner/${key}_rubber`)
    }

    global.archwoodRubberVariants.forEach(variant => refineLatex(variant.key, variant.latex, variant.rubber))
})
