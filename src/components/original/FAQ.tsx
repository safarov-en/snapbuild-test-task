import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Как Снэпбилд учитывает нашу дизайн-систему?',
      a: 'Вы подгружаете токены (цвета, шрифты, скругления, сетки) из Figma или CSS-файла. AI-движок генератора использует их как жесткие ограничения.'
    },
    {
      q: 'Можем ли мы выгрузить чистый код?',
      a: 'Да, платформа поддерживает экспорт в чистый HTML/CSS, React или Vue компоненты без лишних зависимостей.'
    },
    {
      q: 'Нужны ли навыки программирования?',
      a: 'Нет, интерфейс разработан для маркетологов и дизайнеров. Верстка и логика создаются автоматически.'
    },
    {
      q: 'Есть ли бесплатный период?',
      a: 'Да, тариф Starter доступен бесплатно навсегда с базовыми ограничениями по количеству генераций.'
    }
  ];

  return (
    <section className="py-20 px-4 max-w-4xl mx-auto" id="faq">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Часто задаваемые вопросы</h2>
      </div>

      <div className="space-y-4">
        {faqs.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={idx} className="snap-card rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full text-left p-6 flex items-center justify-between gap-4 font-medium text-white focus:outline-none"
              >
                <span>{item.q}</span>
                <ChevronDown className={`w-5 h-5 text-indigo-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              {isOpen && (
                <div className="px-6 pb-6 text-gray-400 text-sm leading-relaxed border-t border-white/5 pt-4">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};