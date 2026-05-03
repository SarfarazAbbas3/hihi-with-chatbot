// ================================================================
// Hihi Digitizing — Website Language Switcher
// Supports: English, Urdu, Arabic, Turkish, Spanish, French
// ================================================================

const TRANSLATIONS = {
  en: {
    name: '🇬🇧 English',
    dir: 'ltr',
    nav_home: 'Home',
    nav_about: 'About',
    nav_services: 'Services',
    nav_portfolio: 'Portfolio',
    nav_contact: 'Contact Us',
    nav_order: 'Place Order',
    top_register: 'Register',
    top_login: 'Login',
    top_hello: 'Hello',
    top_logout: 'Logout',
    top_placeorder: 'Place Order',
    hero_btn: 'Get Started',
    footer_quick: 'Quick Links',
    footer_support: 'Support',
    footer_contact_info: 'Contact Info',
    topbar_address: 'Majeed Colony Landhi Karachi',
  },
  ur: {
    name: '🇵🇰 اردو',
    dir: 'rtl',
    nav_home: 'ہوم',
    nav_about: 'ہمارے بارے میں',
    nav_services: 'خدمات',
    nav_portfolio: 'پورٹ فولیو',
    nav_contact: 'رابطہ کریں',
    nav_order: 'آرڈر دیں',
    top_register: 'رجسٹر کریں',
    top_login: 'لاگ ان',
    top_hello: 'خوش آمدید',
    top_logout: 'لاگ آؤٹ',
    top_placeorder: 'آرڈر دیں',
    hero_btn: 'شروع کریں',
    footer_quick: 'فوری لنکس',
    footer_support: 'سپورٹ',
    footer_contact_info: 'رابطہ کی معلومات',
    topbar_address: 'مجید کالونی لانڈھی کراچی',
  },
  ar: {
    name: '🇸🇦 العربية',
    dir: 'rtl',
    nav_home: 'الرئيسية',
    nav_about: 'من نحن',
    nav_services: 'خدماتنا',
    nav_portfolio: 'معرض الأعمال',
    nav_contact: 'تواصل معنا',
    nav_order: 'اطلب الآن',
    top_register: 'تسجيل',
    top_login: 'تسجيل الدخول',
    top_hello: 'أهلاً',
    top_logout: 'خروج',
    top_placeorder: 'اطلب الآن',
    hero_btn: 'ابدأ الآن',
    footer_quick: 'روابط سريعة',
    footer_support: 'الدعم',
    footer_contact_info: 'معلومات التواصل',
    topbar_address: 'ماجيد كولوني لانذي كراتشي، باكستان',
  },
  tr: {
    name: '🇹🇷 Türkçe',
    dir: 'ltr',
    nav_home: 'Ana Sayfa',
    nav_about: 'Hakkımızda',
    nav_services: 'Hizmetler',
    nav_portfolio: 'Portföy',
    nav_contact: 'İletişim',
    nav_order: 'Sipariş Ver',
    top_register: 'Kayıt Ol',
    top_login: 'Giriş Yap',
    top_hello: 'Merhaba',
    top_logout: 'Çıkış',
    top_placeorder: 'Sipariş Ver',
    hero_btn: 'Başlayın',
    footer_quick: 'Hızlı Bağlantılar',
    footer_support: 'Destek',
    footer_contact_info: 'İletişim Bilgileri',
    topbar_address: 'Majeed Colony Landhi Karachi, Pakistan',
  },
  es: {
    name: '🇪🇸 Español',
    dir: 'ltr',
    nav_home: 'Inicio',
    nav_about: 'Nosotros',
    nav_services: 'Servicios',
    nav_portfolio: 'Portafolio',
    nav_contact: 'Contacto',
    nav_order: 'Hacer Pedido',
    top_register: 'Registrarse',
    top_login: 'Iniciar Sesión',
    top_hello: 'Hola',
    top_logout: 'Cerrar Sesión',
    top_placeorder: 'Hacer Pedido',
    hero_btn: 'Comenzar',
    footer_quick: 'Enlaces Rápidos',
    footer_support: 'Soporte',
    footer_contact_info: 'Información de Contacto',
    topbar_address: 'Majeed Colony Landhi Karachi, Pakistán',
  },
  fr: {
    name: '🇫🇷 Français',
    dir: 'ltr',
    nav_home: 'Accueil',
    nav_about: 'À propos',
    nav_services: 'Services',
    nav_portfolio: 'Portfolio',
    nav_contact: 'Contact',
    nav_order: 'Commander',
    top_register: 'S\'inscrire',
    top_login: 'Connexion',
    top_hello: 'Bonjour',
    top_logout: 'Déconnexion',
    top_placeorder: 'Commander',
    hero_btn: 'Commencer',
    footer_quick: 'Liens Rapides',
    footer_support: 'Support',
    footer_contact_info: 'Informations de Contact',
    topbar_address: 'Majeed Colony Landhi Karachi, Pakistan',
  }
};

