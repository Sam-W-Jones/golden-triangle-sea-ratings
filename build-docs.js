const fs = require("fs");
const RATINGS = JSON.parse(fs.readFileSync("data.json", "utf8"));
const MODULE_ID = "golden-triangle-sea-ratings";
const PACK = "sea-ratings";

// Deterministic 16-char ids: pad the rating id
const id16 = (s, prefix) => (prefix + s).replace(/[^a-zA-Z0-9]/g, "0").padEnd(16, "0").slice(0, 16);

const now = Date.now();
const stats = { systemId: "dnd5e", systemVersion: "3.0.0", coreVersion: "12", createdTime: now, modifiedTime: now, lastModifiedBy: "genesisbuilder00" };

let sort = 0;
const docs = [];

for (const r of RATINGS) {
  const featId = id16(r.id, "srf");
  const bgId = id16(r.id, "srb");
  const featUuid = `Compendium.${MODULE_ID}.${PACK}.Item.${featId}`;

  // ---------- Feature feat ----------
  const featDesc = `<p><em>${r.teaser}</em></p>
<p>${r.feature}</p>
<p><strong>Signature kit:</strong> ${r.equip}</p>
<p><strong>Voyage Mark:</strong> <em>${r.mark}</em></p>
<p class="notes"><em>Sea Rating (${r.name} — ${r.role}), a Golden Triangle seafaring specialty taken alongside your background.</em></p>`;

  const feat = {
    _id: featId,
    name: `${r.fname} (${r.name})`,
    type: "feat",
    img: r.img,
    system: {
      description: { value: featDesc, chat: "" },
      source: { custom: "The Golden Triangle" },
      type: { value: "background", subtype: "" },
      requirements: `Sea Rating: ${r.name}`,
      activation: { type: "", cost: null, condition: "" },
      uses: { value: null, max: "", per: null, recovery: "" }
    },
    effects: [],
    folder: null, sort: (sort += 100000), ownership: { default: 0 }, flags: {}, _stats: stats
  };
  if (r.swim) {
    feat.effects.push({
      _id: id16(r.id, "sre"),
      name: `${r.name} — Swimmer`,
      icon: r.img, img: r.img,
      transfer: true, disabled: false,
      changes: [{ key: "system.attributes.movement.swim", mode: 4, value: "30", priority: 20 }],
      duration: { startTime: null, seconds: null, rounds: null, turns: null },
      description: "Swimming speed equal to walking speed (upgrade to 30 ft; adjust for other walking speeds).",
      origin: "", tint: "#ffffff", statuses: [], flags: {}
    });
  }
  docs.push(feat);

  // ---------- Background ----------
  const profLine = r.swim
    ? `<p><strong>Special:</strong> You gain a swimming speed equal to your walking speed (in place of a tool proficiency).</p>`
    : `<p><strong>Tool Proficiencies:</strong> ${r.tool.label}</p>`;
  const bgDesc = `<p><em>${r.teaser}</em></p>
${profLine}
<p><strong>Equipment:</strong> ${r.equip}</p>
<h3>Feature: ${r.fname}</h3>
<p>${r.feature}</p>
<p><strong>Voyage Mark:</strong> <em>${r.mark}</em></p>
<p class="notes"><em>A Sea Rating — the rated craft a mariner of the Golden Triangle brings to a crew. Design note: a Sea Rating grants its feature and one tool proficiency only (no bonus skills); at most tables it is taken alongside a standard background.</em></p>`;

  const advancement = [
    {
      _id: id16(r.id, "adg"), type: "ItemGrant",
      configuration: { items: [{ uuid: featUuid, optional: false }], optional: false, spell: null },
      value: {}, level: 0, title: "Rating Feature", icon: "", classRestriction: ""
    }
  ];
  if (!r.swim) {
    advancement.push({
      _id: id16(r.id, "adt"), type: "Trait",
      configuration: { grants: [`tool:${r.tool.key}`], choices: [], allowReplacements: false, mode: "default" },
      value: { chosen: [] }, level: 0, title: "Tool Proficiency", icon: "", classRestriction: ""
    });
  }

  docs.push({
    _id: bgId,
    name: `${r.name} (Sea Rating)`,
    type: "background",
    img: r.img,
    system: {
      description: { value: bgDesc, chat: "" },
      source: { custom: "The Golden Triangle" },
      identifier: `sea-rating-${r.id}`,
      advancement,
      startingEquipment: [],
      wealth: ""
    },
    effects: [],
    folder: null, sort: (sort += 100000), ownership: { default: 0 }, flags: {}, _stats: stats
  });
}

fs.mkdirSync("packs-source/sea-ratings", { recursive: true });
for (const d of docs) {
  fs.writeFileSync(`packs-source/sea-ratings/${d.type}_${d.name.replace(/[^a-zA-Z0-9]+/g, "-")}_${d._id}.json`, JSON.stringify(d, null, 2));
}
console.log(`wrote ${docs.length} documents (${docs.filter(d => d.type === "background").length} backgrounds, ${docs.filter(d => d.type === "feat").length} feats)`);
console.log("free-diver effect present:", JSON.stringify(docs.find(d => d.name.includes("Lungs")).effects.length));
