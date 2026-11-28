// Production server: API (frontend fayllarini nginx beradi)
const express = require("express");
const os = require("os");
const { balans, kategoriyaBoyicha } = require("./hisob");

const app = express();
const PORT = process.env.PORT || 5000;
const boshlandi = new Date();

const amallar = [
  { turi: "daromad", kategoriya: "Maosh", summa: 7500000 },
  { turi: "daromad", kategoriya: "Maosh", summa: 4200000 },
  { turi: "daromad", kategoriya: "Qo'shimcha", summa: 1500000 },
  { turi: "xarajat", kategoriya: "Oziq-ovqat", summa: 2240000 },
  { turi: "xarajat", kategoriya: "Kommunal", summa: 630000 },
  { turi: "xarajat", kategoriya: "Ta'lim", summa: 2000000 },
  { turi: "xarajat", kategoriya: "Transport", summa: 600000 },
  { turi: "xarajat", kategoriya: "Sog'liq", summa: 220000 },
];

app.get("/api/hisobot", (req, res) => {
  res.json({ ...balans(amallar), kategoriyalar: kategoriyaBoyicha(amallar) });
});

// server holati: qaysi jarayon javob berayotgani ko'rinadi
app.get("/api/holat", (req, res) => {
  res.json({
    muhit: process.env.NODE_ENV || "development",
    pid: process.pid,
    versiya: process.env.APP_VERSION || "dev",
    ishlaganVaqt: Math.round((Date.now() - boshlandi) / 1000) + " s",
    host: os.hostname(),
  });
});

app.listen(PORT, () => console.log(`UyHisob API ${PORT}-portda (${process.env.NODE_ENV || "development"})`));
