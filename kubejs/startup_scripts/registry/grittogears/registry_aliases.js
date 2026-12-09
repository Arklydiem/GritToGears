// Register legacy IDs after the mods and KubeJS have populated both registries.
StartupEvents.postInit(() => {
    const registries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
    const ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')

    function addAlias(registry, legacy, current) {
        const source = ResourceLocation.parse(legacy)
        const target = ResourceLocation.parse(current)
        if (!registry.containsKey(target)) {
            throw new Error(`[Grit to Gears] Missing registry alias target: ${current}`)
        }
        if (registry.containsKey(source)) {
            console.warn(`[Grit to Gears] Skipping alias for registered ID: ${legacy}`)
            return
        }
        registry.addAlias(source, target)
    }

    function itemAlias(legacy, current) {
        addAlias(registries.ITEM, legacy, current)
    }

    function blockAlias(legacy, current) {
        addAlias(registries.BLOCK, legacy, current)
        itemAlias(legacy, current)
    }

    const primitiveBlocks = ['cobblestone', 'enriched_cobblestone', 'gravel', 'enriched_gravel']
    primitiveBlocks.forEach(suffix => {
        const current = `grittogears:primitive_${suffix}`
        blockAlias(`grit_to_gears:primitive_${suffix}`, current)
        blockAlias(`grittogears:primal_${suffix}`, current)
        blockAlias(`grit_to_gears:primal_${suffix}`, current)
        blockAlias(`isocraft:primitive_${suffix}`, current)
    })
    blockAlias('isocraft:primal_cobblestone', 'grittogears:primitive_cobblestone')

    Object.keys(global.enrichedCobblestones).forEach(material => {
        const current = global.enrichedCobblestones[material].id
        blockAlias(`grit_to_gears:${material}_enriched_cobblestone`, current)
    })
    for (const material of ['andesite', 'dripstone', 'granite', 'tuff']) {
        blockAlias(`isocraft:${material}_enriched_cobblestone`, global.enrichedCobblestones[material].id)
    }

    for (const namespace of ['grit_to_gears', 'grittogears', 'isocraft']) {
        itemAlias(`${namespace}:primitive_alloy`, 'create:primitive_alloy')
        blockAlias(`${namespace}:primitive_alloy_block`, 'create:primitive_alloy_block')
    }
    for (const namespace of ['grit_to_gears', 'isocraft']) {
        itemAlias(`${namespace}:primitive_pebble`, 'grittogears:primitive_pebble')
        itemAlias(`${namespace}:alloy_mesh_fiber`, 'exdeorum:alloy_mesh_fiber')
    }
    itemAlias('grittogears:primal_pebble', 'grittogears:primitive_pebble')
    itemAlias('grittogears:iron_fragment', 'exdeorum:iron_ore_chunk')
    itemAlias('grit_to_gears:primal_pebble', 'grittogears:primitive_pebble')
    itemAlias('grit_to_gears:iron_fragment', 'exdeorum:iron_ore_chunk')
    blockAlias('isocraft:primitive_catalyst', 'grittogears:primitive_catalyst')
    blockAlias('grit_to_gears:primitive_catalyst', 'grittogears:primitive_catalyst')

    global.compressedCreateStoneIds().forEach(current => {
        const path = ResourceLocation.parse(current).getPath()
        blockAlias(`grit_to_gears:${path}`, current)
        blockAlias(`grittogears:${path}`, current)
    })
})
