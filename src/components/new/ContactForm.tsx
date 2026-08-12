import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', telegram: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Укажите ваше имя';
    if (!formData.email.trim()) {
      newErrors.email = 'Укажите ваш email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Введите корректный email';
    }
    if (!formData.message.trim()) newErrors.message = 'Напишите ваше сообщение';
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
    <section className="py-16 px-4 max-w-4xl mx-auto" id="contact">
      <div className="snap-card p-8 md:p-12 border border-black/5 bg-white">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-semibold text-black mb-2">
            Готовы попробовать Снэпбилд?
          </h2>
          <p className="text-[#5A5B62] text-sm">
            Оставьте заявку, и мы продемонстрируем возможности на вашей дизайн-системе.
          </p>
        </div>

        {isSubmitted ? (
          <div className="text-center py-10 bg-[#F5F5F7] rounded-2xl p-6">
            <CheckCircle2 className="w-12 h-12 text-black mx-auto mb-3" />
            <h3 className="text-xl font-bold text-black mb-2">Заявка отправлена!</h3>
            <p className="text-[#5A5B62] text-xs max-w-md mx-auto mb-4">
              Мы свяжемся с вами в ближайшее время.
            </p>
            <button
              onClick={() => {
                setIsSubmitted(false);
                setFormData({ name: '', email: '', telegram: '', message: '' });
              }}
              className="px-5 py-2 bg-black text-white text-xs rounded-xl hover:bg-zinc-800 transition-all cursor-pointer"
            >
              Отправить ещё
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-black mb-2">Имя *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                    if (errors.name) setErrors({ ...errors, name: '' });
                  }}
                  placeholder="Алексей"
                  className={`w-full bg-[#F5F5F7] border ${
                    errors.name ? 'border-rose-500' : 'border-black/5 focus:border-black'
                  } rounded-xl px-4 py-3 text-xs text-black placeholder-gray-400 outline-none transition-all`}
                />
                {errors.name && (
                  <p className="text-rose-500 text-[11px] mt-1 flex items-center gap-1 font-medium">
                    <AlertCircle className="w-3 h-3" /> {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-black mb-2">Email *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                    if (errors.email) setErrors({ ...errors, email: '' });
                  }}
                  placeholder="alex@company.com"
                  className={`w-full bg-[#F5F5F7] border ${
                    errors.email ? 'border-rose-500' : 'border-black/5 focus:border-black'
                  } rounded-xl px-4 py-3 text-xs text-black placeholder-gray-400 outline-none transition-all`}
                />
                {errors.email && (
                  <p className="text-rose-500 text-[11px] mt-1 flex items-center gap-1 font-medium">
                    <AlertCircle className="w-3 h-3" /> {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-black mb-2">Telegram</label>
              <input
                type="text"
                value={formData.telegram}
                onChange={(e) => setFormData({ ...formData, telegram: e.target.value })}
                placeholder="@username"
                className="w-full bg-[#F5F5F7] border border-black/5 focus:border-black rounded-xl px-4 py-3 text-xs text-black placeholder-gray-400 outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-black mb-2">Сообщение *</label>
              <textarea
                rows={4}
                value={formData.message}
                onChange={(e) => {
                  setFormData({ ...formData, message: e.target.value });
                  if (errors.message) setErrors({ ...errors, message: '' });
                }}
                placeholder="Расскажите о вашей задаче..."
                className={`w-full bg-[#F5F5F7] border ${
                  errors.message ? 'border-rose-500' : 'border-black/5 focus:border-black'
                } rounded-xl px-4 py-3 text-xs text-black placeholder-gray-400 outline-none transition-all resize-none`}
              />
              {errors.message && (
                <p className="text-rose-500 text-[11px] mt-1 flex items-center gap-1 font-medium">
                  <AlertCircle className="w-3 h-3" /> {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 snap-btn-primary text-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? <span>Отправка...</span> : <><Send className="w-4 h-4" /><span>Отправить заявку</span></>}
            </button>
          </form>
        )}
      </div>
    </section>
  );
};