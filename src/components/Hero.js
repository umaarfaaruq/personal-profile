import React from "react";
import bg from "../assets/images/bg.jpg";

function Hero() {
  return (
    <section className="bg-gradient-to-r from-purple-100 to-blue-100 pt-28 pb-20 px-6 md:px-16 text-center md:text-left">
      <div className="flex flex-col md:flex-row justify-between items-center max-w-6xl mx-auto">
        {}
        <div className="max-w-xl">
          <p className="text-sm text-purple-600 mb-2">Halo, Saya</p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
            Umar Faruq
          </h1>
          <h2 className="text-3xl md:text-4xl font-bold text-purple-700 mb-4">
            Web Developer & UI/UX Designer
          </h2>

          <p className="text-gray-600 mb-8 leading-relaxed">
            Saya berfokus pada pengembangan antarmuka digital yang efisien dan berestetika.
            Menggabungkan kreativitas visual dengan logika pemrograman untuk menghasilkan produk web yang bermanfaat dan mudah digunakan.
          </p>

          <div className="flex gap-4 justify-center md:justify-start">
            <a
              href="#portfolio"
              className="bg-purple-600 text-white px-5 py-2 rounded-lg shadow-md hover:bg-purple-700 transition"
            >
              Lihat Karya Saya
            </a>
            <a
              href="#contact"
              className="border border-purple-600 text-purple-700 px-5 py-2 rounded-lg hover:bg-purple-50 transition"
            >
              Hubungi Saya
            </a>
          </div>
        </div>

        {}
        <div className="mt-10 md:mt-0 flex justify-center md:justify-end">
  <div className="relative">
    <img
      src={bg}
      alt="Umar Faruq"
      className="w-52 h-52 md:w-60 md:h-60 object-cover rounded-full shadow-lg border-4 border-white object-center md:object-[center_90%]"
    />
      </div>
      </div>
      </div>
    </section>
  );
}

export default Hero;
