import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    { q: 'Как Снэпбилд учитывает нашу дизайн-систему?', a: 'Вы подгружаете токены из Figma или CSS-файла. AI-движок генератора использует их как жесткие ограничения.' },
    { q: 'Можем ли мы выгрузить чистый код?', a: 'Да, платформа поддерживает экспорт в чистый HTML/CSS, React или Vue компоненты.' },
    { q: 'Нужны ли навыки программирования?', a: 'Нет, интерфейс разработан для маркетологов и дизайнеров.' },
    { q: 'Есть ли бесплатный период?', a: 'Да, тариф Starter доступен бесплатно навсегда.' }
  ];

  return (
    <section className="py-16 px-4 max-w-4xl mx-auto" id="faq">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-semibold text-black mb-2">Часто задаваемые вопросы</h2>
      </div>

      <div className="space-y-3">
        {faqs.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={idx} className="snap-card overflow-hidden">
              <button
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full text-left p-5 flex items-center justify-between gap-4 font-semibold text-black text-sm focus:outline-none cursor-pointer"
              >
                <span>{item.q}</span>
                <ChevronDown className={`w-4 h-4 text-black transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              {isOpen && (
                <div className="px-5 pb-5 text-[#5A5B62] text-xs leading-relaxed border-t border-black/5 pt-3">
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