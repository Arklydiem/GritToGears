BlockEvents.rightClicked('minecraft:dirt', event => {
    if (String(event.getHand()) !== 'MAIN_HAND' || !event.getPlayer().isCrouching()) return

    const held = event.getItem()
    if (!held.isEmpty() && held.id !== 'grittogears:primitive_pebble') return
    event.getBlock().popItemFromFace(Item.of('grittogears:primitive_pebble'), event.getFacing())
})
