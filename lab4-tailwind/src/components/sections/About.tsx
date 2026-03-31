export default function About() {
  return (
    <section id="about" className="py-20 px-4 bg-white dark:bg-gray-950">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-10">
        <figure className="shrink-0">
          <div className="w-40 h-40 rounded-full bg-gradient-to-br from-blue-100 to-indigo-200 dark:from-blue-900 dark:to-indigo-800 flex items-center justify-center text-5xl shadow-xl border-4 border-white dark:border-gray-800 transform hover:scale-105 transition-transform duration-300">
            👨‍💻
          </div>
        </figure>
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-6 text-center md:text-left tracking-tight">
            Hakkımda
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
            Frontend geliştirici olarak modern web teknolojileriyle kullanıcı dostu arayüzler
            oluşturuyorum. Temiz kod yazmayı, erişilebilirliği (a11y) ve tasarım sistemlerini
            projelerime entegre etmeyi seviyorum.
          </p>
          <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
            React, TypeScript ve Tailwind CSS ekosisteminde uzmanlaşmaya devam ediyorum.
            Açık kaynak projelere katkıda bulunmayı ve yeni teknolojiler öğrenmeyi seviyorum.
          </p>
        </div>
      </div>
    </section>
  );
}
