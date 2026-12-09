const PrimitiveAliasRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
const PrimitiveAliasId = Java.loadClass('net.minecraft.resources.ResourceLocation')

// Keep old saved items and blocks readable after the registry IDs change.
const legacyPrimitiveBlocks = [
    'cobblestone', 'enriched_cobblestone', 'gravel', 'enriched_gravel'
]

function addPrimitiveAlias(registry, legacy, current) {
    registry.addAlias(PrimitiveAliasId.parse(legacy), PrimitiveAliasId.parse(current))
}

function addFormerNamespaceAliases(registry, paths) {
    for (const path of paths) {
        addPrimitiveAlias(registry, `grit_to_gears:${path}`, `grittogears:${path}`)
    }
}

function migratedPrimitiveBlockPaths() {
    return legacyPrimitiveBlocks.map(suffix => `primitive_${suffix}`)
        .concat('primitive_alloy_block', 'primitive_catalyst')
        .concat(Object.keys(global.enrichedCobblestones).map(material => `${material}_enriched_cobblestone`))
}

StartupEvents.registry('block', () => {
    addFormerNamespaceAliases(PrimitiveAliasRegistries.BLOCK, migratedPrimitiveBlockPaths())
    for (const suffix of legacyPrimitiveBlocks) {
        addPrimitiveAlias(PrimitiveAliasRegistries.BLOCK, `grit_to_gears:primal_${suffix}`, `grittogears:primitive_${suffix}`)
    }
})

StartupEvents.registry('item', () => {
    addFormerNamespaceAliases(PrimitiveAliasRegistries.ITEM,
        migratedPrimitiveBlockPaths().concat('primitive_pebble', 'primitive_alloy', 'alloy_mesh_fiber'))
    for (const suffix of legacyPrimitiveBlocks.concat('pebble')) {
        addPrimitiveAlias(PrimitiveAliasRegistries.ITEM, `grit_to_gears:primal_${suffix}`, `grittogears:primitive_${suffix}`)
    }
    addPrimitiveAlias(PrimitiveAliasRegistries.ITEM, 'grit_to_gears:iron_fragment', 'exdeorum:iron_ore_chunk')
})
