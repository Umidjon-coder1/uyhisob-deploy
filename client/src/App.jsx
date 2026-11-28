import { useEffect, useState } from "react";
import "./index.css";

const som = (n) => n.toLocaleString("ru-RU") + " so'm";

function App() {
  const [hisobot, setHisobot] = useState(null);
  const [holat, setHolat] = useState(null);

  const yangilash = () => {
    fetch("/api/hisobot").then((r) => r.json()).then(setHisobot);
    fetch("/api/holat").then((r) => r.json()).then(setHolat);
  };

  useEffect(() => {
    yangilash();
  }, []);

  if (!hisobot) return <p className="app">Yuklanmoqda...</p>;

  const eng = Math.max(...Object.values(hisobot.kategoriyalar));

  return (
    <div className="app">
      <h1>UyHisob – noyabr oyi hisoboti</h1>
      <div className="kartalar">
        <div className="karta yashil">Daromad<b>{som(hisobot.daromad)}</b></div>
        <div className="karta qizil">Xarajat<b>{som(hisobot.xarajat)}</b></div>
        <div className="karta kok">Qoldiq<b>{som(hisobot.qoldiq)}</b></div>
      </div>

      <h2>Xarajatlar</h2>
      {Object.entries(hisobot.kategoriyalar).map(([nom, summa]) => (
        <div key={nom} className="qator">
          <span>{nom}</span>
          <div className="chiziq"><div style={{ width: (summa / eng) * 100 + "%" }}></div></div>
          <span>{som(summa)}</span>
        </div>
      ))}

      {holat && (
        <div className="holat">
          Muhit: <b>{holat.muhit}</b> · versiya: <b>{holat.versiya}</b> · PID: {holat.pid} · ishlagan vaqt: {holat.ishlaganVaqt}
          <button onClick={yangilash}>Yangilash</button>
        </div>
      )}
    </div>
  );
}

export default App;
