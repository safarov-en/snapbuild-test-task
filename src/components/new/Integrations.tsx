import React, { useState } from 'react';
import { Layers, Cpu, Database, Share2, Code2, Sparkles } from 'lucide-react';

export const Integrations: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'Все сервисы' },
    { id: 'design', label: 'Дизайн & UI' },
    { id: 'marketing', label: 'Маркетинг & Аналитика' },
    { id: 'dev', label: 'Разработка & API' },
  ];

  const items = [
    { name: 'Figma', category: 'design', desc: 'Синхронизация стилей и компонентов в реальном времени', icon: Layers, status: 'Готово' },
    { name: 'Notion', category: 'marketing', desc: 'Импорт контент-планов и автоматический парсинг текстов', icon: Share2, status: 'Готово' },
    { name: 'REST API & Webhooks', category: 'dev', desc: 'Полный доступ к генератору через программный интерфейс', icon: Code2, status: 'Готово' },
    { name: 'Telegram Bot', category: 'marketing', desc: 'Уведомления о заявках и быстрая генерация баннеров', icon: Sparkles, status: 'Готово' },
    { name: 'PostgreSQL / MySQL', category: 'dev', desc: 'Прямая подгрузка динамических данных в лендинги', icon: Database, status: 'Скоро' },
    { name: 'Make / Zapier', category: 'marketing', desc: 'Автоматизация сценариев генерации без кода', icon: Cpu, status: 'Бета' },
  ];

  const filtered = activeCategory === 'all' 
    ? items 
    : items.filter(item => item.category === activeCategory);

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto" id="integrations">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-5xl font-semibold text-black tracking-tight mb-3">
          Бесшовная интеграция с вашим стеком
        </h2>
        <p className="text-[#5A5B62] max-w-2xl mx-auto text-base md:text-lg">
          Подключайте привычные инструменты работы с дизайном, аналитикой и данными.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-black text-white shadow-sm'
                  : 'bg-white text-[#5A5B62] border border-black/5 hover:border-black/20'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.name} className="snap-card p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#F5F5F7] border border-black/5 flex items-center justify-center text-black">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${
                    item.status === 'Готово' 
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                      : item.status === 'Бета'
                      ? 'bg-amber-50 text-amber-700 border-amber-200'
                      : 'bg-gray-100 text-gray-600 border-gray-200'
                  }`}>
                    {item.status}
                  </span>
                </div>
                <h3 className="text-base font-bold text-black mb-1">{item.name}</h3>
                <p className="text-[#5A5B62] text-xs leading-relaxed">{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};