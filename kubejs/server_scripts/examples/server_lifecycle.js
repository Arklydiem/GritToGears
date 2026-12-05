// Example of an event that fires when the server starts, including in singleplayer.
// Recipe and tag changes use their own event handlers.
ServerEvents.loaded(() => {
    console.info('[IsoCraft] Server example: server started.')
})
