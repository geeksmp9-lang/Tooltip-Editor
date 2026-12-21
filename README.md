# Tooltip Studio
Browser-only design and export tool for Minecraft Java 26.3 and GeekSMP. Nothing is uploaded to a server.

`npm install` then `npm run dev` for development, `npm run build` for static hosting. GitHub Pages: choose GitHub Actions as the publishing source and run Publish Tooltip Studio.

Import/export the legacy SMPCore tooltip design JSON, create animated background and border sprites, edit lore, and export a resource pack and /give command. The default preview uses an approximate text font; import a local Minecraft ascii.png to preview the real bitmap. Exported packs do not include the preview font. Animated title text requires an original compatible 26.3 text.vsh uploaded by the user, and may conflict with existing shader packs. Preview and packs should be checked in game.

Copyright (c) 2026 GeekSMP. See LICENSE. Third-party dependencies retain their respective licenses.

### Saved design library
Designs, imported images, preview fonts and shaders are automatically stored in IndexedDB in the current browser. Create or duplicate designs, switch between them, and download/restore a JSON library backup to move to another device. Restoring merges new copies into the current library. No login or cloud uploads; clearing site data removes local saves. Avoid editing the library from multiple tabs at once.


### Expanded effects
Choose from 27 sprite effects, two stacked layers per sprite, independent intensity and cycle controls, 11 title motions, additional bitmap fonts and border/pattern options. Animated title effects still require a compatible text.vsh. Existing design fields and effect names remain supported.
