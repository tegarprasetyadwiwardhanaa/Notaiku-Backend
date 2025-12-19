import Finance from "../models/Finance.js";

// Allowed categories from UI
const allowedCategories = [
  "Makan",
  "Transportasi",
  "Hiburan",
  "Belanja",
  "Tagihan",
  "Tabungan",
  "Kesehatan",
  "Pendidikan",
  "Lainnya",
];

// =============================
// CREATE FINANCE
// =============================
export const createFinance = async (req, res) => {
  try {
    const { amount, name, category, date, time, note, type } = req.body;

    if (!amount || !name || !type || !date || !time) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    if (!["income", "expense"].includes(type)) {
      return res
        .status(400)
        .json({ message: "Type must be income or expense" });
    }

    if (!allowedCategories.includes(category)) {
      return res.status(400).json({ message: "Invalid category" });
    }

    const datetime = new Date(`${date}T${time}`);

    const newFinance = await Finance.create({
      userId: req.user.id,
      amount,
      name,
      category,
      note: note || "",
      type,
      datetime,
    });

    return res.status(201).json(newFinance);
  } catch (error) {
    console.error("Create Finance Error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// =============================
// GET ALL FINANCE DATA
// =============================
export const getFinance = async (req, res) => {
  try {
    const records = await Finance.find({ userId: req.user.id }).sort({
      datetime: -1,
    });
    return res.json(records);
  } catch (error) {
    console.error("Get Finance Error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// =============================
// UPDATE FINANCE
// =============================
export const updateFinance = async (req, res) => {
  try {
    const finance = await Finance.findById(req.params.id);

    if (!finance) {
      return res.status(404).json({ message: "Finance entry not found" });
    }

    if (finance.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const { amount, name, category, date, time, note, type } = req.body;

    if (category && !allowedCategories.includes(category)) {
      return res.status(400).json({ message: "Invalid category" });
    }

    if (type && !["income", "expense"].includes(type)) {
      return res.status(400).json({ message: "Invalid type" });
    }

    if (amount !== undefined) finance.amount = amount;
    if (name) finance.name = name;
    if (category) finance.category = category;
    if (note !== undefined) finance.note = note;
    if (type) finance.type = type;

    if (date && time) {
      finance.datetime = new Date(`${date}T${time}`);
    }

    const updated = await finance.save();
    return res.json(updated);
  } catch (error) {
    console.error("Update Finance Error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// =============================
// DELETE FINANCE
// =============================
export const deleteFinance = async (req, res) => {
  try {
    const finance = await Finance.findById(req.params.id);

    if (!finance) {
      return res.status(404).json({ message: "Finance entry not found" });
    }

    if (finance.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await finance.deleteOne();
    return res.json({ message: "Finance deleted" });
  } catch (error) {
    console.error("Delete Finance Error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};
