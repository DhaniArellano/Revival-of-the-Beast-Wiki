"use strict";

const get = id => document.getElementById("wiki-" + id);
const wiki = document.getElementById("wiki");
const category = get("category");
const query = get("query");
const classFilter = get("class");
const starsFilter = get("stars");
const statusText = get("status");
const results = get("results");
const previous = get("prev");
const next = get("next");
const detail = get("detail");
const detailTitle = get("detail-title");
const detailIcon = get("detail-icon");
const detailRole = get("detail-role");
const detailFacts = get("detail-facts");
const detailBack = get("detail-back");
const detailVariant = get("detail-variant");
const detailBody = get("detail-body");
const lang = document.documentElement.lang === "en" ? "en" : "es";
const abilitySlots = [
    ["basicAbilityPast", "Primary", "Past"],
    ["basicAbilityPresent", "Primary", "Present"],
    ["basicAbilityFuture", "Primary", "Future"],
    ["energyAbilityPast", "Secondary", "Past"],
    ["energyAbilityPresent", "Secondary", "Present"],
    ["energyAbilityFuture", "Secondary", "Future"],
    ["specialAbility_1", "Special"],
    ["passiveEffect", "Passive"],
];
const itemTypes = new Set(["talisman", "soul", "fragment", "rune", "echo", "key", "currency"]);
const itemLabels = lang === "en" ? {
    Eddie: "Eddie", Ally: "Ally", Character: "Character", Talisman: "Talisman", Rune: "Rune",
    Soul: "Soul", Costume: "Costume", Currency: "Currency", Generators: "Generator", Echo: "Shard",
    Key: "Key", Modifier: "Modifier", Expansions: "Slot expansion", "Flag Item": "Internal flag",
    "Starter Pack Flag Item": "Starter pack flag", Fragment: "Fragment", Upgrade: "Upgrade",
    "Drip Pack": "Reward pack", "Key Ingredient": "Key ingredient",
} : {
    Eddie: "Eddie", Ally: "Aliado", Character: "Personaje", Talisman: "Talismán", Rune: "Runa",
    Soul: "Alma", Costume: "Disfraz", Currency: "Moneda", Generators: "Generador", Echo: "Esquirla",
    Key: "Llave", Modifier: "Modificador", Expansions: "Ampliación de espacios", "Flag Item": "Indicador interno",
    "Starter Pack Flag Item": "Indicador de paquete inicial", Fragment: "Fragmento", Upgrade: "Mejora",
    "Drip Pack": "Paquete de recompensas", "Key Ingredient": "Ingrediente de llave",
};
const labels = lang === "en" ? {
    Primary: "Basic", Secondary: "Power", Special: "Fury", Passive: "Passive", Past: "Past", Present: "Present", Future: "Future",
    warrior: "Warrior", sentinel: "Sentinel", Mage: "Magus", Assassin: "Assassin", Gunner: "Gunner", Cosmic: "Cosmic",
    Easy: "Normal", Medium: "Hard", Hard: "Madness", Insanity: "Insanity",
    itemType: "Item type", stackable: "Stackable", hidden: "Hidden", maxQuantity: "Maximum stack", yes: "Yes", no: "No", None: "None",
    all: "All", loading: "Loading…", unavailable: "This category is unavailable. Try reloading the page.",
    noResults: "No results.", results: "results", page: "Page", of: "of", unnamed: "Name unavailable",
    noDescription: "Original description unavailable.", abilities: "Abilities", usedBy: "Characters with this ability",
    noUsers: "No other characters in the catalogue use this ability.", set: "Set effect", piece: "piece required", pieces: "pieces required",
    sources: "Where to find it", noSources: "No source was identified for this item.",
    Positive: "Beneficial effect", Negative: "Negative effect", PositiveNonTransferable: "Non-transferable beneficial effect",
    NegativeNonTransferable: "Non-transferable negative effect", effectType: "Effect type", abilityType: "Ability type",
    appliedEffects: "Effects it can apply", causingAbilities: "Abilities and passives that can apply it",
    causingCharacters: "Characters that can apply it", causingTalismans: "Talisman sets that can apply it",
    noEffectSource: "No source was identified in the game data.", throughEffect: "Through another effect",
    upgrades: "Skill upgrades", noUpgrade: "No upgrade listed at this level.", starsLevel: "Evolution tier",
    summons: "Where to summon", noSummons: "No soul in this ruleset summons this character.",
    summonNote: "Base chance per opening. Active server events or overrides may change it.",
    rewards: "Victory rewards", rewardsNote: "Base rewards. Gold and XP can vary with enemies defeated. Probabilities are per loot branch.",
    gold: "Gold", sands: "Sands of Time", ironite: "Ironite", playerXP: "Player XP", characterXP: "Character XP",
    cost: "Entry cost", bonus: "Repeat wins can award common runes to make up a short loot roll.",
    noRewards: "Rewards are unavailable for this quest.", abilitySets: "Talisman sets that grant this ability",
    soulPool: "Characters in this soul", emptySoulPool: "The current rules do not award characters from this soul.",
    soulPoolNote: "Chance per soul, including any summon event currently active.",
    baseSoulPoolNote: "Base chances per opening from the published catalog.",
    emptyBaseSoulPool: "The published catalog lists no characters for this soul.",
    sourceMissing: "No character or talisman in this catalogue references this exact ability.",
    firstClear: "First clear", repeat: "Repeatable", repeatOnly: "After the first clear",
    clientSource: "Listed in the game", otherTier: "Same talisman, other tiers",
    more: "Show all", class: "Class or affinity", difficulty: "Difficulty", quest: "Quest", story: "Story", location: "Location",
    stars: "Stars", level: "Level", hp: "HP", atk: "ATK", def: "DEF", ap: "MAGIC", mr: "MR", sp: "SPECIAL",
} : {
    Primary: "Básica", Secondary: "Energía", Special: "Furia", Passive: "Pasivo", Past: "Pasado", Present: "Presente", Future: "Futuro",
    warrior: "Guerrero", sentinel: "Centinela", Mage: "Mago", Assassin: "Asesino", Gunner: "Artillero", Cosmic: "Cósmico",
    Easy: "Normal", Medium: "Difícil", Hard: "Locura", Insanity: "Demencial",
    itemType: "Tipo de objeto", stackable: "Apilable", hidden: "Oculto", maxQuantity: "Cantidad máxima", yes: "Sí", no: "No", None: "Ninguna",
    all: "Todas", loading: "Cargando…", unavailable: "Esta categoría no está disponible. Intenta recargar la página.",
    noResults: "Sin resultados.", results: "resultados", page: "Página", of: "de", unnamed: "Nombre no disponible",
    noDescription: "Descripción original no disponible.", abilities: "Habilidades", usedBy: "Personajes con esta habilidad",
    noUsers: "No hay otros personajes del catálogo que usen esta habilidad.", set: "Efecto de conjunto", piece: "pieza necesaria", pieces: "piezas necesarias",
    sources: "Dónde conseguirlo", noSources: "No se encontró una fuente para este objeto.",
    Positive: "Efecto beneficioso", Negative: "Efecto negativo", PositiveNonTransferable: "Efecto beneficioso no transferible",
    NegativeNonTransferable: "Efecto negativo no transferible", effectType: "Tipo de efecto", abilityType: "Tipo de habilidad",
    appliedEffects: "Efectos que puede aplicar", causingAbilities: "Habilidades y pasivas que pueden aplicarlo",
    causingCharacters: "Personajes que pueden aplicarlo", causingTalismans: "Conjuntos de talismanes que pueden aplicarlo",
    noEffectSource: "No se identificó una fuente en los datos del juego.", throughEffect: "Mediante otro efecto",
    upgrades: "Mejoras de habilidad", noUpgrade: "Este nivel no tiene una mejora indicada.", starsLevel: "Grado de evolución",
    summons: "Almas para invocarlo", noSummons: "Ningún alma de esta tabla invoca a este personaje.",
    summonNote: "Probabilidad base por apertura. Los eventos y ajustes del servidor pueden cambiarla.",
    rewards: "Recompensas por victoria", rewardsNote: "Recompensas base. El oro y la XP pueden variar según los enemigos derrotados. Cada probabilidad corresponde a una rama del botín.",
    gold: "Oro", sands: "Arenas del tiempo", ironite: "Ironita", playerXP: "XP de jugador", characterXP: "XP de personaje",
    cost: "Coste de entrada", bonus: "Las victorias repetidas pueden dar runas comunes si salen pocos objetos.",
    noRewards: "No hay recompensas disponibles para esta misión.", abilitySets: "Conjuntos que conceden esta habilidad",
    soulPool: "Personajes de esta alma", emptySoulPool: "Con las reglas vigentes, esta alma no entrega personajes.",
    soulPoolNote: "Probabilidad por alma con los eventos de invocación vigentes incluidos.",
    baseSoulPoolNote: "Probabilidades base por apertura según el catálogo publicado.",
    emptyBaseSoulPool: "El catálogo publicado no lista personajes para esta alma.",
    sourceMissing: "Ningún personaje o talismán del catálogo referencia esta definición exacta.",
    firstClear: "Primera victoria", repeat: "Repetible", repeatOnly: "Después de la primera victoria",
    clientSource: "Indicado por el juego", otherTier: "El mismo talismán en otros niveles",
    more: "Ver todos", class: "Clase o afinidad", difficulty: "Dificultad", quest: "Misión", story: "Historia", location: "Ubicación",
    stars: "Estrellas", level: "Nivel", hp: "PV", atk: "ATQ", def: "DEF", ap: "MAGIA", mr: "RM", sp: "ESPECIAL",
};
const cache = new Map();
const catalogues = new Map();
const pageSize = 36;
let page = 0, loadVersion = 0, detailVersion = 0, renderVersion = 0;
const searchCache = new WeakMap();
let current = {rows: [], texts: {}};
let trail = [];

