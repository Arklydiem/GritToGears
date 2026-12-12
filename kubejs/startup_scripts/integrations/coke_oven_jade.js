const CokeOvenJade = Java.loadClass('snownee.jade.Jade')
const CokeOvenJadeCommon = Java.loadClass('snownee.jade.impl.WailaCommonRegistration')
const CokeOvenJadeServerProvider = Java.loadClass('snownee.jade.api.IServerDataProvider')
const CokeOvenJadeResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
const CokeOvenJadeRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
const CokeOvenJadeMaster = Java.loadClass('blusunrize.immersiveengineering.api.multiblocks.blocks.registry.MultiblockBlockEntityMaster')
const CokeOvenJadeDummy = Java.loadClass('blusunrize.immersiveengineering.api.multiblocks.blocks.registry.MultiblockBlockEntityDummy')
const CokeOvenJadeMultiblock = Java.loadClass('blusunrize.immersiveengineering.api.multiblocks.blocks.logic.IMultiblockBE')
const CokeOvenJadeState = Java.loadClass('blusunrize.immersiveengineering.common.blocks.multiblocks.logic.CokeOvenLogic$State')

global.cokeOvenJadeTooltip = { registered: false, append: null }

function registerCokeOvenJadeProvider() {
    // Jade freezes provider registration after initial mod loading.
    if (CokeOvenJade.FROZEN) return

    const uid = CokeOvenJadeResourceLocation.fromNamespaceAndPath('grittogears', 'coke_oven_progress')
    const blockId = CokeOvenJadeResourceLocation.fromNamespaceAndPath('immersiveengineering', 'coke_oven')
    const provider = new JavaAdapter(CokeOvenJadeServerProvider, {
        getUid: () => uid,
        getDefaultPriority: () => 0,
        shouldRequestData: accessor => blockId.equals(CokeOvenJadeRegistries.BLOCK.getKey(accessor.getBlock())),
        appendServerData: (tag, accessor) => {
            const blockEntity = accessor.getBlockEntity()
            if (!(blockEntity instanceof CokeOvenJadeMultiblock)) return

            const state = blockEntity.getHelper().getState()
            if (!(state instanceof CokeOvenJadeState)) return

            // ContainerData slot 1 is the oven's countdown in ticks.
            tag.putInt('grittogears:coke_oven_remaining', state.get(1))
        }
    })

    const registration = CokeOvenJadeCommon.instance()
    registration.registerBlockDataProvider(provider, CokeOvenJadeMaster)
    registration.registerBlockDataProvider(provider, CokeOvenJadeDummy)
}

registerCokeOvenJadeProvider()
