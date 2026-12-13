const CharcoalFuelBurnTimeEvent = Java.loadClass('net.neoforged.neoforge.event.furnace.FurnaceFuelBurnTimeEvent')
const charcoalFuelTicksPerItem = 200
const charcoalFuelSmelts = {
    'minecraft:charcoal': 4,
    'tinycoalmod:tiny_charcoal': 0.5,
    'tinycoalmod:charcoal_block': 9 * 4,
    'ars_nouveau:inactive_blazing_charcoal': 8,
    'ars_nouveau:blazing_charcoal': 16,
    'ars_nouveau:inactive_cascading_charcoal': 8,
    'ars_nouveau:cascading_charcoal': 16,
    'ars_nouveau:inactive_vexing_charcoal': 8,
    'ars_nouveau:vexing_charcoal': 16,
    'ars_nouveau:inactive_flourishing_charcoal': 8,
    'ars_nouveau:flourishing_charcoal': 16,
    'ars_nouveau:inactive_flashing_charcoal': 8,
    'ars_nouveau:flashing_charcoal': 16
}

// Override the final fuel duration, including Tiny Coal's custom block item.
NativeEvents.onEvent(CharcoalFuelBurnTimeEvent, event => {
    const smelts = charcoalFuelSmelts[event.getItemStack().id]
    if (smelts !== undefined) event.setBurnTime(smelts * charcoalFuelTicksPerItem)
})
