import { useState, type FormEvent } from "react";

// --- Form veri modeli ---
interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// --- Form hata modeli ---
interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

// --- Baslangic degerleri ---
const initialFormData: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // --- Dogrulama (Validation) ---
  function validate(data: ContactFormData): FormErrors {
    const newErrors: FormErrors = {};

    if (!data.name.trim()) {
      newErrors.name = "Ad soyad zorunludur.";
    } else if (data.name.trim().length < 2) {
      newErrors.name = "Ad soyad en az 2 karakter olmalıdır.";
    }

    if (!data.email.trim()) {
      newErrors.email = "E-posta zorunludur.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = "Geçerli bir e-posta adresi giriniz.";
    }

    if (!data.subject.trim()) {
      newErrors.subject = "Konu zorunludur.";
    }

    if (!data.message.trim()) {
      newErrors.message = "Mesaj zorunludur.";
    } else if (data.message.trim().length < 10) {
      newErrors.message = "Mesaj en az 10 karakter olmalıdır.";
    }

    return newErrors;
  }

  // --- Tek alan guncelleme ---
  function handleChange(field: keyof ContactFormData, value: string) {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  }

  // --- Form gonderme ---
  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const newErrors = validate(formData);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log("Form verisi:", formData);
      setSubmitSuccess(true);
      setFormData(initialFormData);
    } catch {
      alert("Gönderim başarısız. Tekrar deneyin.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitSuccess) {
    return (
      <div className="bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-2xl p-8 text-center">
        <div className="text-4xl mb-4">✅</div>
        <p className="text-green-800 dark:text-green-200 font-semibold text-lg">
          Mesajınız başarıyla gönderildi!
        </p>
        <button
          onClick={() => setSubmitSuccess(false)}
          className="mt-4 text-sm text-green-600 dark:text-green-400 underline hover:no-underline font-medium"
        >
          Yeni mesaj gönder
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Ad Soyad */}
      <div>
        <label htmlFor="contact-name" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
          Ad Soyad
        </label>
        <input
          id="contact-name"
          type="text"
          value={formData.name}
          onChange={e => handleChange("name", e.target.value)}
          className={`w-full border rounded-xl px-4 py-2.5 text-gray-900 dark:text-white dark:bg-gray-800 focus:outline-none focus:ring-4 transition-all ${
            errors.name
              ? "border-red-500 focus:ring-red-500/20 focus:border-red-500"
              : "border-gray-200 dark:border-gray-700 focus:ring-blue-500/20 focus:border-blue-500"
          }`}
          placeholder="Adınız Soyadınız"
        />
        {errors.name && (
          <p className="text-red-500 dark:text-red-400 text-sm mt-1.5 font-medium">{errors.name}</p>
        )}
      </div>

      {/* E-posta */}
      <div>
        <label htmlFor="contact-email" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
          E-posta
        </label>
        <input
          id="contact-email"
          type="email"
          value={formData.email}
          onChange={e => handleChange("email", e.target.value)}
          className={`w-full border rounded-xl px-4 py-2.5 text-gray-900 dark:text-white dark:bg-gray-800 focus:outline-none focus:ring-4 transition-all ${
            errors.email
              ? "border-red-500 focus:ring-red-500/20 focus:border-red-500"
              : "border-gray-200 dark:border-gray-700 focus:ring-blue-500/20 focus:border-blue-500"
          }`}
          placeholder="ornek@mail.com"
        />
        {errors.email && (
          <p className="text-red-500 dark:text-red-400 text-sm mt-1.5 font-medium">{errors.email}</p>
        )}
      </div>

      {/* Konu */}
      <div>
        <label htmlFor="contact-subject" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
          Konu
        </label>
        <select
          id="contact-subject"
          value={formData.subject}
          onChange={e => handleChange("subject", e.target.value)}
          className={`w-full border rounded-xl px-4 py-2.5 text-gray-900 dark:text-white dark:bg-gray-800 focus:outline-none focus:ring-4 transition-all ${
            errors.subject
              ? "border-red-500 focus:ring-red-500/20 focus:border-red-500"
              : "border-gray-200 dark:border-gray-700 focus:ring-blue-500/20 focus:border-blue-500"
          }`}
        >
          <option value="">Konu seçiniz...</option>
          <option value="genel">Genel</option>
          <option value="destek">Teknik Destek</option>
          <option value="oneri">Öneri</option>
          <option value="isbirligi">İş Birliği</option>
        </select>
        {errors.subject && (
          <p className="text-red-500 dark:text-red-400 text-sm mt-1.5 font-medium">{errors.subject}</p>
        )}
      </div>

      {/* Mesaj */}
      <div>
        <label htmlFor="contact-message" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
          Mesaj
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={formData.message}
          onChange={e => handleChange("message", e.target.value)}
          className={`w-full border rounded-xl px-4 py-2.5 text-gray-900 dark:text-white dark:bg-gray-800 focus:outline-none focus:ring-4 transition-all resize-y ${
            errors.message
              ? "border-red-500 focus:ring-red-500/20 focus:border-red-500"
              : "border-gray-200 dark:border-gray-700 focus:ring-blue-500/20 focus:border-blue-500"
          }`}
          placeholder="Mesajınızı yazınız..."
        />
        {errors.message && (
          <p className="text-red-500 dark:text-red-400 text-sm mt-1.5 font-medium">{errors.message}</p>
        )}
      </div>

      {/* Gonder butonu */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40"
      >
        {isSubmitting ? "Gönderiliyor..." : "Mesajı Gönder"}
      </button>
    </form>
  );
}
