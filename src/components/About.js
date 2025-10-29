import React from "react";

function About() {
  return (
    <section id="about" className="py-20 bg-white text-center md:text-left">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
          Tentang Saya
        </h2>

        <div className="text-gray-700 text-justify leading-relaxed space-y-6">
          <p>
            Saya <span className="font-semibold text-purple-700">Umar Faruq</span>, mahasiswa semester lima program studi 
            <span className="font-semibold"> D4 Manajemen Informatika Universitas Negeri Surabaya</span>. 
            Lahir dan besar di Surabaya, saya memiliki ketertarikan yang kuat terhadap dunia teknologi, 
            khususnya pada bidang <span className="font-semibold">pengembangan website</span> 
            baik di sisi <span className="font-semibold">frontend</span> maupun <span className="font-semibold">backend</span>. 
            Bagi saya, membangun sebuah website bukan hanya sekadar menulis kode, tetapi juga tentang bagaimana 
            menyatukan logika pemrograman, estetika visual, dan pengalaman pengguna menjadi satu kesatuan yang 
            efektif dan fungsional.
          </p>

          <p>
            Selama menempuh studi di Fakultas Vokasi, saya telah mengerjakan berbagai proyek berbasis web dengan 
            pendekatan <span className="font-semibold">full-stack development</span>. Pengalaman ini meliputi perancangan 
            antarmuka pengguna, pengelolaan basis data, hingga implementasi sistem dinamis menggunakan teknologi 
            seperti <span className="font-semibold">React.js</span>, <span className="font-semibold">Laravel</span>, dan 
            <span className="font-semibold"> Tailwind CSS</span>. Selain itu, saya juga tertarik mengembangkan 
            <span className="font-semibold"> aplikasi mobile</span> dan 
            <span className="font-semibold"> game interaktif</span> sebagai sarana untuk memahami integrasi antara logika 
            sistem dan interaksi pengguna dalam konteks lintas platform.
          </p>

          <p>
            Di luar bidang akademik, saya aktif di organisasi bela diri 
            <span className="font-semibold text-purple-700"> Pagar Nusa</span>, yang merupakan badan otonom resmi 
            <span className="font-semibold"> Nahdlatul Ulama (NU)</span>. Saya juga dipercaya untuk membantu mengelola 
            kegiatan internal <span className="font-semibold text-purple-700"> Badarbesi Fighting Club (BBFC)</span> di 
            Surabaya, sebuah komunitas bela diri modern yang diperuntukkan bagi anggota Pagar Nusa. Melalui kegiatan 
            ini, saya belajar tentang pentingnya <span className="font-semibold">disiplin</span>, 
            <span className="font-semibold"> fokus</span>, dan 
            <span className="font-semibold"> kerja sama tim</span>, yang saya yakini menjadi dasar utama dalam dunia 
            profesional, termasuk dalam pengembangan perangkat lunak.
          </p>

          <p>
            Saya meyakini bahwa kemampuan teknis harus diimbangi dengan karakter dan etika kerja yang baik. 
            Oleh karena itu, saya berkomitmen untuk terus mengembangkan diri secara berkelanjutan, baik dalam 
            bidang teknologi maupun pengembangan kepribadian. Dengan latar belakang akademik, pengalaman organisasi, 
            dan semangat belajar yang tinggi, saya bertekad untuk berkontribusi dalam menciptakan solusi digital yang 
            <span className="font-semibold"> inovatif, relevan, dan bermanfaat bagi masyarakat</span>. 
            Visi saya adalah menjadi <span className="font-semibold">Web Developer</span> dan 
            <span className="font-semibold"> UI/UX Designer</span> profesional yang mampu memadukan teknologi dengan 
            nilai-nilai kemanusiaan dalam setiap karya yang dihasilkan.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 justify-center mt-8">
          <span className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm">
            Frontend Development
          </span>
          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm">
            Backend Development
          </span>
          <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm">
            Mobile Apps
          </span>
          <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm">
            Game Development
          </span>
          <span className="bg-pink-100 text-pink-700 px-4 py-2 rounded-full text-sm">
            Pagar Nusa & Badarbesi Fighting Club
          </span>
        </div>
      </div>
    </section>
  );
}

export default About;
