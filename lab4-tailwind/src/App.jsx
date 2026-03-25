import React, { useState } from 'react';
import Portfolio from './pages/Portfolio';
import UIKit from './pages/UIKit';
import Button from './components/Button';

function App() {
  const [currentView, setCurrentView] = useState('portfolio');

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 transition-colors">
      {/* Kayan Menü ve Ayarlar (Tema + Sayfa Geçişi) */}
      <div className="fixed top-4 right-4 z-50 flex items-center gap-2 bg-white/80 dark:bg-gray-900/80 backdrop-blur backdrop-saturate-150 p-2 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
        <Button 
          variant={currentView === 'portfolio' ? 'primary' : 'ghost'} 
          size="sm" 
          onClick={() => setCurrentView('portfolio')}
        >
          Portföy
        </Button>
        <Button 
          variant={currentView === 'uikit' ? 'primary' : 'ghost'} 
          size="sm" 
          onClick={() => setCurrentView('uikit')}
        >
          UI Kit
        </Button>
        <div className="w-px h-6 bg-gray-300 dark:bg-gray-700 mx-1"></div>
        <button
          onClick={() => document.documentElement.classList.toggle('dark')}
          className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 w-8 h-8 flex items-center justify-center rounded-full hover:scale-110 transition-transform"
          aria-label="Tema değiştir"
        >
          <span className="dark:hidden" aria-hidden="true">&#9790;</span>
          <span className="hidden dark:inline" aria-hidden="true">&#9728;</span>
        </button>
      </div>

      {/* Sayfa Gösterimi */}
      {currentView === 'portfolio' ? <Portfolio /> : <UIKit />}
    </div>
  );
}

export default App;
