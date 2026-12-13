StartupEvents.registry('block', event => {
    // Custom Machinery registers the matching block item with the same ID.
    event.create('grittogears:arcana_latex_refiner', 'custommachinery:custom_machine')
})
