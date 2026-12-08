const PrimitiveAliasRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
const PrimitiveAliasId = Java.loadClass('net.minecraft.resources.ResourceLocation')

// Keep old saved items and blocks readable after the registry IDs change.
const legacyPrimitiveBlocks = [
    'cobblestone', 'enriched_cobblestone', 'gravel', 'enriched_gravel'
]

function addPrimitiveAlias(registry, legacy, current) {
    registry.addAlias(PrimitiveAliasId.parse(legacy), PrimitiveAliasId.parse(current))
}

StartupEvents.registry('block', () => {
    for (const suffix of legacyPrimitiveBlocks) {
        addPrimitiveAlias(PrimitiveAliasRegistries.BLOCK, `grit_to_gears:primal_${suffix}`, `grit_to_gears:primitive_${suffix}`)
    }
})

StartupEvents.registry('item', () => {
    for (const suffix of legacyPrimitiveBlocks.concat('pebble')) {
        addPrimitiveAlias(PrimitiveAliasRegistries.ITEM, `grit_to_gears:primal_${suffix}`, `grit_to_gears:primitive_${suffix}`)
    }
    addPrimitiveAlias(PrimitiveAliasRegistries.ITEM, 'grit_to_gears:iron_fragment', 'exdeorum:iron_ore_chunk')
})
