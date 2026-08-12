import React, { useState } from 'react';
import { Target, Palette, TrendingUp, Rocket } from 'lucide-react';

export const UseCases: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const cases = [
    {
      id: 'marketing',
      title: 'Маркетинг & Performance',
      icon: Target,
      metrics: '+140% к скорости запуска A/B тестов',
      description: 'Создавайте десятки уникальных посадочных страниц и рекламных баннеров за считанные минуты под разные сегменты аудитории.',
      bullets: [
        'Автоматический генератор UTM-уникальных страниц',
        'Быстрая замена офферов и призывов к действию (CTA)',
        'Интеграция с Яндекс.Метрикой и Google Analytics out-of-the-box',
      ]
    },
    {
      id: 'design',
      title: 'Дизайн-команды',
      icon: Palette,
      metrics: '100% соответствие брендбуку',
      description: 'Забудьте о рутинной адаптации баннеров под 15 разных размеров. Снэпбилд масштабирует графику с сохранением стилистики.',
      bullets: [
        'Использование токенов дизайн-системы компании',
        'Автоматический контроль контрастности и читаемости',
        'Синхронизация Figma-компонентов',
      ]
    },
    {
      id: 'sales',
      title: 'Отдел продаж',
      icon: TrendingUp,
      metrics: '-60% времени на подготовку КП',
      description: 'Генерируйте персонализированные интерактивные презентации и коммерческие предложения под каждого клиента прямо во время созвона.',
      bullets: [
        'Интерактивные калькуляторы стоимости',
        'Подстановка данных клиента из CRM',
        'Аналитика просмотров слайдов',
      ]
    },
    {
      id: 'product',
      title: 'Продуктовые команды',
      icon: Rocket,
      metrics: 'В 5 раз быстрее проверка MVP',
      description: 'Запускайте промо-страницы новых фич и проверяйте спрос без привлечения frontend-разработчиков.',
      bullets: [
        'Готовые формы сбора лидов и предзаказов',
        'Быстрый экспорт готового кода в проект',
        'Адаптивность под мобильные устройства по умолчанию',
      ]
    }
  ];

  const currentCase = cases[activeTab];
  const Icon = currentCase.icon;

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto" id="use-cases">
      <div className="text-center mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
          Сценарии
        </span>
        <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-4 text-white">
          Решения для любых задач бизнеса
        </h2>
      </div>
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {cases.map((c, idx) => {
          const TabIcon = c.icon;
          return (
            <button
              key={c.id}
              onClick={() => setActiveTab(idx)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm transition-all ${
                activeTab === idx
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-white/5 text-gray-400 hover:text-white border border-white/5'
              }`}
            >
              <TabIcon className="w-4 h-4" />
              <span>{c.title}</span>
            </button>
          );
        })}
      </div>
      <div className="snap-card rounded-3xl p-8 md:p-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div>
          <div className="inline-flex items-center gap-2 text-emerald-400 text-sm font-semibold mb-4 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            {currentCase.metrics}
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            {currentCase.title}
          </h3>
          <p className="text-gray-300 text-base md:text-lg mb-6 leading-relaxed">
            {currentCase.description}
          </p>
          <ul className="space-y-3">
            {currentCase.bullets.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-gray-300">
                <div className="w-2 h-2 rounded-full bg-indigo-400 mt-2 shrink-0" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-gradient-to-br from-indigo-900/30 to-purple-900/30 border border-white/10 rounded-2xl p-8 flex flex-col justify-center items-center text-center min-h-[280px]">
          <Icon className="w-16 h-16 text-indigo-400 mb-4 animate-pulse" />
          <p className="text-gray-400 text-sm max-w-xs">
            Интерактивный сценарий работы шаблона для блока «{currentCase.title}»
          </p>
        </div>
      </div>
    </section>
  );
};