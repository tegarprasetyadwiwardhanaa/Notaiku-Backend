import mongoose from "mongoose";

const FinanceSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    amount: {
      type: Number,
      min: 0,
      required: true,
    },

    name: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      enum: [
        "Makan",
        "Transportasi",
        "Hiburan",
        "Belanja",
        "Tagihan",
        "Tabungan",
        "Kesehatan",
        "Pendidikan",
        "Lainnya",
      ],
      default: "Lainnya",
    },

    note: {
      type: String,
      default: "",
    },

    type: {
      type: String,
      enum: ["income", "expense"],
      required: true,
    },

    datetime: {
      type: Date,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Finance", FinanceSchema);
