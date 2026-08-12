import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="pt-8 pb-12 px-4 max-w-7xl mx-auto" id="hero">
      <div className="bg-gradient-to-br from-white via-[#FFCDB3]/30 via-30% to-[#D4D6FF]/40 rounded-[32px] p-8 md:p-16 text-center border border-black/5 shadow-sm">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-semibold text-black tracking-tight mb-6 leading-[1.1]">
            Платформа, где все создается в рамках вашего бренда и дизайн-системы
          </h1>

          <p className="text-[#5A5B62] text-base md:text-lg max-w-2xl mx-auto mb-8 font-normal leading-relaxed">
            Подключите дизайн-систему к Снэпбилду, чтобы каждый участник команды мог создавать профессиональные материалы в фирменном стиле за минуты, а не дни.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center justify-center px-6 py-3.5 bg-white text-black text-sm font-semibold rounded-full shadow-md hover:shadow-lg transition-all"
          >
            <span className="snap-gradient-text">Начать сейчас</span>
          </a>
        </div>
      </div>
    </section>
  );
};