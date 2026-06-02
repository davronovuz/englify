// Hero — birinchi ekran
// Ko'k fon, menyu, sarlavha, forma va telefon
// Eslatma: bu dizaynda menyu KO'K fon ustida turadi, shuning uchun
// Navbar'ni shu yerda (Hero ichida) chaqiramiz. U baribir alohida component.

import Navbar from "./Navbar";

export default function Hero() {
  const blue = "#04A5FF";

  return (
    <div className="relative overflow-hidden pb-32" style={{ backgroundColor: blue }}>
      {/* Menyu (ko'k fon ustida) */}
      <Navbar />

      {/* Asosiy qism: chap matn + o'ng rasm */}
      <div className="max-w-6xl mx-auto px-4 mt-6 grid md:grid-cols-2 gap-8 items-center">

        {/* CHAP TOMON */}
        <div>
          {/* Sarlavha — dumaloq shrift uchun Fredoka (index.html ga ulang) */}
          <h1
            className="text-white font-extrabold text-6xl drop-shadow-md"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            General English
          </h1>

          <p className="text-white text-2xl font-bold mt-3 leading-snug">
            Ingliz tilini zamonaviy metodlar yordamida<br />
            tez va samarali o'rganing
          </p>

          {/* Ro'yxatdan o'tish formasi */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mt-8 max-w-md">
            <label className="block font-bold text-slate-800 mb-2">
              Ismingiz va Familiyangiz
            </label>
            <input
              type="text"
              placeholder="Ismingiz va Familiyangiz"
              className="w-full border border-slate-300 rounded-xl px-4 py-3 mb-5 outline-none focus:border-sky-400"
            />

            <label className="block font-bold text-slate-800 mb-2">
              Telefon raqamingiz
            </label>
            <div className="flex gap-2 mb-5">
              <div className="flex items-center gap-1 border border-slate-300 rounded-xl px-3">
                <span>🇺🇿</span>
                <span className="text-slate-500">▾</span>
              </div>
              <input
                type="tel"
                placeholder="+998"
                className="flex-1 border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-sky-400"
              />
            </div>

            <button className="w-full bg-green-400 hover:bg-green-500 text-white font-bold py-3 rounded-xl transition">
              Ro'yhatdan o'tish
            </button>

            <p className="text-center text-xs text-slate-600 mt-3">
              Tugmani bosish orqali siz{" "}
              <a href="#" className="text-sky-500 underline">ommaviy offertamizga</a>{" "}
              rozilik bildirasiz!
            </p>
          </div>
        </div>

        {/* O'NG TOMON: o'qituvchi rasmi + telefon */}
        <div className="relative h-[560px] flex justify-end items-end">
          {/* O'qituvchi rasmi (o'z PNG rasmingiz bilan almashtiring) */}
          <img
            src="https://placehold.co/420x560/04A5FF/FFFFFF?text=O'qituvchi"
            alt="O'qituvchi"
            className="h-full object-contain"
          />

          {/* Telefon (o'qituvchi qo'lida turgandek) */}
          <div className="absolute left-4 bottom-16 w-44 bg-black rounded-[2.2rem] p-1.5 shadow-2xl rotate-[-8deg]">
            <div className="bg-white rounded-[1.8rem] overflow-hidden">
              {/* Ilova yuqori qismi */}
              <div
                className="text-white text-[11px] font-bold px-3 py-2"
                style={{ backgroundColor: blue }}
              >
                Salom, Azam 👋
              </div>
              {/* Ilova kartochkalari */}
              <div className="p-2 space-y-1.5 text-[9px] font-semibold">
                <div className="bg-purple-100 text-purple-800 rounded-lg p-2">Zoom tadbirlar</div>
                <div className="bg-orange-400 text-white rounded-lg p-2">Topshiriqlar</div>
                <div className="bg-green-400 text-white rounded-lg p-2">So'zlar</div>
              </div>
              {/* Pastki menyu */}
              <div className="flex justify-around py-1.5 text-[10px] text-slate-400">
                <span>🏠</span><span>📚</span><span>🏆</span><span>👤</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pastki oq to'lqin */}
      <svg
        className="absolute bottom-0 left-0 w-full"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
      >
        <path fill="#FFFFFF" d="M0,60 C360,120 1080,0 1440,60 L1440,120 L0,120 Z" />
      </svg>
    </div>
  );
}