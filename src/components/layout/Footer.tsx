import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-black/5 py-10 px-4 bg-[#F2F2F4]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#5A5B62]">
        <div className="flex items-center gap-2 text-black font-extrabold text-base">
          <span>снэпбилд</span>
        </div>

        <p>© {new Date().getFullYear()} Снэпбилд · Тестовое задание Fullstack Developer</p>

        <div className="flex items-center gap-6 font-medium">
          <a href="https://snapbuild.ru/" target="_blank" rel="noreferrer" className="hover:text-black transition-colors">Snapbuild.ru</a>
          <a href="https://ochen.digital/" target="_blank" rel="noreferrer" className="hover:text-black transition-colors">Студия Очень.</a>
        </div>
      </div>
    </footer>
  );
};