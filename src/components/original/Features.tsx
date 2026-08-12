import React from 'react';
import { Layout, Image, Video, Presentation, ShieldCheck, Zap } from 'lucide-react';

export const Features: React.FC = () => {
  const items = [
    { title: 'Генерация Лендингов', desc: 'Автоматическая верстка посадочных страниц из клика или промпта с адаптивностью.', icon: Layout },
    { title: 'Баннеры & Графика', desc: 'Масштабирование рекламных креативов во все размеры с соблюдением гайдлайнов.', icon: Image },
    { title: 'Промо-Видео', desc: 'Создание коротких анимационных роликов и видеопрезентаций из шаблонов.', icon: Video },
    { title: 'Презентации', desc: 'Слайды с интерактивными графиками для питчей и коммерческих предложений.', icon: Presentation },
    { title: 'Дизайн-система', desc: 'Полная синхронизация токенов, шрифтов, цветов и отступов компании.', icon: ShieldCheck },
    { title: 'Мгновенный экспорт', desc: 'Чистый HTML/CSS, React компоненты или публикация на наш CDN.', icon: Zap },
  ];

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto" id="features">
      <div className="text-center mb-16">
        <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
          Возможности
        </span>
        <h2 className="text-3xl md:text-5xl font-bold mt-4 text-white">
          Всё для контента в одной платформе
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <div key={idx} className="snap-card rounded-2xl p-8 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-indigo-600/10 border border-indigo-600/20 text-indigo-400 flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feat.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feat.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};