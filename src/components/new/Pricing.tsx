import React, { useState } from 'react';
import { Check } from 'lucide-react';

export const Pricing: React.FC = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    {
      name: 'Starter',
      description: 'Для фрилансеров и гипотез',
      priceMonthly: '0 ₽',
      priceAnnual: '0 ₽',
      features: ['До 3 сайтов и генераций', 'Базовые шаблоны', 'Экспорт в HTML/CSS'],
      cta: 'Начать бесплатно',
      popular: false,
    },
    {
      name: 'Pro',
      description: 'Для дизайнеров и маркетологов',
      priceMonthly: '2 490 ₽',
      priceAnnual: '1 990 ₽',
      period: '/ мес',
      features: [
        'Безлимитное создание сайтов и баннеров',
        'Полная интеграция с вашей дизайн-системой',
        'AI-генерация видео и презентаций',
        'Приоритетная поддержка 24/7',
      ],
      cta: 'Попробуйте Pro бесплатно',
      popular: true,
    },
    {
      name: 'Enterprise',
      description: 'Для крупных продуктовых команд',
      priceMonthly: 'Индивидуально',
      priceAnnual: 'Индивидуально',
      features: ['Всё из Pro без ограничений', 'On-Premise / Частное облако', 'SSO и разграничение прав'],
      cta: 'Связаться с нами',
      popular: false,
    },
  ];

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto" id="pricing">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-semibold text-black tracking-tight mb-4">
          Тарифные планы
        </h2>
        <p className="text-[#5A5B62] text-base md:text-lg">Масштабируйте производство материалов без переплат</p>
        <div className="inline-flex items-center gap-3 bg-white p-1.5 rounded-full border border-black/10 mt-6 shadow-sm">
          <button
            onClick={() => setIsAnnual(false)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              !isAnnual ? 'bg-black text-white' : 'text-[#5A5B62]'
            }`}
          >
            Помесячно
          </button>
          <button
            onClick={() => setIsAnnual(true)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              isAnnual ? 'bg-black text-white' : 'text-[#5A5B62]'
            }`}
          >
            За год (-20%)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`snap-card p-8 flex flex-col justify-between relative ${
              plan.popular ? 'border-black ring-1 ring-black/10' : ''
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                Популярный
              </div>
            )}

            <div>
              <h3 className="text-xl font-bold text-black mb-1">{plan.name}</h3>
              <p className="text-[#5A5B62] text-xs mb-6 min-h-[32px]">{plan.description}</p>

              <div className="mb-6 flex items-baseline gap-1">
                <span className="text-3xl md:text-4xl font-extrabold text-black">
                  {isAnnual ? plan.priceAnnual : plan.priceMonthly}
                </span>
                {plan.period && <span className="text-[#5A5B62] text-xs">{plan.period}</span>}
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-black font-medium">
                    <Check className="w-4 h-4 text-black shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              className={`w-full py-3 rounded-xl font-semibold text-xs transition-all cursor-pointer ${
                plan.popular ? 'snap-btn-primary' : 'bg-[#F5F5F7] hover:bg-zinc-200 text-black'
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