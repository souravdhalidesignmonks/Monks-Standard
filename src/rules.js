// =====================================================================
//  DM Standard Checker — RULES (the settings list)
//  Change what the plugin checks here, without touching checker.js.
//  After editing, run:  node build.js   (rebuilds code.js)
// =====================================================================
var RULES = {
  version: "1.0.0",
  reportPageName: "DM Standard Report (delete before handoff)",

  // ---- Categories -----------------------------------------------------
  // fileSuffix  = last part of the file name
  // coverType   = value of the cover component's "Type" option
  // disabled: true shows the option greyed out ("Coming soon")
  categories: {
    website: { label: "Website",         fileSuffix: "Website",            coverType: "Website",    disabled: true },
    web:     { label: "Web Application", fileSuffix: "Web Application",    coverType: "Web App" },
    mobile:  { label: "Mobile App",      fileSuffix: "Mobile Application", coverType: "Mobile App" }
  },

  // ---- File name & Huly Task ID --------------------------------------
  // Example: "Tiger Team Project Analysis / MISCE-1 / Web Application"
  taskIdPattern: "^[A-Z]{2,10}-\\d+$",
  templatePlaceholders: {
    fileProject: ["project name"],
    fileTask: ["task id"],
    coverTitle: ["project title"],
    coverTaskId: ["click here", "task id"]
  },

  // ---- Cover ----------------------------------------------------------
  coverProps: { type: "Type", title: "Project Title", taskId: "Task ID", quarter: "Project Timeline" },
  avatarLayerName: "Image ",
  // Image fills used by the template's placeholder avatars (Web + Mobile)
  avatarDefaultHashes: [
    "9aec8608dd20e4b089f7fb8ff12d4730db7efaf6",
    "32939a89c6a02e7e9afe7c42ae49a30c32dd0b12",
    "ba79c74ac558e300d1f533fdbc12da7e2476deb6",
    "e4961ac7f09a3787458dc5ff04c011b668653073"
  ],

  // ---- Page roles (matched ignoring emojis, arrows and capital letters) --
  pages: {
    readme:      { contains: ["read.me", "readme", "read me"] },
    blueprint:   { contains: ["blueprint"] },
    index:       { contains: ["index"] },
    cover:       { contains: ["cover"] },
    readyForDev: { contains: ["ready for dev"] },
    foundations: { contains: ["foundations"] },
    platform:    { contains: ["platform & devices", "platform and devices"] },
    icons:       { contains: ["icons"] },
    components:  { contains: ["components"] },
    feedback:    { contains: ["feedback"] },
    appStore:    { contains: ["app store"] },
    header:      { equals: ["deliverables", "dm lab", "design system"] },
    archive:     { contains: ["archive"] }
  },
  pageGuideName: "Page Guide",

  // ---- Template leftovers ---------------------------------------------
  leftoverNamePatterns: ["delete this", "delete me", "do not use this page"],
  sampleRowTexts: ["Sourav Dhali"],

  // ---- Placeholder text (checked on DELIVERABLES pages) ---------------
  placeholderText: {
    contains: ["lorem ipsum"],
    exact: ["add title", "add text", "text here", "your text here", "heading", "subheading", "placeholder", "title goes here"]
  },

  // ---- Naming ---------------------------------------------------------
  // Figma's default layer names ("Frame 2847", "Group 5", "Rectangle 12", "image 31"...)
  defaultLayerName: "^(frame|group|rectangle|ellipse|line|polygon|star|vector|union|subtract|intersect|exclude|image|section|component|arrow)( \\d+)?( copy( \\d+)?)?$",
  // Figma's default screen names ("Frame 12", "Desktop - 3", "iPhone 16 - 2")
  defaultScreenName: "^((frame|group|section|rectangle)( \\d+)?|(desktop|tablet|mobile|iphone|ipad|android|macbook|apple watch|google pixel|samsung|surface|watch)[^/]* - \\d+)( copy( \\d+)?)?$",
  defaultSectionName: "^section( \\d+)?$",
  screenSeparator: " / ",
  singleStateName: "Default",

  // Layer naming thresholds (percentage of unnamed layers per screen)
  layerNaming: { passBelow: 10, failAbove: 40 },

  // ---- Foundations ----------------------------------------------------
  // Colours and fonts change per product. The plugin always compares the
  // documentation with this file's own variables and styles, never with the
  // template's original values. Palettes listed here may stay undocumented.
  colorFamiliesNotDocumented: ["colors/translucent/"],
  typefaceLayerName: "Typeface",

  // ---- Icons ----------------------------------------------------------
  iconMaxSize: 48,

  // ---- Mobile ---------------------------------------------------------
  deviceWidths: [360, 375, 393, 412, 440],
  webMinWidth: 768,

  // ---- Limits (keep the plugin light) ---------------------------------
  maxItemsPerCheck: 60,

  // ---- Level of each check: "blocker" | "warning" | "note" -----------
  levels: {
    "file-name": "blocker",
    "task-id-format": "blocker",
    "task-id-match": "blocker",
    "main-task-note": "note",
    "huly-link": "blocker",
    "cover-type": "blocker",
    "cover-title": "blocker",
    "cover-quarter": "warning",
    "cover-avatar": "blocker",
    "readme-blueprint": "blocker",
    "leftovers": "blocker",
    "pages-filled": "blocker",
    "placeholder-text": "blocker",
    "content-current-note": "note",
    "index-entries": "blocker",
    "index-matches": "warning",
    "rfd-sections": "blocker",
    "rfd-section-names": "blocker",
    "rfd-dev-status": "warning",
    "rfd-screen-names": "blocker",
    "rfd-layer-naming": "blocker",
    "rfd-icon-source": "blocker",
    "rfd-pasted-svg": "blocker",
    "rfd-colors": "warning",
    "rfd-text-styles": "warning",
    "rfd-detached": "warning",
    "missing-fonts": "blocker",
    "fnd-colors": "blocker",
    "fnd-coverage": "blocker",
    "fnd-scales": "blocker",
    "fnd-styles": "blocker",
    "fnd-typeface": "blocker",
    "cmp-props": "blocker",
    "cmp-layer-names": "warning",
    "cmp-booleans": "warning",
    "cmp-text-icon-props": "warning",
    "cmp-autolayout": "warning",
    "cmp-location": "warning",
    "mob-device-frames": "warning",
    "mob-web-leftovers": "warning"
  }
};
