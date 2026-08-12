import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 pt-4 px-4 bg-transparent pointer-events-none">
      <div className="max-w-[960px] mx-auto h-[52px] bg-white/80 backdrop-blur-md border border-black/5 rounded-2xl px-4 flex items-center justify-between shadow-sm pointer-events-auto">
        <a href="#" className="flex items-center gap-2 text-lg font-extrabold text-black tracking-tight">
          <span className="text-xl">снэпбилд</span>
        </a>
        <nav className="hidden md:flex items-center gap-1 text-xs text-black font-medium">
          <a href="#process" className="px-3 py-1.5 rounded-lg hover:bg-black/5 transition-colors">Продукт</a>
          <a href="#use-cases" className="px-3 py-1.5 rounded-lg hover:bg-black/5 transition-colors">Возможности</a>
          <a href="#integrations" className="px-3 py-1.5 rounded-lg hover:bg-black/5 transition-colors">Интеграции</a>
          <a href="#pricing" className="px-3 py-1.5 rounded-lg hover:bg-black/5 transition-colors">Тарифы</a>
          <a href="#reviews" className="px-3 py-1.5 rounded-lg hover:bg-black/5 transition-colors">Отзывы</a>
          <a href="#features" className="px-3 py-1.5 rounded-lg hover:bg-black/5 transition-colors">Безопасность</a>
          <a href="#faq" className="px-3 py-1.5 rounded-lg hover:bg-black/5 transition-colors">FAQ</a>
        </nav>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold bg-black hover:bg-zinc-800 text-white rounded-xl transition-all shadow-sm"
        >
          Начать сейчас
        </a>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-black focus:outline-none"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
      {isOpen && (
        <nav className="md:hidden mt-2 bg-white border border-black/10 rounded-2xl p-6 flex flex-col gap-3 text-black font-medium shadow-xl pointer-events-auto max-w-[960px] mx-auto">
          <a href="#process" onClick={() => setIsOpen(false)}>Продукт</a>
          <a href="#use-cases" onClick={() => setIsOpen(false)}>Возможности</a>
          <a href="#integrations" onClick={() => setIsOpen(false)}>Интеграции</a>
          <a href="#pricing" onClick={() => setIsOpen(false)}>Тарифы</a>
          <a href="#reviews" onClick={() => setIsOpen(false)}>Отзывы</a>
          <a href="#features" onClick={() => setIsOpen(false)}>Безопасность</a>
          <a href="#faq" onClick={() => setIsOpen(false)}>FAQ</a>
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="w-full text-center py-3 bg-black text-white rounded-xl font-medium"
          >
            Начать сейчас
          </a>
        </nav>
      )}
    </header>
  );
};