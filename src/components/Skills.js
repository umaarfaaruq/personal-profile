import React from "react";
import { Code, Database, Layers, Brush } from "lucide-react";

function Skills() {
  const skills = [
    {
      icon: <Brush className="w-10 h-10 text-purple-600" />,
      title: "UI/UX Design",
      desc: "Membuat desain antarmuka web menggunakan Figma dengan fokus pada pengalaman pengguna.",
      color: "bg-purple-100",
    },
    {
      icon: <Code className="w-10 h-10 text-blue-600" />,
      title: "Frontend Dev",
      desc: "Membangun tampilan web interaktif menggunakan React.js, HTML, CSS, dan Tailwind CSS.",
      color: "bg-blue-100",
    },
    {
      icon: <Database className="w-10 h-10 text-yellow-600" />,
      title: "Backend Dev",
      desc: "Mengelola server dan basis data dengan Laravel, Node.js, dan MySQL.",
      color: "bg-yellow-100",
    },
    {
      icon: <Layers className="w-10 h-10 text-green-600" />,
      title: "Full Stack & API",
      desc: "Mengintegrasikan frontend dan backend dengan RESTful API menggunakan Postman dan GitHub.",
      color: "bg-green-100",
    },
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50 text-center">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-12">Keahlian Saya</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className={`${skill.color} p-6 rounded-xl shadow-sm hover:shadow-md transition`}
            >
              {/* wrapper untuk men-center ikon */}
              <div className="flex items-center justify-center w-16 h-16 mx-auto rounded-full bg-white/50 mb-4">
                {skill.icon}
              </div>

              <h3 className="text-lg font-semibold text-gray-800 mb-2">{skill.title}</h3>
              <p className="text-sm text-gray-700">{skill.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;