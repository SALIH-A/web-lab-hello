const skills = [
  { name: "React", level: 90 },
  { name: "TypeScript", level: 85 },
  { name: "Tailwind CSS", level: 95 },
  { name: "JavaScript (ES6+)", level: 90 },
  { name: "HTML5 / Semantik", level: 95 },
  { name: "CSS3 / Responsive", level: 90 },
  { name: "Git & GitHub", level: 80 },
  { name: "Node.js", level: 70 },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">
          Yeteneklerim
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-10">
          Üzerinde çalıştığım teknolojiler ve yetkinlik seviyelerim
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {skills.map(skill => (
            <div key={skill.name} className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-center mb-3">
                <span className="font-semibold text-gray-900 dark:text-white">{skill.name}</span>
                <span className="text-sm font-medium text-blue-600 dark:text-blue-400">{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                <div
                  className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2.5 rounded-full transition-all duration-700"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
