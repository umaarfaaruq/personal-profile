import React from "react";
import { Globe, Smartphone, Monitor } from "lucide-react";

function Portfolio() {
  const projects = [
    {
      icon: <Globe className="w-10 h-10 text-purple-600" />,
      title: "Kopisenja Project",
      desc: "Website full stack untuk pemesanan dan manajemen kedai kopi. Memiliki fitur CRUD, sistem pembayaran, serta dashboard admin yang interaktif dan modern.",
      color: "bg-purple-50",
      link: "https://github.com/umaarfaaruq/kopisenja-project",
    },
    {
      icon: <Smartphone className="w-10 h-10 text-blue-600" />,
      title: "Diary App",
      desc: "Aplikasi catatan pribadi berbasis Android dengan fitur CRUD dan penyimpanan lokal. Dirancang dengan antarmuka sederhana dan responsif.",
      color: "bg-blue-50",
      link: "https://github.com/umaarfaaruq/diary",
    },
    {
      icon: <Monitor className="w-10 h-10 text-green-600" />,
      title: "StopJudol Project",
      desc: "Aplikasi desktop berbasis Python dengan GUI PyQt6 untuk memfilter komentar spam dan iklan judi pada YouTube menggunakan YouTube Data API v3.",
      color: "bg-green-50",
      link: "https://github.com/umaarfaaruq/stopjudol-project",
    },
  ];

  return (
    <section id="portfolio" className="py-20 bg-white text-center">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-12">Portofolio</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`${project.color} p-8 rounded-2xl shadow-sm hover:shadow-md transition flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-white/60 rounded-full">
                  {project.icon}
                </div>

                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed mb-6">
                  {project.desc}
                </p>
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-purple-600 text-white text-sm font-medium px-6 py-2 rounded-lg hover:bg-purple-700 transition mx-auto mt-auto"
              >
                Lihat di GitHub
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
