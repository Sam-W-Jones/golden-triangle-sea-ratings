const fs = require("fs");
const dir = "packs-source/sea-ratings";
for (const f of fs.readdirSync(dir)) {
  const d = JSON.parse(fs.readFileSync(`${dir}/${f}`, "utf8"));
  d._key = `!items!${d._id}`;
  for (const e of d.effects ?? []) e._key = `!items.effects!${d._id}.${e._id}`;
  fs.writeFileSync(`${dir}/${f}`, JSON.stringify(d, null, 2));
}
console.log("keys added (items + embedded effects)");
