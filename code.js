// DM Standard Checker — built file. Edit src/rules.js or src/checker.js, then run: node build.js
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

// =====================================================================
//  DM Standard Checker — main thread (runs inside Figma)
//  No libraries. Pages load one at a time. Scanning never edits the file.
// =====================================================================

var RX = {
  taskId: new RegExp(RULES.taskIdPattern),
  layer: new RegExp(RULES.defaultLayerName, "i"),
  screen: new RegExp(RULES.defaultScreenName, "i"),
  section: new RegExp(RULES.defaultSectionName, "i")
};
var SECTIONS = ["File setup", "Pages", "Index", "Ready for Dev", "Foundations", "Components", "Mobile only"];
var STATE = { category: null, scope: "file", results: [], cancelled: false, running: false };
var VAR_CACHE = {};

// ---------------------------------------------------------------- utils
function tick() { return new Promise(function (r) { setTimeout(r, 0); }); }
function post(msg) { figma.ui.postMessage(msg); }
function norm(s) {
  return String(s || "").normalize("NFKC")
    .replace(/[\u{1F000}-\u{1FFFF}\u{2190}-\u{21FF}\u{2300}-\u{23FF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu, "")
    .replace(/\s+/g, " ").trim().toLowerCase();
}
function lvl(id) { return RULES.levels[id] || "warning"; }
function cap(arr) { return arr.slice(0, RULES.maxItemsPerCheck); }
function checkCancel() { if (STATE.cancelled) throw new Error("CANCELLED"); }
function hasAncestorNamed(node, name, stopAt) {
  var p = node.parent;
  while (p && p !== stopAt && p.type !== "PAGE") { if (p.name === name) return true; p = p.parent; }
  return false;
}
function insideInstance(node, stopAt) {
  var p = node.parent;
  while (p && p !== stopAt && p.type !== "PAGE") { if (p.type === "INSTANCE") return true; p = p.parent; }
  return false;
}
function pageOf(node) { var p = node; while (p && p.type !== "PAGE") p = p.parent; return p; }
function toHex(c) {
  function h(v) { var s = Math.round(v * 255).toString(16).toUpperCase(); return s.length < 2 ? "0" + s : s; }
  return "#" + h(c.r) + h(c.g) + h(c.b);
}
function normHex(s) {
  var m = String(s || "").trim().toUpperCase().replace(/^#/, "");
  if (m.length === 3) m = m[0] + m[0] + m[1] + m[1] + m[2] + m[2];
  return "#" + m.slice(0, 6);
}
async function getVar(id) {
  if (VAR_CACHE[id] === undefined) VAR_CACHE[id] = await figma.variables.getVariableByIdAsync(id);
  return VAR_CACHE[id];
}
async function resolveVarValue(v) {
  var col = await figma.variables.getVariableCollectionByIdAsync(v.variableCollectionId);
  if (!col) return null;
  var val = v.valuesByMode[col.defaultModeId];
  var guard = 0;
  while (val && typeof val === "object" && val.type === "VARIABLE_ALIAS" && guard < 6) {
    var nv = await getVar(val.id); if (!nv) return null;
    var nc = await figma.variables.getVariableCollectionByIdAsync(nv.variableCollectionId);
    val = nv.valuesByMode[nc.defaultModeId]; guard++;
  }
  return val;
}
function item(label, nodeId, detail, fix) {
  var o = { label: label };
  if (nodeId) o.nodeId = nodeId;
  if (detail) o.detail = detail;
  if (fix) o.fix = fix;
  return o;
}
function result(id, section, title, status, summary, items, extra) {
  var r = { id: id, section: section, title: title, level: lvl(id), status: status, summary: summary, items: items || [] };
  if (extra) for (var k in extra) r[k] = extra[k];
  return r;
}

// ---------------------------------------------------------------- page roles
function roleOf(page) {
  var n = norm(page.name);
  if (n === "" || /^[-—–_.\s]+$/.test(n)) return "separator";
  if (n === norm(RULES.reportPageName)) return "report";
  var order = ["readme", "blueprint", "index", "cover", "readyForDev", "foundations", "platform", "icons", "components", "feedback", "appStore", "header", "archive"];
  for (var i = 0; i < order.length; i++) {
    var rule = RULES.pages[order[i]];
    if (rule.equals && rule.equals.indexOf(n) >= 0) return order[i];
    if (rule.contains) for (var j = 0; j < rule.contains.length; j++) if (hasWord(n, rule.contains[j])) return order[i];
  }
  return "content";
}
// whole-word match, so "Covered pages" is not the Cover page
function hasWord(text, word) {
  var i = text.indexOf(word);
  while (i >= 0) {
    var before = i === 0 ? "" : text.charAt(i - 1), after = text.charAt(i + word.length);
    if (!/[a-z0-9]/.test(before) && !/[a-z0-9]/.test(after)) return true;
    i = text.indexOf(word, i + 1);
  }
  return false;
}
function isLeftoverName(name) {
  var n = norm(name);
  for (var i = 0; i < RULES.leftoverNamePatterns.length; i++) if (n.indexOf(RULES.leftoverNamePatterns[i]) >= 0) return true;
  return false;
}
function getProp(inst, prefix) {
  var props = inst.componentProperties;
  for (var k in props) if (k === prefix || k.indexOf(prefix + "#") === 0) return { key: k, value: props[k].value };
  return null;
}

// ---------------------------------------------------------------- context
async function buildContext(category, scope) {
  var ctx = { category: category, cat: RULES.categories[category], scope: scope, pages: [], role: {}, group: {} };
  var header = null;
  figma.root.children.forEach(function (p) {
    var r = roleOf(p);
    if (r === "header") header = norm(p.name);
    if (r === "separator") header = null;
    var entry = { page: p, role: r, group: header };
    ctx.pages.push(entry);
    if (!ctx.role[r]) ctx.role[r] = p;
  });
  // the "design system" sub-group belongs to deliverables
  ctx.pages.forEach(function (e) { if (e.group === "design system") e.group = "deliverables"; });
  ctx.currentPage = figma.currentPage;
  // cover
  if (ctx.role.cover) {
    await ctx.role.cover.loadAsync();
    var insts = ctx.role.cover.findAllWithCriteria({ types: ["INSTANCE"] });
    for (var i = 0; i < insts.length; i++) {
      if (getProp(insts[i], RULES.coverProps.taskId)) { ctx.cover = insts[i]; break; }
    }
  }
  // file name
  var raw = figma.root.name || "";
  var clean = raw.replace(/^[^A-Za-z0-9]+/, "");
  ctx.fileName = raw;
  ctx.fileParts = clean.split("/").map(function (s) { return s.trim(); });
  return ctx;
}
function coverTaskId(ctx) { if (!ctx.cover) return null; var p = getProp(ctx.cover, RULES.coverProps.taskId); return p ? String(p.value).trim() : null; }
function normalizeTaskId(s) {
  var t = String(s == null ? "" : s).normalize("NFKC").trim().toUpperCase().replace(/[\u2010-\u2015\u2212]/g, "-").replace(/[\s_]+/g, "-");
  var m = t.match(/^([A-Z]{2,10})-?(\d+)$/);
  return m ? m[1] + "-" + m[2] : null;
}

// ---------------------------------------------------------------- Ready for Dev scan (one pass, cached)
function collectScreens(page) {
  var out = { sections: [], loose: [], screens: [] };
  function walkSection(sec, depth) {
    out.sections.push(sec);
    sec.children.forEach(function (c) {
      if (c.type === "SECTION") walkSection(c, depth + 1);
      else if (c.type === "FRAME" || c.type === "INSTANCE" || c.type === "COMPONENT") out.screens.push({ node: c, section: sec });
    });
  }
  page.children.forEach(function (c) {
    if (c.name === RULES.pageGuideName) return;
    if (c.type === "SECTION") walkSection(c, 0);
    else out.loose.push(c);
  });
  return out;
}
var VEC_T = { VECTOR: 1, BOOLEAN_OPERATION: 1, STAR: 1, POLYGON: 1 };
var PAINT_T = { RECTANGLE: 1, ELLIPSE: 1, FRAME: 1, LINE: 1, COMPONENT: 1 };
function isVectorish(n) { return !!VEC_T[n.type]; }
function solidUnbound(paints) {
  if (!Array.isArray(paints)) return false;
  for (var i = 0; i < paints.length; i++) {
    var p = paints[i];
    if (p.type === "SOLID" && p.visible !== false && !(p.boundVariables && p.boundVariables.color)) return true;
  }
  return false;
}
// Counts plus up to 3 examples. The scan never keeps live layer objects,
// so memory stays flat even on files with tens of thousands of layers.
function bucket() { return { n: 0, ex: [] }; }
function note(b, node, label) { b.n++; if (b.ex.length < 3) b.ex.push({ id: node.id, name: label || node.name }); }
function allVector(kids) { for (var i = 0; i < kids.length; i++) if (!VEC_T[kids[i].type]) return false; return true; }
function collectIconIds(inst, out, max) {
  if (inst.width <= max && inst.height <= max) { out.push(inst.id); return; }
  var nested = inst.findAllWithCriteria({ types: ["INSTANCE"] });
  for (var i = 0; i < nested.length; i++) { var k = nested[i]; if (k.width <= max && k.height <= max) out.push(k.id); }
}
function scanScreen(screen) {
  var max = RULES.iconMaxSize;
  var s = { total: 0, unnamed: 0, byType: {}, svgs: bucket(), colors: bucket(), texts: bucket(), detached: bucket(), missingFont: bucket(), iconIds: [] };
  var stack = screen.children.slice();
  while (stack.length) {
    var n = stack.pop();
    if (n.visible === false) continue;
    var t = n.type;
    if (VEC_T[t]) { // icon shapes are skipped in layer naming; loose small vectors are pasted icons
      if (n.parent === screen && n.width <= max && n.height <= max) note(s.svgs, n);
      continue;
    }
    s.total++;
    if (t === "TEXT") {
      var ts = n.textStyleId;
      if (ts === "" || ts === figma.mixed) note(s.texts, n);
      if (n.hasMissingFont) note(s.missingFont, n, n.characters.slice(0, 30));
      if (n.fillStyleId === "" && n.fills !== figma.mixed && solidUnbound(n.fills)) note(s.colors, n);
      continue;
    }
    var kids = (t === "FRAME" || t === "GROUP" || t === "COMPONENT") ? n.children : null;
    var iconSized = false;
    if (kids && kids.length && (t === "FRAME" || t === "GROUP")) { var w = n.width, h = n.height; iconSized = w <= max && h <= max && Math.abs(w - h) <= 2; }
    if (t === "FRAME" && n.detachedInfo) { note(s.detached, n); if (iconSized) continue; }
    else if (iconSized && allVector(kids)) { note(s.svgs, n); continue; }
    if (RX.layer.test(n.name)) {
      s.unnamed++;
      var label = t.charAt(0) + t.slice(1).toLowerCase();
      if (!s.byType[label]) s.byType[label] = { count: 0, ex: [] };
      s.byType[label].count++;
      if (s.byType[label].ex.length < 3) s.byType[label].ex.push({ name: n.name, id: n.id });
    }
    if (t === "INSTANCE") { collectIconIds(n, s.iconIds, max); continue; } // don't look inside instances
    if (PAINT_T[t]) {
      if (n.fillStyleId === "" && solidUnbound(n.fills)) note(s.colors, n);
      else if (n.strokeStyleId === "" && solidUnbound(n.strokes)) note(s.colors, n);
    }
    if (kids) for (var i = 0; i < kids.length; i++) stack.push(kids[i]);
  }
  return s;
}
async function rfdData(ctx) {
  if (ctx.rfd) return ctx.rfd;
  var page = ctx.role.readyForDev;
  if (!page) { ctx.rfd = null; return null; }
  await page.loadAsync();
  var data = collectScreens(page);
  data.page = page;
  data.stats = [];
  for (var i = 0; i < data.screens.length; i++) {
    data.stats.push(scanScreen(data.screens[i].node));
    if (i % 5 === 4) { await tick(); checkCancel(); }
  }
  ctx.rfd = data;
  return data;
}

// ---------------------------------------------------------------- icon detection (cached by main component)
async function iconSource(inst, cache) {
  var mc = await inst.getMainComponentAsync();
  if (!mc) return null;
  if (cache[mc.id] !== undefined) return cache[mc.id];
  var owner = mc.parent && mc.parent.type === "COMPONENT_SET" ? mc.parent : mc;
  var info = null;
  var named = /icon/i.test(owner.name) || /icon/i.test(mc.name) || (mc.parent && /icon/i.test(mc.parent.name));
  var small = mc.width <= RULES.iconMaxSize && mc.height <= RULES.iconMaxSize && Math.abs(mc.width - mc.height) <= 2;
  var vecOnly = small && mc.children.length > 0 && mc.children.every(function (c) { return isVectorish(c) || (c.type === "FRAME" && c.children.every(isVectorish)); });
  if (mc.remote) {
    if (named || vecOnly) info = { source: "Outside library", remote: true };
  } else {
    var pg = pageOf(mc);
    var onIconsPage = pg && roleOf(pg) === "icons";
    if (onIconsPage || named || vecOnly) info = { source: "This file · " + (pg ? norm(pg.name) : "unknown page"), remote: false };
  }
  cache[mc.id] = info;
  return info;
}

// ===================================================================== CHECKS
var CHECKS = [];
function def(id, section, title, run, opts) { CHECKS.push({ id: id, section: section, title: title, run: run, roles: (opts && opts.roles) || ["*"], mobileOnly: opts && opts.mobileOnly }); }

// ---------------------------------------------------------------- File setup
def("file-name", "File setup", "File name", async function (ctx) {
  var p = ctx.fileParts, items = [];
  var example = "Tiger Team Project Analysis / MISCE-1 / " + ctx.cat.fileSuffix;
  if (p.length !== 3) items.push(item("The name needs 3 parts split by \" / \". It has " + p.length + ".", null, "Example: " + example));
  else {
    if (!p[0] || RULES.templatePlaceholders.fileProject.indexOf(norm(p[0])) >= 0) items.push(item("Project name is missing or still \"" + p[0] + "\"."));
    if (!p[1] || RULES.templatePlaceholders.fileTask.indexOf(norm(p[1])) >= 0) items.push(item("Task ID is missing or still \"" + p[1] + "\"."));
    if (norm(p[2]) !== norm(ctx.cat.fileSuffix)) items.push(item("Last part should be \"" + ctx.cat.fileSuffix + "\", not \"" + p[2] + "\"."));
  }
  if (items.length) items.push(item("Rename the file in Figma's title bar. Plugins can't rename files.", null, "Current: " + ctx.fileName));
  return result("file-name", "File setup", "File name", items.length ? "fail" : "pass",
    items.length ? "File name doesn't follow the standard." : "\"" + ctx.fileName + "\"", items);
}, { roles: ["cover"] });

def("task-id-format", "File setup", "Task ID format", async function (ctx) {
  var items = [], fromFile = ctx.fileParts[1] || "", fromCover = coverTaskId(ctx);
  if (!RX.taskId.test(fromFile)) {
    var nf = normalizeTaskId(fromFile);
    items.push(item("File name Task ID \"" + fromFile + "\" isn't in the format ABCDE-1.", null, nf ? "Rename the file to use \"" + nf + "\"." : "Use the main Huly task ID, e.g. MISCE-1."));
  }
  if (ctx.cover && fromCover !== null && !RX.taskId.test(fromCover)) {
    var nc = normalizeTaskId(fromCover);
    var prop = getProp(ctx.cover, RULES.coverProps.taskId);
    items.push(item("Cover Task ID \"" + fromCover + "\" isn't in the format ABCDE-1.", ctx.cover.id,
      nc ? "Can be fixed to \"" + nc + "\"." : "Type the main Huly task ID on the cover.",
      nc ? { action: "setProp", id: ctx.cover.id, key: prop.key, value: nc, label: "Fix to " + nc } : null));
  }
  return result("task-id-format", "File setup", "Task ID format", items.length ? "fail" : "pass",
    items.length ? "Task ID must be capital letters, a dash and a number." : "Task ID format is correct.", items);
}, { roles: ["cover"] });

def("task-id-match", "File setup", "Task ID match", async function (ctx) {
  var a = normalizeTaskId(ctx.fileParts[1]), b = normalizeTaskId(coverTaskId(ctx));
  var ok = a && b && a === b;
  return result("task-id-match", "File setup", "Task ID match", ok ? "pass" : "fail",
    ok ? "File name and cover both use " + a + "." : "File name and cover Task IDs don't match.",
    ok ? [] : [item("File name: " + (ctx.fileParts[1] || "—") + " · Cover: " + (coverTaskId(ctx) || "—"), ctx.cover ? ctx.cover.id : null)]);
}, { roles: ["cover"] });

def("main-task-note", "File setup", "Main task reminder", async function (ctx) {
  var id = normalizeTaskId(ctx.fileParts[1]) || "the Task ID";
  return result("main-task-note", "File setup", "Main task reminder", "note",
    "Make sure " + id + " is the main Huly task, not a sub-task. The plugin can't check this yet.", []);
}, { roles: ["cover"] });

def("huly-link", "File setup", "Huly link", async function (ctx) {
  if (!ctx.cover) return result("huly-link", "File setup", "Huly link", "fail", "No cover found, so there's no Huly link.", []);
  var prop = getProp(ctx.cover, RULES.coverProps.taskId);
  var node = ctx.cover.findOne(function (n) { return n.type === "TEXT" && n.componentPropertyReferences && n.componentPropertyReferences.characters === prop.key; });
  var urls = [];
  if (node) {
    var segs = node.getStyledTextSegments(["hyperlink"]);
    segs.forEach(function (s) { if (s.hyperlink && s.hyperlink.type === "URL") urls.push(s.hyperlink.value); });
  }
  var id = normalizeTaskId(coverTaskId(ctx));
  var ok = urls.length > 0 && id && urls.some(function (u) { return u.toUpperCase().indexOf(id) >= 0; });
  var items = [];
  if (!urls.length) items.push(item("The Task ID on the cover has no link. Select the Task ID text, press ⌘K and paste the Huly task URL.", node ? node.id : ctx.cover.id));
  else if (!ok) items.push(item("The link doesn't contain " + (id || "the Task ID") + ".", node ? node.id : ctx.cover.id, urls[0]));
  return result("huly-link", "File setup", "Huly link", ok ? "pass" : "fail", ok ? "Cover Task ID links to Huly." : "Cover Task ID needs a working Huly link.", items);
}, { roles: ["cover"] });

def("cover-type", "File setup", "Cover type", async function (ctx) {
  if (!ctx.cover) return result("cover-type", "File setup", "Cover type", "fail", "No cover component found on the Cover page.", []);
  var t = getProp(ctx.cover, RULES.coverProps.type);
  var ok = t && t.value === ctx.cat.coverType;
  return result("cover-type", "File setup", "Cover type", ok ? "pass" : "fail",
    ok ? "Cover type is " + t.value + "." : "Cover type should be \"" + ctx.cat.coverType + "\".",
    ok ? [] : [item("Current cover type: " + (t ? t.value : "not set"), ctx.cover.id, null,
      t ? { action: "setProp", id: ctx.cover.id, key: t.key, value: ctx.cat.coverType, label: "Set to " + ctx.cat.coverType } : null)]);
}, { roles: ["cover"] });

def("cover-title", "File setup", "Cover project title", async function (ctx) {
  if (!ctx.cover) return result("cover-title", "File setup", "Cover project title", "fail", "No cover found.", []);
  var t = getProp(ctx.cover, RULES.coverProps.title), v = t ? String(t.value).trim() : "";
  var items = [];
  if (!v || RULES.templatePlaceholders.coverTitle.indexOf(norm(v)) >= 0) items.push(item("Cover still shows \"" + v + "\".", ctx.cover.id));
  else if (ctx.fileParts[0] && norm(ctx.fileParts[0]) !== norm(v)) items.push(item("Cover title \"" + v + "\" differs from the file name \"" + ctx.fileParts[0] + "\".", ctx.cover.id));
  return result("cover-title", "File setup", "Cover project title", items.length ? "fail" : "pass", items.length ? "Update the project title on the cover." : "Project title is set.", items);
}, { roles: ["cover"] });

def("cover-quarter", "File setup", "Cover quarter", async function (ctx) {
  if (!ctx.cover) return result("cover-quarter", "File setup", "Cover quarter", "fail", "No cover found.", []);
  var q = getProp(ctx.cover, RULES.coverProps.quarter), v = q ? String(q.value) : "";
  var now = new Date(), cq = Math.floor(now.getMonth() / 3) + 1, cy = String(now.getFullYear()).slice(2);
  var want = "Q" + cq + " '" + cy;
  var m = v.match(/Q\s*([1-4])\s*['’]?\s*(\d{2,4})/i);
  var ok = m && Number(m[1]) === cq && String(m[2]).slice(-2) === cy;
  return result("cover-quarter", "File setup", "Cover quarter", ok ? "pass" : "fail",
    ok ? "Cover shows the current quarter (" + v + ")." : "Cover shows \"" + v + "\". Current quarter is " + want + ".",
    ok ? [] : [item("Fine to leave if the project started in an earlier quarter.", ctx.cover.id, null,
      q ? { action: "setProp", id: ctx.cover.id, key: q.key, value: want, label: "Set to " + want } : null)]);
}, { roles: ["cover"] });

def("cover-avatar", "File setup", "Cover avatar", async function (ctx) {
  if (!ctx.cover) return result("cover-avatar", "File setup", "Cover avatar", "fail", "No cover found.", []);
  var imgs = ctx.cover.findAll(function (n) { return n.name === RULES.avatarLayerName && n.visible !== false && Array.isArray(n.fills); });
  var visible = imgs.filter(function (n) { var p = n.parent; while (p && p !== ctx.cover) { if (p.visible === false) return false; p = p.parent; } return true; });
  var stale = visible.filter(function (n) { return n.fills.some(function (f) { return f.type === "IMAGE" && RULES.avatarDefaultHashes.indexOf(f.imageHash) >= 0; }); });
  var ok = visible.length > 0 && stale.length === 0;
  return result("cover-avatar", "File setup", "Cover avatar", ok ? "pass" : "fail",
    ok ? "Team avatars are updated." : (visible.length ? stale.length + " avatar(s) still use the template's placeholder photo." : "No visible avatar on the cover."),
    stale.map(function (n) { return item("Placeholder avatar — replace with the designer's photo, or hide it.", n.id); }));
}, { roles: ["cover"] });

def("readme-blueprint", "File setup", "Read.Me and Blueprint pages", async function (ctx) {
  var items = ctx.pages.filter(function (e) { return e.role === "readme" || e.role === "blueprint"; })
    .map(function (e) { return item("Delete the page \"" + e.page.name.trim() + "\".", e.page.id); });
  return result("readme-blueprint", "File setup", "Read.Me and Blueprint pages", items.length ? "fail" : "pass", items.length ? "Template pages are still in the file." : "Both pages are deleted.", items);
});

def("leftovers", "File setup", "Template leftovers", async function (ctx) {
  var items = [];
  var list = ctx.scopePages.filter(function (e) { return ["readme", "blueprint", "separator", "report", "icons"].indexOf(e.role) < 0; });
  for (var i = 0; i < list.length; i++) {
    var pg = list[i].page; await pg.loadAsync();
    // shallow walk (3 levels), skipping Page Guide cards and text
    var stack = pg.children.map(function (c) { return { n: c, d: 0 }; });
    while (stack.length) {
      var it = stack.pop(), n = it.n;
      if (n.name === RULES.pageGuideName || n.type === "TEXT") continue;
      if (isLeftoverName(n.name)) { items.push(item("\"" + n.name + "\" on " + norm(pg.name), n.id, null, { action: "delete", id: n.id, label: "Delete" })); continue; }
      if (it.d < 3 && "children" in n && n.type !== "INSTANCE") n.children.forEach(function (c) { stack.push({ n: c, d: it.d + 1 }); });
    }
    if (list[i].role === "feedback") {
      var texts = pg.findAllWithCriteria({ types: ["TEXT"] });
      texts.forEach(function (t) { if (RULES.sampleRowTexts.indexOf(t.characters.trim()) >= 0) items.push(item("Sample row (\"" + t.characters.trim() + "\") in Feedback & Notes", t.id, "Replace it with real feedback or delete the row.")); });
    }
    await tick(); checkCancel();
  }
  return result("leftovers", "File setup", "Template leftovers", items.length ? "fail" : "pass", items.length ? items.length + " template leftover(s) found." : "No template leftovers.", cap(items), { fixAll: items.some(function (x) { return x.fix; }) });
});

// ---------------------------------------------------------------- Pages
function realContent(page) {
  return page.children.filter(function (c) { return c.name !== RULES.pageGuideName && !isLeftoverName(c.name); });
}
def("pages-filled", "Pages", "Filled or deleted", async function (ctx) {
  var items = [], checked = 0;
  var skip = ["readme", "blueprint", "index", "cover", "separator", "report", "header", "archive"];
  var list = ctx.scopePages.filter(function (e) { return skip.indexOf(e.role) < 0; });
  for (var i = 0; i < list.length; i++) {
    var e = list[i]; await e.page.loadAsync(); checked++;
    var empty;
    if (e.role === "feedback") {
      var rows = e.page.findAll(function (n) { return n.name === "Row" && n.type === "FRAME"; });
      var real = rows.filter(function (r) { return !r.findOne(function (t) { return t.type === "TEXT" && RULES.sampleRowTexts.indexOf(t.characters.trim()) >= 0; }); });
      empty = real.length === 0 && realContent(e.page).filter(function (c) { return c.name !== "Feedback & Note"; }).length === 0;
    } else empty = realContent(e.page).length === 0;
    if (empty) items.push(item("\"" + e.page.name.trim() + "\" is empty. Add the work, or delete the page if it's out of scope.", e.page.id));
    await tick(); checkCancel();
  }
  return result("pages-filled", "Pages", "Filled or deleted", items.length ? "fail" : "pass", items.length ? items.length + " empty page(s)." : checked + " pages checked. All have work.", items);
});

def("placeholder-text", "Pages", "No placeholder text", async function (ctx) {
  var items = [], P = RULES.placeholderText;
  var list = ctx.scopePages.filter(function (e) { return e.group === "deliverables" && ["foundations", "icons", "components", "header", "separator"].indexOf(e.role) < 0; });
  for (var i = 0; i < list.length; i++) {
    var pg = list[i].page; await pg.loadAsync();
    var texts = pg.findAllWithCriteria({ types: ["TEXT"] });
    for (var j = 0; j < texts.length; j++) {
      var t = texts[j], c = norm(t.characters);
      if (!c) continue;
      var hit = P.exact.indexOf(c) >= 0 || P.contains.some(function (s) { return c.indexOf(s) >= 0; });
      if (hit && !hasAncestorNamed(t, RULES.pageGuideName)) items.push(item("\"" + t.characters.slice(0, 40) + "\" on " + norm(pg.name), t.id));
    }
    await tick(); checkCancel();
  }
  return result("placeholder-text", "Pages", "No placeholder text", items.length ? "fail" : "pass", items.length ? items.length + " placeholder text(s) found." : "No placeholder text on deliverable pages.", cap(items));
});

def("content-current-note", "Pages", "Content is current", async function () {
  return result("content-current-note", "Pages", "Content is current", "note", "The plugin checks that content exists. Whether it's up to date is for the reviewer to judge.", []);
});

// ---------------------------------------------------------------- Index
def("index-entries", "Index", "Index has entries", async function (ctx) {
  var pg = ctx.role.index;
  if (!pg) return result("index-entries", "Index", "Index has entries", "fail", "No Index page found.", []);
  await pg.loadAsync();
  var content = realContent(pg);
  var texts = 0; content.forEach(function (c) { texts += c.type === "TEXT" ? 1 : ("findAllWithCriteria" in c ? c.findAllWithCriteria({ types: ["TEXT"] }).length : 0); });
  var ok = texts > 0;
  return result("index-entries", "Index", "Index has entries", ok ? "pass" : "fail", ok ? "Index has entries." : "The Index is empty. Run the Index plugin to generate it.", ok ? [] : [item("Open the Index page", pg.id)]);
}, { roles: ["index"] });

def("index-matches", "Index", "Index matches Ready for Dev", async function (ctx) {
  var pg = ctx.role.index, rfd = await rfdData(ctx);
  if (!pg || !rfd) return result("index-matches", "Index", "Index matches Ready for Dev", "skip", "Needs both an Index and a Ready for Dev page.", []);
  await pg.loadAsync();
  var texts = pg.findAllWithCriteria({ types: ["TEXT"] }).filter(function (t) { return !hasAncestorNamed(t, RULES.pageGuideName) && !isLeftoverName(t.parent ? t.parent.name : ""); });
  var linked = {}, broken = [], allText = "";
  for (var i = 0; i < texts.length; i++) {
    allText += " " + norm(texts[i].characters);
    var segs = texts[i].getStyledTextSegments(["hyperlink"]);
    for (var j = 0; j < segs.length; j++) {
      var h = segs[j].hyperlink;
      if (h && h.type === "NODE") { var n = await figma.getNodeByIdAsync(h.value); if (n) linked[h.value] = true; else broken.push(item("Broken link: \"" + segs[j].characters.slice(0, 40) + "\"", texts[i].id)); }
    }
  }
  var missing = rfd.screens.filter(function (s) { return !linked[s.node.id] && allText.indexOf(norm(s.node.name)) < 0; })
    .map(function (s) { return item("Not in Index: " + s.node.name, s.node.id); });
  var items = broken.concat(missing);
  return result("index-matches", "Index", "Index matches Ready for Dev", items.length ? "fail" : "pass", items.length ? (missing.length + " screen(s) missing, " + broken.length + " broken link(s).") : "Every Ready for Dev screen is in the Index.", cap(items));
}, { roles: ["index", "readyForDev"] });

// ---------------------------------------------------------------- Ready for Dev
function noRfd(id, title) { return result(id, "Ready for Dev", title, "fail", "No Ready for Dev page found.", []); }

def("rfd-sections", "Ready for Dev", "Sections", async function (ctx) {
  var d = await rfdData(ctx); if (!d) return noRfd("rfd-sections", "Sections");
  var items = d.loose.map(function (n) { return item("Loose " + n.type.toLowerCase() + " \"" + n.name + "\" — put it inside a section.", n.id); });
  if (!d.screens.length) items.push(item("No screens found inside sections.", d.page.id));
  return result("rfd-sections", "Ready for Dev", "Sections", items.length ? "fail" : "pass", items.length ? "Every screen must sit inside a section." : d.screens.length + " screens, all inside " + d.sections.length + " section(s).", cap(items));
}, { roles: ["readyForDev"] });

def("rfd-section-names", "Ready for Dev", "Section names", async function (ctx) {
  var d = await rfdData(ctx); if (!d) return noRfd("rfd-section-names", "Section names");
  var items = d.sections.filter(function (s) { return RX.section.test(s.name.trim()) || !s.name.trim(); }).map(function (s) { return item("\"" + s.name + "\" — name it after the flow, e.g. \"Onboarding\".", s.id); });
  return result("rfd-section-names", "Ready for Dev", "Section names", items.length ? "fail" : "pass", items.length ? items.length + " section(s) have default names." : "All sections are named.", items);
}, { roles: ["readyForDev"] });

def("rfd-dev-status", "Ready for Dev", "Dev status", async function (ctx) {
  var d = await rfdData(ctx); if (!d) return noRfd("rfd-dev-status", "Dev status");
  var top = d.sections.filter(function (s) { return s.parent && s.parent.type === "PAGE"; });
  var items = top.filter(function (s) { return !("devStatus" in s) || !s.devStatus || (s.devStatus.type !== "READY_FOR_DEV" && s.devStatus.type !== "COMPLETED"); })
    .map(function (s) { return item("\"" + s.name + "\" isn't marked Ready for dev.", s.id); });
  return result("rfd-dev-status", "Ready for Dev", "Dev status", items.length ? "fail" : "pass", items.length ? items.length + " section(s) not marked Ready for dev." : "All sections are marked Ready for dev.", items);
}, { roles: ["readyForDev"] });

function cleanPart(p) { p = p.trim().replace(/\s+/g, " "); return p.charAt(0).toUpperCase() + p.slice(1); }
function analyzeScreenName(name, sectionName) {
  var flow = RX.section.test(sectionName.trim()) ? null : sectionName.trim();
  var raw = name.trim();
  if (RX.screen.test(raw) || RX.layer.test(raw)) return { level: "blocker", msg: "Default name.", suggest: flow ? "[Screen] / [State]" : "[Flow] / [Screen] / [State]" };
  var parts = raw.indexOf("/") >= 0 ? raw.split("/") : raw.split(/\s+[-–|_]\s+|_/);
  parts = parts.map(function (p) { return p.trim(); }).filter(Boolean);
  if (!parts.length) return { level: "blocker", msg: "The name is empty.", suggest: flow ? "[Screen] / [State]" : "[Flow] / [Screen] / [State]" };
  var fixed = parts.map(cleanPart).join(RULES.screenSeparator);
  if (parts.length === 1) {
    if (flow) return { level: "blocker", msg: "State is missing.", suggest: cleanPart(parts[0]) + RULES.screenSeparator + RULES.singleStateName, fix: true };
    return { level: "blocker", msg: "Flow and state are missing (section has no flow name).", suggest: "[Flow] / " + cleanPart(parts[0]) + " / " + RULES.singleStateName };
  }
  if (parts.length === 2) {
    if (!flow) return { level: "blocker", msg: "Flow is missing. Name the section after the flow, or use Flow / Screen / State.", suggest: "[Flow] / " + fixed };
    return fixed !== raw ? { level: "warning", msg: "Formatting only.", suggest: fixed, fix: true } : null;
  }
  if (parts.length === 3) {
    if (flow && norm(parts[0]) !== norm(flow)) return { level: "blocker", msg: "Flow \"" + parts[0] + "\" doesn't match section \"" + flow + "\". Rename it or move it to the right section.", suggest: flow + " / " + cleanPart(parts[1]) + " / " + cleanPart(parts[2]) };
    return fixed !== raw ? { level: "warning", msg: "Formatting only.", suggest: fixed, fix: true } : null;
  }
  return { level: "blocker", msg: "Too many parts (" + parts.length + ").", suggest: flow ? "[Screen] / [State]" : "[Flow] / [Screen] / [State]" };
}
def("rfd-screen-names", "Ready for Dev", "Screen names", async function (ctx) {
  var d = await rfdData(ctx); if (!d) return noRfd("rfd-screen-names", "Screen names");
  var items = [], blockers = 0;
  d.screens.forEach(function (s) {
    var a = analyzeScreenName(s.node.name, s.section.name);
    if (!a) return;
    if (a.level === "blocker") blockers++;
    items.push(item("\"" + s.node.name + "\" → " + a.suggest, s.node.id, (a.level === "warning" ? "Warning · " : "") + a.msg + " (section: " + s.section.name + ")",
      a.fix ? { action: "rename", id: s.node.id, value: a.suggest, label: "Rename" } : null));
  });
  var status = items.length ? "fail" : "pass";
  return result("rfd-screen-names", "Ready for Dev", "Screen names", status,
    items.length ? (blockers + " blocker(s), " + (items.length - blockers) + " formatting fix(es).") : "All " + d.screens.length + " screen names follow the standard.",
    cap(items), { level: blockers ? "blocker" : (items.length ? "warning" : lvl("rfd-screen-names")), fixAll: items.some(function (x) { return x.fix; }) });
}, { roles: ["readyForDev"] });

def("rfd-layer-naming", "Ready for Dev", "Layer naming", async function (ctx) {
  var d = await rfdData(ctx); if (!d) return noRfd("rfd-layer-naming", "Layer naming");
  var T = RULES.layerNaming, rows = [], fails = 0, warns = 0;
  d.screens.forEach(function (s, i) {
    var st = d.stats[i]; if (!st.total) return;
    var pct = Math.round((st.unnamed / st.total) * 100);
    var state = pct > T.failAbove ? "fail" : (pct >= T.passBelow ? "warn" : "pass");
    if (state === "pass") return;
    if (state === "fail") fails++; else warns++;
    var parts = Object.keys(st.byType).sort(function (a, b) { return st.byType[b].count - st.byType[a].count; }).map(function (t) {
      return t + ": " + st.byType[t].count + " (e.g. " + st.byType[t].ex.map(function (e) { return "\"" + e.name + "\""; }).join(", ") + ")";
    });
    rows.push({ pct: pct, it: item((state === "fail" ? "Fail · " : "Warning · ") + s.node.name + " — " + st.unnamed + " of " + st.total + " layers unnamed (" + pct + "%)", s.node.id, parts.join(" · ")) });
  });
  rows.sort(function (a, b) { return b.pct - a.pct; });
  var lvlNow = fails ? "blocker" : (warns ? "warning" : lvl("rfd-layer-naming"));
  return result("rfd-layer-naming", "Ready for Dev", "Layer naming", rows.length ? "fail" : "pass",
    rows.length ? fails + " screen(s) failed, " + warns + " warning(s), " + (d.screens.length - fails - warns) + " passed." : "All screens are under " + T.passBelow + "% unnamed.",
    cap(rows.map(function (r) { return r.it; })), { level: lvlNow });
}, { roles: ["readyForDev"] });

def("rfd-icon-source", "Ready for Dev", "Icon source", async function (ctx) {
  var d = await rfdData(ctx); if (!d) return noRfd("rfd-icon-source", "Icon source");
  var cache = {}, groups = {}, count = 0, ids = [];
  d.stats.forEach(function (st) { for (var j = 0; j < st.iconIds.length; j++) ids.push(st.iconIds[j]); });
  for (var i = 0; i < ids.length; i++) {
    var node = await figma.getNodeByIdAsync(ids[i]);
    var info = node && node.type === "INSTANCE" ? await iconSource(node, cache) : null;
    if (info) {
      count++;
      if (!groups[info.source]) groups[info.source] = { n: 0, ex: [] };
      groups[info.source].n++;
      if (groups[info.source].ex.length < RULES.maxItemsPerCheck) groups[info.source].ex.push({ id: node.id, name: node.name });
    }
    if (i % 200 === 199) { await tick(); checkCancel(); }
  }
  var names = Object.keys(groups).sort(function (a, b) { return groups[b].n - groups[a].n; });
  if (names.length <= 1) return result("rfd-icon-source", "Ready for Dev", "Icon source", "pass", count ? count + " icons, all from " + (names[0] || "one source") + "." : "No icons found.", []);
  var items = [];
  names.slice(1).forEach(function (src) { groups[src].ex.forEach(function (e) { items.push(item(e.name + " — from " + src, e.id)); }); });
  return result("rfd-icon-source", "Ready for Dev", "Icon source", "fail",
    "Icons come from " + names.length + " sources. Main: " + names[0] + " (" + groups[names[0]].n + "). " + names.slice(1).map(function (s) { return s + " (" + groups[s].n + ")"; }).join(", ") + ".",
    cap(items), { info: "The plugin can tell this file apart from outside libraries, but not two outside libraries from each other." });
}, { roles: ["readyForDev"] });

function statCheck(id, title, key, failText, passText, perItem) {
  def(id, "Ready for Dev", title, async function (ctx) {
    var d = await rfdData(ctx); if (!d) return noRfd(id, title);
    var items = [], total = 0;
    d.stats.forEach(function (st, i) {
      var b = st[key]; total += b.n;
      if (b.n) items.push(item(d.screens[i].node.name + " — " + b.n + " " + (perItem || "layer(s)"), b.ex[0].id, "e.g. " + b.ex.map(function (e) { return "\"" + e.name + "\""; }).join(", ")));
    });
    return result(id, "Ready for Dev", title, items.length ? "fail" : "pass", items.length ? total + " " + failText : passText, cap(items));
  }, { roles: ["readyForDev"] });
}
statCheck("rfd-pasted-svg", "Pasted SVG icons", "svgs", "pasted icon(s) found. Use icon components instead.", "No pasted SVG icons.", "pasted icon(s)");
statCheck("rfd-colors", "Colors", "colors", "layer(s) use typed-in colors instead of variables.", "All colors use variables or styles.");
statCheck("rfd-text-styles", "Text styles", "texts", "text layer(s) don't use a text style.", "All text uses text styles.");
statCheck("rfd-detached", "Detached instances", "detached", "detached instance(s).", "No detached instances.", "detached instance(s)");

def("missing-fonts", "Ready for Dev", "Missing fonts", async function (ctx) {
  var d = await rfdData(ctx), items = [];
  if (d) d.stats.forEach(function (st, i) { st.missingFont.ex.forEach(function (e) { items.push(item("\"" + e.name + "\" in " + d.screens[i].node.name, e.id)); }); });
  var any = figma.hasMissingFont || items.length > 0;
  if (figma.hasMissingFont && !items.length) items.push(item("The file has missing fonts outside Ready for Dev. Use Figma's \"Missing fonts\" menu to find them."));
  return result("missing-fonts", "Ready for Dev", "Missing fonts", any ? "fail" : "pass", any ? "Missing fonts found." : "No missing fonts.", cap(items));
});

// ---------------------------------------------------------------- Foundations
async function fndPage(ctx) { var p = ctx.role.foundations; if (p) await p.loadAsync(); return p; }
function noFnd(id, title) { return result(id, "Foundations", title, "fail", "No Foundations page found.", []); }

def("fnd-colors", "Foundations", "Color documentation", async function (ctx) {
  var pg = await fndPage(ctx); if (!pg) return noFnd("fnd-colors", "Color documentation");
  var rects = pg.findAllWithCriteria({ types: ["RECTANGLE"] }).filter(function (r) { return /^colou?r\//i.test(r.name); });
  var items = []; ctx.boundColorVars = {};
  for (var i = 0; i < rects.length; i++) {
    var r = rects[i], b = r.boundVariables && r.boundVariables.fills && r.boundVariables.fills[0];
    if (!b) { items.push(item("\"" + r.name + "\" isn't linked to a variable.", r.id)); continue; }
    var v = await getVar(b.id);
    if (!v) { items.push(item("\"" + r.name + "\" is linked to a deleted variable.", r.id)); continue; }
    ctx.boundColorVars[v.id] = true;
    var paint = r.fills[0], hex = paint && paint.type === "SOLID" ? toHex(paint.color) : null;
    var content = r.parent ? r.parent.children.filter(function (c) { return c !== r; })[0] : null;
    var hexT = content && "findOne" in content ? content.findOne(function (t) { return t.type === "TEXT" && t.name === "Hex"; }) : null;
    var numT = content && "findOne" in content ? content.findOne(function (t) { return t.type === "TEXT" && t.name === "Number"; }) : null;
    if (hexT && hex && normHex(hexT.characters) !== hex) items.push(item(v.name + ": label says " + hexT.characters.trim() + ", real value is " + hex + ".", hexT.id));
    var last = v.name.split("/").pop();
    if (numT && norm(numT.characters) !== norm(last)) items.push(item(v.name + ": label says \"" + numT.characters.trim() + "\", variable is \"" + last + "\".", numT.id));
  }
  return result("fnd-colors", "Foundations", "Color documentation", items.length ? "fail" : "pass", items.length ? items.length + " swatch problem(s)." : rects.length + " swatches match their variables.", cap(items));
}, { roles: ["foundations"] });

def("fnd-coverage", "Foundations", "Complete coverage", async function (ctx) {
  var pg = await fndPage(ctx); if (!pg) return noFnd("fnd-coverage", "Complete coverage");
  if (!ctx.boundColorVars) await CHECKS.filter(function (c) { return c.id === "fnd-colors"; })[0].run(ctx);
  var vars = await figma.variables.getLocalVariablesAsync("COLOR");
  // A colour family is the name without its last part, e.g. "colors/solid/primary".
  // Families that are documented must be complete; families with no swatches at all are listed as info.
  var fam = {}, items = [];
  function family(name) { return name.split("/").slice(0, -1).join("/"); }
  for (var i = 0; i < vars.length; i++) {
    var v = vars[i];
    if (!/\/\d+$/.test(v.name)) continue; // scale colours only (0–950)
    var col = await figma.variables.getVariableCollectionByIdAsync(v.variableCollectionId);
    var val = col ? v.valuesByMode[col.defaultModeId] : null;
    if (val && val.type === "VARIABLE_ALIAS") continue;
    var f = family(v.name);
    if (!fam[f]) fam[f] = { documented: 0, missing: [] };
    if (ctx.boundColorVars[v.id]) fam[f].documented++; else fam[f].missing.push(v);
  }
  var skipped = [];
  function allowedUndocumented(f) { return RULES.colorFamiliesNotDocumented.some(function (p) { return (f + "/").indexOf(p) === 0; }); }
  Object.keys(fam).forEach(function (f) {
    if (!fam[f].documented && allowedUndocumented(f)) { skipped.push(f); return; }
    if (!fam[f].documented) { items.push(item("Palette \"" + f + "\" has no swatches (" + fam[f].missing.length + " colors). New product palettes need documenting too.")); return; }
    fam[f].missing.forEach(function (v) { items.push(item("No swatch for " + v.name)); });
  });
  return result("fnd-coverage", "Foundations", "Complete coverage", items.length ? "fail" : "pass",
    items.length ? items.length + " gap(s) in the color documentation." : "Every palette in this file is documented.", cap(items),
    skipped.length ? { info: "Not required to be documented (set in rules): " + skipped.join(", ") + "." } : null);
}, { roles: ["foundations"] });

def("fnd-scales", "Foundations", "Spacing and radius", async function (ctx) {
  var pg = await fndPage(ctx); if (!pg) return noFnd("fnd-scales", "Spacing and radius");
  var floats = await figma.variables.getLocalVariablesAsync("FLOAT"), byName = {};
  floats.forEach(function (v) { byName[norm(v.name)] = v; });
  var tables = pg.findAll(function (n) { return n.type === "FRAME" && n.children.some(function (c) { return c.name === "Column"; }); });
  var items = [], seen = {}, rowsChecked = 0;
  for (var t = 0; t < tables.length; t++) {
    var cols = tables[t].children.filter(function (c) { return c.name === "Column"; });
    var colText = cols.map(function (c) { return c.children.map(function (cell) { var tx = cell.type === "TEXT" ? cell : ("findOne" in cell ? cell.findOne(function (x) { return x.type === "TEXT"; }) : null); return tx ? tx.characters.trim() : ""; }); });
    var ni = -1, pi = -1;
    colText.forEach(function (c, i) { if (norm(c[0]) === "name") ni = i; if (norm(c[0]) === "pixels" || norm(c[0]) === "value") pi = i; });
    if (ni < 0 || pi < 0) continue;
    for (var r = 1; r < colText[ni].length; r++) {
      var nm = colText[ni][r]; if (!nm) continue;
      var vname = norm(nm.replace("-", "/")), v = byName[vname];
      rowsChecked++;
      if (!v) { items.push(item("\"" + nm + "\" has no matching variable.", cols[ni].children[r].id)); continue; }
      seen[v.id] = true;
      var val = await resolveVarValue(v), shown = parseFloat(colText[pi][r]);
      if (typeof val === "number" && !isNaN(shown) && Math.abs(val - shown) > 0.01) items.push(item(nm + ": table says " + colText[pi][r] + ", variable is " + val + "px.", cols[pi].children[r].id));
    }
  }
  var prefixes = {};
  Object.keys(seen).forEach(function (id) { var v = floats.filter(function (f) { return f.id === id; })[0]; if (v) prefixes[v.name.split("/")[0]] = true; });
  floats.forEach(function (v) { if (prefixes[v.name.split("/")[0]] && !seen[v.id]) items.push(item("No table row for " + v.name)); });
  return result("fnd-scales", "Foundations", "Spacing and radius", items.length ? "fail" : "pass", items.length ? items.length + " mismatch(es)." : rowsChecked + " table rows match their variables.", cap(items));
}, { roles: ["foundations"] });

def("fnd-styles", "Foundations", "Type and effects", async function (ctx) {
  var pg = await fndPage(ctx); if (!pg) return noFnd("fnd-styles", "Type and effects");
  var used = {};
  pg.findAllWithCriteria({ types: ["TEXT"] }).forEach(function (t) {
    if (typeof t.textStyleId === "string") used[t.textStyleId] = true;
    else t.getStyledTextSegments(["textStyleId"]).forEach(function (s) { used[s.textStyleId] = true; });
  });
  pg.findAll(function (n) { return "effectStyleId" in n && n.effectStyleId; }).forEach(function (n) { used[n.effectStyleId] = true; });
  var ts = await figma.getLocalTextStylesAsync(), es = await figma.getLocalEffectStylesAsync();
  var items = [];
  ts.forEach(function (s) { if (!used[s.id]) items.push(item("Text style \"" + s.name + "\" isn't shown on Foundations.")); });
  es.forEach(function (s) { if (!used[s.id]) items.push(item("Effect style \"" + s.name + "\" isn't shown on Foundations.")); });
  return result("fnd-styles", "Foundations", "Type and effects", items.length ? "fail" : "pass", items.length ? items.length + " style(s) not documented." : ts.length + " text styles and " + es.length + " effect styles are documented.", cap(items));
}, { roles: ["foundations"] });

def("fnd-typeface", "Foundations", "Typeface documentation", async function (ctx) {
  var pg = await fndPage(ctx); if (!pg) return noFnd("fnd-typeface", "Typeface documentation");
  var ts = await figma.getLocalTextStylesAsync(), used = {};
  ts.forEach(function (s) { used[s.fontName.family] = true; });
  var families = Object.keys(used);
  var labels = pg.findAllWithCriteria({ types: ["TEXT"] }).filter(function (t) { return t.name === RULES.typefaceLayerName && !hasAncestorNamed(t, RULES.pageGuideName); });
  var items = [], shown = {};
  labels.forEach(function (t) {
    var v = t.characters.trim(); shown[norm(v)] = true;
    if (families.length && !families.some(function (f) { return norm(f) === norm(v); })) items.push(item("Typeface label says \"" + v + "\", but the text styles use " + families.join(", ") + ".", t.id));
  });
  if (labels.length) families.forEach(function (f) { if (!shown[norm(f)]) items.push(item("\"" + f + "\" is used by text styles but isn't shown as a typeface.")); });
  if (!labels.length) items.push(item("No \"" + RULES.typefaceLayerName + "\" label found on Foundations."));
  return result("fnd-typeface", "Foundations", "Typeface documentation", items.length ? "fail" : "pass",
    items.length ? "The typeface shown doesn't match the product's fonts." : "Typeface label matches the product font (" + families.join(", ") + ").", items);
}, { roles: ["foundations"] });

// ---------------------------------------------------------------- Components
async function cmpData(ctx) {
  if (ctx.cmp !== undefined) return ctx.cmp;
  var pg = ctx.role.components; if (!pg) { ctx.cmp = null; return null; }
  await pg.loadAsync();
  var sets = pg.findAllWithCriteria({ types: ["COMPONENT_SET"] });
  var singles = pg.findAllWithCriteria({ types: ["COMPONENT"] }).filter(function (c) { return !c.parent || c.parent.type !== "COMPONENT_SET"; });
  ctx.cmp = { page: pg, sets: sets, singles: singles, owners: sets.concat(singles) };
  return ctx.cmp;
}
function variantsOf(owner) { return owner.type === "COMPONENT_SET" ? owner.children.filter(function (c) { return c.type === "COMPONENT"; }) : [owner]; }
function noCmp(id, title) { return result(id, "Components", title, "fail", "No Components page found.", []); }

def("cmp-props", "Components", "Property names", async function (ctx) {
  var d = await cmpData(ctx); if (!d) return noCmp("cmp-props", "Property names");
  var items = [];
  d.owners.forEach(function (o) {
    var defs = o.componentPropertyDefinitions;
    Object.keys(defs).forEach(function (k) {
      var nm = k.split("#")[0];
      if (/^property\s*\d+$/i.test(nm)) items.push(item(o.name + ": property \"" + nm + "\" has a default name.", o.id));
      if (defs[k].type === "VARIANT" && defs[k].variantOptions) defs[k].variantOptions.forEach(function (v) { if (/^variant\s*\d+$/i.test(v)) items.push(item(o.name + ": value \"" + v + "\" in \"" + nm + "\" has a default name.", o.id)); });
    });
  });
  return result("cmp-props", "Components", "Property names", items.length ? "fail" : "pass", items.length ? items.length + " default property name(s)." : d.owners.length + " components have proper property names.", cap(items));
}, { roles: ["components"] });

def("cmp-layer-names", "Components", "Layer names inside components", async function (ctx) {
  var d = await cmpData(ctx); if (!d) return noCmp("cmp-layer-names", "Layer names inside components");
  var items = [];
  d.owners.forEach(function (o) {
    var bad = [];
    variantsOf(o).forEach(function (v) {
      var stack = v.children.slice();
      while (stack.length) { var n = stack.pop(); if (n.type === "TEXT" || isVectorish(n)) continue; if (RX.layer.test(n.name)) bad.push(n); if (n.type !== "INSTANCE" && "children" in n) n.children.forEach(function (c) { stack.push(c); }); }
    });
    if (bad.length) items.push(item(o.name + " — " + bad.length + " unnamed layer(s)", bad[0].id, "e.g. " + bad.slice(0, 3).map(function (n) { return "\"" + n.name + "\""; }).join(", ")));
  });
  return result("cmp-layer-names", "Components", "Layer names inside components", items.length ? "fail" : "pass", items.length ? items.length + " component(s) have unnamed layers." : "All component layers are named.", cap(items));
}, { roles: ["components"] });

def("cmp-booleans", "Components", "Boolean suggestions", async function (ctx) {
  var d = await cmpData(ctx); if (!d) return noCmp("cmp-booleans", "Boolean suggestions");
  var items = [];
  d.sets.forEach(function (set) {
    var vs = variantsOf(set); if (vs.length < 2) return;
    var map = {};
    vs.forEach(function (v, vi) {
      (function walk(n, path) {
        n.children.forEach(function (c) {
          var p = path + "/" + c.name;
          if (!map[p]) map[p] = { vis: [], bound: false, node: c };
          map[p].vis[vi] = c.visible;
          if (c.componentPropertyReferences && c.componentPropertyReferences.visible) map[p].bound = true;
          if (c.type !== "INSTANCE" && "children" in c) walk(c, p);
        });
      })(v, "");
    });
    Object.keys(map).forEach(function (p) {
      var m = map[p]; if (m.bound) return;
      var present = 0, shown = 0; for (var i = 0; i < vs.length; i++) if (m.vis[i] !== undefined) { present++; if (m.vis[i]) shown++; }
      if (present === vs.length && shown > 0 && shown < present) items.push(item(set.name + ": \"" + m.node.name + "\" is shown in some variants and hidden in others — make it a boolean property.", m.node.id));
    });
  });
  return result("cmp-booleans", "Components", "Boolean suggestions", items.length ? "fail" : "pass", items.length ? items.length + " suggestion(s)." : "No layers that should be booleans.", cap(items));
}, { roles: ["components"] });

def("cmp-text-icon-props", "Components", "Text and icon properties", async function (ctx) {
  var d = await cmpData(ctx); if (!d) return noCmp("cmp-text-icon-props", "Text and icon properties");
  var items = [], cache = {};
  for (var i = 0; i < d.owners.length; i++) {
    var o = d.owners[i], defs = o.componentPropertyDefinitions;
    var hasText = Object.keys(defs).some(function (k) { return defs[k].type === "TEXT"; });
    var vs = variantsOf(o), texts = 0, unswapped = null;
    for (var j = 0; j < vs.length; j++) {
      texts += vs[j].findAllWithCriteria({ types: ["TEXT"] }).length;
      var insts = vs[j].findAllWithCriteria({ types: ["INSTANCE"] });
      for (var k = 0; k < insts.length && !unswapped; k++) {
        var refs = insts[k].componentPropertyReferences;
        if (refs && refs.mainComponent) continue;
        if (await iconSource(insts[k], cache)) unswapped = insts[k];
      }
    }
    if (texts && !hasText) items.push(item(o.name + " has text but no text property.", o.id));
    if (unswapped) items.push(item(o.name + ": icon \"" + unswapped.name + "\" isn't an instance swap property.", unswapped.id));
  }
  return result("cmp-text-icon-props", "Components", "Text and icon properties", items.length ? "fail" : "pass", items.length ? items.length + " suggestion(s)." : "Text and icon properties are set up.", cap(items));
}, { roles: ["components"] });

def("cmp-autolayout", "Components", "Auto layout", async function (ctx) {
  var d = await cmpData(ctx); if (!d) return noCmp("cmp-autolayout", "Auto layout");
  var items = [];
  var max = RULES.iconMaxSize;
  d.owners.forEach(function (o) {
    // icons and other small graphics don't need auto layout
    var vs = variantsOf(o).filter(function (v) { return v.layoutMode === "NONE" && !(v.width <= max && v.height <= max) && !/icon/i.test(o.name); });
    if (vs.length) items.push(item(o.name + " — " + vs.length + " variant(s) without auto layout", vs[0].id));
  });
  return result("cmp-autolayout", "Components", "Auto layout", items.length ? "fail" : "pass", items.length ? items.length + " component(s) without auto layout." : "All components use auto layout.", items);
}, { roles: ["components"] });

def("cmp-location", "Components", "Component location", async function (ctx) {
  var items = [];
  var list = ctx.scopePages.filter(function (e) { return ["components", "icons", "readme", "blueprint", "separator", "report", "cover", "archive"].indexOf(e.role) < 0; });
  for (var i = 0; i < list.length; i++) {
    await list[i].page.loadAsync();
    list[i].page.findAllWithCriteria({ types: ["COMPONENT_SET", "COMPONENT"] })
      .filter(function (c) { return !c.parent || c.parent.type !== "COMPONENT_SET"; })
      .forEach(function (c) { items.push(item("\"" + c.name + "\" is on " + norm(list[i].page.name) + ". Move it to Components.", c.id)); });
    await tick(); checkCancel();
  }
  return result("cmp-location", "Components", "Component location", items.length ? "fail" : "pass", items.length ? items.length + " component(s) outside the Components and Icons pages." : "Components live only on Components and Icons.", cap(items));
});

// ---------------------------------------------------------------- Mobile only
def("mob-device-frames", "Mobile only", "Device frames", async function (ctx) {
  var d = await rfdData(ctx); if (!d) return noRfd("mob-device-frames", "Device frames");
  var W = RULES.deviceWidths;
  var items = d.screens.filter(function (s) { return !W.some(function (w) { return Math.abs(s.node.width - w) < 1; }); })
    .map(function (s) { return item(s.node.name + " is " + Math.round(s.node.width) + "px wide.", s.node.id, "Use a device frame: " + W.join(", ") + "."); });
  return result("mob-device-frames", "Mobile only", "Device frames", items.length ? "fail" : "pass", items.length ? items.length + " screen(s) don't match a template device size." : "All screens use template device sizes.", cap(items));
}, { roles: ["readyForDev"], mobileOnly: true });

def("mob-web-leftovers", "Mobile only", "No web leftovers", async function (ctx) {
  var d = await rfdData(ctx), items = [];
  if (d) d.screens.forEach(function (s) { if (s.node.width >= RULES.webMinWidth) items.push(item(s.node.name + " is " + Math.round(s.node.width) + "px wide (web size).", s.node.id)); });
  var fp = ctx.role.foundations;
  if (fp) { await fp.loadAsync(); var bp = fp.findOne(function (n) { return n.type === "FRAME" && norm(n.name) === "breakpoint"; }); if (bp) items.push(item("Web \"Breakpoint\" frame on Foundations.", bp.id)); }
  return result("mob-web-leftovers", "Mobile only", "No web leftovers", items.length ? "fail" : "pass", items.length ? items.length + " web leftover(s)." : "No web-size frames.", cap(items));
}, { roles: ["readyForDev", "foundations"], mobileOnly: true });

// ===================================================================== RUNNER
function applicableChecks(ctx) {
  var list = CHECKS.filter(function (c) { return !c.mobileOnly || ctx.category === "mobile"; });
  if (ctx.scope !== "page") return list;
  var r = roleOf(ctx.currentPage);
  return list.filter(function (c) { return c.roles.indexOf("*") >= 0 || c.roles.indexOf(r) >= 0; });
}
async function runScan(category, scope) {
  STATE.running = true; STATE.cancelled = false; STATE.category = category; STATE.scope = scope; VAR_CACHE = {};
  var results = [];
  try {
    var ctx = await buildContext(category, scope);
    ctx.scopePages = scope === "page" ? ctx.pages.filter(function (e) { return e.page === ctx.currentPage; }) : ctx.pages;
    var list = applicableChecks(ctx);
    for (var i = 0; i < list.length; i++) {
      checkCancel();
      post({ type: "progress", done: i, total: list.length, label: list[i].title, section: list[i].section });
      await tick();
      try { results.push(await list[i].run(ctx)); }
      catch (e) {
        if (e && e.message === "CANCELLED") throw e;
        results.push(result(list[i].id, list[i].section, list[i].title, "skip", "Couldn't run this check: " + (e && e.message ? e.message : e), []));
      }
    }
    STATE.results = results; STATE.ctxMeta = { taskId: normalizeTaskId(ctx.fileParts[1]) || ctx.fileParts[1] || "—", fileName: ctx.fileName, category: ctx.cat.label, scope: scope };
    post({ type: "results", results: results, meta: STATE.ctxMeta, sections: SECTIONS });
  } catch (e) {
    if (e && e.message === "CANCELLED") post({ type: "cancelled" });
    else post({ type: "error", message: String(e && e.message ? e.message : e) });
  }
  STATE.running = false;
}
async function recheck(id) {
  var c = CHECKS.filter(function (x) { return x.id === id; })[0]; if (!c) return;
  VAR_CACHE = {};
  var ctx = await buildContext(STATE.category, STATE.scope);
  ctx.scopePages = STATE.scope === "page" ? ctx.pages.filter(function (e) { return e.page === ctx.currentPage; }) : ctx.pages;
  var r = await c.run(ctx);
  STATE.results = STATE.results.map(function (x) { return x.id === id ? r : x; });
  post({ type: "results", results: STATE.results, meta: STATE.ctxMeta, sections: SECTIONS, keepOpen: id });
}

// ---------------------------------------------------------------- fixes (only when clicked)
async function applyFix(fix) {
  var n = await figma.getNodeByIdAsync(fix.id);
  if (!n) return false;
  if (fix.action === "delete") n.remove();
  else if (fix.action === "rename") n.name = fix.value;
  else if (fix.action === "setProp" && n.type === "INSTANCE") { var o = {}; o[fix.key] = fix.value; n.setProperties(o); }
  else return false;
  return true;
}
async function runFix(checkId, index, all) {
  var r = STATE.results.filter(function (x) { return x.id === checkId; })[0]; if (!r) return;
  var fixes = all ? r.items.filter(function (x) { return x.fix; }).map(function (x) { return x.fix; }) : [r.items[index] && r.items[index].fix].filter(Boolean);
  var done = 0;
  for (var i = 0; i < fixes.length; i++) { try { if (await applyFix(fixes[i])) done++; } catch (e) { /* keep going */ } }
  figma.commitUndo();
  post({ type: "toast", text: done + " fix" + (done === 1 ? "" : "es") + " applied. Press ⌘Z to undo." });
  await recheck(checkId);
}

// ---------------------------------------------------------------- jump to node
async function jump(id) {
  var n = await figma.getNodeByIdAsync(id); if (!n) { post({ type: "toast", text: "That layer no longer exists." }); return; }
  if (n.type === "PAGE") { await figma.setCurrentPageAsync(n); return; }
  var pg = pageOf(n); if (pg && pg !== figma.currentPage) await figma.setCurrentPageAsync(pg);
  if (n.type !== "DOCUMENT") { figma.currentPage.selection = [n]; figma.viewport.scrollAndZoomIntoView([n]); }
}

// ---------------------------------------------------------------- report page
function plural(n, w) { return n + " " + w + (n === 1 ? "" : "s"); }
function stamp(d) {
  function p(n) { return n < 10 ? "0" + n : String(n); }
  var mon = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][d.getMonth()];
  return d.getDate() + " " + mon + " " + d.getFullYear() + ", " + p(d.getHours()) + ":" + p(d.getMinutes());
}
// Real Plugin API only: an auto-layout frame that hugs its content.
function autoLayout(dir, name, gap) {
  var f = figma.createFrame();
  f.name = name;
  f.layoutMode = dir;
  f.primaryAxisSizingMode = "AUTO";
  f.counterAxisSizingMode = "AUTO";
  f.itemSpacing = gap || 0;
  f.fills = [];
  f.clipsContent = false;
  return f;
}
async function loadFontSafe(f, fallback) { try { await figma.loadFontAsync(f); return f; } catch (e) { await figma.loadFontAsync(fallback); return fallback; } }
async function buildReport() {
  if (!STATE.results.length) return;
  // find a Page Guide card to copy the file's own look
  var guide = null;
  for (var i = 0; i < figma.root.children.length && !guide; i++) {
    var p = figma.root.children[i], r = roleOf(p);
    if (["readyForDev", "content", "feedback"].indexOf(r) < 0) continue;
    await p.loadAsync();
    guide = p.children.filter(function (c) { return c.name === RULES.pageGuideName && c.type === "FRAME"; })[0] || null;
  }
  var guideTexts = guide ? guide.findAllWithCriteria({ types: ["TEXT"] }) : [];
  var base = { family: "Inter", style: "Regular" }, bold = { family: "Inter", style: "Semi Bold" };
  if (guideTexts.length && guideTexts[0].fontName !== figma.mixed) {
    var fam = guideTexts[0].fontName.family;
    base = await loadFontSafe({ family: fam, style: "Regular" }, { family: "Inter", style: "Regular" });
    bold = await loadFontSafe({ family: fam, style: "SemiBold" }, { family: base.family, style: "Bold" }).catch(function () { return base; });
  } else { await figma.loadFontAsync(base); bold = await loadFontSafe(bold, base); }
  var ink = { r: 0.09, g: 0.09, b: 0.11 }, muted = { r: 0.42, g: 0.42, b: 0.47 }, purple = { r: 0.49, g: 0.27, b: 0.96 };
  var tagColor = { blocker: { r: 0.75, g: 0.15, b: 0.15 }, warning: { r: 0.66, g: 0.42, b: 0.02 }, note: purple, pass: { r: 0.1, g: 0.55, b: 0.3 } };

  function txt(s, size, font, color, width) {
    var t = figma.createText(); t.fontName = font; t.fontSize = size; t.characters = s; t.fills = [{ type: "SOLID", color: color }];
    if (width) { t.resize(width, t.height); t.textAutoResize = "HEIGHT"; }
    return t;
  }
  function card() {
    var c = autoLayout("VERTICAL", "Card", 8);
    c.paddingTop = c.paddingBottom = 20; c.paddingLeft = c.paddingRight = 24; c.cornerRadius = 16;
    c.fills = [{ type: "SOLID", color: { r: 1, g: 1, b: 1 } }];
    if (guide) {
      try { c.fills = guide.fills; c.strokes = guide.strokes; c.strokeWeight = guide.strokeWeight; c.cornerRadius = guide.cornerRadius; } catch (e) {}
      try { if (guide.effectStyleId) c.effectStyleId = guide.effectStyleId; else c.effects = guide.effects; } catch (e) {}
    } else c.effects = [{ type: "DROP_SHADOW", color: { r: 0, g: 0, b: 0, a: 0.06 }, offset: { x: 0, y: 4 }, radius: 16, spread: 0, visible: true, blendMode: "NORMAL" }];
    return c;
  }

  // replace old report page
  var old = figma.root.children.filter(function (p) { return roleOf(p) === "report"; });
  var page = figma.createPage(); page.name = RULES.reportPageName;
  await figma.setCurrentPageAsync(page);
  old.forEach(function (p) { try { p.remove(); } catch (e) {} });

  var W = 960;
  var root = autoLayout("VERTICAL", "DM Standard Report", 24);
  root.paddingTop = root.paddingBottom = root.paddingLeft = root.paddingRight = 48;
  root.fills = [{ type: "SOLID", color: { r: 0.97, g: 0.97, b: 0.98 } }];
  page.appendChild(root);
  root.counterAxisSizingMode = "FIXED"; root.resize(W + 96, root.height);

  var res = STATE.results, m = STATE.ctxMeta;
  var counted = res.filter(function (x) { return x.status === "pass" || x.status === "fail"; });
  var passed = counted.filter(function (x) { return x.status === "pass"; }).length;
  var blockers = res.filter(function (x) { return x.status === "fail" && x.level === "blocker"; });
  var warnings = res.filter(function (x) { return x.status === "fail" && x.level === "warning"; });
  var notes = res.filter(function (x) { return x.status === "note"; });
  var passes = res.filter(function (x) { return x.status === "pass"; });

  var head = card(); root.appendChild(head); head.layoutSizingHorizontal = "FILL";
  head.appendChild(txt("DM STANDARD CHECKER · REPORT", 12, bold, purple));
  head.appendChild(txt(blockers.length ? "Not ready for handoff" : "Ready for handoff", 28, bold, ink));
  head.appendChild(txt(passed + " of " + counted.length + " checks passed · " + plural(blockers.length, "blocker") + " · " + plural(warnings.length, "warning"), 16, base, ink));
  var now = new Date();
  var who = "Unknown";
  try { if (figma.currentUser) who = figma.currentUser.name; } catch (e) {}
  head.appendChild(txt(m.category + " · " + m.taskId + " · " + stamp(now) + " · Run by " + who + (m.scope === "page" ? " · This page only" : ""), 13, base, muted, W - 48));
  head.appendChild(txt("Delete this page before handoff.", 13, bold, tagColor.blocker));

  var groups = [["Blockers", blockers, "blocker"], ["Warnings", warnings, "warning"], ["Notes", notes, "note"], ["Passed", passes, "pass"]];
  for (var g = 0; g < groups.length; g++) {
    var list = groups[g][1]; if (!list.length) continue;
    root.appendChild(txt(groups[g][0] + " (" + list.length + ")", 20, bold, ink));
    for (var j = 0; j < list.length; j++) {
      var x = list[j], c = card(); root.appendChild(c); c.layoutSizingHorizontal = "FILL";
      c.appendChild(txt(x.section.toUpperCase() + " · " + groups[g][2].toUpperCase(), 11, bold, tagColor[groups[g][2]]));
      c.appendChild(txt(x.title, 17, bold, ink, W - 48));
      c.appendChild(txt(x.summary, 14, base, muted, W - 48));
      var shown = x.items.slice(0, 25);
      for (var k = 0; k < shown.length; k++) {
        var it = shown[k], line = "• " + it.label + (it.detail ? "  — " + it.detail : "");
        var t = txt(line, 13, base, ink, W - 48);
        if (it.nodeId) { try { t.setRangeHyperlink(2, 2 + it.label.length, { type: "NODE", value: it.nodeId }); t.setRangeFills(2, 2 + it.label.length, [{ type: "SOLID", color: purple }]); } catch (e) {} }
        c.appendChild(t);
      }
      if (x.items.length > 25) c.appendChild(txt("+ " + (x.items.length - 25) + " more in the plugin", 13, base, muted));
    }
    await tick();
  }
  figma.viewport.scrollAndZoomIntoView([root]);
  post({ type: "toast", text: "Report page created. Delete it before handoff." });
}

// ---------------------------------------------------------------- detect category from cover
async function detect() {
  var cover = null, coverPage = figma.root.children.filter(function (p) { return roleOf(p) === "cover"; })[0];
  if (coverPage) {
    await coverPage.loadAsync();
    var insts = coverPage.findAllWithCriteria({ types: ["INSTANCE"] });
    for (var i = 0; i < insts.length; i++) if (getProp(insts[i], RULES.coverProps.taskId)) { cover = insts[i]; break; }
  }
  var t = cover ? getProp(cover, RULES.coverProps.type) : null, detected = null;
  for (var k in RULES.categories) if (!RULES.categories[k].disabled && t && t.value === RULES.categories[k].coverType) detected = k;
  if (!detected) { var name = norm(figma.root.name); for (var k2 in RULES.categories) if (!RULES.categories[k2].disabled && name.indexOf(norm(RULES.categories[k2].fileSuffix)) >= 0) detected = k2; }
  post({ type: "init", detected: detected, coverType: t ? t.value : null, fileName: figma.root.name, page: figma.currentPage.name, version: RULES.version,
    categories: Object.keys(RULES.categories).map(function (k) { return { id: k, label: RULES.categories[k].label, disabled: !!RULES.categories[k].disabled }; }) });
}

// ---------------------------------------------------------------- messages
figma.showUI(__html__, { width: 400, height: 680, themeColors: true });
figma.ui.onmessage = async function (msg) {
  try {
    if (msg.type === "start" && !STATE.running && RULES.categories[msg.category] && !RULES.categories[msg.category].disabled) await runScan(msg.category, msg.scope);
    else if (msg.type === "cancel") STATE.cancelled = true;
    else if (msg.type === "jump") await jump(msg.id);
    else if (msg.type === "fix") await runFix(msg.checkId, msg.index, false);
    else if (msg.type === "fixAll") await runFix(msg.checkId, null, true);
    else if (msg.type === "recheck") await recheck(msg.checkId);
    else if (msg.type === "report") {
      try { await buildReport(); }
      catch (e) {
        var empties = figma.root.children.filter(function (p) { return roleOf(p) === "report" && p.children.length === 0; });
        if (empties.indexOf(figma.currentPage) >= 0) { var other = figma.root.children.filter(function (p) { return empties.indexOf(p) < 0; })[0]; if (other) await figma.setCurrentPageAsync(other); }
        empties.forEach(function (p) { try { p.remove(); } catch (x) {} });
        throw e;
      }
    }
    else if (msg.type === "close") figma.closePlugin();
  } catch (e) { post({ type: "error", message: String(e && e.message ? e.message : e) }); }
};
detect();
