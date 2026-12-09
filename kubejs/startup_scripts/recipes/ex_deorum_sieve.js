// Each output entry is evaluated separately. Chance is a percentage from 0 to 100.
global.gtgSieveDrops = function (event, type, inputs, outputs) {
    const ingredient = global.gtgRecipeIngredient(inputs.item)
    const mesh = global.gtgRecipeIngredient(inputs.mesh)

    outputs.forEach(drop => {
        const chance = drop.chance === undefined ? 100 : drop.chance
        if (!Number.isFinite(chance) || chance < 0 || chance > 100) {
            throw new Error(`Invalid sieve drop chance for ${drop.id}: expected a percentage from 0 to 100.`)
        }

        const count = drop.count === undefined ? 1 : drop.count
        const min = drop.min === undefined ? (drop.max === undefined ? count : 1) : drop.min
        const max = drop.max === undefined ? min : drop.max
        let amount = count
        if (drop.min !== undefined || drop.max !== undefined || typeof count === 'number') {
            if (!Number.isInteger(min) || !Number.isInteger(max) || min < 0 || max < min) {
                throw new Error(`Invalid sieve drop range for ${drop.id}: expected whole numbers with 0 <= min <= max.`)
            }
            amount = min === max ? min : { type: 'minecraft:uniform', min: min, max: max }
        }
        if (chance === 0) return

        if (chance < 100) {
            const roll = { type: 'minecraft:binomial', n: 1, p: chance / 100 }
            // The outer provider samples p once. A 0/1 probability keeps or discards the full quantity.
            amount = amount === 1 ? roll : { type: 'minecraft:binomial', n: amount, p: roll }
        }

        global.gtgRecipeData(event, {
            type: type,
            ingredient: ingredient,
            mesh: mesh,
            result: { id: drop.id, count: 1 },
            result_amount: amount
        })
    })
}
