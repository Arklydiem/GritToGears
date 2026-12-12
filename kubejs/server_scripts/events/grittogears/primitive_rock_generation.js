const PrimitiveFluidPlaceBlockEvent = Java.loadClass('net.neoforged.neoforge.event.level.BlockEvent$FluidPlaceBlockEvent')
const PrimitiveGeneratorRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
const PrimitiveGeneratorResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
const PrimitiveGeneratorServerLevel = Java.loadClass('net.minecraft.server.level.ServerLevel')

const primitiveGeneratorRockIds = global.primitiveGeneratorRocks.map(id => PrimitiveGeneratorResourceLocation.parse(id))
const enrichedGeneratorId = PrimitiveGeneratorResourceLocation.parse('grittogears:primitive_enriched_cobblestone')
let primitiveGeneratorErrorReported = false

function replaceGeneratedPrimitiveRock(event) {
    // Rhino can retain const declarations inside a try block across event calls.
    var generatorLevel = event.getLevel()
    if (generatorLevel.isClientSide()) return

    var blockRegistry = PrimitiveGeneratorRegistries.BLOCK
    var generatedId = String(blockRegistry.getKey(event.getNewState().getBlock()))
    if (generatedId !== 'minecraft:cobblestone') return

    const catalystsIds = [
        String(blockRegistry.getKey(generatorLevel.getBlockState(event.getPos().below()).getBlock())),
        String(blockRegistry.getKey(generatorLevel.getBlockState(event.getPos().above()).getBlock())),
        String(blockRegistry.getKey(generatorLevel.getBlockState(event.getPos().north()).getBlock())),
        String(blockRegistry.getKey(generatorLevel.getBlockState(event.getPos().south()).getBlock())),
        String(blockRegistry.getKey(generatorLevel.getBlockState(event.getPos().east()).getBlock())),
        String(blockRegistry.getKey(generatorLevel.getBlockState(event.getPos().west()).getBlock())),
    ]

    var rockId
    if (catalystsIds.includes('grittogears:primitive_enriched_cobblestone')) {
        // Create caches the simulated output. Roll only when fluids interact in the real world.
        if (!(generatorLevel instanceof PrimitiveGeneratorServerLevel)) return
        rockId = primitiveGeneratorRockIds[generatorLevel.getRandom().nextInt(primitiveGeneratorRockIds.length)]
    } else if (catalystsIds.includes('grittogears:primitive_catalyst')) {
        rockId = enrichedGeneratorId
    } else {
        return
    }

    var generatedRock = blockRegistry['get(net.minecraft.resources.ResourceLocation)'](rockId)
    event.setNewState(generatedRock.defaultBlockState())
}

NativeEvents.onEvent(PrimitiveFluidPlaceBlockEvent, event => {
    try {
        replaceGeneratedPrimitiveRock(event)
    } catch (error) {
        // Keep the original result if a script error occurs during a fluid tick.
        if (!primitiveGeneratorErrorReported) {
            primitiveGeneratorErrorReported = true
            console.error(`[Grit to Gears] Could not replace generated cobblestone: ${error}`)
        }
    }
})

ServerEvents.tags('block', event => {
    event.add('grittogears:ultimine_primitive_rocks', global.primitiveGeneratorRocks)
    event.add('ftbultimine:excluded_blocks', 'grittogears:primitive_catalyst')
})
