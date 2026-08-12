import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', telegram: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Укажите ваше имя';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Укажите ваш email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Введите корректный email (например, name@domain.com)';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Напишите ваше сообщение или задачу';
    }

    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };

  return (
    <section className="py-20 px-4 max-w-4xl mx-auto" id="contact">
      <div className="snap-card rounded-3xl p-8 md:p-12 border border-white/10">
        <div className="text-center mb-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
            Связаться с нами
          </span>
          <h2 className="text-3xl font-bold text-white mt-4 mb-2">
            Готовы ускорить разработку?
          </h2>
          <p className="text-gray-400 text-sm md:text-base">
            Оставьте заявку, и мы продемонстрируем возможности Снэпбилд на вашей дизайн-системе.
          </p>
        </div>

        {isSubmitted ? (
          <div className="text-center py-12 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-6">
            <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">Заявка успешно отправлена!</h3>
            <p className="text-gray-300 text-sm max-w-md mx-auto">
              Спасибо за обращение. Наш менеджер свяжется с вами в течение 15 минут.
            </p>
            <button
              onClick={() => {
                setIsSubmitted(false);
                setFormData({ name: '', email: '', telegram: '', message: '' });
              }}
              className="mt-6 px-6 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-sm transition-all"
            >
              Отправить ещё одну заявку
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Имя *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                    if (errors.name) setErrors({ ...errors, name: '' });
                  }}
                  placeholder="Алексей"
                  className={`w-full bg-white/5 border ${
                    errors.name ? 'border-rose-500 focus:ring-1 focus:ring-rose-500' : 'border-white/10 focus:border-indigo-500'
                  } rounded-xl px-4 py-3 text-white placeholder-gray-500 outline-none transition-colors`}
                />
                {errors.name && (
                  <p className="text-rose-400 text-xs mt-1.5 flex items-center gap-1.5 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Рабочий Email *
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                    if (errors.email) setErrors({ ...errors, email: '' });
                  }}
                  placeholder="alex@company.com"
                  className={`w-full bg-white/5 border ${
                    errors.email ? 'border-rose-500 focus:ring-1 focus:ring-rose-500' : 'border-white/10 focus:border-indigo-500'
                  } rounded-xl px-4 py-3 text-white placeholder-gray-500 outline-none transition-colors`}
                />
                {errors.email && (
                  <p className="text-rose-400 text-xs mt-1.5 flex items-center gap-1.5 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Telegram (необязательно)
              </label>
              <input
                type="text"
                value={formData.telegram}
                onChange={(e) => setFormData({ ...formData, telegram: e.target.value })}
                placeholder="@username"
                className="w-full bg-white/5 border border-white/10 focus:border-indigo-500 rounded-xl px-4 py-3 text-white placeholder-gray-500 outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Сообщение или задача *
              </label>
              <textarea
                rows={4}
                value={formData.message}
                onChange={(e) => {
                  setFormData({ ...formData, message: e.target.value });
                  if (errors.message) setErrors({ ...errors, message: '' });
                }}
                placeholder="Расскажите о вашем продукте..."
                className={`w-full bg-white/5 border ${
                  errors.message ? 'border-rose-500 focus:ring-1 focus:ring-rose-500' : 'border-white/10 focus:border-indigo-500'
                } rounded-xl px-4 py-3 text-white placeholder-gray-500 outline-none transition-colors resize-none`}
              />
              {errors.message && (
                <p className="text-rose-400 text-xs mt-1.5 flex items-center gap-1.5 font-medium">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <span>Отправка...</span>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>Отправить заявку</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  );
};