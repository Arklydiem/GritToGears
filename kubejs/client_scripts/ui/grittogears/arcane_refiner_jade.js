const ArcaneRefinerJadeRegistration = Java.loadClass('snownee.jade.impl.WailaClientRegistration')
const ArcaneRefinerJadeAccessor = Java.loadClass('snownee.jade.api.BlockAccessor')
const ArcaneRefinerJadeText = Java.loadClass('snownee.jade.impl.ui.TextElement')
const ArcaneRefinerJadeProgress = Java.loadClass('snownee.jade.impl.ui.ProgressElement')
const ArcaneRefinerJadeElements = Java.loadClass('snownee.jade.api.ui.IElementHelper')
const ArcaneRefinerMachineTile = Java.loadClass('fr.frinn.custommachinery.common.init.CustomMachineTile')
const ArcaneRefinerMachineProvider = Java.loadClass('fr.frinn.custommachinery.common.integration.jade.CustomMachineComponentProvider')
const ArcaneRefinerComponent = Java.loadClass('net.minecraft.network.chat.Component')
const ArcaneRefinerTranslation = Java.loadClass('net.minecraft.network.chat.contents.TranslatableContents')
const arcaneRefinerJade = global.arcaneRefinerJade

arcaneRefinerJade.filter = (box, accessor) => {
    if (!(accessor instanceof ArcaneRefinerJadeAccessor)) return
    const tile = accessor.getBlockEntity()
    if (!(tile instanceof ArcaneRefinerMachineTile)) return
    const machine = tile.getMachine()
    if (machine == null || machine.getId().toString() !== 'grittogears:arcana_latex_refiner') return

    const data = accessor.getServerData()
    const remainingKey = 'grittogears:arcane_refiner_remaining'
    const coreData = data.getCompound('custommachinery').getList('cores', 10)

    box.getTooltip()['replace(net.minecraft.resources.ResourceLocation,java.util.function.UnaryOperator)'](
        ArcaneRefinerMachineProvider.ID,
        lines => {
            lines.forEach(line => line.removeIf(element => {
                if (!(element instanceof ArcaneRefinerJadeText) || !(element.text instanceof ArcaneRefinerComponent)) return false
                const contents = element.text.getContents()
                return contents instanceof ArcaneRefinerTranslation
                    && contents.getKey() === 'custommachinery.machine.info.owner'
            }))
            lines.removeIf(line => line.isEmpty())
            if (data.contains(remainingKey) && !coreData.isEmpty()) {
                const core = coreData.getCompound(0)
                const total = core.getInt('recipeTotalTime')
                if (total > 0) {
                    const progress = Math.min(1, Math.max(0, core.getDouble('recipeProgressTime') / total))
                    const label = ArcaneRefinerComponent.literal(
                        `${(data.getInt(remainingKey) / 20).toFixed(1)} s`
                    )
                    const firstBarLine = lines.stream().filter(line =>
                        line.stream().anyMatch(element => element instanceof ArcaneRefinerJadeProgress)
                    ).findFirst().orElse(null)
                    if (firstBarLine != null) {
                        firstBarLine.replaceAll(element => {
                            if (!(element instanceof ArcaneRefinerJadeProgress)) return element
                            const helper = ArcaneRefinerJadeElements.get()
                            return helper.progress(progress, label, helper.progressStyle(), element.getStyle(), true)
                                .tag(element.getTag())
                        })
                    }
                }
            }
            return lines
        }
    )
}

if (!arcaneRefinerJade.registered) {
    ArcaneRefinerJadeRegistration.instance().addTooltipCollectedCallback((box, accessor) => {
        arcaneRefinerJade.filter(box, accessor)
    })
    arcaneRefinerJade.registered = true
}
