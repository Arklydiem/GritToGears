const ArcaneRefinerJade = Java.loadClass('snownee.jade.Jade')
const ArcaneRefinerJadeCommon = Java.loadClass('snownee.jade.impl.WailaCommonRegistration')
const ArcaneRefinerJadeServerProvider = Java.loadClass('snownee.jade.api.IServerDataProvider')
const ArcaneRefinerLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
const ArcaneRefinerTile = Java.loadClass('fr.frinn.custommachinery.common.init.CustomMachineTile')
const ArcaneRefinerProcessor = Java.loadClass('fr.frinn.custommachinery.common.crafting.machine.MachineProcessor')
const ArcaneRefinerFunctionRequirement = Java.loadClass('fr.frinn.custommachinery.common.requirement.FunctionRequirement')

global.arcaneRefinerBoost = {
    id: 'grittogears:arcane_latex_refiner/source_boost',
    // Debit 100 Source after 40 accelerated ticks (50 Source per second at 20 TPS).
    batchCost: 100,
    ticksPerBatch: 40,
    counterKey: 'grittogears:arcane_refiner_boost_ticks'
}

function isArcaneLatexRefiner(tile) {
    if (!(tile instanceof ArcaneRefinerTile)) return false
    const machine = tile.getMachine()
    return machine != null && machine.getId().toString() === 'grittogears:arcana_latex_refiner'
}

function registerArcaneRefinerJadeProvider() {
    if (ArcaneRefinerJade.FROZEN) return

    const uid = ArcaneRefinerLocation.fromNamespaceAndPath('grittogears', 'arcane_refiner_remaining')
    const provider = new JavaAdapter(ArcaneRefinerJadeServerProvider, {
        getUid: () => uid,
        getDefaultPriority: () => 0,
        shouldRequestData: accessor => isArcaneLatexRefiner(accessor.getBlockEntity()),
        appendServerData: (tag, accessor) => {
            const tile = accessor.getBlockEntity()
            if (!isArcaneLatexRefiner(tile)) return

            const processor = tile.getProcessor()
            if (!(processor instanceof ArcaneRefinerProcessor) || processor.getCores().isEmpty()) return

            const core = processor.getCores().get(0)
            const recipe = core.getCurrentRecipe()
            if (recipe == null) return

            const remaining = Math.max(0, Math.ceil(core.getRecipeTotalTime() - core.getRecipeProgressTime()))
            const boost = global.arcaneRefinerBoost
            const canBoost = recipe.value().getRequirements().stream().anyMatch(entry => {
                const requirement = entry.requirement()
                return requirement instanceof ArcaneRefinerFunctionRequirement && requirement.id() === boost.id
            })
            let estimatedTicks = remaining
            if (canBoost) {
                const source = tile.getComponentManager()
                    .getComponent('custommachinery:source')
                    .orElse(null)
                // Estimate using the current reserve, without assuming further Source transfers.
                if (source != null) {
                    const machineData = tile.getComponentManager().getComponent('custommachinery:data').orElse(null)
                    const pendingTicks = machineData == null ? 0 : machineData.getData().getInt(boost.counterKey)
                    const batches = Math.floor(source.getSource() / boost.batchCost)
                    const boostTicks = Math.max(0, batches * boost.ticksPerBatch - pendingTicks)
                    estimatedTicks -= Math.min(Math.floor(remaining / 2), boostTicks)
                }
            }
            tag.putInt('grittogears:arcane_refiner_remaining', estimatedTicks)
        }
    })
    ArcaneRefinerJadeCommon.instance().registerBlockDataProvider(provider, ArcaneRefinerTile)
}

registerArcaneRefinerJadeProvider()
