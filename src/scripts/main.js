/**
 * Camelo Entregas - Scripts Principais
 * Funcionalidades: Formulários, Cookie Banner, Smooth Scroll, Lazy Loading, Analytics
 */

// ========================================
// CONFIGURAÇÕES
// ========================================

const CONFIG = {
  whatsappNumber: '551131361615',
  phoneNumber: '(11) 3136-1615',
  email: 'motoboyccr@gmail.com',
  scrollOffset: 80,
  lazyLoadThreshold: 0.1,
  cookieConsentName: 'camelo_cookie_consent',
  cookieExpiryDays: 365,
};

// ========================================
// UTILITÁRIOS
// ========================================

const $ = (selector, context = document) => context.querySelector(selector);
const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];

const debounce = (fn, delay = 150) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
};

const throttle = (fn, limit = 150) => {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

const formatPhone = (value) => {
  const numbers = value.replace(/\D/g, '');
  if (numbers.length <= 2) return `(${numbers}`;
  if (numbers.length <= 7) return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
  if (numbers.length <= 11) return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7)}`;
  return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`;
};

const showToast = (message, type = 'info') => {
  const existing = $('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.setAttribute('role', 'alert');
  toast.setAttribute('aria-live', 'polite');
  toast.innerHTML = `
    <span class="toast__message">${message}</span>
    <button class="toast__close" aria-label="Fechar">&times;</button>
  `;

  Object.assign(toast.style, {
    position: 'fixed',
    bottom: '90px',
    right: '20px',
    maxWidth: '320px',
    padding: '1rem 1.5rem',
    borderRadius: '12px',
    background: type === 'success' ? '#2e7d32' : type === 'error' ? '#c62828' : '#1565c0',
    color: '#fff',
    boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
    zIndex: '1000',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1rem',
    animation: 'slideIn 0.3s ease',
  });

  const closeBtn = toast.querySelector('.toast__close');
  Object.assign(closeBtn.style, {
    background: 'transparent',
    border: 'none',
    color: '#fff',
    fontSize: '1.5rem',
    cursor: 'pointer',
    lineHeight: '1',
    padding: '0',
  });

  closeBtn.addEventListener('click', () => toast.remove());
  document.body.appendChild(toast);

  setTimeout(() => {
    if (toast.parentNode) {
      toast.style.animation = 'slideOut 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }
  }, 5000);
};

// Keyframes para toast
const toastStyle = document.createElement('style');
toastStyle.textContent = `
  @keyframes slideIn {
    from { opacity: 0; transform: translateX(100%); }
    to { opacity: 1; transform: translateX(0); }
  }
  @keyframes slideOut {
    from { opacity: 1; transform: translateX(0); }
    to { opacity: 0; transform: translateX(100%); }
  }
`;
document.head.appendChild(toastStyle);

// ========================================
// COOKIE BANNER
// ========================================

function initCookieBanner() {
  const banner = $('#cookie-banner');
  const acceptBtn = $('#cookie-accept');
  const rejectBtn = $('#cookie-reject');

  if (!banner) return;

  // Verifica se já deu consentimento
  const consent = getCookie(CONFIG.cookieConsentName);
  if (consent) {
    banner.hidden = true;
    return;
  }

  // Mostra banner após um pequeno delay
  setTimeout(() => {
    banner.hidden = false;
  }, 1000);

  const setConsent = (value) => {
    setCookie(CONFIG.cookieConsentName, value, CONFIG.cookieExpiryDays);
    banner.hidden = true;
    if (value === 'accepted') {
      // Carrega scripts de analytics, etc.
      loadAnalytics();
    }
  };

  acceptBtn.addEventListener('click', () => setConsent('accepted'));
  rejectBtn.addEventListener('click', () => setConsent('rejected'));
}

function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
  return null;
}

function setCookie(name, value, days) {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${value}; expires=${expires}; path=/; SameSite=Lax; Secure`;
}

function loadAnalytics() {
  // Placeholder para Google Analytics, Meta Pixel, etc.
  console.log('[Analytics] Consentimento aceito - carregando scripts de análise');
  // Exemplo: gtag('consent', 'update', { analytics_storage: 'granted' });
}

// ========================================
// SMOOTH SCROLL PARA ÂNCORAS
// ========================================

function initSmoothScroll() {
  $$('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = $(targetId);
      if (!target) return;

      e.preventDefault();
      const offsetTop = target.offsetTop - CONFIG.scrollOffset;

      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });

      history.pushState(null, '', targetId);
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });
}

// ========================================
// LAZY LOADING DE IMAGENS
// ========================================

function initLazyLoading() {
  if (!('IntersectionObserver' in window)) {
    $$('img[data-src]').forEach((img) => {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
    });
    return;
  }

  const imageObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          img.classList.add('loaded');
          observer.unobserve(img);
        }
      });
    },
    {
      rootMargin: '50px',
      threshold: CONFIG.lazyLoadThreshold,
    }
  );

  $$('img[data-src]').forEach((img) => imageObserver.observe(img));
}

// ========================================
// HAMBURGER MENU (MOBILE)
// ========================================

function initHamburgerMenu() {
  const hamburger = $('#hamburger');
  const navMobile = $('#nav-mobile');
  const navLinks = $$('[data-nav-link]');

  if (!hamburger || !navMobile) return;

  const toggleMenu = () => {
    const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', !isOpen);
    navMobile.hidden = isOpen;

    // Impede scroll do body quando menu aberto
    document.body.style.overflow = isOpen ? '' : 'hidden';
  };

  hamburger.addEventListener('click', toggleMenu);

  // Fecha menu ao clicar em um link
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navMobile.hidden === false) {
        toggleMenu();
      }
    });
  });

  // Fecha menu ao clicar fora (overlay)
  document.addEventListener('click', (e) => {
    if (!navMobile.hidden && !navMobile.contains(e.target) && !hamburger.contains(e.target)) {
      toggleMenu();
    }
  });

  // Fecha menu com tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !navMobile.hidden) {
      toggleMenu();
      hamburger.focus();
    }
  });

  // Fecha menu ao redimensionar para desktop
  window.addEventListener('resize', debounce(() => {
    if (window.innerWidth >= 768 && !navMobile.hidden) {
      toggleMenu();
    }
  }, 250));
}

// ========================================
// HEADER SCROLL EFEITO
// ========================================

function initHeaderScroll() {
  const header = $('.header');
  if (!header) return;

  const handleScroll = throttle(() => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  window.addEventListener('scroll', handleScroll, { passive: true });
}

// ========================================
// WHATSAPP TRACKING
// ========================================

function initWhatsAppTracking() {
  $$('a[href*="wa.me"], a[href*="whatsapp"]').forEach((link) => {
    link.addEventListener('click', () => {
      if (typeof gtag !== 'undefined') {
        gtag('event', 'click_whatsapp', {
          event_category: 'engagement',
          event_label: 'whatsapp_button',
          value: 1,
        });
      }
      console.log('[Analytics] WhatsApp click tracked');
    });
  });
}

// ========================================
// FORMULÁRIO DE FRETE
// ========================================

function initFreightForm() {
  const form = $('#freight-form');
  const resultDiv = $('#freight-result');
  if (!form) return;

  // Preços base por tipo de objeto (valores fictícios para demonstração)
  const basePrices = {
    documento: 14,
    pequeno: 22,
    medio: 35,
    grande: 55,
    outro: 40,
  };

  const urgencyMultiplier = {
    normal: 1,
    expressa: 1.5,
    agendada: 1,
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const origin = form.origin.value.trim();
    const destination = form.destination.value.trim();
    const objectType = form.objectType.value;
    const urgency = form.urgency.value;

    if (!origin || !destination || !objectType) {
      showResult('Preencha todos os campos obrigatórios.', 'error');
      return;
    }

    // Simula cálculo de distância (em produção, usaria API de mapas)
    const basePrice = basePrices[objectType] || 30;
    const multiplier = urgencyMultiplier[urgency] || 1;
    const distanceFactor = 1 + Math.random() * 0.5; // Simula variação de distância
    const finalPrice = Math.round(basePrice * multiplier * distanceFactor);

    showResult(
      `
        <h4>Frete Calculado</h4>
        <div class="price">R$ ${finalPrice.toFixed(2).replace('.', ',')}<small> *estimado</small></div>
        <p style="margin-top: 0.75rem; font-size: 0.9rem; opacity: 0.8;">
          Origem: ${origin}<br>
          Destino: ${destination}<br>
          Tipo: ${objectType}<br>
          Urgência: ${urgency}
        </p>
        <p style="margin-top: 1rem; font-size: 0.85rem; opacity: 0.7;">
          Valor final pode variar conforme distância exata e trânsito.
        </p>
      `,
      'success'
    );

    // Track event
    if (typeof gtag !== 'undefined') {
      gtag('event', 'calculate_freight', {
        event_category: 'conversion',
        event_label: objectType,
        value: finalPrice,
      });
    }
  });

  function showResult(html, type) {
    resultDiv.hidden = false;
    resultDiv.className = `freight-result ${type}`;
    resultDiv.innerHTML = html;
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

// ========================================
// FORMULÁRIO DE CONTATO
// ========================================

function initContactForm() {
  const form = $('#contact-form');
  const statusDiv = $('#contact-form-status');
  if (!form) return;

  // Máscara de telefone
  const phoneInput = $('#contact-phone');
  if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
      const cursorPos = e.target.selectionStart;
      const oldValue = e.target.value;
      const newValue = formatPhone(oldValue);
      e.target.value = newValue;
      // Tenta manter cursor no final
      e.target.setSelectionRange(newValue.length, newValue.length);
    });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    // Validação básica
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !phone || !message) {
      showStatus('Preencha todos os campos obrigatórios.', 'error');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showStatus('E-mail inválido.', 'error');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ENVIANDO...';

    try {
      // Simula envio (substitua pela sua API real - Formspree, Netlify Functions, etc.)
      await new Promise((resolve) => setTimeout(resolve, 1500));

      showStatus('Mensagem enviada com sucesso! Retornaremos em breve.', 'success');
      form.reset();
    } catch (error) {
      showStatus('Erro ao enviar. Tente novamente ou chame no WhatsApp.', 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }
  });

  function showStatus(message, type) {
    statusDiv.hidden = false;
    statusDiv.className = `form-status ${type}`;
    statusDiv.textContent = message;
    statusDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

// ========================================
// PERFORMANCE: PRELOAD WHATSAPP
// ========================================

function preloadWhatsApp() {
  const link = document.createElement('link');
  link.rel = 'preconnect';
  link.href = 'https://wa.me';
  link.crossOrigin = 'anonymous';
  document.head.appendChild(link);
}

// ========================================
// SERVICE WORKER
// ========================================

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // SW opcional, falha silenciosa
      });
    });
  }
}

// ========================================
// INICIALIZAÇÃO
// ========================================

function init() {
  // Core
  initSmoothScroll();
  initLazyLoading();
  initHeaderScroll();
  initHamburgerMenu();
  initWhatsAppTracking();
  initFreightForm();
  initContactForm();
  initCookieBanner();
  preloadWhatsApp();

  // Opcional
  // registerServiceWorker();

  console.log('🚀 Camelo Entregas - Site carregado com sucesso!');
}

// Executa quando DOM estiver pronto
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Exporta para testes se necessário
export { init, showToast, CONFIG, formatPhone };