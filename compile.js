const { compilePack } = require("@foundryvtt/foundryvtt-cli");
compilePack("packs-source/sea-ratings", "packs/sea-ratings", { log: true })
  .then(() => console.log("PACK COMPILED"))
  .catch((e) => { console.error("COMPILE FAILED", e); process.exit(1); });
