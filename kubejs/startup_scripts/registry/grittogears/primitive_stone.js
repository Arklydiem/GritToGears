global.primitiveRocks = [
    { pebble: 'stone', block: 'minecraft:cobblestone' },
    { pebble: 'andesite', block: 'grittogears:andesite_enriched_cobblestone' },
    { pebble: 'granite', block: 'grittogears:granite_enriched_cobblestone' },
    { pebble: 'diorite', block: 'grittogears:diorite_enriched_cobblestone' },
    { pebble: 'tuff', block: 'grittogears:tuff_enriched_cobblestone' },
    { pebble: 'calcite', block: 'grittogears:calcite_enriched_cobblestone' },
    { pebble: 'dripstone', block: 'grittogears:dripstone_enriched_cobblestone' },
    { pebble: 'deepslate', block: 'grittogears:deepslate_enriched_cobblestone' }
]

global.primitiveGeneratorRocks = global.primitiveRocks.map(rock => rock.block).filter(id => id !== 'minecraft:cobblestone')

StartupEvents.registry('item', event => {
    event.create('grittogears:primitive_pebble')
        .displayName('Primitive Pebble')
        .texture('grittogears:item/primitive_pebble')
    event.create('grittogears:primitive_alloy').displayName('Primitive Alloy').texture('grittogears:item/primitive_alloy')
    event.create('grittogears:alloy_mesh_fiber').displayName('Primitive Alloy Mesh Fiber').texture('minecraft:item/string')
})

StartupEvents.registry('block', event => {
    function cobblestone(id, name, overlay) {
        event.create(id)
            .displayName(name)
            .parentModel('allthecompressed:block/cobblestone_1x')
            .textures({ all: 'minecraft:block/cobblestone', overlay: `grittogears:block/${overlay}`, particle: 'minecraft:block/cobblestone' })
            .renderType('cutout')
            .stoneSoundType()
            .hardness(1.0)
            .resistance(3)
            .tagBlock('minecraft:mineable/pickaxe')
    }

    cobblestone('grittogears:primitive_cobblestone', 'Primitive Cobblestone', 'primitive_cobblestone_inclusions')
    event.create('grittogears:primitive_enriched_cobblestone')
        .displayName('Primitive Enriched Cobblestone')
        .textures({
            all: 'grittogears:block/primitive_enriched_cobblestone',
            particle: 'grittogears:block/primitive_enriched_cobblestone'
        })
        .stoneSoundType()
        .hardness(1.0)
        .resistance(3)
        .tagBlock('minecraft:mineable/pickaxe')
    for (const [path, name] of [['primitive_gravel', 'Primitive Gravel'], ['primitive_enriched_gravel', 'Primitive Enriched Gravel']]) {
        event.create(`grittogears:${path}`, 'falling')
            .displayName(name)
            .parentModel('allthecompressed:block/cobblestone_1x')
            .textures({
                all: 'minecraft:block/gravel',
                overlay: `grittogears:block/${path === 'primitive_gravel' ? 'primitive_cobblestone_inclusions' : 'enriched_cobble_inclusions'}`,
                particle: 'minecraft:block/gravel'
            })
            .renderType('cutout')
            .hardness(0.6)
            .tagBlock('minecraft:mineable/shovel')
    }
    event.create('grittogears:primitive_alloy_block').displayName('Primitive Alloy Block')
        .textures({ all: 'grittogears:block/primitive_alloy_block', particle: 'grittogears:block/primitive_alloy_block' })
        .hardness(3).tagBlock('minecraft:mineable/pickaxe')
    event.create('grittogears:primitive_catalyst').displayName('Primitive Catalyst')
        .textures({ all: 'minecraft:block/magma', particle: 'minecraft:block/magma' })
        .hardness(2).tagBlock('minecraft:mineable/pickaxe')
})
