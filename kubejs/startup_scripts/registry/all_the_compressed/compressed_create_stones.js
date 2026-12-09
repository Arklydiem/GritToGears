global.compressedCreateStones = {
    ochrum: { name: 'Ochrum', texture: 'natural/ochrum_0' },
    scoria: { name: 'Scoria', texture: 'scoria' },
    crimsite: { name: 'Crimsite', texture: 'natural/crimsite_0' },
    veridium: { name: 'Veridium', texture: 'natural/veridium_0' },
    limestone: { name: 'Limestone', texture: 'limestone' },
    scorchia: { name: 'Scorchia', texture: 'scorchia' }
}

StartupEvents.registry('block', event => {
    function registerCompressedStone(stone, definition, tier) {
        const texture = `create:block/palettes/stone_types/${definition.texture}`

        event.create(`allthecompressed:${stone}_${tier}x`)
            .displayName(`Compressed ${definition.name} ${tier}x`)
            .parentModel(`allthecompressed:block/cobblestone_${tier}x`)
            .textures({ all: texture, particle: texture })
            .renderType('cutout')
            .stoneSoundType()
            .hardness(1.5)
            .resistance(6)
            .requiresTool(true)
            .tagBlock('minecraft:mineable/pickaxe')
            .item(item => {
                const amount = String(9 ** tier).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
                item.tooltip(Text.white(`Total blocks: ${amount}`))
            })
    }

    for (const stone of Object.keys(global.compressedCreateStones)) {
        for (let tier = 1; tier <= 9; tier++) {
            registerCompressedStone(stone, global.compressedCreateStones[stone], tier)
        }
    }
})

function compressedCreateStoneIds() {
    const ids = []
    for (const stone of Object.keys(global.compressedCreateStones)) {
        for (let tier = 1; tier <= 9; tier++) {
            ids.push(`allthecompressed:${stone}_${tier}x`)
        }
    }
    return ids
}

StartupEvents.postInit(() => {
    const registries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
    const ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')

    compressedCreateStoneIds().forEach(id => {
        const currentId = ResourceLocation.parse(id)
        const legacyId = ResourceLocation.fromNamespaceAndPath('grit_to_gears', currentId.getPath())
        registries.BLOCK.addAlias(legacyId, currentId)
        registries.ITEM.addAlias(legacyId, currentId)
    })
})

StartupEvents.modifyCreativeTab('allthecompressed:creative_tab', event => {
    event.add(compressedCreateStoneIds().map(id => Item.of(id)))
})

StartupEvents.modifyCreativeTab('kubejs:tab', event => {
    for (const id of compressedCreateStoneIds()) {
        event.removeFromParent(id)
    }
})