function parseCSV(text) {
    const rows = [];
    text = text.replace(/^\uFEFF/, "");
    const delimiter = text.split("\n", 1)[0].includes(";") ? ";" : ",";
    let row = [], value = "", quoted = false;
    for (let index = 0; index < text.length; index++) {
        const char = text[index];
        if (char === '"' && quoted && text[index + 1] === '"') {
            value += '"';
            index++;
        } else if (char === '"' && (quoted || value === "")) {
            quoted = !quoted;
        } else if (quoted || (char !== delimiter && char !== "\n" && char !== "\r")) {
            value += char;
        } else {
            row.push(value);
            value = "";
            if (char !== delimiter) {
                if (char === "\r" && text[index + 1] === "\n") index++;
                if (row.some(Boolean)) rows.push(row);
                row = [];
            }
        }
    }
    if (row.length || value) rows.push([...row, value]);
    const columns = rows.shift() || [];
    return rows.map(fields => Object.fromEntries(columns.map((column, index) => [column, fields[index] || ""])));
}

function resource(folder, file) {
    const revision = /^(Abilities|Wiki-(character|summons.*))\.json$/.test(file) ? "?v=2" : "";
    const resourcePath = "/" + folder + "/" + encodeURIComponent(file) + revision;
    const path = wiki.dataset.assetRoot + resourcePath;
    const local = wiki.dataset.localRoot + resourcePath;
    async function fetchResource(url) {
        const response = await fetch(url);
        if (!response.ok) throw new Error(url);
        return folder === "catalogue" ? response.json() : response.text();
    }
    if (!cache.has(path)) {
        const data = fetchResource(path);
        cache.set(path, (local === path ? data : data.catch(() => fetchResource(local)))
            .catch(error => { cache.delete(path); throw error; }));
    }
    return cache.get(path);
}

