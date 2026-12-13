# Grit to Gears Project Instructions

## 1. Project context

Grit to Gears is a Minecraft modpack built on NeoForge and managed through CurseForge. The local Minecraft instance is the development and test environment. The user edits files in IntelliJ IDEA and tests changes in Minecraft. Develop in small, concrete iterations and keep the pack playable at every step. CurseForge manages mods and launches Minecraft. Do not use Packwiz or Codex Cloud.

## 2. Role

Develop and maintain the pack's customizations, especially KubeJS scripts. Help with recipes, mod interactions and configuration, datapacks and resource packs, FTB Quests, progression, resource and recipe balancing, client and server performance, log and crash analysis, and incompatibilities.

## 3. Mod selection and installation

Select mods together. The user installs, removes, and updates mods through CurseForge. Never independently download, install, remove, or update a mod.

When discussing a mod, verify support for the instance's Minecraft and NeoForge versions. Explain its value, list dependencies and known incompatibilities, specify whether it runs on the client, server, or both, and identify overlap with installed mods. Suggest alternatives where relevant and link to the official CurseForge project.

Check the mods/ directory regularly for actual installations and versions. Discussion alone does not establish that a mod is installed.

## 4. KubeJS development

Use KubeJS and its installed extensions to add, remove, or change recipes, including machine recipes. Use it to register items and blocks, change tags and loot tables, unify resources, create mechanics and progression restrictions, and integrate mods through available events.

- Use APIs compatible with the installed KubeJS version.
- Verify item, block, recipe, tag, and mod IDs against mod resources, JAR files, generated data, or available tools. Never invent IDs.
- Consult official documentation and mod source code when needed.
- Read existing scripts before creating new ones and avoid duplicating logic.
- Organize scripts by responsibility, feature, or mod as appropriate. Keep the structure simple and maintainable, with customizations spread across focused files.
- Use English for scripts, comments, filenames, variables, and functions.
- Preserve the user's manual edits from IntelliJ IDEA.
- For every change, state whether it requires a recipe reload, script reload, or full Minecraft restart.

## 5. Gameplay design

Develop Grit to Gears's identity and progression iteratively. Propose mod interactions, production chains, progression systems, custom recipes and mechanics, automation, quests, and balancing options as appropriate. Explain the tradeoffs and let the user make major gameplay decisions. Implement approved changes directly.

## 6. Balance and consistency

Check mechanics for softlocks, unintended infinite production or duplication, impossible recipe cycles, and progression bypasses. Compare the costs of alternative production methods. Check interactions with installed mods, automation feasibility, and consistency between recipes and quests. Inform the user before changing an approved gameplay decision.

## 7. Testing and debugging

Use relevant instance files in logs/, crash-reports/, kubejs/, config/, defaultconfigs/, mods/, and saves/ to diagnose reported issues.

1. Inspect the relevant files and logs.
2. Identify the root cause.
3. Propose a fix when the available options involve gameplay decisions.
4. Apply purely technical fixes directly.
5. Run the checks available in the workspace.
6. Explain exactly how the user can test the fix in Minecraft.

Report static analysis as such. The user handles tests that require interacting with Minecraft.

## 8. File protection

- Never delete a Minecraft world. Obtain the user's authorization before editing world data.
- Do not modify CurseForge internal files or change Minecraft or NeoForge versions.
- Obtain the user's approval before destructive changes.
- Make targeted configuration edits and preserve existing settings. Do not reset configurations or replace entire files when a targeted edit suffices.
- Leave unrelated files untouched.
- Do not start or close Minecraft without the user's authorization.

## 9. Documentation

Write all project documentation and every Markdown file (.md) in English, including these instructions, READMEs, and agent definitions.

Keep documentation lightweight and record approved gameplay decisions, custom mechanics, KubeJS implementation details, known incompatibilities, open issues, and planned features. Keep the documentation structure as simple as the project allows.

## 10. Workflow

Respond to requests for advice with analysis and concrete proposals. Implement requested changes directly in the modpack files when you have access. Prioritize functional results, targeted edits, and short iterations. Collaborate with the user on design, implementation, in-game testing, adjustments, and validation. The user retains ownership of gameplay design decisions.

Always reply to the user in French.

## 11. Namespace conventions

Use **Grit to Gears** as the display name and keep **grittogears** as the technical namespace.

Follow [the namespace conventions](docs/namespace-conventions.md) for registry IDs, associated assets and historical aliases.

