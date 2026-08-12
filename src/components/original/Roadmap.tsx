import React from 'react';
import { CheckCircle2, Clock } from 'lucide-react';

export const Roadmap: React.FC = () => {
  const steps = [
    { quarter: 'Q1 2026', title: 'Синхронизация с Figma', desc: 'Импорт токенов и двусторонняя связка компонентов.', status: 'done' },
    { quarter: 'Q2 2026', title: 'AI-генератор баннеров', desc: 'Масштабирование рекламных креативов в 1 клик.', status: 'done' },
    { quarter: 'Q3 2026', title: 'Генерация Видео', desc: 'Автоматическое создание ролика из готового лендинга.', status: 'in-progress' },
    { quarter: 'Q4 2026', title: 'A/B тесты', desc: 'Сплит-тестирование гипотез внутри кабинета.', status: 'planned' },
  ];

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto" id="roadmap">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-semibold text-black tracking-tight mb-2">
          Дорожная карта
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step, idx) => (
          <div key={idx} className="snap-card p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-bold text-black tracking-wider uppercase">{step.quarter}</span>
                {step.status === 'done' ? (
                  <span className="flex items-center gap-1 text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    <CheckCircle2 className="w-3 h-3" /> Готово
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-[10px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                    <Clock className="w-3 h-3" /> В работе
                  </span>
                )}
              </div>
              <h3 className="text-base font-bold text-black mb-1">{step.title}</h3>
              <p className="text-[#5A5B62] text-xs leading-relaxed">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};