const LANG_SWITCHER_HTML = `
<div id="lang-switcher" style="position:relative;display:inline-block;margin-right:12px;">
  <button id="lang-btn" style="background:none;border:1.5px solid #dee2e6;border-radius:20px;padding:3px 12px 3px 10px;cursor:pointer;font-size:12px;font-weight:600;color:#333;display:flex;align-items:center;gap:6px;transition:all .2s;" onmouseover="this.style.borderColor='#0d6efd'" onmouseout="this.style.borderColor='#dee2e6'">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="#0d6efd"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
    <span id="lang-current">🇬🇧 EN</span>
    <svg width="10" height="10" viewBox="0 0 24 24" fill="#888"><path d="M7 10l5 5 5-5z"/></svg>
  </button>
  <div id="lang-menu" style="display:none;position:absolute;right:0;top:calc(100% + 6px);background:#fff;border:1px solid #e0e0e0;border-radius:12px;box-shadow:0 8px 30px rgba(0,0,0,0.15);min-width:160px;z-index:9999;overflow:hidden;">
    <div style="padding:6px 0;">
      <div class="lang-opt" data-lang="en"  style="padding:9px 16px;cursor:pointer;font-size:13px;font-weight:500;display:flex;align-items:center;gap:8px;transition:background .15s;" onmouseover="this.style.background='#f0f4ff'" onmouseout="this.style.background='transparent'">🇬🇧 English</div>
      <div class="lang-opt" data-lang="ur"  style="padding:9px 16px;cursor:pointer;font-size:13px;font-weight:500;display:flex;align-items:center;gap:8px;transition:background .15s;" onmouseover="this.style.background='#f0f4ff'" onmouseout="this.style.background='transparent'">🇵🇰 اردو</div>
      <div class="lang-opt" data-lang="ar"  style="padding:9px 16px;cursor:pointer;font-size:13px;font-weight:500;display:flex;align-items:center;gap:8px;transition:background .15s;" onmouseover="this.style.background='#f0f4ff'" onmouseout="this.style.background='transparent'">🇸🇦 العربية</div>
      <div class="lang-opt" data-lang="tr"  style="padding:9px 16px;cursor:pointer;font-size:13px;font-weight:500;display:flex;align-items:center;gap:8px;transition:background .15s;" onmouseover="this.style.background='#f0f4ff'" onmouseout="this.style.background='transparent'">🇹🇷 Türkçe</div>
      <div class="lang-opt" data-lang="es"  style="padding:9px 16px;cursor:pointer;font-size:13px;font-weight:500;display:flex;align-items:center;gap:8px;transition:background .15s;" onmouseover="this.style.background='#f0f4ff'" onmouseout="this.style.background='transparent'">🇪🇸 Español</div>
      <div class="lang-opt" data-lang="fr"  style="padding:9px 16px;cursor:pointer;font-size:13px;font-weight:500;display:flex;align-items:center;gap:8px;transition:background .15s;" onmouseover="this.style.background='#f0f4ff'" onmouseout="this.style.background='transparent'">🇫🇷 Français</div>
    </div>
  </div>
</div>`;

// ===== INJECT SWITCHER INTO TOPBAR =====
function injectSwitcher() {
  const guestSpan = document.getElementById('topbar-guest');
  if (guestSpan && !document.getElementById('lang-switcher')) {
    guestSpan.insertAdjacentHTML('beforebegin', LANG_SWITCHER_HTML);
    setupSwitcher();
  }
}

