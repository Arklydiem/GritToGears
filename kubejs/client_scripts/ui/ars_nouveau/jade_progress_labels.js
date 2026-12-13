const ArsProgressJadeClient = Java.loadClass('snownee.jade.impl.WailaClientRegistration')
const ArsProgressBlockAccessor = Java.loadClass('snownee.jade.api.BlockAccessor')
const ArsProgressElement = Java.loadClass('snownee.jade.impl.ui.ProgressElement')
const ArsProgressElementHelper = Java.loadClass('snownee.jade.api.ui.IElementHelper')
const ArsProgressBoxStyle = Java.loadClass('snownee.jade.api.ui.BoxStyle')
const ArsProgressCollections = Java.loadClass('java.util.Collections')
const arsProgressTooltipId = Java.loadClass('net.minecraft.resources.ResourceLocation')
    .parse('jadearsnouveauprogress:ars_nouveau_tooltip')

const arsProgressLabels = global.arsProgressLabels

arsProgressLabels.update = (box, accessor) => {
    if (!(accessor instanceof ArsProgressBlockAccessor)) return
    const data = accessor.getServerData()
    // The add-on uses kinds 1 and 2 for recipe progress and kind 0 for Source storage.
    const kind = data.getInt('an_kind')
    if (kind !== 1 && kind !== 2) return

    const tooltip = box.getTooltip()
    const elements = tooltip.get(arsProgressTooltipId)
    if (elements.isEmpty() || !(elements.get(0) instanceof ArsProgressElement)) return

    // State 2 is the add-on's waiting-for-Source status.
    if (data.getInt('an_state') === 2) {
        tooltip.remove(arsProgressTooltipId)
        return
    }

    const message = elements.get(0).getMessage()
    if (message == null || !String(message).includes('\u00c2\u00b7')) return

    const label = String(message).replace(/\u00c2\u00b7/g, '\u00b7')
    const helper = ArsProgressElementHelper.get()
    const style = helper.progressStyle()
        .color(0xffbb95ff | 0, 0xffbb95ff | 0)
        .textColor(0xfff5f5f5 | 0)
    const bar = helper.progress(data.getFloat('an_progress'), Text.of(label), style,
        ArsProgressBoxStyle.getTransparent(), false)
    tooltip['replace(net.minecraft.resources.ResourceLocation,java.util.function.UnaryOperator)'](
        arsProgressTooltipId,
        () => ArsProgressCollections.singletonList(ArsProgressCollections.singletonList(bar)))
}

if (!arsProgressLabels.registered) {
    ArsProgressJadeClient.instance().addTooltipCollectedCallback((box, accessor) => {
        arsProgressLabels.update(box, accessor)
    })
    arsProgressLabels.registered = true
}
