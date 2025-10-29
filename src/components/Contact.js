import React from "react";
import instagramLogo from "../assets/images/Instagram-Logo-PNG-Image-1.png";
import githubLogo from "../assets/images/GitHub-Logo.png";

function Contact() {
  return (
    <section id="contact" className="py-20 bg-purple-50">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row gap-10 justify-between items-start md:items-center">
        
        {/* Bagian Kiri */}
        <div className="w-full md:w-1/2">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Hubungi Saya</h2>
          <p className="text-gray-600 mb-6">
            Jika Anda tertarik untuk bekerja sama atau ingin berdiskusi mengenai proyek,
            jangan ragu untuk menghubungi saya melalui informasi di bawah ini.
          </p>

          <p className="text-lg text-gray-800 font-semibold mb-1">
            Email:{" "}
            <span className="font-normal text-gray-700">
              faruqbenowo75@gmail.com
            </span>
          </p>
          <p className="text-lg text-gray-800 font-semibold mb-5">
            Telepon:{" "}
            <span className="font-normal text-gray-700">
              0819-5365-1198
            </span>
          </p>

          {/* Sosial Media */}
          <div className="flex gap-8 mt-6">
            {/* Instagram */}
            <a
              href="https://instagram.com/umaarfaaruuq"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 hover:opacity-90 transition"
            >
              <img
                src={instagramLogo}
                alt="Instagram"
                className="w-8 h-8 object-contain"
              />
              <span className="text-pink-600 text-lg font-semibold">
                Instagram
              </span>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/umaarfaaruuq"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 hover:opacity-90 transition"
            >
              <div className="bg-gray-900 w-8 h-8 flex items-center justify-center rounded-full">
                <img
                  src={githubLogo}
                  alt="GitHub"
                  className="w-5 h-5 object-contain invert"
                />
              </div>
              <span className="text-gray-800 text-lg font-semibold">
                GitHub
              </span>
            </a>
          </div>
        </div>

        {/* Bagian Kanan */}
        <form className="bg-white shadow-md rounded-xl p-6 flex-1 mt-10 md:mt-0">
          <input
            type="text"
            placeholder="Nama Anda"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-3 focus:ring-2 focus:ring-purple-300 outline-none"
          />
          <input
            type="email"
            placeholder="Email Anda"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-3 focus:ring-2 focus:ring-purple-300 outline-none"
          />
          <textarea
            placeholder="Pesan Anda"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 h-24 focus:ring-2 focus:ring-purple-300 outline-none"
          ></textarea>
          <button className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700 transition w-full">
            Kirim Pesan
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
