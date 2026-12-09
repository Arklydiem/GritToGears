const GritToGearsTooltipEvent = Java.loadClass('net.neoforged.neoforge.client.event.RenderTooltipEvent$GatherComponents')
const GritToGearsTooltipElement = Java.loadClass('com.mojang.datafixers.util.Either')
const GritToGearsComponent = Java.loadClass('net.minecraft.network.chat.Component')
const GritToGearsItemRegistry = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').ITEM

Platform.setModName('grittogears', 'GritToGears')

// JEI falls back to capitalizing namespaces that have no NeoForge mod container.
NativeEvents.onEvent(GritToGearsTooltipEvent, event => {
    const stack = event.getItemStack()
    if (stack.isEmpty() || GritToGearsItemRegistry.getKey(stack.getItem()).getNamespace() !== 'grittogears') return

    const lines = event.getTooltipElements()
    for (let index = 0; index < lines.size(); index++) {
        const line = lines.get(index).left().orElse(null)
        if (line instanceof GritToGearsComponent && line.getString() === 'Grittogears') {
            lines.set(index, GritToGearsTooltipElement.left(GritToGearsComponent.literal('GritToGears').withStyle(line.getStyle())))
        }
    }
})
