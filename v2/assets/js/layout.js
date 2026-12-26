// =========================================================================
// SHARED LAYOUT: sidebar (member), top navbar (guest), footer, AI chat
// Pages declare: <body data-page="..." data-nav="..." data-mode="guest|member">
// =========================================================================

const LAYOUT_NAV = [
  { key: 'home',       label: 'Home',                     icon: 'home',             href: 'index.html?mode=member',       guestHref: 'index.html',              guest: true },
  { key: 'packages',   label: 'Travel Packages & Offer',  icon: 'briefcase',        href: 'travel-packages.html',         guestHref: 'travel-packages.html',    guest: true },
  { key: 'calculator', label: 'Budget & Cost Calculator', icon: 'calculator',       href: 'budget-calculator.html',       guestHref: 'budget-calculator.html',  guest: true },
  { key: 'about',      label: 'Muslim Guide',             icon: 'landmark',         href: 'muslim-guide.html',            guestHref: 'muslim-guide.html',       guest: true },
  { key: 'my-travel',  label: 'My Travel',                icon: 'luggage',          href: 'my-travel.html',               guestHref: 'login.html',              guest: false },
  { key: 'community',  label: 'Community & Review',       icon: 'users',            href: 'community-review.html',        guestHref: 'community-review.html',   guest: true },
  { key: 'troubleshooting', label: 'Troubleshooting Hub', icon: 'alert-triangle',       href: 'troubleshooting-hub.html',     guestHref: 'troubleshooting-hub.html', guest: true },
  { key: 'settings',   label: 'Account & support',        icon: 'circle-user-round',href: 'account-support.html',         guestHref: 'login.html',              guest: false }
];


// =========================================================================
// MODAL FALLBACKS: normally provided by app.js. If app.js fails to load or
// throws during initialisation on a page, these keep the modal system alive
// (they are identical implementations, guarded so app.js's versions win).
// =========================================================================
if (typeof window.openAppModal !== 'function') {
  window.openAppModal = function (innerHtml, maxWidthClass) {
    const backdrop = document.getElementById('modal-backdrop');
    const card = document.getElementById('modal-card');
    if (!backdrop || !card) return;
    card.className = 'bg-white rounded-3xl shadow-2xl w-full ' + (maxWidthClass || 'max-w-md') + ' p-6 relative modal-animate my-auto';
    card.innerHTML = '<button type="button" onclick="closeAppModal()" aria-label="Close" class="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition"><i data-lucide="x" class="w-4 h-4"></i></button>' + innerHtml;
    backdrop.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  };
  window.closeAppModal = function () {
    const backdrop = document.getElementById('modal-backdrop');
    if (backdrop) backdrop.classList.add('hidden');
  };
}


function layoutGetUser() {
  try { return sessionStorage.getItem('st_user'); } catch (e) { return null; }
}

