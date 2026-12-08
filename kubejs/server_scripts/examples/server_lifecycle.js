// Example of an event that fires when the server starts, including in singleplayer.
// Recipe and tag changes use their own event handlers.
ServerEvents.loaded(() => {
    console.info('[Grit to Gears] Server example: server started.')
})
