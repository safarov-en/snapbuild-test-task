import React, { useState } from 'react';
import { Check } from 'lucide-react';

export const Pricing: React.FC = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    {
      name: 'Starter',
      description: 'Для фрилансеров и небольших гипотез',
      priceMonthly: '0 ₽',
      priceAnnual: '0 ₽',
      features: [
        'До 3 сайтов и генераций',
        'Базовые шаблоны дизайн-системы',
        'Экспорт в HTML/CSS',
        'Поддержка в сообществе',
      ],
      cta: 'Начать бесплатно',
      popular: false,
    },
    {
      name: 'Pro',
      description: 'Для профессиональных дизайнеров и маркетологов',
      priceMonthly: '2 490 ₽',
      priceAnnual: '1 990 ₽',
      period: '/ мес',
      features: [
        'Безлимитное создание сайтов и баннеров',
        'Полная интеграция с вашей дизайн-системой',
        'AI-генерация видео и презентаций',
        'Кастомный домен и публикация',
        'Приоритетная поддержка 24/7',
      ],
      cta: 'Попробуйте Pro бесплатно',
      popular: true,
    },
    {
      name: 'Enterprise',
      description: 'Для команд и крупных продуктовых компаний',
      priceMonthly: 'Индивидуально',
      priceAnnual: 'Индивидуально',
      features: [
        'Всё из Pro без ограничений',
        'Выделенный сервер и On-Premise',
        'SSO и разграничение прав доступа',
        'Персональный менеджер и SLA',
        'Обучение команды',
      ],
      cta: 'Связаться с нами',
      popular: false,
    },
  ];

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto" id="pricing">
      <div className="text-center mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
          Гибкие тарифы
        </span>
        <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-4 text-white">
          Выберите план для ваших задач
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
          Масштабируйте производство контента и лендингов без переплат.
        </p>
        <div className="flex items-center justify-center mt-8 gap-4">
          <span className={`text-sm ${!isAnnual ? 'text-white font-medium' : 'text-gray-400'}`}>
            Оплата помесячно
          </span>
          <button
            onClick={() => setIsAnnual(!isAnnual)}
            className="w-14 h-8 bg-gray-800 rounded-full p-1 relative border border-white/10 transition-colors focus:outline-none"
          >
            <div
              className={`w-6 h-6 bg-indigo-500 rounded-full transition-transform ${
                isAnnual ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
          <span className={`text-sm flex items-center gap-2 ${isAnnual ? 'text-white font-medium' : 'text-gray-400'}`}>
            Оплата за год
            <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/30">
              -20%
            </span>
          </span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`snap-card rounded-2xl p-8 flex flex-col justify-between relative ${
              plan.popular ? 'border-indigo-500/50 shadow-indigo-500/10 shadow-2xl' : ''
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-semibold px-4 py-1 rounded-full uppercase tracking-wider">
                Популярный выбор
              </div>
            )}

            <div>
              <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
              <p className="text-gray-400 text-sm mb-6 min-h-[40px]">{plan.description}</p>

              <div className="mb-6 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-white">
                  {isAnnual ? plan.priceAnnual : plan.priceMonthly}
                </span>
                {plan.period && <span className="text-gray-400 text-sm">{plan.period}</span>}
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-gray-300">
                    <Check className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              className={`w-full py-3 rounded-xl font-medium transition-all ${
                plan.popular
                  ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
              }`}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};