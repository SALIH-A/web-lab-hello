/* ============================================================
   KIŞISEL PORTFÖY SAYFASI — JavaScript
   Form Doğrulama · Hamburger Menü · Etkileşimler
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // ── Hamburger Menü ────────────────────────────────────────
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !isOpen);
      primaryNav.classList.toggle('is-open');

      // Menü açıkken body scroll'u engelle
      document.body.style.overflow = isOpen ? '' : 'hidden';
    });

    // Menü bağlantısına tıklayınca menüyü kapat
    primaryNav.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        primaryNav.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });

    // Escape tuşu ile menüyü kapat
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && primaryNav.classList.contains('is-open')) {
        navToggle.setAttribute('aria-expanded', 'false');
        primaryNav.classList.remove('is-open');
        document.body.style.overflow = '';
        navToggle.focus();
      }
    });
  }

  // ── Form Doğrulama ────────────────────────────────────────
  const form = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (!form) return;

  /**
   * Doğrulama kuralları
   * Her alan için: alan ID'si, hata mesajı spanı, doğrulama fonksiyonu
   */
  const validators = {
    name: {
      errorEl: document.getElementById('name-error'),
      validate(value) {
        if (!value.trim()) return 'Ad Soyad alanı zorunludur.';
        if (value.trim().length < 2) return 'Ad Soyad en az 2 karakter olmalıdır.';
        return '';
      }
    },
    email: {
      errorEl: document.getElementById('email-error'),
      validate(value) {
        if (!value.trim()) return 'E-posta alanı zorunludur.';
        // Basit e-posta regex kontrolü
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(value.trim())) return 'Geçerli bir e-posta adresi girin.';
        return '';
      }
    },
    subject: {
      errorEl: document.getElementById('subject-error'),
      validate(value) {
        if (!value) return 'Lütfen bir konu seçiniz.';
        return '';
      }
    },
    message: {
      errorEl: document.getElementById('message-error'),
      validate(value) {
        if (!value.trim()) return 'Mesaj alanı zorunludur.';
        if (value.trim().length < 10) return 'Mesaj en az 10 karakter olmalıdır.';
        return '';
      }
    }
  };

  /**
   * Tek bir alanı doğrula ve hata mesajını göster/gizle
   * @param {string} fieldName - Alan adı (name, email, message)
   * @returns {boolean} - Alan geçerli mi?
   */
  function validateField(fieldName) {
    const field = form.elements[fieldName];
    const { errorEl, validate } = validators[fieldName];
    const errorMsg = validate(field.value);
    const formGroup = field.closest('.form-group');

    if (errorMsg) {
      errorEl.textContent = errorMsg;
      formGroup.classList.add('has-error');
      field.setAttribute('aria-invalid', 'true');
      return false;
    } else {
      errorEl.textContent = '';
      formGroup.classList.remove('has-error');
      field.removeAttribute('aria-invalid');
      return true;
    }
  }

  /**
   * Tüm alanları doğrula
   * @returns {boolean} - Form geçerli mi?
   */
  function validateForm() {
    let isValid = true;
    for (const fieldName of Object.keys(validators)) {
      if (!validateField(fieldName)) {
        isValid = false;
      }
    }
    return isValid;
  }

  // Her alan blur olduğunda doğrula (kullanıcı alandan çıktığında)
  Object.keys(validators).forEach(fieldName => {
    const field = form.elements[fieldName];
    if (field) {
      field.addEventListener('blur', () => validateField(fieldName));
      // Kullanıcı yazarken/seçerken hata mesajını temizle
      const eventType = field.tagName === 'SELECT' ? 'change' : 'input';
      field.addEventListener(eventType, () => {
        const { errorEl } = validators[fieldName];
        if (errorEl.textContent) {
          validateField(fieldName);
        }
      });
    }
  });

  // Form gönderim işlemi
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Önceki durum mesajını temizle
    formStatus.className = 'form-status';
    formStatus.textContent = '';

    if (validateForm()) {
      // Form verilerini topla
      const formData = new FormData(form);
      const data = {};
      formData.forEach((value, key) => { data[key] = value; });

      // Başarılı gönderim simülasyonu
      console.log('Form verileri:', data);

      formStatus.className = 'form-status success';
      formStatus.textContent = '✓ Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağım.';

      // Formu sıfırla
      form.reset();

      // Hata durumlarını temizle
      Object.keys(validators).forEach(fieldName => {
        const field = form.elements[fieldName];
        const formGroup = field.closest('.form-group');
        validators[fieldName].errorEl.textContent = '';
        formGroup.classList.remove('has-error');
        field.removeAttribute('aria-invalid');
      });
    } else {
      // İlk hatalı alana odaklan
      formStatus.className = 'form-status error';
      formStatus.textContent = 'Lütfen formdaki hataları düzeltin.';

      const firstError = form.querySelector('[aria-invalid="true"]');
      if (firstError) {
        firstError.focus();
      }
    }
  });

  // ── Scroll ile header arkaplanını güçlendir ───────────────
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.style.background = 'rgba(10, 10, 26, 0.95)';
      } else {
        header.style.background = 'rgba(10, 10, 26, 0.85)';
      }
    }, { passive: true });
  }
});
