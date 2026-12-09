const PrimitiveCasingUseEvent = Java.loadClass('net.neoforged.neoforge.event.entity.player.PlayerInteractEvent$RightClickBlock')
const PrimitiveCasingVariants = Java.loadClass('com.simibubi.create.content.decoration.encasing.EncasingRegistry')
const PrimitiveCasingCreateBlocks = Java.loadClass('com.simibubi.create.AllBlocks')
const PrimitiveCasingUseResult = Java.loadClass('net.minecraft.world.InteractionResult')

NativeEvents.onEvent('LOWEST', PrimitiveCasingUseEvent, event => {
    const level = event.getLevel()
    const player = event.getEntity()
    if (level.isClientSide() || event.getUseBlock().isFalse() ||
        player.isShiftKeyDown() || !player.mayBuild() || player.isSpectator()) return

    const stack = event.getItemStack()
    if (String(stack.id) !== 'create:primitive_alloy_casing') return

    const pos = event.getPos()
    if (!level.mayInteract(player, pos)) return

    const state = level.getBlockState(pos)
    const block = state.getBlock()
    const originalCasing = PrimitiveCasingCreateBlocks.ANDESITE_CASING.get()

    for (const variant of PrimitiveCasingVariants.getVariants(block)) {
        if (!variant.getCasing().equals(originalCasing)) continue
        // Delegate to Create so shaft, gear and fluid state are preserved.
        variant.handleEncasing(state, level, pos, stack, player, event.getHand(), event.getHitVec())
        block.playEncaseSound(level, pos)
        event.setCanceled(true)
        event.setCancellationResult(PrimitiveCasingUseResult.SUCCESS)
        return
    }
})
