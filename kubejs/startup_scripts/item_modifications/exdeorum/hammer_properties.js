ItemEvents.modification(event => {
    event.modify('exdeorum:golden_hammer', item => {
        item.maxDamage = 16
    })

    event.modify('exdeorum:wooden_hammer', item => {
        item.maxDamage = 64
    })

    event.modify('exdeorum:stone_hammer', item => {
        item.maxDamage = 128
    })

    event.modify('exdeorum:iron_hammer', item => {
        item.maxDamage = 256
    })

    event.modify('exdeorum:diamond_hammer', item => {
        item.maxDamage = 512
    })

    event.modify('exdeorum:netherite_hammer', item => {
        item.maxDamage = 512
    })
})