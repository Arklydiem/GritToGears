ServerEvents.recipes(event => {
    // Create stone decompression ------------------------------------------------
    function registerStoneDecompression(stone, tier) {
        const lower = tier === 1 ? `create:${stone}` : `allthecompressed:${stone}_${tier - 1}x`
        const compressed = `allthecompressed:${stone}_${tier}x`

        event.shapeless(Item.of(lower, 9), [compressed])
            .id(`${lower.split(':')[0]}:grittogears/decompress/${stone}_${tier}x`)
    }

    for (const stone of Object.keys(global.compressedCreateStones)) {
        for (let tier = 1; tier <= 9; tier++) {
            if (tier !== 3) {
                registerStoneDecompression(stone, tier)
            }
        }
    }
    // Vanilla stone compression ------------------------------------------------
    const stones = ['cobblestone', 'granite', 'diorite', 'andesite', 'calcite', 'tuff', 'deepslate']

    for (const stone of stones) {
        for (let tier = 3; tier <= 9; tier++) {
            event.remove({ id: `allthecompressed:compress/${stone}_${tier}x` })
        }
    }
})
