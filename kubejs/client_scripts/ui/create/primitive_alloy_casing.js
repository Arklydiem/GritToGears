const PrimitiveCasingBakeEvent = Java.loadClass('net.neoforged.neoforge.client.event.ModelEvent$ModifyBakingResult')

NativeEvents.onEvent(PrimitiveCasingBakeEvent, event => {
    const Registries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
    const ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
    const CreateClient = Java.loadClass('com.simibubi.create.CreateClient')
    const SpriteShifts = Java.loadClass('com.simibubi.create.AllSpriteShifts')
    const ModelSwapper = Java.loadClass('com.simibubi.create.foundation.model.ModelSwapper')
    const CTModel = Java.loadClass('com.simibubi.create.foundation.block.connected.CTModel')
    const EncasedCTBehaviour = Java.loadClass('com.simibubi.create.content.decoration.encasing.EncasedCTBehaviour')

    const id = ResourceLocation.parse('create:primitive_alloy_casing')
    const block = Registries.BLOCK['get(net.minecraft.resources.ResourceLocation)'](id)
    if (!Registries.BLOCK.getKey(block).equals(id)) return

    // Sharing the sprite shift keeps Create's encased parts connected to the casing.
    const shift = SpriteShifts.ANDESITE_CASING
    CreateClient.CASING_CONNECTIVITY.makeCasing(block, shift)
    const models = event.getModels()
    const behaviour = new EncasedCTBehaviour(shift)
    ModelSwapper.getAllBlockStateModelLocations(block).forEach(location => {
        const model = models.get(location)
        if (model != null) models.put(location, new CTModel(model, behaviour))
    })
})
