const PrimitiveBasinBehaviourEvent = Java.loadClass('com.simibubi.create.api.event.BlockEntityBehaviourEvent')
const PrimitiveBasinTypes = Java.loadClass('com.simibubi.create.AllBlockEntityTypes')

NativeEvents.onEvent(PrimitiveBasinBehaviourEvent, event => {
    event.forType(PrimitiveBasinTypes.BASIN.get(), basin => {
        // The catalyst uses four buckets from one input tank in a single mixing operation.
        basin.inputTank.getPrimaryHandler().setCapacity(4000)
    })
})
