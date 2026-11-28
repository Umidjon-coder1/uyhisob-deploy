// Node.js ning o'rnatilgan test vositasi (node --test)
const test = require("node:test");
const assert = require("node:assert");
const { balans, kategoriyaBoyicha } = require("./hisob");

const amallar = [
  { turi: "daromad", kategoriya: "Maosh", summa: 7500000 },
  { turi: "xarajat", kategoriya: "Oziq-ovqat", summa: 1350000 },
  { turi: "xarajat", kategoriya: "Oziq-ovqat", summa: 890000 },
  { turi: "xarajat", kategoriya: "Transport", summa: 600000 },
];

test("balans to'g'ri hisoblanadi", () => {
  assert.deepStrictEqual(balans(amallar), { daromad: 7500000, xarajat: 2840000, qoldiq: 4660000 });
});

test("bo'sh ro'yxatda hammasi 0", () => {
  assert.deepStrictEqual(balans([]), { daromad: 0, xarajat: 0, qoldiq: 0 });
});

test("xarajatlar kategoriya bo'yicha guruhlanadi", () => {
  assert.deepStrictEqual(kategoriyaBoyicha(amallar), { "Oziq-ovqat": 2240000, Transport: 600000 });
});
