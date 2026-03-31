import { useState, useEffect } from 'react';
import type { Project, Category, SortField, SortOrder } from "../types/project";
import { fetchProjects } from "../services/projectService";
import { applyFilters } from "../utils/projectHelpers";

import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import Alert from '../components/Alert';

export default function Portfolio() {
  // --- STATE ---
  const [projects, setProjects] = useState<Project[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category | "all">("all");
  const [sortField, setSortField] = useState<SortField>("year");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // --- VERİ ÇEKME ---
  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchProjects();
        setProjects(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Bilinmeyen hata");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  // --- TÜRETİLMİŞ VERİ ---
  const filtered = applyFilters(
    projects, search, category, sortField, sortOrder
  );
  const categories: (Category | "all")[] = ["all", "frontend", "fullstack", "backend"];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors text-gray-900 dark:text-gray-100 pb-12">
      {/* Skip Link */}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 bg-blue-800 text-white p-2 z-50">
        Ana içeriğe atla
      </a>

      {/* Header & Navigasyon */}
      <header className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col sm:flex-row justify-between items-center gap-3">
          <h1 className="text-xl font-bold text-blue-800 dark:text-blue-400">
            Salih A.
          </h1>
          <nav aria-label="Ana navigasyon">
            <ul className="flex flex-wrap gap-2 text-sm">
              <li>
                <a href="#hakkimda" className="px-3 py-1.5 rounded-md text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800 transition-colors">
                  Hakkımda
                </a>
              </li>
              <li>
                <a href="#projeler" className="px-3 py-1.5 rounded-md text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800 transition-colors">
                  Projeler
                </a>
              </li>
              <li>
                <a href="#iletisim" className="px-3 py-1.5 rounded-md text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800 transition-colors">
                  İletişim
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main-content">
        {/* Hakkımda Bölümü */}
        <section id="hakkimda" className="py-20 px-4">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-10">
            <figure className="shrink-0 flex flex-col items-center">
              <div className="w-40 h-40 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800 flex items-center justify-center text-5xl shadow-xl transform hover:scale-105 transition-transform duration-300 border-4 border-white dark:border-gray-800">👨‍💻</div>
            </figure>
            <div>
              <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-6 text-center md:text-left tracking-tight">
                Hakkımda
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                Frontend geliştirici olarak modern web teknolojileriyle kullanıcı dostu arayüzler oluşturuyorum. Temiz kod yazmayı, erişilebilirliği (a11y) ve tasarım sistemlerini projelerime entegre etmeyi seviyorum.
              </p>
              <ul className="flex flex-wrap gap-3">
                <li className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-800 text-white px-4 py-1.5 rounded-full text-sm font-medium transition-colors shadow-sm">React & TS</li>
                <li className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-800 text-white px-4 py-1.5 rounded-full text-sm font-medium transition-colors shadow-sm">Tailwind CSS</li>
                <li className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-800 text-white px-4 py-1.5 rounded-full text-sm font-medium transition-colors shadow-sm">ES6+</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Projelerim Bölümü */}
        <section id="projeler" className="py-20 px-4 bg-white dark:bg-gray-900 border-y border-gray-100 dark:border-gray-800">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-10 tracking-tight">
              Projelerim
            </h2>

            {/* HATA DURUMU */}
            {error && (
              <div className="mb-8">
                <Alert variant="error" title="Hata">
                  {error}
                </Alert>
              </div>
            )}

            {/* FİLTRELER */}
            <div className="flex flex-col md:flex-row gap-4 mb-10 bg-gray-50 dark:bg-gray-800/50 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 items-start md:items-center justify-between">
              <div className="w-full md:w-64">
                <Input 
                  id="search"
                  placeholder="Proje ara..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)} 
                />
              </div>

              <div className="flex gap-2 flex-wrap flex-1 md:justify-center">
                {categories.map(cat => (
                  <Button 
                    key={cat}
                    variant={category === cat ? "primary" : "ghost"}
                    size="sm"
                    onClick={() => setCategory(cat)}
                  >
                    {cat === "all" ? "Tümü" : cat}
                  </Button>
                ))}
              </div>

              <div className="flex gap-3 items-center w-full md:w-auto mt-4 md:mt-0">
                <select 
                  value={sortField}
                  onChange={e => setSortField(e.target.value as SortField)}
                  className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block px-4 py-2"
                >
                  <option value="year">Yıl</option>
                  <option value="title">Başlık</option>
                </select>
                <Button 
                  variant="secondary" 
                  size="sm"
                  onClick={() => setSortOrder(o => o === "asc" ? "desc" : "asc")}
                  className="px-4"
                >
                  {sortOrder === "asc" ? "A-Z / Eskiden Yeniye" : "Z-A / Yeniden Eskiye"}
                </Button>
              </div>
            </div>

            {/* YÜKLENİYOR */}
            {loading && (
              <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                <p className="ml-4 text-gray-500 text-lg">Projeler Yükleniyor...</p>
              </div>
            )}

            {/* PROJE LİSTESİ */}
            {!loading && filtered.length === 0 && !error && (
              <div className="text-center py-16 bg-gray-50 dark:bg-gray-800/30 rounded-2xl border border-dashed border-gray-300 dark:border-gray-700">
                <p className="text-xl text-gray-500 dark:text-gray-400">Eşleşen proje bulunamadı.</p>
              </div>
            )}

            {!loading && filtered.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filtered.map(project => (
                  <Card 
                    key={project.id}
                    variant="elevated"
                    title={project.title}
                    image={project.image}
                    imageAlt={`${project.title} ekran goruntusu`}
                  >
                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map(t => (
                        <span 
                          key={t}
                          className="bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 border border-blue-100 dark:border-blue-800 text-xs px-2.5 py-1 rounded-md font-medium"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex justify-between items-center text-xs text-gray-500 dark:text-gray-400 mt-auto pt-4 border-t border-gray-100 dark:border-gray-800">
                      <span className="font-semibold">{project.year}</span>
                      <span className="uppercase tracking-wider px-2 py-0.5 bg-gray-100 dark:bg-gray-800 rounded-sm">{project.category}</span>
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {/* SONUÇ SAYISI */}
            {!loading && (
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-8 text-center bg-gray-50 rounded-full dark:bg-gray-800 inline-block px-4 py-1.5 mx-auto w-full md:w-auto md:flex shadow-sm">
                {filtered.length} / {projects.length} proje gösteriliyor
              </p>
            )}
          </div>
        </section>

        {/* İletişim Formu */}
        <section id="iletisim" className="py-20 px-4 bg-gray-50 dark:bg-gray-950">
          <div className="max-w-xl mx-auto bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-gray-800">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
              Bize Ulaşın
            </h2>
            <form className="space-y-5" onSubmit={e => e.preventDefault()}>
              <Input id="name" label="Ad Soyad" required placeholder="İsim Soyisim" />
              <Input id="email" label="E-posta" type="email" required placeholder="ornek@posta.com" />
              <div className="space-y-1.5">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Mesajınız
                </label>
                <textarea 
                  id="message" 
                  rows={5} 
                  required 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 outline-none dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700 transition-all shadow-sm" 
                  placeholder="Mesajınızı buraya yazın..."
                />
              </div>
              <Button variant="primary" size="lg" type="submit" className="w-full mt-2">
                Mesajı Gönder
              </Button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-auto bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800 text-center py-8 px-4 text-gray-500 dark:text-gray-400">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm font-medium">&copy; 2025 Salih A. Tüm hakları saklıdır.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">GitHub</a>
            <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
