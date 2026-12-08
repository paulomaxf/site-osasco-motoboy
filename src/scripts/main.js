/**
 * Motoboy Barueri - Scripts Principais
 * Funcionalidades: Smooth scroll, lazy loading, analytics, acessibilidade
 */

// ========================================
// CONFIGURAÇÕES
// ========================================

const CONFIG = {
  whatsappNumber: '551131361615',
  phoneNumber: '(11) 3136-1615',
  scrollOffset: 80,
  lazyLoadThreshold: 0.1,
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

      // Atualiza URL sem recarregar
      history.pushState(null, '', targetId);

      // Foco para acessibilidade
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
    // Fallback para navegadores antigos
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
      // Aqui você pode adicionar analytics (GA4, Pixel, etc.)
      if (typeof gtag !== 'undefined') {
        gtag('event', 'click_whatsapp', {
          event_category: 'engagement',
          event_label: 'whatsapp_button',
          value: 1,
        });
      }

      // Log para debug
      console.log('[Analytics] WhatsApp click tracked');
    });
  });
}

// ========================================
// FORMULÁRIO DE CONTATO (se houver)
// ========================================

function initContactForm() {
  const form = $('#contact-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando...';

    try {
      // Simula envio (substitua pela sua API real)
      await new Promise((resolve) => setTimeout(resolve, 1500));

      showToast('Mensagem enviada com sucesso! Entraremos em contato.', 'success');
      form.reset();
    } catch (error) {
      showToast('Erro ao enviar. Tente novamente ou chame no WhatsApp.', 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });
}

// ========================================
// TOAST NOTIFICAÇÕES
// ========================================

function showToast(message, type = 'info') {
  // Remove toast anterior se existir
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

  // Estilos inline para simplicidade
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

  // Auto remove após 5s
  setTimeout(() => {
    if (toast.parentNode) {
      toast.style.animation = 'slideOut 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }
  }, 5000);
}

// Adiciona keyframes para toast
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from { opacity: 0; transform: translateX(100%); }
    to { opacity: 1; transform: translateX(0); }
  }
  @keyframes slideOut {
    from { opacity: 1; transform: translateX(0); }
    to { opacity: 0; transform: translateX(100%); }
  }
`;
document.head.appendChild(style);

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
// SERVICE WORKER (PWA BÁSICO)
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
  initWhatsAppTracking();
  initContactForm();
  preloadWhatsApp();

  // Opcional
  // registerServiceWorker();

  console.log('🚀 Motoboy Barueri - Site carregado com sucesso!');
}

// Executa quando DOM estiver pronto
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Exporta para testes se necessário
export { init, showToast, CONFIG };