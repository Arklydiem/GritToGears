const CrucibleJadeRegistration = Java.loadClass('snownee.jade.impl.WailaClientRegistration')
const CrucibleJadeBlockAccessor = Java.loadClass('snownee.jade.api.BlockAccessor')
const CrucibleJadeBlockEntity = Java.loadClass('thedarkcolour.exdeorum.blockentity.AbstractCrucibleBlockEntity')
const CrucibleJadeLavaEntity = Java.loadClass('thedarkcolour.exdeorum.blockentity.LavaCrucibleBlockEntity')
const CRUCIBLE_LAVA_PER_BLOCK = 250

const crucibleJadeState = global.crucibleJadeState
crucibleJadeState.append = (box, accessor) => {
    if (!(accessor instanceof CrucibleJadeBlockAccessor)) return
    const crucible = accessor.getBlockEntity()
    if (!(crucible instanceof CrucibleJadeBlockEntity)) return

    // Ex Deorum syncs remaining solids in mB. The lava recipe always uses 250 mB per block.
    const pending = crucible.getSolids()
    const label = crucible instanceof CrucibleJadeLavaEntity
        ? `Blocks remaining: ${Math.ceil(pending / CRUCIBLE_LAVA_PER_BLOCK)}`
        : `Water pending: ${pending} mB`
    box.getTooltip()['add(net.minecraft.network.chat.Component)'](Text.of(label))
}

// Keep a single callback across client-script reloads.
if (!crucibleJadeState.registered) {
    CrucibleJadeRegistration.instance().addTooltipCollectedCallback((box, accessor) => {
        crucibleJadeState.append(box, accessor)
    })
    crucibleJadeState.registered = true
}
