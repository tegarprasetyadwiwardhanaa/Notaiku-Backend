import Finance from "../models/Finance.js";

// Helper: get start & end of month
const getMonthRange = (month, year) => {
  const start = new Date(year, month - 1, 1, 0, 0, 0);
  const end = new Date(year, month, 0, 23, 59, 59);
  return { start, end };
};

export const getAnalytics = async (req, res) => {
  try {
    const month = parseInt(req.query.month);
    const year = parseInt(req.query.year);

    if (!month || !year) {
      return res.status(400).json({ message: "month & year are required" });
    }

    const { start, end } = getMonthRange(month, year);

    // Get all expenses for this user within the selected month
    const data = await Finance.find({
      userId: req.user.id,
      type: "expense",
      datetime: { $gte: start, $lte: end },
    }).sort({ datetime: 1 });

    if (!data.length) {
      return res.json({
        totalExpense: 0,
        averagePerDay: 0,
        biggestExpense: null,
        chart: [],
      });
    }

    // Total Pengeluaran
    const totalExpense = data.reduce((sum, item) => sum + item.amount, 0);

    // Rata-rata per hari
    const daysInMonth = new Date(year, month, 0).getDate();
    const averagePerDay = totalExpense / daysInMonth;

    // Pengeluaran terbesar
    const biggestExpense = data.reduce((max, item) =>
      item.amount > max.amount ? item : max
    );

    // Data Grafik Per Hari
    const chart = [];
    const map = {};

    data.forEach((item) => {
      const day = item.datetime.getDate();
      if (!map[day]) map[day] = 0;
      map[day] += item.amount;
    });

    for (let d = 1; d <= daysInMonth; d++) {
      chart.push({
        day: d,
        total: map[d] || 0,
      });
    }

    return res.json({
      totalExpense,
      averagePerDay: Math.round(averagePerDay),
      biggestExpense,
      chart,
    });
  } catch (error) {
    console.error("Analytics error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};