function indexFor(type) {
    return resource("catalogue", "Wiki-" + type + ".json");
}

function abilities() {
    return resource("catalogue", category.querySelector('option[value="ability"]').dataset.file);
}

function catalogue(type) {
    if (!catalogues.has(type)) {
        catalogues.set(type, loadCatalogue(type).catch(error => { catalogues.delete(type); throw error; }));
    }
    return catalogues.get(type);
}

async function loadCatalogue(type) {
    if (type === "ability") return {rows: Object.values(await abilities())};
    if (type === "item") {
        const data = await indexFor(type);
        return {...data, groups: data.rows.map(row => [row]), rowsById: new Map(data.rows.map(row => [row.id, row]))};
    }
    if (type === "location" || type === "effect") return indexFor(type);
    const file = category.querySelector(`option[value="${type}"]`).dataset.file;
    const [csv, index] = await Promise.all([
        resource("csv", file),
        type === "character" || itemTypes.has(type) ? indexFor(type) : {},
    ]);
    const rows = parseCSV(csv);
    const groups = variantGroups(type, rows, index);
    const groupForId = new Map(groups.flatMap(group => group.map(row => [row.id, group])));
    return {...index, rows, groups, groupForId};
}

function variantGroups(type, rows, index) {
    const groups = [];
    const key = entry => {
        if (type === "character" && entry.baseCharacterId && !["0", "-1"].includes(entry.baseCharacterId)) {
            return [entry.baseCharacterId, entry.agentType, entry.classType].join(":");
        }
        if (type === "talisman" && index.variants?.[entry.id]) return index.variants[entry.id];
        if (type === "rune" && entry.locName) {
            return [entry.locName.replace(/_(I|II|III|IV|V|VI)_name$/i, ""), entry.affinity, entry.isEvolutionMaterial].join(":");
        }
        return entry.id;
    };
    for (const row of rows) {
        const last = groups.at(-1)?.at(-1);
        if (last && Number(last.id) + 1 === Number(row.id) && key(last) === key(row)
                && Number(last.starLevel) < Number(row.starLevel)) {
            groups.at(-1).push(row);
        } else {
            groups.push([row]);
        }
    }
    if (type !== "character" || !index.evolutions) return groups;
    const byId = new Map(groups.flatMap(group => group.map(row => [row.id, group])));
    for (const [before, after] of Object.entries(index.evolutions)) {
        const lower = byId.get(before);
        const upper = byId.get(String(after));
        if (!lower?.length || !upper?.length || lower === upper || key(lower[0]) !== key(upper[0])
                || Number(lower.at(-1).starLevel) >= Number(upper[0].starLevel)) continue;
        for (const row of upper) byId.set(row.id, lower);
        lower.push(...upper);
        upper.length = 0;
    }
    return groups.filter(group => group.length);
}

function defaultVariant(group, type, index) {
    if (type === "character") {
        const priority = row => index.obtainable?.[row.id] || (index.summonCounts?.[row.id] ? 1 : 3);
        return group.reduce((best, row) => priority(row) < priority(best) ? row : best);
    }
    return group.find(row => row.starLevel === "1") || group[0];
}

function rangeControl(title, min, max, initial, format, update) {
    const label = element("label", "", "wiki-range");
    const value = element("span");
    const input = element("input");
    input.type = "range";
    input.min = min;
    input.max = max;
    input.value = initial;
    const refresh = () => {
        const step = Number(input.value);
        value.textContent = title + " · " + format(step);
        input.setAttribute("aria-valuetext", format(step));
        update(step);
    };
    input.addEventListener("input", refresh);
    label.append(value, input);
    refresh();
    return label;
}

function element(tag, text, style) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (style) node.className = style;
    return node;
}

function gameText(value = "") {
    return value.replace(/\\r\\n|\\n|\\r/g, "\n")
        .replace(/\[(?:[0-9a-f]{6}(?:[0-9a-f]{2})?|-|\/?(?:b|i|u|s|sub|sup|c))\]/gi, "");
}

function localized(entry) {
    const locale = entry?.[lang] ? lang : entry?.en ? "en" : entry?.es ? "es" : lang;
    return {text: gameText(entry?.[locale]), locale};
}

function textFor(index, key) {
    return localized(index?.texts?.[key]).text;
}

function nameFor(row, type, index) {
    if (type === "item") return {text: gameText(lang === "es" && row.nameEs ? row.nameEs : row.name), locale: lang === "es" && row.nameEs ? "es" : "en"};
    const name = localized(type === "ability" ? row.name
        : {...index.texts?.[row.locName], ...index.names?.[row.id]});
    if (name.text) return name;
    return {text: row.name && typeof row.name === "string" ? row.name : labels.unnamed, locale: lang};
}