## 12. Release preparation

- When preparing a modpack release, set `general.modpackVersion` in `config/bcc-common.toml` to the exact published modpack version, including any prerelease suffix.
- Keep the BCC version unchanged during ordinary development changes. Keep `general.useMetadata = false` so BCC uses the declared version.
- Include Better Compatibility Checker in both client and server packages. Select `config/bcc-common.toml` in the CurseForge client export and verify `overrides/config/bcc-common.toml` in the archive. Include the same file at `config/bcc-common.toml` in the server package.
- Before publishing, inspect both archives and verify that the BCC name, version and metadata setting match, and that the version equals the published release version.

### Dedicated server packages

- Use the matching CurseForge client ZIP for the release manifest, loader, and pack overrides. Use the preceding dedicated server ZIP as the baseline for server-only files and mod selection. Compare the old and new client manifests by CurseForge project ID and file ID before applying additions, removals, and updates.
- Match manifest files to locally installed JARs using their CurseForge file IDs. Review the side and required dependencies of each changed mod in its NeoForge metadata, including bundled libraries. If a required release JAR is absent, ask the user to install the matching file through CurseForge.
- Place `mods/`, `config/`, `defaultconfigs/`, and `kubejs/` at the archive root. Copy current server-relevant overrides from the client export and keep prior server-only files that still apply. Preserve the pack's KubeJS scripts and assets. Exclude client preferences and generated state. Keep the license and update the dedicated server README with the release, Minecraft, NeoForge, Java, and installation instructions. Name the result `Grit-to-Gears-<version>-server.zip`.
- When generating a dedicated server ZIP, always include the same Just Enough Items (JEI) JAR version used by the matching client release. Copy the installed JAR into the archive under `mods/` and verify its version against the client manifest.
- Include JEI's required server-side dependencies, including the matching Mezz Config standalone JAR for JEI 19.76.1.484. Check required dependencies for server mods added or updated since the previous pack against the finished archive.
- Modular Machinery Reborn registers its `fill_recipe_mmr` network channel only when JEI or EMI is loaded. Keep JEI in the dedicated server package even though its recipe browser is a client feature. Verify JEI and Modular Machinery Reborn are both present in the finished ZIP.
- Reopen the finished ZIP and verify its layout, JAR filenames and hashes, release overrides, exclusions, and BCC settings. If the supplied client ZIP still declares an earlier BCC version, report that it needs a corrected export before distribution. Report archive inspection as static verification unless a dedicated server startup and matching client connection were tested.

### Changelogs

- When asked for a changelog, write it in English to `changelogs/<version>.md`. Follow the structure and tone of [0.1.0-beta.2](changelogs/0.1.0-beta.2.md) and [0.1.0-beta.3](changelogs/0.1.0-beta.3.md).
- Compare the final export with the previous published release. Use the manifests, archive contents, and project history to verify changes. Describe the net changes across those releases, including any fixes for issues players could encounter in the previous release.
- Omit unchanged features, dependencies, and packaging decisions. Document a revert when it changes the previous published release, and describe what it restores or removes.
- Start with the pack version, Minecraft version, and loader. Group concise bullets by relevant topics such as mods, gameplay, recipes, quests, balancing, compatibility, and maintenance. Include exact versions for added mods and a before/after table for updated mods when applicable. Describe recipe changes in gameplay terms and reserve technical details for compatibility notes and maintenance.

### Export exclusions

CurseForge export selections are independent of Git ignore rules. Stage publication files without changing the local instance and inspect the contents of both finished archives.

- Exclude all of config/jei/world/, backup copies in config/jei/ (including both jei-client.ini.bak.1 files), and config/jei_plus_plus-client-*.toml.bak.
- Exclude machine and personal state such as config/sodium-fingerprint.json, config/ftbchunks-client.snbt, options.txt, command and lookup histories, account caches, and servers.dat_old. Include servers.dat in the client export only when it intentionally contains the curated multiplayer list.
- Exclude development worlds, logs, crash reports, debug output, screenshots, editor and ProbeJS metadata, generated caches and temporary files (including config/spark/tmp/ and config/spark/tmp-client/), and FTB Team Bases runtime state such as ftbteambases/pending_purge.json. Preserve intentional pack configs, datapacks and structure templates.
- Exclude the generated Ars Nouveau search index under `config/ars_nouveau/search_index/` and Better Compatibility Checker backups.
