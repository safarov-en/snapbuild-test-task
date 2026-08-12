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
    <section className="py-16 px-4 max-w-7xl mx-auto" id="features">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-semibold text-black tracking-tight mb-3">
          Возможности платформы
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <div key={idx} className="snap-card p-6 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#F5F5F7] border border-black/5 text-black flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-black mb-1">{feat.title}</h3>
                <p className="text-[#5A5B62] text-xs leading-relaxed">{feat.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};