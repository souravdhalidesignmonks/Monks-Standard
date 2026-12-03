# DM Standard Checker

A Figma plugin that checks a Design Monks project file against the Web Application or Mobile App template before handoff.

- **Light:** about 90 KB in total, no libraries, no internet access.
- **Safe:** scanning never changes the file. Only the Fix buttons and "Create report page" make changes, and only when you click them. Figma's normal undo (⌘Z) reverses them.

## What's in the folder

| File | What it is |
|---|---|
| `manifest.json` | Tells Figma about the plugin |
| `code.js` | The plugin itself (built from `src/`) |
| `ui.html` | The plugin window |
| `src/rules.js` | **The settings list.** Page names, naming patterns, thresholds, levels |
| `src/checker.js` | The checks |
| `build.js` | Rebuilds `code.js` after you edit `src/` |
| `assets/plugin-icon-128.png` | Plugin icon (Design Monks logo), used when publishing |

## Install it for yourself (2 minutes)

1. Unzip the folder somewhere permanent, for example `Documents/Figma Plugins/dm-standard-checker`.
2. Open the **Figma desktop app** (this doesn't work in the browser).
3. Open any design file, then go to **Menu → Plugins → Development → Import plugin from manifest…**
4. Select `manifest.json` from the folder.
5. Run it from **Plugins → Development → DM Standard Checker**.

## Share it with the team

- **Figma Organization or Enterprise plan:** publish it as a private plugin. Go to **Plugins → Development → Manage plugins in development → Publish**, upload `assets/plugin-icon-128.png` as the icon and choose "Only people in your organization". Figma gives the plugin a real ID and updates `manifest.json`. Everyone in the company can then run it from the normal Plugins menu.
- **Professional plan:** private plugins aren't available. Each designer imports the same folder with the steps above.

## Two template fixes to make once

1. **Web Application template:** the cover's **Type** is set to "Logo & Branding". Set it to **Web App**. If you don't, every new web file fails the Cover type check, which is also what the plugin uses to pick the category automatically.
2. **Huly link:** no new field is needed. On the cover, select the Task ID text, press **⌘K** and paste the Huly task URL. The plugin checks that this link exists and contains the same Task ID.

## Product-specific colours and fonts

Every project changes the colours and typography for its own product. The plugin never compares against the template's original values. It always checks the Foundations documentation against **this file's own** variables and styles:

- Swatch hex labels must match the variable's current value.
- Every palette in the file must be documented, including new product palettes. Only palettes listed in `colorFamiliesNotDocumented` (by default the translucent colours) may stay undocumented.
- The "Typeface" label must match the font the text styles actually use. If the product switches from Inter to Poppins, the label must say Poppins.

## Categories

Website, Web Application and Mobile App are all shown. Website is greyed out ("Soon") until its template exists. To turn it on later, remove `disabled: true` from `website` in `src/rules.js`.

## Changing the rules

Open `src/rules.js` and change what you need, for example:

- `layerNaming: { passBelow: 10, failAbove: 40 }`
- `taskIdPattern` for the Huly ID format
- `levels` to make any check a Blocker, Warning or Note
- `pages` if a template page is renamed

Then run `node build.js` in the folder and reload the plugin in Figma.

## Stress-tested

- **Large files:** 404 screens and 28,000 layers, including one screen with 3,000 layers nested 40 levels deep. Every planted problem was found.
- **Memory:** the scan keeps counts and a few examples, never live layers, so memory stays flat on big files.
- **Odd names:** 50,000 random names (emoji, Bangla, Chinese, 500-character names, empty names, code) with zero crashes.
- **Busy results:** 2,400 result rows draw in under 0.1 s, and layer names containing code are shown as plain text.

## What it can't do (shown honestly in the results)

- **Rename the file.** Figma doesn't allow plugins to do this, so the plugin tells you the correct name instead.
- **Confirm the Task ID is the main Huly task.** It's shown as a Note until the plugin connects to Huly (Phase 3).
- **Tell two outside icon libraries apart.** It can tell "this file" from "an outside library".
- **Judge whether content is up to date.** It checks that content exists.
