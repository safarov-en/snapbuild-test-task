import React from 'react';
import { ArrowRight, Sparkles, Play } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-24 pb-20 px-4 max-w-7xl mx-auto text-center overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/20 blur-[120px] rounded-full -z-10 pointer-events-none" />

      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-8">
        <Sparkles className="w-3.5 h-3.5" /> Платформа нового поколения
      </div>

      <h1 className="text-4xl md:text-7xl font-extrabold text-white tracking-tight mb-6 max-w-4xl mx-auto leading-tight">
        Создавайте сайты, баннеры и видео в вашей <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">дизайн-системе</span>
      </h1>

      <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
        Снэпбилд объединяет мощности генеративного ИИ и правила вашего бренда для мгновенного производства маркетингового контента.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <a
          href="#contact"
          className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl transition-all shadow-xl shadow-indigo-600/25 flex items-center justify-center gap-2"
        >
          <span>Начать работу</span>
          <ArrowRight className="w-5 h-5" />
        </a>
        <a
          href="#use-cases"
          className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-medium rounded-xl border border-white/10 transition-all flex items-center justify-center gap-2"
        >
          <Play className="w-4 h-4 text-indigo-400 fill-indigo-400" />
          <span>Посмотреть демо</span>
        </a>
      </div>
    </section>
  );
};