function setupSwitcher() {
  const btn  = document.getElementById('lang-btn');
  const menu = document.getElementById('lang-menu');

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
  });
  document.addEventListener('click', () => menu.style.display = 'none');

  document.querySelectorAll('.lang-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      const lang = opt.dataset.lang;
      menu.style.display = 'none';
      applyLang(lang);
      localStorage.setItem('hd_lang', lang);
    });
  });
}

// ===== APPLY LANGUAGE =====
function applyLang(lang) {
  const T = TRANSLATIONS[lang] || TRANSLATIONS['en'];

  // RTL/LTR
  document.documentElement.dir = T.dir;
  document.documentElement.lang = lang;

  // Update button label
  const shortNames = { en:'🇬🇧 EN', ur:'🇵🇰 UR', ar:'🇸🇦 AR', tr:'🇹🇷 TR', es:'🇪🇸 ES', fr:'🇫🇷 FR' };
  const curr = document.getElementById('lang-current');
  if (curr) curr.textContent = shortNames[lang] || '🌐';

  // Highlight active
  document.querySelectorAll('.lang-opt').forEach(o => {
    o.style.fontWeight = o.dataset.lang === lang ? '700' : '500';
    o.style.color = o.dataset.lang === lang ? '#0d6efd' : '#333';
  });

  // Translate nav links
  const navMap = {
    'Home': T.nav_home, 'About': T.nav_about, 'Services': T.nav_services,
    'Portfolio': T.nav_portfolio, 'Contact Us': T.nav_contact,
    'Place Order': T.nav_order, 'Get Started': T.hero_btn,
  };
  document.querySelectorAll('.nav-item.nav-link, .navbar-nav .nav-link').forEach(el => {
    const orig = el.getAttribute('data-orig') || el.textContent.trim();
    el.setAttribute('data-orig', orig);
    el.textContent = navMap[orig] || orig;
  });

  // Translate nav CTA button
  document.querySelectorAll('.btn.btn-primary.rounded-pill').forEach(el => {
    const orig = el.getAttribute('data-orig') || el.textContent.trim();
    el.setAttribute('data-orig', orig);
    if (orig === 'Place Order' || orig === T.nav_order) el.textContent = T.nav_order;
    if (orig === 'Get Started' || orig === T.hero_btn) el.textContent = T.nav_order;
  });

  // Topbar auth links
  const regLinks = document.querySelectorAll('#topbar-guest a');
  if (regLinks[0]) regLinks[0].querySelector('small').lastChild.textContent = T.top_register;
  if (regLinks[1]) regLinks[1].querySelector('small').lastChild.textContent = T.top_login;

  // Logged in topbar
  const helloEl = document.querySelector('#topbar-loggedin > small');
  if (helloEl) {
    const nameSpan = document.getElementById('topbar-username');
    const name = nameSpan ? nameSpan.textContent : '';
    helloEl.innerHTML = `<i class="fas fa-user-circle text-warning me-2"></i>${T.top_hello}, <span id="topbar-username">${name}</span>`;
  }
  const orderLink = document.querySelector('#topbar-loggedin a[href="order.html"] small');
  if (orderLink) orderLink.lastChild.textContent = T.top_placeorder;
  const logoutLink = document.querySelector('#topbar-logout small');
  if (logoutLink) logoutLink.lastChild.textContent = T.top_logout;

  // Footer headings
  document.querySelectorAll('.footer-item h4').forEach(h => {
    const orig = h.getAttribute('data-orig') || h.textContent.trim();
    h.setAttribute('data-orig', orig);
    const map = {
      'Quick Links': T.footer_quick,
      'Support': T.footer_support,
      'Contact Info': T.footer_contact_info,
    };
    h.textContent = map[orig] || orig;
  });

  // RTL adjustments
  if (T.dir === 'rtl') {
    document.querySelectorAll('.navbar-nav').forEach(el => el.style.textAlign = 'right');
    document.querySelectorAll('.me-2').forEach(el => { el.classList.add('ms-2'); el.classList.remove('me-2'); });
  } else {
    document.querySelectorAll('.navbar-nav').forEach(el => el.style.textAlign = '');
    document.querySelectorAll('.ms-2').forEach(el => { el.classList.add('me-2'); el.classList.remove('ms-2'); });
  }
}

// ===== INIT =====
function init() {
  injectSwitcher();
  const saved = localStorage.getItem('hd_lang') || 'en';
  applyLang(saved);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
