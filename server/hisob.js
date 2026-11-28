// Hisob-kitob funksiyalari (testlar shu funksiyalarni tekshiradi)
function balans(amallar) {
  let daromad = 0;
  let xarajat = 0;
  for (const a of amallar) {
    if (a.turi === "daromad") daromad += a.summa;
    else xarajat += a.summa;
  }
  return { daromad, xarajat, qoldiq: daromad - xarajat };
}

function kategoriyaBoyicha(amallar) {
  const natija = {};
  for (const a of amallar.filter((x) => x.turi === "xarajat")) {
    natija[a.kategoriya] = (natija[a.kategoriya] || 0) + a.summa;
  }
  return natija;
}

module.exports = { balans, kategoriyaBoyicha };
