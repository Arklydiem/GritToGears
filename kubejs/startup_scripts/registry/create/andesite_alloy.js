for (const tab of ['create:base', 'create:palettes']) {
    StartupEvents.modifyCreativeTab(tab, event => {
        for (const id of ['create:andesite_alloy', 'create:andesite_alloy_block']) {
            event.removeFromParent(id)
            event.removeFromSearch(id)
        }
    })
}
