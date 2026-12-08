const PrimitiveFluidPlaceBlockEvent = Java.loadClass('net.neoforged.neoforge.event.level.BlockEvent$FluidPlaceBlockEvent')
const PrimitiveGeneratorRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
const PrimitiveGeneratorResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')

const primitiveGeneratorRockIds = global.primitiveGeneratorRocks.map(id => PrimitiveGeneratorResourceLocation.parse(id))
const enrichedGeneratorId = PrimitiveGeneratorResourceLocation.parse('grit_to_gears:primitive_enriched_cobblestone')
let primitiveGeneratorErrorReported = false

function replaceGeneratedPrimitiveRock(event) {
    // Rhino can retain const declarations inside a try block across event calls.
    var generatorLevel = event.getLevel()
    if (generatorLevel.isClientSide()) return

    var blockRegistry = PrimitiveGeneratorRegistries.BLOCK
    var generatedId = String(blockRegistry.getKey(event.getNewState().getBlock()))
    if (generatedId !== 'minecraft:cobblestone') return

    var catalystId = String(blockRegistry.getKey(generatorLevel.getBlockState(event.getPos().below()).getBlock()))
    var rockId
    if (catalystId === 'grit_to_gears:primitive_enriched_cobblestone') {
        rockId = primitiveGeneratorRockIds[generatorLevel.getRandom().nextInt(primitiveGeneratorRockIds.length)]
    } else if (catalystId === 'grit_to_gears:primitive_catalyst') {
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
    event.add('grit_to_gears:ultimine_primitive_rocks', global.primitiveGeneratorRocks)
    event.add('ftbultimine:excluded_blocks', 'grit_to_gears:primitive_catalyst')
})
