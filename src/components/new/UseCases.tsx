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
        'Интеграция с Яндекс.Метрикой out-of-the-box',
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
      description: 'Генерируйте персонализированные интерактивные презентации и коммерческие предложения под каждого клиента.',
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
        'Адаптивность под мобильные устройства',
      ]
    }
  ];

  const currentCase = cases[activeTab];
  const Icon = currentCase.icon;

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto" id="use-cases">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-5xl font-semibold text-black tracking-tight mb-3">
          Решения для бизнеса
        </h2>
      </div>
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {cases.map((c, idx) => {
          const TabIcon = c.icon;
          return (
            <button
              key={c.id}
              onClick={() => setActiveTab(idx)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeTab === idx
                  ? 'bg-black text-white shadow-sm'
                  : 'bg-white text-[#5A5B62] border border-black/5 hover:border-black/20'
              }`}
            >
              <TabIcon className="w-3.5 h-3.5" />
              <span>{c.title}</span>
            </button>
          );
        })}
      </div>
      <div className="snap-card p-8 md:p-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div>
          <div className="inline-flex items-center gap-2 text-emerald-700 text-xs font-bold mb-3 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            {currentCase.metrics}
          </div>
          <h3 className="text-2xl font-bold text-black mb-3">
            {currentCase.title}
          </h3>
          <p className="text-[#5A5B62] text-sm md:text-base mb-6 leading-relaxed">
            {currentCase.description}
          </p>
          <ul className="space-y-2.5">
            {currentCase.bullets.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs text-black font-medium">
                <div className="w-1.5 h-1.5 rounded-full bg-black mt-1.5 shrink-0" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-[#F5F5F7] border border-black/5 rounded-2xl p-8 flex flex-col justify-center items-center text-center min-h-[240px]">
          <Icon className="w-12 h-12 text-black mb-3" />
          <p className="text-[#5A5B62] text-xs max-w-xs">
            Интерактивный сценарий работы шаблона «{currentCase.title}»
          </p>
        </div>
      </div>
    </section>
  );
};