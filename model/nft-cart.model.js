const mongoose = require("mongoose");

const nftCartSchema = new mongoose.Schema(
  {
    tgUserId: { type: String, required: true, unique: true, index: true },
    items: { type: [mongoose.Schema.Types.Mixed], default: [] },
  },
  { timestamps: true },
);

module.exports = mongoose.model("NftCart", nftCartSchema);
