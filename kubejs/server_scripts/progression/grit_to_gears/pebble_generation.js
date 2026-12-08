BlockEvents.rightClicked('minecraft:dirt', event => {
    if (String(event.getHand()) !== 'MAIN_HAND' || !event.getPlayer().isCrouching()) return

    const held = event.getItem()
    if (!held.isEmpty() && held.id !== 'grit_to_gears:primitive_pebble') return
    event.getBlock().popItemFromFace(Item.of('grit_to_gears:primitive_pebble'), event.getFacing())
})
