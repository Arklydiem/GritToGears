const CokeOvenJadeClient = Java.loadClass('snownee.jade.impl.WailaClientRegistration')
const CokeOvenJadeBlockAccessor = Java.loadClass('snownee.jade.api.BlockAccessor')
const cokeOvenJadeTooltip = global.cokeOvenJadeTooltip

cokeOvenJadeTooltip.append = (box, accessor) => {
    if (!(accessor instanceof CokeOvenJadeBlockAccessor)) return

    const ticks = accessor.getServerData().getInt('grittogears:coke_oven_remaining')
    if (ticks <= 0) return

    const seconds = Math.ceil(ticks / 20)
    const minutes = Math.floor(seconds / 60)
    const secondsPart = String(seconds % 60).padStart(2, '0')
    const label = Text.translate('tooltip.grittogears.coke_oven_remaining', Text.of(`${minutes}:${secondsPart}`))
    box.getTooltip()['add(net.minecraft.network.chat.Component)'](label)
}

if (!cokeOvenJadeTooltip.registered) {
    CokeOvenJadeClient.instance().addTooltipCollectedCallback((box, accessor) => {
        cokeOvenJadeTooltip.append(box, accessor)
    })
    cokeOvenJadeTooltip.registered = true
}