function layoutRenderShell() {
  const body = document.body;
  const mode = body.dataset.mode || (layoutGetUser() ? 'member' : 'guest');
  const isMember = mode === 'member' && !!layoutGetUser();
  const activeNav = body.dataset.nav || 'home';
  const userName = layoutGetUser() || 'Guest';

  {
    // ===== SHARED SHELL: identical sidebar for guests and members =====
    // Members navigate freely; guests clicking member-only items get a
    // login-required modal (handled by navigateTo in app.js).
    const items = LAYOUT_NAV.map(n => `
      <button type="button" data-nav="${n.key}" onclick="navigateTo('${n.key}')" class="nav-item w-full flex items-center justify-start gap-4 py-1 text-left transition group">
        <i data-lucide="${n.icon}" class="w-5 h-5 shrink-0 text-slate-900 group-hover:text-mint-700"></i>
        <span class="nav-label sidebar-collapsible text-[15px] font-medium text-slate-700 group-hover:text-slate-900 text-left whitespace-nowrap">${n.label}</span>
      </button>
    `).join('');

    document.body.insertAdjacentHTML('afterbegin', `
      <div id="app-shell" class="flex-1 flex min-h-screen bg-[#F7FAF8]">
        <div id="sidebar-backdrop" onclick="toggleSidebar(false)" class="hidden fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[1px] lg:hidden transition-opacity"></div>
        <aside id="sidebar-drawer" class="fixed lg:sticky top-0 left-0 z-50 h-screen w-72 bg-white border-r border-slate-200/80 flex flex-col justify-between transform -translate-x-full lg:translate-x-0 transition-all duration-200 ease-out overflow-hidden">
          <div class="overflow-y-auto no-scrollbar">
            <div class="pt-7 pb-4 px-7 flex items-center justify-between">
              <button type="button" onclick="handleSidebarCollapseClick()" class="p-1.5 -ml-1.5 rounded-lg hover:bg-slate-100 text-slate-700 transition" aria-label="Toggle or collapse sidebar">
                <i id="sidebar-collapse-icon" data-lucide="arrow-left-to-line" class="w-4 h-4 text-slate-700 transition-transform duration-200"></i>
              </button>
              <span class="text-[11px] font-semibold text-slate-400 sidebar-collapsible" id="sidebar-username">${userName}</span>
            </div>
            <nav class="px-6 pt-2 pb-6 space-y-5" id="sidebar-nav">${items}</nav>
          </div>
          <div class="px-6 py-4 border-t border-slate-100">
            <button type="button" onclick="${isMember ? 'logoutUser()' : `window.location.href='login.html'`}" class="w-full flex items-center gap-4 py-1.5 text-left ${isMember ? 'text-sm font-medium text-red-600 hover:text-red-700' : 'text-sm font-semibold text-mint-800 hover:text-mint-900'} transition">
              <i data-lucide="${isMember ? 'log-out' : 'log-in'}" class="w-4 h-4 shrink-0"></i>
              <span class="sidebar-collapsible whitespace-nowrap">${isMember ? 'Logout' : 'Login / Sign up'}</span>
            </button>
          </div>
        </aside>
        <div class="flex-1 flex flex-col min-w-0">
          <header class="lg:hidden sticky top-0 z-30 h-14 bg-white border-b border-slate-200 px-4 flex items-center justify-between">
            <div class="flex items-center gap-2.5">
              <button type="button" onclick="toggleSidebar(true)" class="p-2 -ml-2 rounded-xl hover:bg-slate-100 text-slate-700" aria-label="Open menu">
                <i data-lucide="menu" class="w-5 h-5"></i>
              </button>
              <span class="font-brand font-extrabold text-base text-slate-900">STUDENT <span class="font-normal">trip</span></span>
            </div>
            <span id="mobile-page-badge" class="text-xs font-bold px-2.5 py-1 rounded-full bg-mint-100 text-mint-800"></span>
          </header>
          <main class="flex-1 flex flex-col justify-between">
            <div id="layout-main" class="flex-1"></div>
            <footer class="bg-mint-400 h-28 sm:h-36 flex items-center justify-center mt-10 select-none">
              <p class="font-brand text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">STUDENT <span class="font-semibold">trip</span></p>
            </footer>
          </main>
        </div>
      </div>
    `);
  }
}

