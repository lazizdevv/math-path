import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  const [number, setNumber] = useState("");
  const [power, setPower] = useState("2");
  const [results, setResults] = useState<{ exp: number; value: number }[]>([]);

  const handleCalculate = () => {
    if (!number || !power) {
      toast.error("Son va darajani kiriting!");
      return;
    }

    const num = parseInt(number);
    const pow = parseInt(power);

    if (isNaN(num) || isNaN(pow)) {
      toast.error("Faqat son kiriting!");
      return;
    }

    if (num) {
      const newResults: { exp: number; value: number }[] = [];
      for (let i = 1; i <= pow; i++) {
        newResults.push({ exp: i, value: Math.pow(num, i) });
      }
      setResults(newResults);
      toast.success("Hisoblash muvaffaqiyatli bajarildi!");
    } else {
      setResults([]);
      toast.error("Faqat 5 bilan tugovchi sonlar qabul qilinadi!");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-green-50 text-gray-900">
      {/* Header */}
      <header className="bg-green-600 text-white py-4 shadow-md">
        <h1 className="text-2xl font-bold text-center">
          Misol yechish – Son darajasini Aniqlash
        </h1>
      </header>

      {/* Main */}
      <main className="flex-grow flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-xl font-semibold text-center mb-4 text-green-700">
            Son va darajani kiriting
          </h2>

          {/* Son kiritish */}
          <input
            type="number"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            className="w-full border border-green-300 focus:ring-2 focus:ring-green-500 rounded-lg px-4 py-2 mb-3 outline-none"
            placeholder="Masalan: 25"
          />

          {/* Daraja kiritish */}
          <input
            type="number"
            value={power}
            onChange={(e) => setPower(e.target.value)}
            className="w-full border border-green-300 focus:ring-2 focus:ring-green-500 rounded-lg px-4 py-2 mb-4 outline-none"
            placeholder="Daraja (masalan: 3)"
          />

          <button
            onClick={handleCalculate}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition"
          >
            Hisoblash
          </button>

          {/* Natijalar */}
          {results.length > 0 && (
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-green-800 mb-2">
                Natijalar:
              </h3>
              <ul className="space-y-2">
                {results.map((res) => (
                  <li
                    key={res.exp}
                    className="bg-green-100 rounded-lg px-4 py-2 text-green-900"
                  >
                    {number}
                    <sup>{res.exp}</sup> ={" "}
                    <span className="font-bold">{res.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-green-600 text-white py-4 mt-6">
        <div className="text-center text-lg">
          <p className="animate-marquee">Bu dastur test holatida ishlamoqda</p>
          <br />
          <p>
            Ishlab chiqaruvchi: <b>Hamidov Laziz</b>,
            <br />
            Guruh: <b>Elektr Muhandisligi 25-181</b>
          </p>
          <p>
            Takliflar uchun:{" "}
            <a
              href="https://t.me/Laziz_Khamidov"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-green-200"
            >
              Telegram
            </a>
          </p>
        </div>
      </footer>

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}
