import React, { useState } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0B0C10]/80 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 text-xl font-bold text-white tracking-tight">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
            <Sparkles className="w-5 h-5" />
          </div>
          <span>снэпбилд</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-gray-300 font-medium">
          <a href="#features" className="hover:text-white transition-colors">Возможности</a>
          <a href="#use-cases" className="hover:text-white transition-colors">Сценарии</a>
          <a href="#integrations" className="hover:text-white transition-colors">Интеграции</a>
          <a href="#pricing" className="hover:text-white transition-colors">Тарифы</a>
          <a href="#reviews" className="hover:text-white transition-colors">Отзывы</a>
          <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
        </nav>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all shadow-lg shadow-indigo-600/20"
        >
          Попробуйте бесплатно
        </a>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-400 hover:text-white focus:outline-none"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      {isOpen && (
        <nav className="md:hidden bg-[#13151C] border-b border-white/10 px-4 py-6 flex flex-col gap-4 text-gray-300">
          <a href="#features" onClick={() => setIsOpen(false)}>Возможности</a>
          <a href="#use-cases" onClick={() => setIsOpen(false)}>Сценарии</a>
          <a href="#integrations" onClick={() => setIsOpen(false)}>Интеграции</a>
          <a href="#pricing" onClick={() => setIsOpen(false)}>Тарифы</a>
          <a href="#reviews" onClick={() => setIsOpen(false)}>Отзывы</a>
          <a href="#faq" onClick={() => setIsOpen(false)}>FAQ</a>
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="w-full text-center py-3 bg-indigo-600 text-white rounded-xl font-medium"
          >
            Попробуйте бесплатно
          </a>
        </nav>
      )}
    </header>
  );
};