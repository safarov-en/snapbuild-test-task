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
      text: 'Идеальное попадание в нашу дизайн-систему! Генератор подхватывает наши токены из Figma и отдает верстку, которую не стыдно выкатывать в прод.',
      rating: 5,
    },
    {
      author: 'Артем Левин',
      role: 'Co-Founder',
      company: 'SaaS Startup',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      text: 'Сократили расходы на верстку промо-материалов и презентаций в 4 раза. AI-инструменты Снэпбилд — это настоящий буст для стартапа.',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto" id="reviews">
      <div className="text-center mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
          Отзывы & Результаты
        </span>
        <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-4 text-white">
          Что говорят наши клиенты
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
          Более 200 продуктовых команд уже ускорили производство контента в разы.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {reviews.map((rev, idx) => (
          <div key={idx} className="snap-card rounded-2xl p-8 flex flex-col justify-between relative">
            <Quote className="w-10 h-10 text-indigo-500/20 absolute top-6 right-6" />
            <div>
              <div className="flex items-center gap-1 mb-4 text-amber-400">
                {[...Array(rev.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6 italic">
                "{rev.text}"
              </p>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-white/5">
              <img
                src={rev.avatar}
                alt={rev.author}
                className="w-12 h-12 rounded-full object-cover border border-indigo-500/30"
              />
              <div>
                <h4 className="text-white font-semibold text-sm">{rev.author}</h4>
                <p className="text-gray-400 text-xs">{rev.role} • <span className="text-indigo-400">{rev.company}</span></p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};