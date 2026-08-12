import React from 'react';
import { Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 py-12 px-4 bg-[#0B0C10]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2 text-white font-bold text-lg">
          <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span>снэпбилд</span>
        </div>

        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} снэпбилд · Тестовое задание Fullstack Developer
        </p>

        <div className="flex items-center gap-6 text-sm text-gray-400">
          <a href="https://snapbuild.ru/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Snapbuild.ru</a>
          <a href="https://ochen.digital/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Студия Очень.</a>
        </div>
      </div>
    </footer>
  );
};