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
    <section className="py-20 px-4 max-w-7xl mx-auto" id="integrations">
      <div className="text-center mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
          Экосистема
        </span>
        <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-4 text-white">
          Бесшовная интеграция с вашим стеком
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
          Подключайте привычные инструменты работы с дизайном, аналитикой и данными в пару кликов.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeCategory === cat.id
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-white/5 text-gray-400 hover:text-white border border-white/5'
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
            <div key={item.name} className="snap-card rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${
                    item.status === 'Готово' 
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                      : item.status === 'Бета'
                      ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      : 'bg-gray-500/10 text-gray-400 border-gray-500/20'
                  }`}>
                    {item.status}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.name}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};