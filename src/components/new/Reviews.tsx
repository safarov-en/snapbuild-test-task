import React from 'react';
import { Star, Quote } from 'lucide-react';

export const Reviews: React.FC = () => {
  const reviews = [
    {
      author: 'Екатерина Белова',
      role: 'Head of Marketing',
      company: 'EdTech Platform',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      text: 'Благодаря Снэпбилд наш отдел маркетинга запускает по 10 промо-страниц в неделю без привлечения frontend-разработчиков. Конверсия выросла на 35%.',
      rating: 5,
    },
    {
      author: 'Михаил Захаров',
      role: 'Lead Product Designer',
      company: 'Fintech App',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      text: 'Идеальное попадание в нашу дизайн-систему! Генератор подхватывает токены и отдает верстку, которую не стыдно выкатывать в прод.',
      rating: 5,
    },
    {
      author: 'Артем Левин',
      role: 'Co-Founder',
      company: 'SaaS Startup',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      text: 'Сократили расходы на верстку промо-материалов и презентаций в 4 раза. Настоящий буст для стартапа.',
      rating: 5,
    },
  ];

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto" id="reviews">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-5xl font-semibold text-black tracking-tight mb-3">
          Отзывы команд
        </h2>
        <p className="text-[#5A5B62] max-w-2xl mx-auto text-base md:text-lg">
          Более 200 продуктовых команд ускорили производство контента.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((rev, idx) => (
          <div key={idx} className="snap-card p-8 flex flex-col justify-between relative">
            <Quote className="w-8 h-8 text-black/10 absolute top-6 right-6" />
            <div>
              <div className="flex items-center gap-1 mb-4 text-amber-500">
                {[...Array(rev.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-black text-xs md:text-sm leading-relaxed mb-6 font-medium">
                "{rev.text}"
              </p>
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-black/5">
              <img
                src={rev.avatar}
                alt={rev.author}
                className="w-10 h-10 rounded-full object-cover border border-black/10"
              />
              <div>
                <h4 className="text-black font-bold text-xs">{rev.author}</h4>
                <p className="text-[#5A5B62] text-[11px]">{rev.role} • <span className="text-black font-semibold">{rev.company}</span></p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};