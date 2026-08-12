import React from 'react';
import { CheckCircle2, Clock } from 'lucide-react';

export const Roadmap: React.FC = () => {
  const steps = [
    {
      quarter: 'Q1 2026',
      title: 'Синхронизация с Figma',
      desc: 'Автоматический импорт токенов и двусторонняя связка компонентов.',
      status: 'done',
    },
    {
      quarter: 'Q2 2026',
      title: 'AI-генератор баннеров',
      desc: 'Масштабирование рекламных креативов под 15 форматов в 1 клик.',
      status: 'done',
    },
    {
      quarter: 'Q3 2026',
      title: 'Генерация Видео & Анимаций',
      desc: 'Автоматическое создание видеопромо из готовых лендингов.',
      status: 'in-progress',
    },
    {
      quarter: 'Q4 2026',
      title: 'Мультилендинги & A/B тесты',
      desc: 'Сплит-тестирование гипотез прямо внутри кабинета Снэпбилд.',
      status: 'planned',
    },
  ];

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto" id="roadmap">
      <div className="text-center mb-16">
        <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
          Развитие
        </span>
        <h2 className="text-3xl md:text-5xl font-bold mt-4 text-white">
          Дорожная карта продукта
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step, idx) => (
          <div key={idx} className="snap-card rounded-2xl p-6 flex flex-col justify-between relative">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-indigo-400 tracking-wider uppercase">
                  {step.quarter}
                </span>
                {step.status === 'done' ? (
                  <span className="flex items-center gap-1 text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    <CheckCircle2 className="w-3 h-3" /> Реализовано
                  </span>
                ) : step.status === 'in-progress' ? (
                  <span className="flex items-center gap-1 text-xs text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                    <Clock className="w-3 h-3" /> В разработке
                  </span>
                ) : (
                  <span className="text-xs text-gray-500 bg-gray-500/10 px-2 py-0.5 rounded-full border border-gray-500/20">
                    Запланировано
                  </span>
                )}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};