function layoutRenderSharedWidgets() {
  // Toast container
  if (!document.getElementById('toast-container')) {
    document.body.insertAdjacentHTML('beforeend', '<div id="toast-container" class="fixed top-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none"></div>');
  }
  // Global modal overlay
  if (!document.getElementById('modal-backdrop')) {
    document.body.insertAdjacentHTML('beforeend', `
      <div id="modal-backdrop" class="hidden fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[1px] flex items-center justify-center p-4 overflow-y-auto">
        <div id="modal-card" class="bg-white rounded-3xl shadow-2xl w-full max-w-md p-6 relative modal-animate my-auto"></div>
      </div>
    `);
  }
  // SmartTrip AI chat widget (all pages)
  document.body.insertAdjacentHTML('beforeend', `
    <div id="ai-chat-wrapper" class="fixed bottom-4 right-4 z-40">
      <div id="ai-chat-window" class="hidden mb-2.5 w-72 sm:w-80 bg-white rounded-3xl shadow-2xl border border-slate-200/90 overflow-hidden flex flex-col modal-animate">
        <div class="bg-mint-400 text-slate-900 px-4 py-3 flex items-center justify-between">
          <div class="flex items-center gap-2.5">
            <div class="w-8 h-8 flex items-center justify-center shrink-0">
              <svg viewBox="0 0 48 48" class="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 9C15 7.34315 16.3431 6 18 6H30C31.6569 6 33 7.34315 33 9V11H38C40.2091 11 42 12.7909 42 15V19C42 21.2091 40.2091 23 38 23H35.5L26 30.5L23.5 24.5H10C7.79086 24.5 6 22.7091 6 20.5V15C6 12.7909 7.79086 11 10 11H15V9Z" fill="#FFFFFF"/>
                <rect x="14.5" y="13.5" width="19" height="7.5" rx="3.75" fill="#0F172A"/>
                <circle cx="19.5" cy="17.25" r="1.5" fill="#38BDF8"/>
                <circle cx="28.5" cy="17.25" r="1.5" fill="#38BDF8"/>
                <path d="M16 32C16 29.7909 17.7909 28 20 28H28C30.2091 28 32 29.7909 32 32V35C32 37.2091 30.2091 39 28 39H23L18.5 43V39H20C17.7909 39 16 37.2091 16 35V32Z" fill="#FFFFFF"/>
                <circle cx="21" cy="33.5" r="1.1" fill="#0F172A"/>
                <circle cx="24" cy="33.5" r="1.1" fill="#0F172A"/>
                <circle cx="27" cy="33.5" r="1.1" fill="#0F172A"/>
              </svg>
            </div>
            <span class="font-display text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 leading-none">SmartTrip AI</span>
          </div>
          <button type="button" onclick="toggleAiChat(false)" class="w-7 h-7 rounded-full border-2 border-slate-900 text-slate-900 hover:bg-black/5 flex items-center justify-center transition" aria-label="Minimize SmartTrip AI">
            <i data-lucide="minus" class="w-3.5 h-3.5 stroke-[2.5]"></i>
          </button>
        </div>
        <div id="ai-chat-messages" class="px-3.5 py-4 h-56 overflow-y-auto space-y-3 bg-white text-xs"></div>
        <div class="px-3.5 pt-2 pb-3 bg-white border-t border-slate-100/90 space-y-2">
          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <button type="button" onclick="sendAiQuickChip('Pricing')" class="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100/90 hover:bg-mint-100 text-slate-700 font-bold text-[11px] transition">
              <i data-lucide="circle-dollar-sign" class="w-3 h-3 text-slate-700"></i><span>Pricing</span>
            </button>
            <button type="button" onclick="sendAiQuickChip('Student Packages')" class="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100/90 hover:bg-mint-100 text-slate-700 font-bold text-[11px] transition">
              <i data-lucide="graduation-cap" class="w-3 h-3 text-slate-700"></i><span>Student Packages</span>
            </button>
            <button type="button" onclick="sendAiQuickChip('Muslim Maps')" class="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100/90 hover:bg-mint-100 text-slate-700 font-bold text-[11px] transition">
              <i data-lucide="map-pin" class="w-3 h-3 text-slate-700"></i><span>Muslim Maps</span>
            </button>
          </div>
          <form onsubmit="handleAiChatSubmit(event)" class="flex items-center gap-2 bg-slate-100/95 rounded-2xl px-3.5 py-2">
            <input id="ai-chat-input" type="text" placeholder="Type your message here..." class="flex-1 bg-transparent text-xs text-slate-800 placeholder:text-slate-500 focus:outline-none" />
            <button type="submit" class="p-0.5 text-slate-700 hover:text-mint-700 transition" aria-label="Send message">
              <i data-lucide="send" class="w-3.5 h-3.5 -rotate-6"></i>
            </button>
          </form>
        </div>
      </div>
      <button type="button" onclick="toggleAiChat()" class="ml-auto flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white shadow-lg border border-white/10 transition">
        <span class="w-5 h-5 rounded-full bg-mint-400 text-slate-900 flex items-center justify-center">
          <i data-lucide="bot" class="w-3 h-3"></i>
        </span>
        <span class="text-xs font-bold">SmartTrip AI</span>
      </button>
    </div>
  `);
}

document.addEventListener('DOMContentLoaded', () => {
  // Auth page renders its own standalone layout — no app shell
  if (!document.getElementById('auth-screen')) {
    layoutRenderShell();
  }
  layoutRenderSharedWidgets();
  // move page-specific main content into the shell
  const pageMain = document.getElementById('page-main');
  const shellMain = document.getElementById('layout-main');
  if (pageMain && shellMain) {
    while (pageMain.firstChild) shellMain.appendChild(pageMain.firstChild);
    pageMain.remove();
  }
  if (window.lucide) lucide.createIcons();
  // notify app.js that the shell is ready
  document.dispatchEvent(new CustomEvent('layout:ready'));
  if (!document.getElementById('auth-screen')) {
    setActiveNav(document.body.dataset.nav || '');
    applySidebarCollapsedState();
  }
  if (window.lucide) lucide.createIcons();
});
