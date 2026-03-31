export default function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
            &copy; {new Date().getFullYear()} Salih A. Tüm hakları saklıdır.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-sm font-medium">
              GitHub
            </a>
            <a href="#" className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-sm font-medium">
              LinkedIn
            </a>
            <a href="#" className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-sm font-medium">
              Twitter
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
