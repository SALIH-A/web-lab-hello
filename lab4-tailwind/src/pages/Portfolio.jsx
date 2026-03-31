import React from 'react';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 transition-colors text-gray-900 dark:text-white pb-12">
      {/* Skip Link */}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 bg-blue-800 text-white p-2 z-50">
        Ana içeriğe atla
      </a>

      {/* Header & Navigasyon */}
      <header className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col sm:flex-row justify-between items-center gap-3">
          <h1 className="text-xl font-bold text-blue-800 dark:text-blue-300">
            Salih A.
          </h1>
          <nav aria-label="Ana navigasyon">
            <ul className="flex flex-wrap gap-2 text-sm">
              <li>
                <a href="#hakkimda" className="px-3 py-1 rounded-md text-gray-700 dark:text-gray-300 hover:bg-blue-100 dark:hover:bg-gray-800 transition-colors">
                  Hakkımda
                </a>
              </li>
              <li>
                <a href="#projeler" className="px-3 py-1 rounded-md text-gray-700 dark:text-gray-300 hover:bg-blue-100 dark:hover:bg-gray-800 transition-colors">
                  Projeler
                </a>
              </li>
              <li>
                <a href="#iletisim" className="px-3 py-1 rounded-md text-gray-700 dark:text-gray-300 hover:bg-blue-100 dark:hover:bg-gray-800 transition-colors">
                  İletişim
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main-content">
        {/* Hakkımda Bölümü */}
        <section id="hakkimda" className="py-16 px-4">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-8">
            <figure className="shrink-0 flex flex-col items-center">
              {/* placeholder for profil.jpg */}
              <div className="w-40 h-40 rounded-full bg-gray-300 dark:bg-gray-800 object-cover shadow-lg flex items-center justify-center text-4xl">👨‍💻</div>
            </figure>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 text-center md:text-left">
                Hakkımda
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                Frontend geliştirici olarak modern web teknolojileriyle kullanıcı dostu arayüzler oluşturuyorum. Temiz kod yazmayı, erişilebilirliği (a11y) ve tasarım sistemlerini (design tokens, components) projelerime entegre etmeyi seviyorum.
              </p>
              <ul className="flex flex-wrap gap-2">
                <li className="bg-blue-800 text-white px-3 py-1 rounded-full text-sm">React</li>
                <li className="bg-blue-800 text-white px-3 py-1 rounded-full text-sm">Tailwind CSS</li>
                <li className="bg-blue-800 text-white px-3 py-1 rounded-full text-sm">JavaScript/ES6+</li>
                <li className="bg-blue-800 text-white px-3 py-1 rounded-full text-sm">Semantik HTML</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Projelerim Bölümü */}
        <section id="projeler" className="py-16 px-4 bg-gray-50 dark:bg-gray-900 border-y border-gray-200 dark:border-gray-800">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-10">
              Projelerim
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card variant="elevated" title="E-Ticaret Sitesi" image="https://placehold.co/600x400/1a1a2e/e94560?text=E-Ticaret&font=Inter" imageAlt="E-Ticaret arayuzu">
                React ve Node.js ile geliştirilen tam kapsamlı e-ticaret uygulaması. Alışveriş sepeti ve güvenli ödeme işlemleri içerir.
              </Card>
              <Card variant="elevated" title="Kişisel Blog" image="https://placehold.co/600x400/16213e/0f3460?text=Blog+App&font=Inter" imageAlt="Blog yazisi listesi">
                Tailwind CSS ve Next.js kullanılarak kodlanan Markdown destekli kişisel blog sistemi.
              </Card>
              <Card variant="elevated" title="Portföy V2" image="https://placehold.co/600x400/1a1a2e/533483?text=Portfolio&font=Inter" imageAlt="Portfoy sayfasi screenshot">
                Öncesinde saf CSS, sonrasında Tailwind Component yaklaşımıyla (React) sıfırdan yeniden yazılan portföy projesi.
              </Card>
            </div>
          </div>
        </section>

        {/* İletişim Formu */}
        <section id="iletisim" className="py-16 px-4">
          <div className="max-w-lg mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
              İletişim
            </h2>
            <form className="space-y-4" onSubmit={e => e.preventDefault()}>
              <Input id="name" label="Ad Soyad" required placeholder="İsim Soyisim" />
              <Input id="email" label="E-posta" type="email" required placeholder="ornek@posta.com" />
              <div className="space-y-1">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Mesajınız
                </label>
                <textarea id="message" rows="5" required className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600" placeholder="Mesajınızı buraya yazın..."></textarea>
              </div>
              <Button variant="primary" size="lg" type="submit" className="w-full">
                Gönder
              </Button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-12 bg-gray-100 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 text-center py-6 px-4 text-gray-500 dark:text-gray-400 text-sm">
        <p>&copy; 2025 Salih A. Tüm hakları saklıdır.</p>
      </footer>
    </div>
  );
}
