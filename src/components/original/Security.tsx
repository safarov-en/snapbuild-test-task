import React from 'react';
import { ShieldCheck, Lock, Key, Server } from 'lucide-react';

export const Security: React.FC = () => {
  const items = [
    { title: 'Изоляция дизайн-токенов', desc: 'Ваши стили и брендовые активы хранятся в защищенном контуре и доступны только вашей команде.', icon: Lock },
    { title: 'Соответствие ФЗ-152 и GDPR', desc: 'Все данные пользователей и собранные лиды обрабатываются в строгом соответствии с законодательством.', icon: ShieldCheck },
    { title: 'SSO и Ролевой доступ', desc: 'Авторизация через SAML / OAuth 2.0 с гибким разграничением прав для дизайнеров и маркетологов.', icon: Key },
    { title: '99.9% Uptime и CDN', desc: 'Сгенерированные лендинги раздаются через отказоустойчивые Edge-серверы с минимальным пингом.', icon: Server },
  ];

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto" id="security">
      <div className="text-center mb-16">
        <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
          Безопасность
        </span>
        <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-4 text-white">
          Защита данных корпоративного уровня
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
          Надежная инфраструктура для сохранения целостности вашего бренда и приватности пользователей.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((sec, idx) => {
          const Icon = sec.icon;
          return (
            <div key={idx} className="snap-card rounded-2xl p-8 flex items-start gap-5">
              <div className="w-12 h-12 rounded-xl bg-indigo-600/10 border border-indigo-600/20 text-indigo-400 flex items-center justify-center shrink-0">
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{sec.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{sec.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};