// KubeJS Create example inside serverevents.recipes.
// event.recipes.create.filling(['minecraft:honey_bottle'], ['minecraft:glass_bottle', Fluid.of('create:honey', 250)])

ServerEvents.recipes(event => {

    event.remove({ type: 'create:filling' })

    event.recipes.create.filling('immersiveengineering:treated_wood_horizontal', [Fluid.of('immersiveengineering:creosote', 20), 'minecraft:oak_planks'])

})
