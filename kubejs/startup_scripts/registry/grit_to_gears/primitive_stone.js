global.primitiveRocks = [
    { pebble: 'stone', block: 'minecraft:cobblestone' },
    { pebble: 'andesite', block: 'grit_to_gears:andesite_enriched_cobblestone' },
    { pebble: 'granite', block: 'grit_to_gears:granite_enriched_cobblestone' },
    { pebble: 'diorite', block: 'grit_to_gears:diorite_enriched_cobblestone' },
    { pebble: 'tuff', block: 'grit_to_gears:tuff_enriched_cobblestone' },
    { pebble: 'calcite', block: 'grit_to_gears:calcite_enriched_cobblestone' },
    { pebble: 'dripstone', block: 'grit_to_gears:dripstone_enriched_cobblestone' },
    { pebble: 'deepslate', block: 'grit_to_gears:deepslate_enriched_cobblestone' }
]

global.primitiveGeneratorRocks = global.primitiveRocks.map(rock => rock.block).filter(id => id !== 'minecraft:cobblestone')

StartupEvents.registry('item', event => {
    event.create('grit_to_gears:primitive_pebble')
        .displayName('Primitive Pebble')
        .texture('grit_to_gears:item/primitive_pebble')
    event.create('grit_to_gears:primitive_alloy').displayName('Primitive Alloy').texture('grit_to_gears:item/primitive_alloy')
    event.create('grit_to_gears:alloy_mesh_fiber').displayName('Primitive Alloy Mesh Fiber').texture('minecraft:item/string')
})

StartupEvents.registry('block', event => {
    function cobblestone(id, name, overlay) {
        event.create(id)
            .displayName(name)
            .parentModel('allthecompressed:block/cobblestone_1x')
            .textures({ all: 'minecraft:block/cobblestone', overlay: `grit_to_gears:block/${overlay}`, particle: 'minecraft:block/cobblestone' })
            .renderType('cutout')
            .stoneSoundType()
            .hardness(1.0)
            .resistance(3)
            .tagBlock('minecraft:mineable/pickaxe')
    }

    cobblestone('grit_to_gears:primitive_cobblestone', 'Primitive Cobblestone', 'primitive_cobblestone_inclusions')
    event.create('grit_to_gears:primitive_enriched_cobblestone')
        .displayName('Primitive Enriched Cobblestone')
        .textures({
            all: 'grit_to_gears:block/primitive_enriched_cobblestone',
            particle: 'grit_to_gears:block/primitive_enriched_cobblestone'
        })
        .stoneSoundType()
        .hardness(1.0)
        .resistance(3)
        .tagBlock('minecraft:mineable/pickaxe')
    for (const [path, name] of [['primitive_gravel', 'Primitive Gravel'], ['primitive_enriched_gravel', 'Primitive Enriched Gravel']]) {
        event.create(`grit_to_gears:${path}`, 'falling')
            .displayName(name)
            .parentModel('allthecompressed:block/cobblestone_1x')
            .textures({
                all: 'minecraft:block/gravel',
                overlay: `grit_to_gears:block/${path === 'primitive_gravel' ? 'primitive_cobblestone_inclusions' : 'enriched_cobble_inclusions'}`,
                particle: 'minecraft:block/gravel'
            })
            .renderType('cutout')
            .hardness(0.6)
            .tagBlock('minecraft:mineable/shovel')
    }
    event.create('grit_to_gears:primitive_alloy_block').displayName('Primitive Alloy Block')
        .textures({ all: 'grit_to_gears:block/primitive_alloy_block', particle: 'grit_to_gears:block/primitive_alloy_block' })
        .hardness(3).tagBlock('minecraft:mineable/pickaxe')
    event.create('grit_to_gears:primitive_catalyst').displayName('Primitive Catalyst')
        .textures({ all: 'minecraft:block/magma', particle: 'minecraft:block/magma' })
        .hardness(2).tagBlock('minecraft:mineable/pickaxe')
})
