import React from "react";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center py-4 px-6">
        <h1 className="text-2xl font-bold text-purple-700">UmarFaruq<span className="text-gray-800">.id</span></h1>
        <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
          <li><a href="#about" className="hover:text-purple-600">Tentang</a></li>
          <li><a href="#skills" className="hover:text-purple-600">Keahlian</a></li>
          <li><a href="#portfolio" className="hover:text-purple-600">Portofolio</a></li>
          <li><a href="#contact" className="hover:text-purple-600">Kontak</a></li>
        </ul>
        <a
          href="#contact"
          className="bg-gradient-to-r from-purple-600 to-purple-500 text-white px-5 py-2 rounded-full hover:from-purple-700 hover:to-purple-600 transition transform hover:-translate-y-0.5 shadow-lg font-semibold tracking-wide uppercase text-sm"
        >
          Hubungi Saya
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
