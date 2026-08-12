import React from 'react';
import { ShieldCheck, Lock, Key, Server } from 'lucide-react';

export const Security: React.FC = () => {
  const items = [
    { title: 'Изоляция дизайн-токенов', desc: 'Ваши стили и брендовые активы хранятся в защищенном контуре.', icon: Lock },
    { title: 'Соответствие 152-ФЗ', desc: 'Данные пользователей обрабатываются в строгом соответствии с законодательством.', icon: ShieldCheck },
    { title: 'SSO и Ролевой доступ', desc: 'Авторизация через SAML / OAuth 2.0 с разграничением прав.', icon: Key },
    { title: '99.9% Uptime и CDN', desc: 'Лендинги раздаются через отказоустойчивые Edge-серверы.', icon: Server },
  ];

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto" id="security">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-semibold text-black tracking-tight mb-3">
          Безопасность без компромиссов
        </h2>
        <p className="text-[#5A5B62] max-w-2xl mx-auto text-base">
          Развертывание в частном облаке с полным соответствием корпоративным ИБ-требованиям.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((sec, idx) => {
          const Icon = sec.icon;
          return (
            <div key={idx} className="snap-card p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#F5F5F7] border border-black/5 text-black flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-black mb-1">{sec.title}</h3>
                <p className="text-[#5A5B62] text-xs leading-relaxed">{sec.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};