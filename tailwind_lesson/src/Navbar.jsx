// Navbar — yuqori menyu
// Bu component hamma sahifada qayta ishlatiladi

// Logo rasmini import qilamiz (faylni src/assets ichiga joylang)
import logo from "../assets/logo.png";

export default function Navbar() {
  const blue = "#04A5FF"; // brend ko'k rangi

  return (
    <nav className="max-w-6xl mx-auto px-4 pt-6">
      <div className="bg-white rounded-full shadow-md flex items-center justify-between px-8 py-3">
        {/* Logo (rasm sifatida) */}
        <img src={logo} alt="Englify" className="h-9 object-contain" />

        {/* Menyu havolalari */}
        <div className="hidden md:flex items-center gap-8 font-semibold text-slate-800">
          <a href="#" className="hover:text-sky-500">Maktab haqida</a>
          <a href="#" className="hover:text-sky-500">Tariflar</a>
          <a href="#" className="hover:text-sky-500">Aloqa</a>
          <a href="#" className="hover:text-sky-500">Natijalar</a>
        </div>

        {/* Student App tugmasi */}
        <button
          className="text-white font-bold px-6 py-2 rounded-full"
          style={{ backgroundColor: blue }}
        >
          Student App
        </button>
      </div>
    </nav>
  );
}