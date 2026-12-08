# Grit to Gears KubeJS

Grit to Gears runs from the local CurseForge instance. CurseForge manages the installed mods and launches Minecraft. [KubeJS documentation](https://kubejs.com/wiki/)

## Script layout

KubeJS loads scripts from subdirectories. Keep the loading phase at the top level, then group scripts by responsibility and by mod or feature. Within `server_scripts/recipes/`, use a file per recipe type where practical, such as `ex_deorum/sieve.js`.

```text
kubejs/
├── startup_scripts/
│   ├── registry/        Item, block, and other registry entries
│   ├── item_modifications/  Changes to existing item properties
│   ├── lifecycle/       Pack initialization
│   └── examples/        Startup event examples
├── server_scripts/
│   ├── recipes/         Recipes and machine integrations
│   ├── tags/            Item, block, and fluid tags
│   ├── loot/            Scripted loot changes
│   ├── progression/     Access rules, stages, and quest integrations
│   ├── events/          Gameplay and server events
│   └── examples/        Server event examples
└── client_scripts/
    ├── tooltips/        Item tooltips
    ├── ui/              Client interface and interactions
    ├── recipe_viewer/   Recipe viewer presentation
    └── examples/        Client event examples
```

Use English for scripts, comments, filenames, variables, and functions. Use `snake_case` for paths, such as `server_scripts/events/ex_deorum/manual_sieving.js`. Keep event handlers independent of file load order where practical.

Check the installed mod versions before using an API. Use the local ProbeJS types as a reference and verify registry IDs against the installed mods or generated game data. Static checks and editor completion help catch mistakes before the in-game test.

`assets/` supplies resource-pack files such as textures and translations. `data/` supplies datapack files such as loot tables and functions. KubeJS settings live in `config/`.

## Reloading and testing

| Change | How to apply it |
| --- | --- |
| Startup scripts, including registry changes | Restart Minecraft. |
| Server scripts, recipes, tags, or datapack changes | Run `/reload` in a test world with command permissions, or reopen the world. |
| Client scripts or resource-pack changes | Press `F3+T`. Rejoin the world to test a connection handler. |

To test the three examples together, restart Minecraft and join a test world. Look for `[Grit to Gears]` in `logs/kubejs/startup.log`, `client.log`, and `server.log`. The examples only write log messages. The modpack owner performs the in-game checks.