function norm(value) {
    return String(value || "").normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

function affinity(row) {
    return row.classType || row.affinityType || row.affinity || row.difficulty || row.kind || "";
}

function label(value) {
    return labels[value] || labels[String(value).toLowerCase()] || value;
}

function piecesRequired(value) {
    const count = Number(value);
    return count > 0 ? count + " " + (count === 1 ? labels.piece : labels.pieces) : "";
}

function iconFor(row, type, index, klass) {
    if (type === "ability") {
        const variants = row.iconsByClass || {};
        const gameClass = {warrior: "Fighter", sentinel: "Tank"}[klass] || klass;
        return [variants[gameClass] || row.icon || Object.values(variants)[0], "ability-icons"];
    }
    if (type === "effect") return [row.icon, row.iconFolder || "effect-icons"];
    const override = index.portraits?.[row.id];
    return [override?.spriteName ?? (row.spriteName || row.icon), override?.folder || row.iconFolder || "icons"];
}

function image([icon, folder], size) {
    if (!icon || /[\/\\]/.test(icon)) return null;
    const img = new Image(size, size);
    img.alt = "";
    img.loading = "lazy";
    const path = wiki.dataset.assetRoot + "/" + folder + "/" + encodeURIComponent(icon.replace(/\.png$/i, "") + ".png");
    const initial = folder === "ability-icons" ? path + "?v=2" : path;
    img.addEventListener("error", () => {
        if (folder === "ability-icons" && img.getAttribute("src") === initial) {
            img.src = path;
        } else {
            img.remove();
        }
    });
    img.src = initial;
    return img;
}

function metadata(row, type, index, period) {
    if (type === "ability") return [row.id, labels[row.kind], labels[period], row.cost && row.cost + " " + labels.Secondary.toLowerCase()];
    if (type === "location") return [textFor(index, row.world), label(row.difficulty), (row.story ? labels.story : labels.quest) + " " + row.id];
    if (type === "effect") return [row.id, labels[row.kind]];
    if (type === "item") return [row.id, (row.tags || []).map(tag => itemLabels[tag] || tag).join(" / "), label(affinity(row)), row.starLevel && row.starLevel + " ★"];
    return [row.id, label(affinity(row)), row.starLevel && row.starLevel + " ★"];
}

function card(row, type, index, {character, period, note, activate} = {}) {
    const button = element("button", "", "wiki-card");
    button.type = "button";
    const icon = image(iconFor(row, type, index, character?.classType), 48);
    if (icon) button.append(icon);
    const wrapper = element("span");
    const name = nameFor(row, type, index);
    const title = element("span", name.text);
    title.lang = name.locale;
    const meta = element("small", [...metadata(row, type, index, period), note].filter(Boolean).join(" · "));
    wrapper.append(title, meta);
    button.append(wrapper);
    button.addEventListener("click", activate || (() => type === "item" ? openCatalogueItem(row, index) : openDetails(row, type, index, {character, period})));
    return button;
}

function section(heading) {
    const block = element("section", "", "wiki-detail-section");
    if (heading) block.append(element("h3", heading));
    detailBody.append(block);
    return block;
}

function description(block, value, required = false) {
    if (!value.text && !required) return;
    const body = element("p", value.text || labels.noDescription, "wiki-ability-description");
    body.lang = value.text ? value.locale : lang;
    block.append(body);
}

function showCards(block, entries, build = entry => entry) {
    const grid = element("div", "", "wiki-grid");
    grid.append(...entries.slice(0, 12).map(build));
    block.append(grid);
    if (entries.length > 12) {
        const more = element("button", labels.more);
        more.type = "button";
        more.addEventListener("click", () => {
            grid.append(...entries.slice(12).map(build));
            more.remove();
        });
        block.append(more);
    }
}

function facts(row, type, index, context) {
    const entries = [["ID", row.id]];
    if (row.ids?.length > 1) entries.push(["IDs", row.ids.filter(id => id !== row.id).join(", ")]);
    if (type === "location") {
        entries.push([labels.difficulty, label(row.difficulty)], [labels.location, textFor(index, row.location)]);
    } else if (type === "ability") {
        entries.push([labels.abilityType, label(row.kind)], [labels.Secondary, row.cost], [labels.class, label(context.character?.classType || "")]);
    } else if (type === "effect") {
        entries.push([labels.effectType, label(row.kind)]);
    } else {
        entries.push([labels.class, label(affinity(row))], [labels.stars, row.starLevel], [labels.level, row.level]);
    }
    if (type === "item") {
        entries.push([labels.itemType, (row.tags || []).map(tag => itemLabels[tag] || tag).join(", ")]);
        if (typeof row.stackable === "boolean") entries.push([labels.stackable, row.stackable ? labels.yes : labels.no]);
        if (row.hidden) entries.push([labels.hidden, labels.yes]);
        if (row.stackable && row.maxQuantity != null) entries.push([labels.maxQuantity, row.maxQuantity]);
    }
    if (type === "variable" || type === "arena") {
        entries.push(...Object.entries(row).filter(([key]) => !["id", "name"].includes(key)));
    }
    const list = element("dl", "", "wiki-detail-fields");
    for (const [key, value] of entries) {
        if (value !== "" && value != null) list.append(element("dt", key), element("dd", String(value)));
    }
    detailFacts.replaceChildren(list);
}

function showStats(row, index) {
    const stats = element("dl", "", "wiki-detail-fields");
    const curve = index.growth?.[row.growthCurve];
    const baseLevel = Math.max(1, Number(row.level) || 1);
    const update = level => {
        const step = curve?.[level - 1] ?? 0;
        stats.replaceChildren(...["hp", "atk", "def", "ap", "mr", "sp"].flatMap(key => {
            if (!row[key]) return [];
            const value = Number(row[key]) + (Number(row[key + "Growth"]) || 0) * step;
            return [element("dt", labels[key]), element("dd", value.toLocaleString(lang))];
        }));
    };
    if (curve?.length > baseLevel) {
        detailBody.append(rangeControl(labels.level, baseLevel, curve.length, baseLevel, String, update));
    } else {
        update(baseLevel);
    }
    detailBody.append(stats);
}

async function fillSection(title, populate) {
    const version = detailVersion;
    const block = section(title);
    const loading = element("p", labels.loading, "muted");
    block.append(loading);
    try {
        await populate(block, () => version === detailVersion && detail.open);
        loading.remove();
    } catch {
        if (version === detailVersion) loading.textContent = labels.unavailable;
    }
}

function showCharacterAbilities(row) {
    const slots = abilitySlots.filter(([key]) => Number(row[key]) > 0);
    if (!slots.length) return;
    fillSection(labels.abilities, async (block, active) => {
        const data = await abilities();
        if (!active()) return;
        const unique = new Map();
        for (const [key, kind, period] of slots) {
            const id = row[key];
            if (!unique.has(id)) unique.set(id, {id, kind, periods: []});
            if (period) unique.get(id).periods.push(period);
        }
        showCards(block, [...unique.values()], ({id, kind, periods}) =>
            card({name: {}, description: {}, ...data[id], id, kind}, "ability", {},
                 {character: row, period: periods[0], note: periods.slice(1).map(label).join(" · ")}));
    });
}

function showAbilityUsers(row, character) {
    fillSection(labels.usedBy, async (block, active) => {
        const index = await indexFor("character");
        if (!active()) return;
        const related = (index.users[row.id] || []).filter(entry =>
            !character || entry.baseCharacterId !== character.baseCharacterId
            || entry.agentType !== character.agentType || entry.classType !== character.classType);
        const sets = row.talismanSets || [];
        if (related.length) showCards(block, related, entry => relatedCard(block, entry, "character", index));
        if (sets.length) {
            block.append(element("h4", labels.abilitySets));
            const items = await catalogue("talisman");
            if (!active()) return;
            const ids = new Set(sets);
            const entries = items.rows.filter(item => ids.has(item.setEffectId) && item.muted !== "True");
            const unique = new Map(entries.map(entry => [entry.locName + ":" + entry.setEffectId, entry]));
            showCards(block, [...unique.values()], entry => relatedCard(block, entry, "talisman", items));
        }
        if (!related.length && !sets.length) block.append(element("p",
            index.users[row.id]?.length ? labels.noUsers : labels.sourceMissing, "muted"));
    });
}

function showAbilityUpgrades(row) {
    if (!(row.maxLevel > 1)) return;
    const block = section(labels.upgrades);
    const content = element("ul");
    const range = rangeControl(labels.level, 1, row.maxLevel, 1, String, level => {
        const values = Object.values(row.upgrades || {}).flatMap(upgrade => {
            const value = upgrade.values[level - 1];
            const text = localized(upgrade.label).text;
            return value && text ? [text.replaceAll("${value}", value)] : [];
        });
        const cost = row.levelCosts?.[level - 1];
        if (Number.isFinite(cost)) values.push(cost + " " + labels.Secondary.toLowerCase());
        content.replaceChildren(...(values.length ? values : [labels.noUpgrade]).map(value => element("li", value)));
    });
    block.append(range, content);
}

function showSummons(row, characterIndex) {
    fillSection(labels.summons, async (block, active) => {
        const index = await indexFor("summons");
        const candidates = characterIndex.groupForId?.get(row.id) || [row];
        const prefixes = [...new Set(candidates.map(entry => entry.id.slice(0, 5)))];
        const shards = new Map(await Promise.all(prefixes.filter(prefix => index.shards.includes(prefix))
            .map(async prefix => [prefix, await indexFor("summons-" + prefix)])));
        const entries = candidates.flatMap(entry => {
            const shard = shards.get(entry.id.slice(0, 5));
            return (shard?.[entry.id] || []).map(([id, odds]) => [id, odds, entry]);
        }).sort((a, b) => Number(b[2].id === row.id) - Number(a[2].id === row.id) || b[1] - a[1]);
        if (!active()) return;
        if (!entries.length) {
            block.append(element("p", labels.noSummons, "muted"));
            return;
        }
        block.append(element("p", labels.summonNote + " (" + index.version + ")", "muted"));
        const percent = new Intl.NumberFormat(lang, {maximumSignificantDigits: 5});
        showCards(block, entries, ([id, chance, variant]) => relatedCard(block, index.souls[id] || {id}, "soul", index,
            percent.format(chance) + " % · " + variant.starLevel + " ★ · ID " + variant.id));
    });
}

function showSoulPool(row) {
    fillSection(labels.soulPool, async (block, active) => {
        const published = wiki.dataset.soulPool === "published";
        let characters;
        if (published) {
            const pools = await resource("catalogue", "Wiki-soul-pools.json");
            characters = pools[row.id] || [];
        } else {
            const response = await fetch("/wiki/almas/" + encodeURIComponent(row.id) + "/probabilidades");
            if (!response.ok) throw new Error(response.status);
            ({characters} = await response.json());
        }
        if (!active()) return;
        if (!characters.length) {
            block.append(element("p", published ? labels.emptyBaseSoulPool : labels.emptySoulPool, "muted"));
            return;
        }
        const index = await catalogue("character");
        if (!active()) return;
        const byId = new Map(index.rows.map(character => [String(character.id), character]));
        const percent = new Intl.NumberFormat(lang, {maximumSignificantDigits: 5});
        block.append(element("p", published ? labels.baseSoulPoolNote : labels.soulPoolNote, "muted"));
        showCards(block, characters, ([id, chance]) => {
            const character = byId.get(String(id));
            const label = percent.format(chance) + " %";
            return character ? card(character, "character", index, {note: label})
                : element("p", "ID " + id + " · " + label, "muted");
        });
    });
}

function showQuestRewards(row) {
    fillSection(labels.rewards, async (block, active) => {
        const data = await indexFor("quest-rewards");
        if (!active()) return;
        const reward = data.quests[row.story ? "story-" + row.id : row.id];
        if (!reward) {
            block.append(element("p", labels.noRewards, "muted"));
            return;
        }
        block.append(element("p", labels.rewardsNote, "muted"));
        const list = element("ul");
        for (const [label, value] of [[labels.cost, reward.cost], [labels.playerXP, reward.xp], [labels.characterXP, reward.xp]]) {
            if (value !== undefined) list.append(element("li", label + " · " + value.toLocaleString(lang)));
        }
        if (reward.minimum) list.append(element("li", labels.bonus));
        if (list.children.length) block.append(list);
        const currencyNames = {3000: labels.sands, 3002: labels.gold, 3003: labels.ironite};
        for (const [mode, title] of [["first", labels.firstClear], ["repeat", labels.repeat]]) {
            if (!reward[mode]?.length) continue;
            const group = element("details");
            group.open = mode === "repeat" || !reward.repeat;
            group.append(element("summary", title));
            const rows = element("ul");
            for (const [id, lo, hi, chance] of reward[mode]) {
                const entry = data.items[id];
                const name = currencyNames[id] || (entry && nameFor(entry, "reward", data).text) || "ID " + id;
                const amount = lo === hi ? lo.toLocaleString(lang) : lo.toLocaleString(lang) + "–" + hi.toLocaleString(lang);
                const probability = chance < 100 ? " · " + new Intl.NumberFormat(lang, {maximumSignificantDigits: 4}).format(chance) + " %" : "";
                rows.append(element("li", name + " × " + amount + probability));
            }
            group.append(rows);
            block.append(group);
        }
    });
}

function relatedCard(block, entry, type, index, note) {
    return card(entry, type, index, {
        note,
        activate: async () => {
            const version = detailVersion;
            try {
                const data = await catalogue(type);
                if (version === detailVersion && detail.open) {
                    openDetails(data.rows.find(row => row.id === entry.id) || entry, type, data);
                }
            } catch {
                if (version === detailVersion) block.append(element("p", labels.unavailable, "muted"));
            }
        },
    });
}

function showAppliedEffects(sourceType, id) {
    if (!id) return;
    fillSection(labels.appliedEffects, async (block, active) => {
        const index = await indexFor("effect");
        if (!active()) return;
        const rows = index.rows.filter(row => Object.hasOwn(index.sources[row.id]?.[sourceType] || {}, id));
        if (!rows.length) {
            block.remove();
            return;
        }
        showCards(block, rows, row => card(row, "effect", index, {
            note: index.sources[row.id][sourceType][id] ? labels.throughEffect : "",
        }));
    });
}

function showEffectSources(row, index) {
    const source = index.sources[row.id] || {};
    const abilityLinks = Object.entries(source.abilities || {}).sort((a, b) => a[1] - b[1]);
    const setLinks = Object.entries(source.sets || {}).filter(([id]) => index.sets[id]?.items.length).sort((a, b) => a[1] - b[1]);
    if (!abilityLinks.length && !setLinks.length) {
        detailBody.append(element("p", labels.noEffectSource, "muted"));
        return;
    }
    if (abilityLinks.length) {
        fillSection(labels.causingAbilities, async (block, active) => {
            const catalogue = await abilities();
            if (!active()) return;
            showCards(block, abilityLinks, ([id, steps]) => card(catalogue[id], "ability", {}, {
                note: steps ? labels.throughEffect : "",
            }));
        });
        fillSection(labels.causingCharacters, async (block, active) => {
            const characters = await indexFor("character");
            if (!active()) return;
            const entries = new Map();
            for (const [id] of abilityLinks) {
                for (const entry of characters.users[id] || []) {
                    entries.set((entry.locName || entry.name) + ":" + entry.classType, entry);
                }
            }
            if (entries.size) showCards(block, [...entries.values()], entry => relatedCard(block, entry, "character", characters));
            else block.remove();
        });
    }
    if (setLinks.length) {
        const block = section(labels.causingTalismans);
        const entries = setLinks.flatMap(([id, steps]) => index.sets[id].items.map(item => ({item, steps, count: index.sets[id].setNumber})));
        showCards(block, entries, ({item, steps, count}) => relatedCard(block, item, "talisman", index,
            [piecesRequired(count), steps && labels.throughEffect].filter(Boolean).join(" · ")));
    }
}

function showSources(row, index) {
    fillSection(labels.sources, async (block, active) => {
        const sources = await indexFor("sources");
        const exact = sources.quests[row.id];
        const family = index.variants?.[row.id];
        const other = family && sources.variants?.[family];
        const questLinks = exact || other;
        const locations = questLinks ? await indexFor("location") : null;
        if (!active()) return;
        const hints = (index.hints?.[row.id] || []).map(key => textFor(index, key));
        hints.push(...(sources.worlds[row.id] || []).map(key => textFor(sources, key)));
        const unique = [...new Set(hints.filter(Boolean))];
        if (unique.length) block.append(element("p", labels.clientSource + " · " + unique.join(" · ")));
        const drop = index.texts?.[row.locDescriptionDrop];
        if (drop) description(block, localized(drop));
        if (questLinks) {
            if (!exact) block.append(element("p", labels.otherTier, "muted"));
            const key = quest => quest.story ? "story-" + quest.id : quest.id;
            const cards = locations.rows.filter(quest => questLinks[key(quest)]).map(quest => {
                const timing = questLinks[key(quest)];
                return card(quest, "location", locations, {
                    note: timing === 2 ? labels.firstClear : timing === 1 ? labels.repeatOnly : labels.repeat,
                });
            });
            showCards(block, cards);
        } else if (!unique.length && !drop) {
            block.append(element("p", labels.noSources, "muted"));
        }
    });
}

async function openCatalogueItem(row, index) {
    openDetails(row, "item", index);
    const entry = trail.at(-1);
    const version = detailVersion;
    if (!row.target || !category.querySelector(`option[value="${row.target}"]`)) return;
    try {
        const data = await catalogue(row.target);
        if (version !== detailVersion || trail.at(-1) !== entry || !detail.open) return;
        const rich = data.rows.find(candidate => candidate.id === row.id);
        if (rich) {
            Object.assign(entry, {row: rich, type: row.target, index: data});
            renderDetails();
        }
    } catch {
        // The generic definition is still usable if its richer category is unavailable.
    }
}

function openDetails(row, type, index, context = {}) {
    trail.push({row, type, index, context});
    if (!detail.open) detail.showModal();
    renderDetails();
}

function renderDetails(keepVariant = false) {
    const entry = trail.at(-1);
    const {row, type, index, context} = entry;
    detailVersion++;
    detailBack.hidden = trail.length < 2;
    const title = nameFor(row, type, index);
    detailTitle.textContent = title.text;
    detailTitle.lang = title.locale;
    detailIcon.replaceChildren();
    detailBody.replaceChildren();
    detailRole.hidden = true;
    detailRole.textContent = "";
    if (type === "character") {
        const unknown = row.locDescription === "???_story_name" || row.baseCharacterId === "30001220";
        const role = localized(unknown ? null : index.texts?.[row.locDescription]);
        if (role.text) {
            detailRole.textContent = role.text;
            detailRole.lang = role.locale;
            detailRole.hidden = false;
        }
    }
    facts(row, type, index, context);
    if (!keepVariant) {
        detailVariant.replaceChildren();
        const group = index.groupForId?.get(row.id);
        if (group?.length > 1) {
            const slider = rangeControl(labels.starsLevel, 0, group.length - 1, group.indexOf(row),
                step => group[step].starLevel + " ★", step => {
                    if (entry.row === group[step]) return;
                    entry.row = group[step];
                    renderDetails(true);
                });
            detailVariant.append(slider);
        }
    }
    const icon = image(iconFor(row, type, index, context.character?.classType), 64);
    if (icon) detailIcon.append(icon);
    if (type === "item") {
        if (row.description) description(detailBody, {text: row.description, locale: "en"});
        return;
    }
    if (type === "ability") {
        if (context.period) detailBody.append(element("p", label(context.period), "muted"));
        description(detailBody, localized(row.description), true);
        showAbilityUpgrades(row);
        showAppliedEffects("abilities", row.id);
        showAbilityUsers(row, context.character);
        return;
    }
    if (type === "effect") {
        description(detailBody, localized(index.texts[row.locDescription]), true);
        showEffectSources(row, index);
        return;
    }
    if (type === "location") {
        detailBody.append(element("p", textFor(index, row.world), "muted"));
        showQuestRewards(row);
    }
    const hasStats = type === "character" || type === "talisman";
    if (hasStats) showStats(row, index);
    if (type === "character") {
        showCharacterAbilities(row);
        showSummons(row, index);
    }
    if (index.texts && type !== "character") description(detailBody, localized(index.texts[row.locDescription]), true);
    if (type === "talisman") {
        const set = index.sets?.[row.setEffectId];
        if (set) {
            const block = section(labels.set);
            const name = textFor(index, set.locName);
            block.append(element("p", [name, piecesRequired(set.setNumber)].filter(Boolean).join(" · ")));
            description(block, localized(index.texts[set.locDescription]), true);
        }
        showAppliedEffects("sets", row.setEffectId);
    }
    if (type === "soul") showSoulPool(row);
    if (itemTypes.has(type)) showSources(row, index);
}

function options(select, values, title, format = value => value) {
    const distinct = [...new Set(values.filter(Boolean))].sort((a, b) => format(a).localeCompare(format(b), lang, {numeric: true}));
    select.replaceChildren(new Option(labels.all, ""), ...distinct.map(value => new Option(format(value), value)));
    select.disabled = !distinct.length;
    if (title) select.closest(".wiki-filter").querySelector("label").textContent = title;
}

async function loadCategory() {
    const version = ++loadVersion;
    const type = category.value;
    current = {rows: []};
    results.replaceChildren();
    previous.disabled = next.disabled = true;
    classFilter.disabled = starsFilter.disabled = true;
    statusText.textContent = labels.loading;
    try {
        const data = await catalogue(type);
        if (version !== loadVersion) return;
        current = data;
        const filterLabel = {location: labels.difficulty, effect: labels.effectType, ability: labels.abilityType}[type] || labels.class;
        options(classFilter, current.rows.map(affinity), filterLabel, label);
        options(starsFilter, current.rows.map(row => row.starLevel));
        page = 0;
        render();
    } catch {
        if (version === loadVersion) statusText.textContent = labels.unavailable;
    }
}

function render() {
    const version = ++renderVersion;
    const type = category.value;
    const terms = norm(query.value).trim().split(/\s+/).filter(Boolean);
    const exactId = terms.length === 1 && /^\d+$/.test(terms[0]) ? terms[0] : "";
    const matching = row => {
        if (exactId && (row.id === exactId || row.ids?.includes(exactId))) return true;
        if ((classFilter.value && affinity(row) !== classFilter.value) || (starsFilter.value && row.starLevel !== starsFilter.value)) return false;
        if (!terms.length) return true;
        if (!searchCache.has(row)) {
            const names = type === "ability" ? Object.values(row.name) : Object.values(current.texts?.[row.locName] || {});
            const world = current.texts?.[row.world] || {};
            const alternate = Object.values(current.names?.[row.id] || {});
            searchCache.set(row, norm([...names, ...alternate, ...Object.values(world), typeof row.name === "string" && row.name,
                row.nameEs, row.alias, row.id, ...(row.ids || []), ...(row.tags || []).flatMap(tag => [tag, itemLabels[tag]])].join(" ")));
        }
        return terms.every(term => searchCache.get(row).includes(term));
    };
    const groups = current.groups || current.rows.map(row => [row]);
    const exact = exactId && groups.find(group => group.some(row => row.id === exactId || row.ids?.includes(exactId)));
    if (!exact && exactId.length >= 4 && type !== "item" && category.querySelector('option[value="item"]')) {
        catalogue("item").then(data => {
            if (version !== renderVersion || type !== category.value || !data.rowsById.has(exactId)) return;
            results.replaceChildren(card(data.rowsById.get(exactId), "item", data));
            previous.disabled = next.disabled = true;
            statusText.textContent = `1 ${labels.results} · ${labels.page} 1 ${labels.of} 1`;
        }).catch(() => {});
    }
    const visible = exact ? [exact] : groups.filter(group => group.some(matching));
    const pages = Math.max(1, Math.ceil(visible.length / pageSize));
    page = Math.min(page, pages - 1);
    previous.disabled = page === 0;
    next.disabled = page + 1 === pages;
    results.replaceChildren(...visible.slice(page * pageSize, (page + 1) * pageSize).map(group => {
        const matches = group.filter(matching);
        const normal = defaultVariant(group, type, current);
        const selected = matches.find(row => exactId && row.id === exactId) || (matches.includes(normal) ? normal : matches[0]);
        return card(selected, type, current);
    }));
    if (!visible.length && terms.length && type !== "item" && category.querySelector('option[value="item"]')) {
        const searchAll = element("button", lang === "en" ? "Search all items" : "Buscar en todos los objetos");
        searchAll.type = "button";
        searchAll.addEventListener("click", () => {
            category.value = "item";
            loadCategory();
        });
        results.append(searchAll);
    }
    statusText.textContent = visible.length
        ? `${visible.length.toLocaleString(lang)} ${labels.results} · ${labels.page} ${page + 1} ${labels.of} ${pages}`
        : labels.noResults;
}

const params = new URLSearchParams(location.search);
const staticWiki = document.documentElement.hasAttribute("data-static-wiki");
const languageLink = document.querySelector("a#site-language");
let languageRedirect = false;
if (staticWiki && document.documentElement.hasAttribute("data-default-language-page") && !params.has("lang")) {
    try {
        if (localStorage.getItem("rotb.wiki.language") === "en") {
            const nextPage = new URL(languageLink.href);
            nextPage.search = location.search;
            nextPage.hash = location.hash;
            location.replace(nextPage);
            languageRedirect = true;
        }
    } catch {
        // The wiki works in WebViews with browser storage disabled.
    }
}
if ([...category.options].some(option => option.value === params.get("category"))) category.value = params.get("category");
query.value = params.get("q") || "";
languageLink?.addEventListener("click", event => {
    const link = new URL(event.currentTarget.href);
    link.searchParams.set("category", category.value);
    if (query.value) link.searchParams.set("q", query.value);
    if (staticWiki) {
        try {
            localStorage.setItem("rotb.wiki.language", event.currentTarget.hreflang);
        } catch {
            // The translated URL works without browser storage.
        }
    }
    event.currentTarget.href = link.href;
});
category.addEventListener("change", loadCategory);
query.addEventListener("input", () => { page = 0; render(); });
for (const select of [classFilter, starsFilter]) select.addEventListener("change", () => { page = 0; render(); });
get("filters").addEventListener("submit", event => event.preventDefault());
previous.addEventListener("click", () => { page--; render(); });
next.addEventListener("click", () => { page++; render(); });
detailBack.addEventListener("click", () => { trail.pop(); renderDetails(); });
detail.addEventListener("close", () => { trail = []; detailVersion++; });
if (!languageRedirect) loadCategory();
