// =========================================================================
// CORE APPLICATION STATE, AUTH, NAVIGATION, PACKAGES, BOOKING & CALCULATOR
// =========================================================================
const PACKAGES = [
{
id: 'tioman',
name: 'Tioman Island',
subtitle: '3D2N Marine Park & Beach Escape',
category: 'island',
duration: '3 Days 2 Nights',
tier4Price: 420,
tier8Price: 360,
  tripDates: [
        { dep: '2026-12-20', ret: '2026-12-22' },
        { dep: '2026-12-27', ret: '2026-12-29' },
        { dep: '2027-01-24', ret: '2027-01-26' }
      ],
breakdown4: { accom: 180, trans: 110, tickets: 50, meals: 80 },
breakdown8: { accom: 150, trans: 95, tickets: 45, meals: 70 },
image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80'
},
{
id: 'redang',
name: 'Redang Island',
subtitle: '3D2N Coral Snorkelling Retreat',
category: 'island',
duration: '3 Days 2 Nights',
tier4Price: 460,
tier8Price: 395,
  tripDates: [
        { dep: '2026-12-29', ret: '2026-12-31' },
        { dep: '2027-01-05', ret: '2027-01-07' }
      ],
breakdown4: { accom: 200, trans: 120, tickets: 55, meals: 85 },
breakdown8: { accom: 170, trans: 100, tickets: 50, meals: 75 },
image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80'
},
{
id: 'perhentian',
name: 'Perhentian Island',
subtitle: '3D2N Backpacker Island Hopping',
category: 'island',
duration: '3 Days 2 Nights',
tier4Price: 390,
tier8Price: 340,
  tripDates: [
        { dep: '2026-12-20', ret: '2026-12-22' },
        { dep: '2027-01-03', ret: '2027-01-05' },
        { dep: '2027-01-17', ret: '2027-01-19' },
        { dep: '2027-01-31', ret: '2027-02-02' }
      ],
breakdown4: { accom: 160, trans: 105, tickets: 45, meals: 80 },
breakdown8: { accom: 135, trans: 90, tickets: 45, meals: 70 },
image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=900&q=80'
},
{
id: 'paris',
name: 'Paris Student Exchange',
subtitle: '5D4N Culture, Museums & Campus Tour',
category: 'international',
special: true, // shown under Special Student Programme, not the main catalog
duration: '5 Days 4 Nights',
tier4Price: 2850,
tier8Price: 2590,
  dep: "2027-01-10", ret: "2027-01-14",
breakdown4: { accom: 1250, trans: 850, tickets: 350, meals: 400 },
breakdown8: { accom: 1120, trans: 770, tickets: 320, meals: 380 },
image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80'
},
{
id: 'seoul-exchange',
name: 'Seoul Tech Exchange',
subtitle: '6D5N Tech Universities & Startup Hubs',
category: 'international',
special: true,
duration: '6 Days 5 Nights',
tier4Price: 3350,
tier8Price: 3150,
  dep: "2027-04-05", ret: "2027-04-10",
breakdown4: { accom: 1480, trans: 920, tickets: 420, meals: 530 },
breakdown8: { accom: 1310, trans: 860, tickets: 420, meals: 560 },
image: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=900&q=80'
},
{
id: 'osaka-exchange',
name: 'Osaka Spring Exchange',
subtitle: '6D5N School Shadowing & Homestay',
category: 'international',
special: true,
duration: '6 Days 5 Nights',
tier4Price: 3080,
tier8Price: 2880,
  dep: "2027-03-22", ret: "2027-03-27",
breakdown4: { accom: 1310, trans: 880, tickets: 390, meals: 500 },
breakdown8: { accom: 1180, trans: 820, tickets: 390, meals: 490 },
image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80'
},
{
id: 'bootcamp-outdoor',
name: 'Outdoor Leadership Bootcamp',
subtitle: '5D4N Guided Leadership & First-Aid Camp',
category: 'international',
special: true,
duration: '5 Days 4 Nights',
tier4Price: 1050,
tier8Price: 980,
  dep: "2027-02-12", ret: "2027-02-16",
breakdown4: { accom: 410, trans: 240, tickets: 150, meals: 250 },
breakdown8: { accom: 370, trans: 220, tickets: 150, meals: 240 },
image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80'
},
{
id: 'bootcamp-digital',
name: 'Digital Nomad Bootcamp',
subtitle: '4D3N Coastal Co-Working Retreat',
category: 'international',
special: true,
duration: '4 Days 3 Nights',
tier4Price: 790,
tier8Price: 740,
  dep: "2027-02-19", ret: "2027-02-22",
breakdown4: { accom: 320, trans: 180, tickets: 90, meals: 200 },
breakdown8: { accom: 280, trans: 160, tickets: 90, meals: 210 },
image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=900&q=80'
},
{
id: 'charity-teaching',
name: 'Village Teaching Volunteer',
subtitle: '7D6N Community School Programme',
category: 'international',
special: true,
duration: '7 Days 6 Nights',
tier4Price: 820,
tier8Price: 760,
  dep: "2027-05-08", ret: "2027-05-14",
breakdown4: { accom: 310, trans: 210, tickets: 100, meals: 200 },
breakdown8: { accom: 270, trans: 190, tickets: 100, meals: 200 },
image: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?auto=format&fit=crop&w=900&q=80'
},
{
id: 'charity-marine',
name: 'Marine Conservation Trip',
subtitle: '6D5N Coral Planting & Reef Survey',
category: 'international',
special: true,
duration: '6 Days 5 Nights',
tier4Price: 940,
tier8Price: 890,
  dep: "2027-06-12", ret: "2027-06-17",
breakdown4: { accom: 390, trans: 240, tickets: 130, meals: 180 },
breakdown8: { accom: 350, trans: 220, tickets: 130, meals: 190 },
image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=80'
}
];

    // Display-only mock packages: shown on the packages page, not clickable/bookable
    const MOCK_PACKAGES = [
      {
        id: 'mock-langkawi', name: 'Langkawi Island', subtitle: '4D3N Geopark & Sky Bridge Escape', category: 'island',
        duration: '4 Days 3 Nights', tier4Price: 510, tier8Price: 445, mock: true,
  dep: "2026-11-20", ret: "2026-11-23",
        image: 'https://images.unsplash.com/photo-1589536524047-4d6e11adb4de?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'mock-kapalai', name: 'Kapalai Island', subtitle: '3D2N Overwater Chalet & Diving', category: 'island',
        duration: '3 Days 2 Nights', tier4Price: 940, tier8Price: 880, mock: true,
  dep: "2026-12-18", ret: "2026-12-20",
        image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'mock-tioman-advanced', name: 'Tioman Advanced Diver', subtitle: '4D3N PADI Open Water Course', category: 'island',
        duration: '4 Days 3 Nights', tier4Price: 1180, tier8Price: 1090, mock: true,
  dep: "2027-01-16", ret: "2027-01-19",
        image: 'https://images.unsplash.com/photo-1544552866-d3ed42536cfd?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'mock-pangkor', name: 'Pangkor Island', subtitle: '3D2N Fishing Village & Beach Getaway', category: 'island',
        duration: '3 Days 2 Nights', tier4Price: 340, tier8Price: 295, mock: true,
  dep: "2026-11-27", ret: "2026-11-29",
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'mock-yogyakarta', name: 'Yogyakarta, Indonesia', subtitle: '5D4N Borobudur & Halal Food Trail', category: 'international',
        duration: '5 Days 4 Nights', tier4Price: 1490, tier8Price: 1350, mock: true,
  dep: "2027-02-06", ret: "2027-02-10",
        image: 'https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'mock-medan', name: 'Medan & Lake Toba', subtitle: '4D3N Volcano, Lake & Culture Trip', category: 'international',
        duration: '4 Days 3 Nights', tier4Price: 1120, tier8Price: 990, mock: true,
  dep: "2026-12-26", ret: "2026-12-29",
        image: 'https://images.unsplash.com/photo-1555899434-94d1368aa7af?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'mock-cameron', name: 'Cameron Highlands', subtitle: '3D2N Tea Plantation & Mossy Forest', category: 'local',
        duration: '3 Days 2 Nights', tier4Price: 320, tier8Price: 280, mock: true,
  dep: "2026-11-21", ret: "2026-11-23",
        image: 'https://images.unsplash.com/photo-1586296836110-ec2ed5a1f0c2?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'mock-krabi', name: 'Krabi, Thailand', subtitle: '4D3N Island Hopping & Night Market', category: 'international',
        duration: '4 Days 3 Nights', tier4Price: 890, tier8Price: 810, mock: true,
  dep: "2027-01-23", ret: "2027-01-26",
        image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=900&q=80'
      }
    ];
const ALL_PACKAGES = PACKAGES.concat(MOCK_PACKAGES);

const ROOM_SURCHARGES = {
quad: { label: 'Quad', surcharge: 0, desc: '4 guests per room · Shared', tag: 'Included' },
triple: { label: 'Triple', surcharge: 40, desc: '3 guests per room · Shared', tag: '+ RM 40 / pax' },
double: { label: 'Double', surcharge: 80, desc: '2 guests per room · Private', tag: '+ RM 80 / pax' },
single: { label: 'Single', surcharge: 180, desc: '1 guest per room · Private', tag: '+ RM 180 / pax' }
};

const FX_RATES_FROM_MYR = {
MYR: 1,
USD: 0.225,
EUR: 0.208,
SGD: 0.302,
JPY: 34.5,
KRW: 312.0
};

const state = {
loggedIn: false,
userName: 'John D.',
currentNav: 'home',
sidebarCollapsed: false,
packageFilter: 'all',
simulateFailure: false,
activePackageDetailId: 'tioman',
bookingStep: 1, // 1: Select pax & room, 2: Pax details, 3: Booking details, 4: Payment
bookingData: {
packageId: 'tioman',
packageTier: 4, // 4 | 8
pax: 1,
roomType: 'quad',
departureDate: '20 Dec 2026',
departureOptionId: 'dep-1',
travelers: [
{ name: '', ic: '', gender: 'Female', phone: '', email: '' },
{ name: '', ic: '', gender: 'Female', phone: '', email: '' }
],
paymentTier: 'registration', // 'registration' | 'deposit' | 'full'
paymentMethod: 'FPX / Online Banking'
},
calcData: {
pax: 0,
roomType: 'quad',
activeDest: 'tioman',
calculated: false,
personal: {
insurance: 0,
baggage: 0,
snacks: 0,
internet: 0
}
},
aiOpen: false,
aiMessages: [
{
sender: 'ai',
text: 'Welcome to Student Trip! 🌍 How can I help you plan your budget getaway today?',
time: '7:20'
}
]
};

function showToast(message, type = 'info') {
const container = document.getElementById('toast-container');
if (!container) return;
const toast = document.createElement('div');
const tone = type === 'error'
? 'bg-red-600 text-white'
: 'bg-slate-900 text-white border border-mint-400/40';
toast.className = `${tone} px-4 py-2.5 rounded-2xl shadow-lg text-xs font-semibold flex items-center gap-2 modal-animate`;
toast.textContent = message;
container.appendChild(toast);
setTimeout(() => {
toast.style.opacity = '0';
toast.style.transition = 'opacity 0.2s ease';
setTimeout(() => toast.remove(), 200);
}, 2600);
}

function switchAuthMode(mode) {
const loginPanel = document.getElementById('login-view-panel');
const signupPanel = document.getElementById('signup-view-panel');

if (mode === 'login') {
loginPanel?.classList.remove('hidden');
signupPanel?.classList.add('hidden');
} else {
loginPanel?.classList.add('hidden');
signupPanel?.classList.remove('hidden');
}
if (window.lucide) lucide.createIcons();
}

function togglePasswordVisibility(inputId, iconId) {
const inp = document.getElementById(inputId);
const icon = document.getElementById(iconId);
if (!inp) return;
const show = inp.type === 'password';
inp.type = show ? 'text' : 'password';
if (icon) {
icon.setAttribute('data-lucide', show ? 'eye' : 'eye-off');
if (window.lucide) lucide.createIcons();
}
}

function enterAppAs(name) {
state.loggedIn = true;
state.userName = name || 'John D.';
try { sessionStorage.setItem('st_user', state.userName); } catch (e) {}
window.location.href = 'index.html?mode=member';
}

function handleAuthSubmit(event, mode) {
event.preventDefault();
if (mode === 'login') {
const email = document.getElementById('login-email').value.trim();
const pass = document.getElementById('login-password').value.trim();
const emailErr = document.getElementById('login-email-err');
const passErr = document.getElementById('login-pass-err');
const passBox = document.getElementById('login-password-box');
const passLabel = document.getElementById('login-password-label');

const emailValid = !!email;
const passValid = !!pass && pass !== '1234' && pass !== 'wrong';

emailErr.classList.toggle('hidden', emailValid);
passErr.classList.toggle('hidden', passValid);

if (passBox && passLabel) {
if (!passValid) {
passBox.classList.remove('border-slate-300');
passBox.classList.add('border-[#F47B7B]');
passLabel.classList.remove('text-slate-700');
passLabel.classList.add('text-[#F47B7B]');
} else {
passBox.classList.remove('border-[#F47B7B]');
passBox.classList.add('border-slate-300');
passLabel.classList.remove('text-[#F47B7B]');
passLabel.classList.add('text-slate-700');
}
}

if (!emailValid || !passValid) return;
const derivedName = email.split('@')[0].includes('john') ? 'John D.' : email.split('@')[0];
enterAppAs(derivedName);
} else {
const firstName = document.getElementById('signup-first-name').value.trim();
const lastName = document.getElementById('signup-last-name').value.trim();
const email = document.getElementById('signup-email').value.trim();
const pass = document.getElementById('signup-password').value.trim();
const confirmPass = document.getElementById('signup-confirm-password').value.trim();
const termsChecked = document.getElementById('signup-terms').checked;

document.getElementById('signup-name-err').classList.toggle('hidden', !!(firstName || lastName));
document.getElementById('signup-email-err').classList.toggle('hidden', !!email);
document.getElementById('signup-pass-err').classList.toggle('hidden', !!(pass && confirmPass && pass === confirmPass));
document.getElementById('signup-terms-err').classList.toggle('hidden', termsChecked);

if ((!firstName && !lastName) || !email || !pass || !confirmPass || pass !== confirmPass || !termsChecked) return;
const fullName = [firstName, lastName].filter(Boolean).join(' ');
enterAppAs(fullName);
}
}

function instantDemoLogin() {
enterAppAs('John D.');
showToast('Logged in as John D. (Demo Student)');
}

function logoutUser() {
state.loggedIn = false;
try { sessionStorage.removeItem('st_user'); } catch (e) {}
window.location.href = 'login.html';
}

function toggleSidebar(forceOpen) {
const drawer = document.getElementById('sidebar-drawer');
const backdrop = document.getElementById('sidebar-backdrop');
if (!drawer) return;
const isClosed = drawer.classList.contains('-translate-x-full');
const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : isClosed;
drawer.classList.toggle('-translate-x-full', !shouldOpen);
if (backdrop) backdrop.classList.toggle('hidden', !shouldOpen);
}

function applySidebarCollapsedState() {
const drawer = document.getElementById('sidebar-drawer');
const icon = document.getElementById('sidebar-collapse-icon');
if (!drawer) return;

const isDesktop = window.innerWidth >= 1024;
const collapsed = isDesktop && !!state.sidebarCollapsed;

drawer.classList.toggle('lg:w-72', !collapsed);
drawer.classList.toggle('lg:w-20', collapsed);

drawer.querySelectorAll('.sidebar-collapsible').forEach(el => {
el.classList.toggle('lg:hidden', collapsed);
});

if (icon) {
icon.classList.toggle('rotate-180', collapsed);
}
}

function handleSidebarCollapseClick() {
if (window.innerWidth < 1024) {
toggleSidebar(false);
return;
}
state.sidebarCollapsed = !state.sidebarCollapsed;
try { sessionStorage.setItem('st_sidebar_collapsed', state.sidebarCollapsed ? '1' : '0'); } catch (e) {}
applySidebarCollapsedState();
}

window.addEventListener('resize', applySidebarCollapsedState);

// Restore the collapsed/expanded choice across pages
try {
state.sidebarCollapsed = sessionStorage.getItem('st_sidebar_collapsed') === '1';
} catch (e) {}

const NAV_LABELS = {
home: 'Home',
packages: 'Travel Packages & Offer',
'package-detail': 'Travel Packages & Offer',
booking: 'Travel Packages & Offer',
calculator: 'Budget & Cost Calculator',
about: 'Muslim Guide',
'my-travel': 'My Travel',
community: 'Community & Review',
troubleshooting: 'Troubleshooting Hub',
settings: 'Account & support'
};

const PAGE_ROUTES = {
home: 'index.html?mode=member',
packages: 'travel-packages.html',
'package-detail': 'travel-packages.html?page=detail',
booking: 'travel-packages.html?page=booking',
'my-travel': 'my-travel.html',
calculator: 'budget-calculator.html',
about: 'muslim-guide.html',
community: 'community-review.html',
troubleshooting: 'troubleshooting-hub.html',
settings: 'account-support.html'
};

const MEMBER_ONLY = ['my-travel', 'settings'];

const PAGE_SECTIONS = {
'travel-packages.html': ['packages', 'package-detail', 'booking']
};

function layoutGetUser() {
try { return sessionStorage.getItem('st_user'); } catch (e) { return null; }
}

function showLoginRequiredModal(viewKey) {
  const labels = { 'my-travel': 'My Travel', 'settings': 'Account & Support', 'booking': 'Booking', 'community': 'Posting in Community & Review' };
  const name = labels[viewKey] || 'This page';
  openAppModal(`
    <div class="space-y-4 text-center">
      <div class="mx-auto w-14 h-14 rounded-full bg-mint-100 flex items-center justify-center">
        <i data-lucide="lock" class="w-7 h-7 text-mint-700"></i>
      </div>
      <h3 class="text-lg font-extrabold text-slate-900">Login required</h3>
      <p class="text-xs text-slate-600 leading-relaxed">${name} is only available to registered members. Please log in or create a free account to continue.</p>
      <div class="flex gap-2 pt-1">
        <button type="button" onclick="closeAppModal(); window.location.href='login.html';" class="flex-1 py-2.5 rounded-xl bg-[#8CD5B6] hover:bg-[#7AC9A8] text-slate-900 text-xs font-bold transition">Login / Sign up</button>
        <button type="button" onclick="closeAppModal()" class="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold transition">Keep browsing</button>
      </div>
    </div>
  `);
}

function requireLogin() {
let user = null;
try { user = sessionStorage.getItem('st_user'); } catch (e) {}
if (!user) {
window.location.href = 'login.html';
return false;
}
state.loggedIn = true;
state.userName = user;
return true;
}

function setActiveNav(viewKey) {
document.querySelectorAll('.nav-item').forEach(btn => {
const active = btn.dataset.nav === viewKey || (viewKey === 'home' && btn.dataset.nav === 'home');
const label = btn.querySelector('.nav-label');
btn.className = active
? 'nav-item w-full flex items-center justify-start gap-4 py-1.5 px-2.5 -mx-2.5 rounded-xl bg-mint-100/80 text-left transition group'
: 'nav-item w-full flex items-center justify-start gap-4 py-1 text-left transition group';
if (label) {
label.className = active
? 'nav-label sidebar-collapsible text-[15px] font-bold text-slate-900 text-left whitespace-nowrap'
: 'nav-label sidebar-collapsible text-[15px] font-medium text-slate-700 group-hover:text-slate-900 text-left whitespace-nowrap';
}
});
const badge = document.getElementById('mobile-page-badge');
if (badge) badge.textContent = NAV_LABELS[viewKey] || 'STUDENT trip';
}

function navigateTo(viewKey) {
const route = PAGE_ROUTES[viewKey];
if (!route) return;
const here = (location.pathname.split('/').pop() || 'index.html').split('?')[0];
const sections = PAGE_SECTIONS[here];
if (sections && sections.includes(viewKey)) {
state.currentNav = viewKey;
sections.forEach(v => {
const sec = document.getElementById('view-' + v);
if (sec) sec.classList.toggle('hidden', v !== viewKey);
});
setActiveNav('packages');
toggleSidebar(false);
if (viewKey === 'packages') renderPackagesView();
if (viewKey === 'package-detail') renderPackageDetailView();
if (viewKey === 'booking') renderBookingView();
if (window.lucide) lucide.createIcons();
return;
}
if (MEMBER_ONLY.includes(viewKey) && !layoutGetUser()) {
      showLoginRequiredModal(viewKey);
      return;
    }
window.location.href = route;
}
function applyDateFilter() {
  pkgVisibleCount = pkgInitialCount();
  const start = document.getElementById('pkg-date-start')?.value;
  const end = document.getElementById('pkg-date-end')?.value;
  const status = document.getElementById('pkg-date-status');
  if (start && end) {
    dateRangeFilter = { start, end };
    if (status) status.textContent = 'Showing trips departing on/after ' + start + ' and returning by ' + end + '.';
  } else if (start && !end) {
    dateRangeFilter = { start, end: '9999-12-31' };
    if (status) status.textContent = 'Showing trips departing on/after ' + start + '.';
  } else if (!start && end) {
    dateRangeFilter = { start: '0000-01-01', end };
    if (status) status.textContent = 'Showing trips returning by ' + end + '.';
  } else {
    dateRangeFilter = null;
    if (status) status.textContent = 'Showing all packages. Pick a date range to see trips within your timeline.';
  }
  renderPackagesView();
}

function clearDateFilter() {
  dateRangeFilter = null;
  pkgVisibleCount = pkgInitialCount();
  const s = document.getElementById('pkg-date-start');
  const e = document.getElementById('pkg-date-end');
  if (s) s.value = '';
  if (e) e.value = '';
  const status = document.getElementById('pkg-date-status');
  if (status) status.textContent = 'Showing all packages. Pick a date range to see trips within your timeline.';
  renderPackagesView();
}

function filterPackages(cat) {
state.packageFilter = cat || 'all';
pkgVisibleCount = pkgInitialCount();
updatePackageFilterChips();
renderPackagesView();
}

// Highlight the active filter chip (mint) and dim the rest
let dateRangeFilter = null; // { start, end } or null

let pkgVisibleCount = 4;

function pkgInitialCount() {
  return window.innerWidth >= 768 ? 4 : 3;
}

function updatePackageFilterChips() {
  document.querySelectorAll('.pkg-filter-btn').forEach(btn => {
    const active = btn.dataset.filter === state.packageFilter;
    btn.className = 'pkg-filter-btn px-3.5 py-2 rounded-xl text-xs font-bold transition ' +
      (active ? 'bg-mint-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-mint-50');
  });
}

function renderPackagesView() {
const grid = document.getElementById('packages-catalog-grid');
if (!grid) return;
const source = ALL_PACKAGES || PACKAGES;
const list = source.filter(p => {
  // special programmes (e.g. Paris exchange) are shown in their own section, not the main catalog
  if (p.special) return false;
  // category filter
  if (state.packageFilter !== 'all' && p.category !== state.packageFilter) return false;
  // date-range filter: trip must have a date overlapping the chosen window
  if (dateRangeFilter && dateRangeFilter.start && dateRangeFilter.end) {
      const dates = p.tripDates || [{ dep: p.dep, ret: p.ret }];
      return dates.some(d => d.ret >= dateRangeFilter.start && d.dep <= dateRangeFilter.end);
  }
  return true;
});

const total = list.length;
const visible = list.slice(0, Math.min(pkgVisibleCount, total));
grid.innerHTML = visible.map(pkg => {
const bookable = !pkg.mock;
const actions = bookable
? `<div class="flex gap-2.5">
<button type="button" onclick="openPackageDetail('${pkg.id}')" class="flex-1 py-2.5 rounded-xl border border-slate-200 hover:bg-mint-50 text-slate-800 font-bold text-xs transition">Package Detail</button>
<button type="button" onclick="selectPackageAndBook('${pkg.id}', 1)" class="flex-1 py-2.5 rounded-xl bg-mint-400 hover:bg-mint-500 text-slate-900 font-bold text-xs transition">Book Now</button>
</div>`
: `<div class="flex gap-2.5">
<button type="button" onclick="demoPackageDetail('${pkg.id}')" class="flex-1 py-2.5 rounded-xl border border-slate-200 hover:bg-mint-50 text-slate-800 font-bold text-xs transition">Package Detail</button>
<button type="button" onclick="demoBooking('${pkg.id}')" class="flex-1 py-2.5 rounded-xl bg-mint-400 hover:bg-mint-500 text-slate-900 font-bold text-xs transition">Book Now</button>
</div>`;
const badge = bookable ? '' : `<span class="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-900/80 text-white text-[10px] font-bold">COMING SOON</span>`;
return `<div class="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-2xs flex flex-col">
<div class="h-48 relative">
<img src="${pkg.image}" onerror="this.src='https://placehold.co/800x400/366151/FFFFFF?text=${encodeURIComponent(pkg.name)}'" alt="${pkg.name}" class="w-full h-full object-cover" />
<span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 text-slate-900 text-xs font-bold">${pkg.duration}</span>
${badge}
</div>
<div class="p-5 flex-1 flex flex-col justify-between space-y-4">
<div>
<div class="flex items-baseline justify-between gap-2">
<h3 class="text-lg font-extrabold text-slate-900">${pkg.name}</h3>
<span class="text-base font-extrabold text-mint-700">RM ${pkg.tier4Price}/pax</span>
</div>
<p class="text-xs text-slate-500 mt-1">${pkg.subtitle}</p>
</div>
${actions}
</div>
</div>`;
}).join('');
updateSeeMoreUI(total);
}

function updateSeeMoreUI(total) {
  const seeMoreWrap = document.getElementById('pkg-see-more-wrap');
  if (!seeMoreWrap) return;
  const remaining = total - Math.min(pkgVisibleCount, total);
  seeMoreWrap.classList.toggle('hidden', remaining <= 0);
  const btn = document.getElementById('pkg-see-more-btn');
  if (btn) btn.textContent = 'See more (' + remaining + ' more)';
}

function openPackageDetail(packageId) {
state.activePackageDetailId = packageId || 'tioman';
state.bookingData.packageId = state.activePackageDetailId;
navigateTo('package-detail');
}

// Departure schedules vary per package — some women-only, some men-only, some mixed cohorts.
// signedUp + vacancies always equals the group capacity (4 for 4-pax, 8 for 8-pax);
// a departure at full capacity is automatically shown as Fully booked.
const DEPARTURE_SCHEDULES = {
  tioman: [
    { id: 'dep-1', date: '20 Dec 2026', signedUp: 2, cohort: 'For women', eligibility: 'Women only departure — please check eligibility before booking.' },
    { id: 'dep-2', date: '27 Dec 2026', signedUp: 3, cohort: 'For women', eligibility: 'Women only departure — please check eligibility before booking.' },
    { id: 'dep-3', date: '10 Jan 2027', signedUp: 4, cohort: 'For men', eligibility: 'Men only departure — please check eligibility before booking.' },
    { id: 'dep-4', date: '24 Jan 2027', signedUp: 1, male: 1, female: 0, cohort: 'Open to all', eligibility: 'Mixed group departure, open to all participants.' }
  ],
  redang: [
    { id: 'dep-1', date: '22 Dec 2026', signedUp: 4, cohort: 'For men', eligibility: 'Men only departure — please check eligibility before booking.' },
    { id: 'dep-2', date: '29 Dec 2026', signedUp: 2, male: 1, female: 1, cohort: 'Open to all', eligibility: 'Mixed group departure, open to all participants.' },
    { id: 'dep-3', date: '05 Jan 2027', signedUp: 1, cohort: 'For women', eligibility: 'Women only departure — please check eligibility before booking.' },
    { id: 'dep-4', date: '19 Jan 2027', closed: true }
  ],
  perhentian: [
    { id: 'dep-1', date: '20 Dec 2026', signedUp: 3, cohort: 'For men', eligibility: 'Men only departure — please check eligibility before booking.' },
    { id: 'dep-2', date: '03 Jan 2027', signedUp: 2, cohort: 'For women', eligibility: 'Women only departure — please check eligibility before booking.' },
    { id: 'dep-3', date: '17 Jan 2027', signedUp: 1, male: 0, female: 1, cohort: 'Open to all', eligibility: 'Mixed group departure, open to all participants.' },
    { id: 'dep-4', date: '31 Jan 2027', signedUp: 2, cohort: 'For men', eligibility: 'Men only departure — please check eligibility before booking.' }
  ],
  // Special programme departures (intake dates match each programme card)
  paris: [
    { id: 'dep-1', date: '15 Mar 2027', signedUp: 5, cohort: 'Open to all', eligibility: 'Open to all exchange participants.' },
    { id: 'dep-2', date: '12 Apr 2027', signedUp: 4, cohort: 'Open to all', eligibility: 'Open to all exchange participants.' },
    { id: 'dep-3', date: '10 May 2027', signedUp: 3, cohort: 'Open to all', eligibility: 'Open to all exchange participants.' }
  ],
  'seoul-exchange': [
    { id: 'dep-1', date: '05 Apr 2027', signedUp: 6, cohort: 'Open to all', eligibility: 'Open to all exchange participants.' },
    { id: 'dep-2', date: '03 May 2027', signedUp: 2, cohort: 'Open to all', eligibility: 'Open to all exchange participants.' }
  ],
  'osaka-exchange': [
    { id: 'dep-1', date: '22 Mar 2027', signedUp: 4, cohort: 'Open to all', eligibility: 'Open to all exchange participants.' },
    { id: 'dep-2', date: '26 Apr 2027', signedUp: 3, cohort: 'Open to all', eligibility: 'Open to all exchange participants.' }
  ],
  'bootcamp-outdoor': [
    { id: 'dep-1', date: '12 Feb 2027', signedUp: 7, cohort: 'Open to all', eligibility: 'Open to all participants; basic fitness recommended.' },
    { id: 'dep-2', date: '26 Mar 2027', signedUp: 2, cohort: 'Open to all', eligibility: 'Open to all participants; basic fitness recommended.' }
  ],
  'bootcamp-digital': [
    { id: 'dep-1', date: '19 Feb 2027', signedUp: 5, cohort: 'Open to all', eligibility: 'Open to all participants; bring your own laptop.' },
    { id: 'dep-2', date: '12 Mar 2027', signedUp: 3, cohort: 'Open to all', eligibility: 'Open to all participants; bring your own laptop.' }
  ],
  'charity-teaching': [
    { id: 'dep-1', date: '08 May 2027', signedUp: 6, cohort: 'Open to all', eligibility: 'Open to all volunteers; short briefing before departure.' },
    { id: 'dep-2', date: '05 Jun 2027', signedUp: 1, cohort: 'Open to all', eligibility: 'Open to all volunteers; short briefing before departure.' }
  ],
  'charity-marine': [
    { id: 'dep-1', date: '12 Jun 2027', signedUp: 4, cohort: 'Open to all', eligibility: 'Open to all participants; able to swim recommended.' },
    { id: 'dep-2', date: '10 Jul 2027', signedUp: 2, cohort: 'Open to all', eligibility: 'Open to all participants; able to swim recommended.' }
  ]
};

// Destination-specific Information & Safety content per package
const DESTINATION_INFO = {
  // Malaysian islands (Tioman, Redang, Perhentian share island guidance but each names its own jetty)
  tioman: {
    destination: [
      'Reach the island by ferry or speedboat from the Mersing or Tanjung Gemok jetties.',
      'Visit between March and October for calmer seas; November to February brings monsoon waves and limited operations.',
      'Most villages connect by boat or walking trail because the island has no full road network.',
      'Bring enough MYR cash since ATMs and cards can be limited; set aside some money for Marine Park fees during snorkeling or diving.'
    ],
    safety: [
      'Wear a life jacket, follow boat or guide instructions, and never swim or snorkel alone.',
      'Watch out for monitor lizards and keep food sealed to resist ants and beach wildlife.',
      'Drink bottled water in remote villages and keep backpacks secure on boats and beaches.',
      'Book ferries early, keep copies of your tickets, and share your plans with others because mobile signal can be patchy.'
    ]
  },
  redang: {
    destination: [
      'Reach the island by ferry from Shahbandar or Merang jetty in Kuala Terengganu; the crossing takes about 45–60 minutes.',
      'The resort season runs from March to October; the island closes during the northeast monsoon from November to February.',
      'The island sits inside a marine park, so a conservation fee applies and fishing or collecting corals is prohibited.',
      'Most resorts offer full-board packages, so plan extra cash mainly for Marine Park fees, snorkel gear rental and souvenirs.'
    ],
    safety: [
      'Do not step on or touch corals while snorkeling; use the marked buoys and channels when swimming.',
      'Wear a life jacket and snorkel with a buddy; currents between the beaches can be stronger than they look.',
      'Keep food sealed and dispose of rubbish properly — the island has monitor lizards and macaques that forage bins.',
      'Mobile signal is limited to a few spots; agree on meeting points with your group before heading out.'
    ]
  },
  perhentian: {
    destination: [
      'Reach the islands by speedboat from Kuala Besut jetty; the ride takes about 30–40 minutes.',
      'The best months are March to October; most businesses close during the monsoon from November to February.',
      'There are no roads on the islands — travel between beaches is by water taxi, so budget for boat rides.',
      'A marine park conservation fee is charged on arrival; bring MYR cash as card facilities are limited.'
    ],
    safety: [
      'Swim and snorkel with a buddy and stay in marked areas; boats share the same water as swimmers.',
      'Watch out for monitor lizards near the jungle trails and keep food stored to avoid attracting them.',
      'Do not touch or stand on corals; fines apply for damaging the protected reef.',
      'Water taxi services stop around dusk, so plan to be back at your beach before dark.'
    ]
  },
  // International exchanges
  paris: {
    destination: [
      'Fly into Paris Charles de Gaulle (CDG) or Orly; the RER B train connects both airports to central Paris in 30–50 minutes.',
      'Get a Navigo Easy card or carnet of metro tickets — the Métro and RER are the fastest way between campuses and museums.',
      'Carry your student ID: most national museums (Louvre, Musée d\u2019Orsay) offer free or reduced entry for EU students under 26.',
      'Basic French greetings go a long way; a phrasebook or translation app helps in shops and administrative offices.'
    ],
    safety: [
      'Watch for pickpockets on the Métro and around tourist landmarks like Sacré-Cœur and the Eiffel Tower.',
      'Keep your passport and valuables in the hotel safe; carry a photocopy when exploring the city.',
      'Use official taxi ranks or ride-hailing apps at night; avoid unlicensed street taxis.',
      'Save the embassy contact and your programme coordinator\u2019s number in your phone before arrival.'
    ]
  },
  'seoul-exchange': {
    destination: [
      'Fly into Incheon International Airport (ICN); the AREX express train reaches Seoul Station in about 45 minutes.',
      'Get a T-money card on arrival — it works on all subways, buses and convenience store purchases.',
      'Korea\u2019s universities and cafés have excellent free WiFi; a pocket WiFi or eSIM keeps you connected everywhere else.',
      'Carry some cash: many street food stalls and traditional markets (Gwangjang, Namdaemun) are cash-friendly but most cards work too.'
    ],
    safety: [
      'Seoul is very safe, but follow standard night precautions and use well-lit main streets when walking late.',
      'The subway closes around midnight — plan your ride home before the last train or budget for a taxi.',
      'Keep your alien registration or passport copy with you during the exchange programme activities.',
      'Save your embassy contact and the programme buddy\u2019s number; campus staff can help with translation if needed.'
    ]
  },
  'osaka-exchange': {
    destination: [
      'Fly into Kansai International Airport (KIX); the Nankai Rapi:t or JR express reaches central Osaka in 40–50 minutes.',
      'Get an ICOCA card for trains and buses; Osaka\u2019s Metro is the easiest way between the host school and homestay areas.',
      'Cherry blossom season (late March to early April) is peak travel — book attractions and trains ahead of time.',
      'Carry cash for small shops and temples; IC cards cover most transit and convenience store purchases.'
    ],
    safety: [
      'Osaka is very safe; still, keep your passport in the homestay safe and carry a copy during excursions.',
      'Follow your host family\u2019s house rules and curfews — they reflect local school and community expectations.',
      'Be punctual: Japanese schools and homestays expect students to arrive exactly on time for activities.',
      'Save your embassy contact and the programme coordinator\u2019s number; staff can assist with translation if needed.'
    ]
  },
  // Bootcamps
  'bootcamp-outdoor': {
    destination: [
      'Cameron Highlands is reachable by road from Tapah or Simpang Pulai; the winding mountain route takes 2–3 hours from Ipoh.',
      'Pack layered clothing — highland nights drop below 15°C even in warm months.',
      'Mobile coverage is patchy on jungle trails; download offline maps before the trek sections.',
      'Book accommodations and camp sites early — weekends and school holidays fill up fast.'
    ],
    safety: [
      'Stay with your group and follow the certified guide\u2019s instructions at all times on jungle trails.',
      'Leech socks or long sleeves are recommended for forest sections; carry insect repellent.',
      'Hydrate regularly and report any dizziness or cramps to the guide immediately during hikes.',
      'Tell your instructor about any medical conditions, allergies or injuries before activities begin.'
    ]
  },
  'bootcamp-digital': {
    destination: [
      'Langkawi is reachable by direct flight or by ferry from Kuala Perlis and Kuala Kedah; the island is duty-free.',
      'Your co-working retreat provides WiFi, but bring a local SIM as backup for hotspot tethering.',
      'Power sockets are Type G (UK style) — bring an adapter for your laptop chargers.',
      'Plan work sessions around ferry and flight times; the retreat is about 30 minutes from the airport.'
    ],
    safety: [
      'Use sunscreen and stay hydrated — sessions run both indoors and outdoors.',
      'Renting a scooter is popular, but wear a helmet and check the vehicle before riding; traffic drives on the left.',
      'Keep laptop and devices secure; use the retreat\u2019s lockers when at the beach or pool.',
      'When swimming after work sessions, follow the retreat\u2019s beach safety flags and never swim alone.'
    ]
  },
  // Charity & volunteer
  'charity-teaching': {
    destination: [
      'Fly into Kuching International Airport; rural community schools are reached by road, then sometimes by boat.',
      'Travel to interior villages can take several hours — pack light and bring motion sickness remedies if needed.',
      'Respect local customs: dress modestly, ask before photographing people and follow your NGO host\u2019s guidance.',
      'Prepare teaching materials in advance; school supplies on site may be limited, so check the packing list from the NGO.'
    ],
    safety: [
      'Drink bottled or filtered water only, and eat food prepared by your hosts or the programme caterer.',
      'Malaria risk is low but present in some interior areas — follow the NGO\u2019s health briefing and bring repellent.',
      'Never travel between villages alone or after dark; always move with the group and NGO staff.',
      'Register your trip details with the programme coordinator and keep emergency contacts handy at all times.'
    ]
  },
  'charity-marine': {
    destination: [
      'Tioman is reached by ferry from Mersing jetty; conservation sites are accessed by boat from the dive centre.',
      'The programme runs in the March–October dry season when seas are calm and visibility is best for surveys.',
      'A Marine Park conservation fee applies on arrival; bring MYR cash for fees and dive-centre payments.',
      'Basic accommodations are provided on site; bring reef-safe sunscreen, a rash guard and your own mask if you prefer.'
    ],
    safety: [
      'Complete the snorkel and dive briefing before entering the water, and never survey sites alone.',
      'Do not touch, chase or collect marine life — this includes corals, starfish and sea turtles.',
      'Stay hydrated and reapply reef-safe sunscreen between boat sessions to avoid heat exhaustion.',
      'Report any cuts from coral immediately to the dive centre staff; reef cuts infection risk is high without care.'
    ]
  }
};

function getPackageDepartures(packageId, tier) {
  const capacity = tier === 8 ? 8 : 4;
  const is8Pax = tier === 8;
  return (DEPARTURE_SCHEDULES[packageId] || DEPARTURE_SCHEDULES.tioman).map(d => {
    if (d.closed) return { ...d, signedUp: 0, vacancies: 0, cohort: '', status: 'Closed', eligibility: 'Booking is unavailable for this date.' };
    // 8-pax departures fill roughly twice as many spots on the same dates
    const signedUp = Math.min(is8Pax ? d.signedUp * 2 : d.signedUp, capacity);
    const vacancies = capacity - signedUp;
    // scale the male/female split proportionally for 8-pax (2x, capped)
    let male = d.male, female = d.female;
    if (is8Pax && (male !== undefined || female !== undefined)) {
      male = Math.min((d.male || 0) * 2, capacity);
      female = signedUp - male;
    }
    return { ...d, signedUp, vacancies, male, female, status: vacancies === 0 ? 'Fully booked' : 'Available' };
  });
}

// The currently selected (or defaulted) departure for the booking in progress
function getSelectedDeparture() {
  const departures = getPackageDepartures(state.bookingData.packageId, state.bookingData.packageTier);
  return (
    departures.find(d => d.id === state.bookingData.departureOptionId && d.status === 'Available') ||
    departures.find(d => d.status === 'Available') ||
    departures[0]
  );
}

function renderPackageDetailView() {
  const container = document.getElementById('view-package-detail');
  if (!container) return;
  const pkg = PACKAGES.find(p => p.id === state.activePackageDetailId) || PACKAGES[0];
  const tier = state.bookingData.packageTier === 8 ? 8 : 4;
  const is8Pax = tier === 8;
  const basePrice = is8Pax ? pkg.tier8Price : pkg.tier4Price;
  const bd = is8Pax ? pkg.breakdown8 : pkg.breakdown4;
  const capacity = is8Pax ? 8 : 4;

  const departures = getPackageDepartures(pkg.id, tier);

  const selectableDepartures = departures.filter(d => d.status === 'Available');
  const activeDeparture =
    departures.find(d => d.id === state.bookingData.departureOptionId && d.status === 'Available') ||
    selectableDepartures[0] ||
    departures[0];
  state.departureCohort = activeDeparture.cohort || '';

  if (state.bookingData.departureOptionId !== activeDeparture.id) {
    state.bookingData.departureOptionId = activeDeparture.id;
  }
  state.bookingData.departureDate = activeDeparture.date;
  const canBook = activeDeparture.status === 'Available';

  container.innerHTML = `
<!-- Breadcrumb + Top Price Summary Bar -->
<div class="flex flex-col md:flex-row md:items-start justify-between gap-4">
<div>
<p class="text-xs text-slate-500 mb-1.5">
<button type="button" onclick="navigateTo('packages')" class="hover:underline text-mint-700 font-medium">Packages</button>
<span> &gt; </span>
<span>${pkg.name}</span>
</p>
<h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900">${pkg.name}</h1>
<div class="flex flex-wrap items-center gap-3 text-xs text-slate-600 mt-1.5">
<span>${pkg.duration}</span>
<span>•</span>
<span>4 Pax / 8 Pax</span>
<span>•</span>
<span>${pkg.name}, Malaysia</span>
</div>

<!-- Group Tier Toggle -->
<div class="inline-flex items-center gap-1.5 mt-3 p-1 rounded-xl bg-slate-100 border border-slate-200/80">
<button type="button" onclick="setPackageTier(4)" class="px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${!is8Pax ? 'bg-mint-700 text-white shadow-2xs' : 'text-slate-700 hover:bg-white'}">
4 Pax · RM ${pkg.tier4Price}
</button>
<button type="button" onclick="setPackageTier(8)" class="px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${is8Pax ? 'bg-mint-700 text-white shadow-2xs' : 'text-slate-700 hover:bg-white'}">
8 Pax · RM ${pkg.tier8Price}
</button>
</div>
</div>

<div class="bg-mint-700 text-white rounded-2xl px-4 py-3 flex items-center gap-4 shadow-sm self-start">
<div>
<p class="text-lg sm:text-xl font-extrabold leading-tight">RM ${basePrice}</p>
<p class="text-[11px] text-mint-100">/ pax (${tier} pax)</p>
</div>
<div class="flex items-center gap-1.5">
<button type="button" onclick="showToast('Saved ${pkg.name} to wishlist')" class="w-8 h-8 rounded-lg bg-white/95 text-slate-800 flex items-center justify-center hover:bg-white">
<i data-lucide="heart" class="w-4 h-4"></i>
</button>
<button type="button" onclick="showToast('Package link copied!')" class="w-8 h-8 rounded-lg bg-white/95 text-slate-800 flex items-center justify-center hover:bg-white">
<i data-lucide="share-2" class="w-4 h-4"></i>
</button>
<button type="button" onclick="selectPackageAndBook('${pkg.id}', 1)" class="px-4 py-2 rounded-lg bg-mint-400 hover:bg-mint-300 text-slate-900 font-bold text-xs transition">
Book now
</button>
</div>
</div>
</div>

<!-- Hero Image -->
<div class="rounded-2xl overflow-hidden h-56 sm:h-80 shadow-sm">
<img src="${pkg.image}" onerror="this.src='https://placehold.co/1200x480/366151/FFFFFF?text=${encodeURIComponent(pkg.name)}'" alt="${pkg.name}" class="w-full h-full object-cover" />
</div>

<!-- Overview + Package Price Comparison -->
<div class="grid grid-cols-1 md:grid-cols-12 gap-5">
<div class="md:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-5 space-y-2.5 text-xs sm:text-sm">
<h2 class="text-base font-bold text-slate-900">Overview</h2>
<p class="font-semibold text-slate-800">${is8Pax ? 'Group package for eight' : 'Group package for four'}</p>
<p class="text-slate-600 leading-relaxed">
Enjoy a curated student getaway package for ${pkg.name}, Malaysia with group transport, resort stay, and activity coordination.
</p>
<p class="text-slate-600 leading-relaxed">
Ideal for ${is8Pax ? 'larger student crews splitting costs for better value' : 'student friends travelling together on a budget'}.
</p>
</div>

<div class="md:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-5 space-y-3 text-xs sm:text-sm">
<h2 class="text-base font-bold text-slate-900">Package price comparison</h2>
<div class="divide-y divide-slate-100">
<div class="py-2.5 flex items-center justify-between">
<span class="text-slate-700 font-medium">Agency A</span>
<span class="font-bold text-slate-900">RM ${basePrice + 120}</span>
<span class="text-xs text-slate-400">Higher price</span>
</div>
<div class="py-2.5 flex items-center justify-between">
<span class="text-slate-700 font-medium">Agency B</span>
<span class="font-bold text-slate-900">RM ${basePrice + 70}</span>
<span class="text-xs text-slate-400">Higher price</span>
</div>
<div class="py-2.5 flex items-center justify-between">
<span class="text-slate-700 font-medium">Agency C</span>
<span class="font-bold text-slate-900">RM ${basePrice + 100}</span>
<span class="text-xs text-slate-400">Higher price</span>
</div>
</div>
</div>
</div>

<!-- Package Price Breakdown -->
<div class="max-w-xl mx-auto bg-white rounded-2xl border border-slate-200/80 p-5 space-y-3 text-xs sm:text-sm">
<h2 class="text-base font-bold text-slate-900">Package Price Breakdown</h2>
<div class="space-y-2.5 divide-y divide-slate-100">
<div class="pt-1 flex justify-between"><span class="font-semibold text-slate-800">Package</span><span class="font-semibold text-slate-900">${pkg.name} - ${tier} pax</span></div>
<div class="pt-2.5 flex justify-between"><span class="text-slate-600">Accommodation (${is8Pax ? 'Shared Group' : 'Quad'})</span><span class="font-semibold text-slate-900">RM ${bd.accom}</span></div>
<div class="pt-2.5 flex justify-between"><span class="text-slate-600">Transportation</span><span class="font-semibold text-slate-900">RM ${bd.trans}</span></div>
<div class="pt-2.5 flex justify-between"><span class="text-slate-600">Entry Tickets</span><span class="font-semibold text-slate-900">RM ${bd.tickets}</span></div>
<div class="pt-2.5 flex justify-between"><span class="text-slate-600">Meals</span><span class="font-semibold text-slate-900">RM ${bd.meals}</span></div>
</div>
<div class="bg-mint-100/90 rounded-xl px-4 py-2.5 flex justify-between font-bold text-slate-900">
<span>Total per pax</span>
<span>RM ${basePrice}</span>
</div>
</div>

<!-- Choose your departure + Participants -->
<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
<div class="lg:col-span-7 bg-white rounded-3xl border border-slate-100 p-6 sm:p-7 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
<h2 class="text-xl font-bold text-slate-900 tracking-tight">Choose your departure</h2>
<p class="text-sm text-slate-500 mt-1 mb-5">Available dates set by agency.</p>
<div class="space-y-3">
${departures.map(d => {
  const isClosed = d.status === 'Closed';
  const isSelected = !isClosed && activeDeparture.id === d.id;
  const badgeLabel = isSelected ? 'Selected' : d.status;
  const subText = isClosed
    ? 'Booking is unavailable for this date'
    : `${d.signedUp} signed up${d.male !== undefined && d.female !== undefined && d.cohort === 'Open to all' ? ` (${d.male} male · ${d.female} female)` : ''} · ${d.vacancies === 0 ? 'No vacancies' : `${d.vacancies} ${d.vacancies === 1 ? 'vacancy' : 'vacancies'}`}${d.cohort ? ` · ${d.cohort}` : ''}`;

  const rowClass = isSelected
    ? 'bg-[#EDF7F2] border-[#5B8E78]'
    : isClosed
      ? 'bg-[#F8FAFC] border-slate-200/80 cursor-not-allowed'
      : 'bg-white border-slate-200 hover:border-slate-300 cursor-pointer';

  const badgeClass = isSelected
    ? 'bg-[#566960] text-white'
    : d.status === 'Available'
      ? 'bg-[#E5F3EC] text-[#4E7B66]'
      : 'bg-[#ECEFF1] text-slate-600';

  const clickHandler = isClosed
    ? ''
    : `onclick="state.bookingData.departureOptionId='${d.id}'; state.bookingData.departureDate='${d.date}'; renderPackageDetailView();"`;

  return `
<div ${clickHandler} class="rounded-xl border px-4 py-3.5 flex items-center justify-between gap-4 transition ${rowClass}">
<div>
<p class="text-sm font-semibold ${isClosed ? 'text-slate-500' : 'text-slate-900'}">${d.date}</p>
<p class="text-xs text-slate-500 mt-1">${subText}</p>
</div>
<span class="px-3 py-1 rounded-md text-xs font-medium shrink-0 ${badgeClass}">${badgeLabel}</span>
</div>
`;
}).join('')}
</div>
</div>

<div class="lg:col-span-5 bg-white rounded-3xl border border-slate-100 p-6 sm:p-7 shadow-[0_8px_24px_rgba(15,23,42,0.04)] space-y-3.5">
<div>
<h2 class="text-xl font-bold text-slate-900 tracking-tight">Participants</h2>
<p class="text-sm text-slate-500 mt-1">Preview the group before you book.</p>
</div>

<div class="rounded-2xl bg-[#8ED2B5] px-5 py-4 flex items-center justify-between gap-4 text-slate-900">
<div>
<p class="text-base font-semibold leading-snug">${pkg.name}</p>
<p class="text-xs font-medium text-slate-800 mt-0.5">${pkg.duration}</p>
</div>
<span class="text-sm font-semibold whitespace-nowrap">${activeDeparture.date}</span>
</div>

<div class="rounded-2xl bg-[#F8FAFC] px-5 py-3.5 flex items-center gap-5">
<span class="text-2xl font-medium text-slate-700 w-6 text-center">${activeDeparture.signedUp}</span>
<div class="leading-tight">
<p class="text-sm font-semibold text-slate-800">Total signed up</p>
<p class="text-xs text-slate-500 mt-0.5">of ${capacity} spots filled</p>
</div>
</div>

<div class="rounded-2xl bg-[#F8FAFC] px-5 py-3.5 flex items-center gap-5">
<span class="text-2xl font-medium text-slate-700 w-6 text-center">${activeDeparture.vacancies}</span>
<div class="leading-tight">
<p class="text-sm font-semibold text-slate-800">Vacancies</p>
<p class="text-xs text-slate-500 mt-0.5">of ${capacity} spots available</p>
</div>
</div>

<div class="rounded-2xl bg-[#F8FAFC] px-5 py-3.5 flex items-center gap-5 justify-between">${activeDeparture.male !== undefined && activeDeparture.cohort === 'Open to all' ? `<div class="flex items-center gap-5"><div class="rounded-2xl bg-[#F8FAFC] px-5 py-3.5 flex items-center gap-5"><span class="text-2xl font-medium text-slate-700 w-6 text-center">${activeDeparture.male ?? 0}</span><div class="leading-tight"><p class="text-sm font-semibold text-slate-800">Male</p><p class="text-xs text-slate-500 mt-0.5">signed up</p></div></div><div class="rounded-2xl bg-[#F8FAFC] px-5 py-3.5 flex items-center gap-5"><span class="text-2xl font-medium text-slate-700 w-6 text-center">${activeDeparture.female ?? 0}</span><div class="leading-tight"><p class="text-sm font-semibold text-slate-800">Female</p><p class="text-xs text-slate-500 mt-0.5">signed up</p></div></div></div>` : ''}
<div class="rounded-2xl bg-[#EBF5F0] px-4 py-3.5 flex items-center gap-3.5 text-slate-800 flex-1 min-w-0">
<i data-lucide="alert-triangle" class="w-6 h-6 text-[#68877B] shrink-0"></i>
<p class="text-xs sm:text-sm font-semibold leading-snug">${activeDeparture.eligibility}</p>
</div>
</div>

<div class="pt-1">
<button
  type="button"
  ${canBook ? `onclick="selectPackageAndBook('${pkg.id}', 1)"` : 'disabled'}
  class="px-7 py-2.5 rounded-lg bg-[#8ED2B5] hover:bg-[#7AC4A5] disabled:opacity-40 disabled:cursor-not-allowed text-sm font-semibold text-slate-900 transition"
>
Book now
</button>
</div>
</div>
</div>

<!-- Facilities (full width card) -->
<div class="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 space-y-4 text-xs sm:text-sm">
<h2 class="text-base font-bold text-slate-900 text-center">Facilities</h2>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3 max-w-2xl mx-auto">
${[
{ icon: 'bed-double', label: 'Quad/twin sharing room' },
{ icon: 'wifi', label: 'Free WiFi' },
{ icon: 'bus', label: 'Return ferry transfer' },
{ icon: 'utensils', label: 'Halal Muslim Restaurant' },
{ icon: 'ship', label: 'Snorkeling Gear & Boat' },
{ icon: 'store', label: 'Luggage Storage' },
{ icon: 'moon-star', label: 'Surau Prayer room' },
{ icon: 'palmtree', label: 'Private beach access' }
].map(f => `
<div class="flex items-center gap-2.5 text-slate-700">
<i data-lucide="${f.icon}" class="w-4 h-4 text-slate-800 shrink-0"></i>
<span>${f.label}</span>
</div>
`).join('')}
</div>
<p class="text-center text-mint-700 font-semibold">+24 more</p>
</div>

<!-- Location/Map -->
<div class="space-y-3 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">
<div class="flex items-center justify-between">
<h2 class="text-base font-bold text-slate-900">Location/Map</h2>
<a href="https://www.google.com/maps/search/${encodeURIComponent(pkg.name + ', Malaysia')}" target="_blank" rel="noopener" class="px-3.5 py-1.5 rounded-lg bg-mint-100 hover:bg-mint-200 text-mint-800 font-semibold text-xs transition">View on google maps</a>
</div>
<div class="rounded-2xl overflow-hidden border border-slate-200/80 h-64 sm:h-80 bg-slate-100">
<iframe src="https://maps.google.com/maps?q=${encodeURIComponent(pkg.name + ', Malaysia')}&z=11&output=embed" class="w-full h-full border-0" loading="lazy" title="Map of ${pkg.name}"></iframe>
</div>
<p class="text-[11px] text-slate-500">${pkg.name}, Pahang, Malaysia</p>
</div>

<!-- Information & Safety -->
<div class="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 space-y-5 text-xs sm:text-sm">
<h2 class="text-base font-bold text-slate-900">Information &amp; Safety</h2>

<div>
<h3 class="font-bold text-slate-900 mb-1.5">Destination information</h3>
<ul class="list-disc pl-5 space-y-1 text-slate-600 leading-relaxed">
${(DESTINATION_INFO[pkg.id] || DESTINATION_INFO.tioman).destination.map(li => `<li>${li}</li>`).join('')}
</ul>
</div>

<div>
<h3 class="font-bold text-slate-900 mb-1.5">Safety</h3>
<ul class="list-disc pl-5 space-y-1 text-slate-600 leading-relaxed">
${(DESTINATION_INFO[pkg.id] || DESTINATION_INFO.tioman).safety.map(li => `<li>${li}</li>`).join('')}
</ul>
</div>
</div>
`;
  if (window.lucide) lucide.createIcons();
}

function selectPackageAndBook(packageId, paxCount) {
state.bookingData.packageId = packageId || 'tioman';
state.bookingData.pax = paxCount || 2;
syncTravelersArray();
state.bookingStep = 1;
// New package: reset the stale departure selection, then pick the first
// available departure of THIS package and carry its gender rule over.
const deps = getPackageDepartures(packageId, 4);
const act = deps.filter(d => d.status === 'Available')[0] || deps[0] || {};
state.departureCohort = act.cohort || '';
state.bookingData.departureOptionId = act.id;
navigateTo('booking');
}

function demoBooking(pkgId) {
  const p = (ALL_PACKAGES || PACKAGES).find(x => x.id === pkgId);
  if (!p) return;
  showToast('Booking... (demo) — ' + p.name);
}

function demoPackageDetail(pkgId) {
  const p = (ALL_PACKAGES || PACKAGES).find(x => x.id === pkgId);
  if (!p) return;
  showToast('Opening package detail (demo) — ' + p.name);
}
function selectPackageAndBook(packageId, paxCount) {
state.bookingData.packageId = packageId || 'tioman';
state.bookingData.pax = paxCount || 2;
syncTravelersArray();
state.bookingStep = 1;
navigateTo('booking');
}


function bookSpecialProgramme(packageId) {
// Open the programme's own package detail page (id matches a PACKAGES entry)
const pkg = (ALL_PACKAGES || PACKAGES).find(p => p.id === packageId);
if (pkg) {
openPackageDetail(packageId);
return;
}
// Fallback for programmes without a package entry: generic booking flow
showToast(`Selected "${SPECIAL_PROGRAMMES.find(x => x.id === packageId)?.name || packageId}" — opening booking flow.`);
state.bookingStep = 1;
navigateTo('booking');
}

// Special Student Programme: shared by the homepage and the packages page.
// Three categories from the sitemap, each with its own concrete programmes.
const SPECIAL_PROGRAMMES = [
// --- Student exchange programmes ---
{
id: 'paris',
category: 'Student Exchange Programme',
categoryIcon: 'graduation-cap',
name: 'Paris Student Exchange',
icon: 'graduation-cap',
location: 'Paris, France',
duration: '5 Days 4 Nights',
nextIntake: '15 Mar 2027',
seats: 12,
tier4Price: 2850,
tier8Price: 2590,
img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80',
desc: 'Culture, museums & campus tour — visit partner campuses, attend guest lectures and explore the city with fellow exchange students.',
tags: ['Campus tour', 'Museum passes', 'City immersion']
},
{
id: 'seoul-exchange',
category: 'Student Exchange Programme',
categoryIcon: 'graduation-cap',
name: 'Seoul Tech Exchange',
icon: 'graduation-cap',
location: 'Seoul, South Korea',
duration: '6 Days 5 Nights',
nextIntake: '05 Apr 2027',
seats: 16,
tier4Price: 3350,
tier8Price: 3150,
img: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=900&q=80',
desc: 'Immersion in Seoul tech universities and startup hubs, with Korean language basics and campus buddy pairing.',
tags: ['Startup visits', 'Language basics', 'Buddy programme']
},
{
id: 'osaka-exchange',
category: 'Student Exchange Programme',
categoryIcon: 'graduation-cap',
name: 'Osaka Spring Exchange',
icon: 'graduation-cap',
location: 'Osaka, Japan',
duration: '6 Days 5 Nights',
nextIntake: '22 Mar 2027',
seats: 10,
tier4Price: 3080,
tier8Price: 2880,
img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80',
desc: 'Short exchange with a Japanese partner school — homestay experience, school shadowing and cultural workshops during cherry blossom season.',
tags: ['Homestay', 'School shadowing', 'Cultural workshops']
},
// --- Travel bootcamps ---
{
id: 'bootcamp-outdoor',
category: 'Travel Bootcamps',
categoryIcon: 'backpack',
name: 'Outdoor Leadership Bootcamp',
icon: 'backpack',
location: 'Cameron Highlands, Malaysia',
duration: '5 Days 4 Nights',
nextIntake: '12 Feb 2027',
seats: 20,
tier4Price: 1050,
tier8Price: 980,
img: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80',
desc: 'Skill-intensive camp covering outdoor leadership, trip planning and first-aid basics — run with certified guides and campus clubs.',
tags: ['Leadership', 'First-aid cert', 'Team building']
},
{
id: 'bootcamp-digital',
category: 'Travel Bootcamps',
categoryIcon: 'backpack',
name: 'Digital Nomad Bootcamp',
icon: 'laptop',
location: 'Langkawi, Malaysia',
duration: '4 Days 3 Nights',
nextIntake: '19 Feb 2027',
seats: 18,
tier4Price: 790,
tier8Price: 740,
img: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=900&q=80',
desc: 'Learn remote-work skills on the go — productivity tools, portfolio building and freelance basics, hosted at a coastal co-working retreat.',
tags: ['Remote work', 'Portfolio', 'Freelance basics']
},
// --- Charity & volunteer travel programmes ---
{
id: 'charity-teaching',
category: 'Charity & Volunteer Travel',
categoryIcon: 'heart-handshake',
name: 'Village Teaching Volunteer',
icon: 'heart-handshake',
location: 'Kuching, Sarawak',
duration: '7 Days 6 Nights',
nextIntake: '08 May 2027',
seats: 14,
tier4Price: 820,
tier8Price: 760,
img: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?auto=format&fit=crop&w=900&q=80',
desc: 'Teach English and computer basics at rural community schools with local NGO partners — volunteer hours certified on completion.',
tags: ['NGO partner', 'Certified hours', 'Teaching']
},
{
id: 'charity-marine',
category: 'Charity & Volunteer Travel',
categoryIcon: 'heart-handshake',
name: 'Marine Conservation Trip',
icon: 'waves',
location: 'Tioman Island, Malaysia',
duration: '6 Days 5 Nights',
nextIntake: '12 Jun 2027',
seats: 12,
tier4Price: 940,
tier8Price: 890,
img: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=80',
desc: 'Beach clean-ups, coral planting and reef surveys with marine conservation teams — includes snorkel training and eco-education sessions.',
tags: ['Coral planting', 'Reef survey', 'Eco-education']
}
];

function renderSpecialProgrammesView() {
const grid = document.getElementById('special-programmes-grid');
if (!grid) return;
const list = dateRangeFilter && dateRangeFilter.start && dateRangeFilter.end
  ? SPECIAL_PROGRAMMES.filter(p => {
      const iso = intakeToISO(p.nextIntake);
      return iso && iso >= dateRangeFilter.start && iso <= dateRangeFilter.end;
    })
  : SPECIAL_PROGRAMMES;
const categories = [...new Set(list.map(p => p.category))];
grid.innerHTML = categories.map(cat => {
const items = list.filter(p => p.category === cat);
if (items.length === 0) return ''; // category emptied by date filter
return `
<div>
<h3 class="flex items-center gap-2 text-sm font-extrabold text-slate-900 mb-3">
<i data-lucide="${items[0].categoryIcon}" class="w-4 h-4 text-mint-700"></i>
${cat}
</h3>
<div class="space-y-4">
${items.map(p => {
const lowest = Math.min(p.tier4Price, p.tier8Price);
return `
<div class="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-2xs">
<div class="h-24 shrink-0 bg-slate-100">
<img src="${p.img}" onerror="this.src='https://placehold.co/400x200/366151/FFFFFF?text=${encodeURIComponent(p.name)}'" alt="${p.name}" class="w-full h-full object-cover" />
</div>
<div class="p-4 flex-1">
<div class="flex items-start justify-between gap-3">
<div>
<p class="font-bold text-sm text-slate-900 leading-tight">${p.name}</p>
<p class="text-[11px] text-slate-500 mt-0.5">${p.location} · ${p.duration}</p>
</div>
<p class="text-sm font-extrabold text-mint-700 whitespace-nowrap">From RM ${lowest.toLocaleString()}</p>
</div>
<p class="text-xs text-slate-600 leading-relaxed mt-2">${p.desc}</p>
<div class="flex flex-wrap gap-1.5 mt-2.5">
${p.tags.map(t => `<span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-semibold">${t}</span>`).join('')}
</div>
<div class="flex items-center justify-between gap-3 mt-3 pt-2.5 border-t border-slate-100">
<p class="text-[11px] text-slate-500"><span class="font-bold text-slate-700">${p.nextIntake}</span> intake · ${p.seats} seats per group · 4 or 8 pax tiers</p>
<button type="button" onclick="openPackageDetail('${p.id}')" class="px-3.5 py-2 rounded-lg border border-slate-200 hover:bg-mint-50 text-slate-800 font-bold text-xs transition">Package Detail</button>\n<button type="button" onclick="selectPackageAndBook('${p.id}', 1)" class="shrink-0 px-3.5 py-2 rounded-lg bg-mint-400 hover:bg-mint-300 text-slate-900 font-bold text-xs transition">Book Now</button>
</div>
</div>
</div>
`;
}).join('')}
</div>
</div>
`;
}).join('');
if (window.lucide) lucide.createIcons();
}

// Homepage: one summary card per programme category, linking to the full list
function renderHomeSpecialProgrammes() {
const grid = document.getElementById('home-special-programmes');
if (!grid) return;
const categories = [...new Set(SPECIAL_PROGRAMMES.map(p => p.category))];
grid.innerHTML = categories.map(cat => {
const items = SPECIAL_PROGRAMMES.filter(p => p.category === cat);
const lowest = Math.min(...items.map(i => Math.min(i.tier4Price, i.tier8Price)));
return `
<div class="bg-mint-100/90 border border-mint-200/80 rounded-xl p-4 flex flex-col gap-2">
<div class="flex items-center gap-2">
<i data-lucide="${items[0].categoryIcon}" class="w-4 h-4 text-mint-800 shrink-0"></i>
<p class="text-sm font-bold text-slate-900 leading-tight">${cat}</p>
</div>
<p class="text-[11px] text-slate-600 leading-snug flex-1">${items.length} programme${items.length > 1 ? 's' : ''} · ${items.map(i => i.name).join(', ')}</p>
<div class="flex items-center justify-between gap-2">
<span class="text-xs font-extrabold text-mint-800">From RM ${lowest.toLocaleString()}</span>
<a href="travel-packages.html#special-programmes" class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold transition whitespace-nowrap">See programmes</a>
</div>
</div>
`;
}).join('');
if (window.lucide) lucide.createIcons();
}

// Auto-formatters for traveller inputs (step 2 of booking)
function formatTravellerName(idx, raw) {
  const formatted = raw.replace(/\d/g, '').replace(/\b[a-z]/g, ch => ch.toUpperCase());
  state.bookingData.travelers[idx].name = formatted;
  const el = document.activeElement;
  if (el && el.dataset && el.dataset.travellerField === `name-${idx}`) el.value = formatted;
}
function formatTravellerIc(idx, raw) {
  const digits = raw.replace(/\D/g, '').slice(0, 12);
  const parts = [digits.slice(0, 6), digits.slice(6, 8), digits.slice(8, 12)].filter(Boolean);
  const formatted = parts.join('-');
  state.bookingData.travelers[idx].ic = formatted;
  const el = document.activeElement;
  if (el && el.dataset && el.dataset.travellerField === `ic-${idx}`) el.value = formatted;
}
function formatTravellerPhone(idx, raw) {
  const digits = raw.replace(/\D/g, '').slice(0, 10);
  // Malaysian mobile/landline: 3-digit prefix then rest (e.g. 012-3456789)
  const formatted = digits.length > 3 ? `${digits.slice(0, 3)}-${digits.slice(3)}` : digits;
  state.bookingData.travelers[idx].phone = formatted;
  const el = document.activeElement;
  if (el && el.dataset && el.dataset.travellerField === `phone-${idx}`) el.value = formatted;
}

// Validate traveller details before moving from step 2 to step 3; highlights incomplete fields
function getDepartureGenderRule() {
  const cohort = state.departureCohort || '';
  if (cohort === 'For women') return 'Female';
  if (cohort === 'For men') return 'Male';
  return null; // Open to all
}
function updateGenderEligibility() {
  const genderRule = getDepartureGenderRule();
  const errEl = document.getElementById('gender-eligibility-err');
  const contBtn = document.getElementById('booking-continue-btn');
  if (!genderRule) { if (errEl) errEl.classList.add('hidden'); if (contBtn) contBtn.disabled = false; return; }
  const mismatch = state.bookingData.travelers.some(t => t.gender && t.gender !== genderRule);
  if (mismatch) {
    if (errEl) { errEl.textContent = 'This departure is only available for ' + genderRule.toLowerCase() + ' participants. Please adjust the gender selected.'; errEl.classList.remove('hidden'); }
    if (contBtn) { contBtn.disabled = true; contBtn.classList.add('opacity-40', 'cursor-not-allowed'); }
  } else {
    if (errEl) errEl.classList.add('hidden');
    if (contBtn) { contBtn.disabled = false; contBtn.classList.remove('opacity-40', 'cursor-not-allowed'); }
  }
}
function confirmTravellersAndContinue() {
  // Gender eligibility: the selected departure may be single-gender
  const genderRule = getDepartureGenderRule();
  if (genderRule) {
    const mismatch = state.bookingData.travelers.some(t => t.gender && t.gender !== genderRule);
    const errEl = document.getElementById('gender-eligibility-err');
    if (mismatch) {
      if (errEl) {
        errEl.textContent = 'This departure is only available for ' + genderRule.toLowerCase() + ' participants. Please adjust the gender selected.';
        errEl.classList.remove('hidden');
      }
      return;
    } else if (errEl) { errEl.classList.add('hidden'); }
  }
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const missing = [];
  state.bookingData.travelers.forEach((t, idx) => {
    const fields = {
      name: t.name.trim().length >= 3,
      ic: /^\d{6}-\d{2}-\d{4}$/.test(t.ic),
      phone: /^\d{2,3}-\d{7,8}$/.test(t.phone),
      email: EMAIL_RE.test(t.email.trim())
    };
    Object.entries(fields).forEach(([key, ok]) => {
      const el = document.querySelector(`[data-traveller-field="${key}-${idx}"]`);
      if (!el) return;
      if (ok) {
        el.classList.remove('border-red-400', 'ring-1', 'ring-red-300');
      } else {
        el.classList.add('border-red-400', 'ring-1', 'ring-red-300');
        missing.push(`Pax ${idx + 1} ${key}`);
      }
    });
  });
  if (missing.length) {
    showToast('Please complete: ' + missing.join(', '), 'error');
    return;
  }
  // Cohort eligibility: travellers must match the selected departure's cohort
  const departure = getSelectedDeparture();
  if (departure && departure.cohort) {
    const expected = departure.cohort === 'For women' ? 'Female' : 'Male';
    const mismatched = state.bookingData.travelers
      .map((t, idx) => ({ gender: t.gender, idx: idx + 1 }))
      .filter(t => t.gender !== expected)
      .map(t => `Pax ${t.idx}`);
    if (mismatched.length) {
      showToast(`${mismatched.join(', ')} not eligible — this departure is ${departure.cohort.toLowerCase()} only`, 'error');
      return;
    }
  }
  state.bookingStep = 3;
  renderBookingView();
}

function syncTravelersArray() {const target = Math.max(1, state.bookingData.pax || 2);
while (state.bookingData.travelers.length < target) {
const idx = state.bookingData.travelers.length + 1;
state.bookingData.travelers.push({
name: '',
ic: '',
gender: 'Female',
phone: '',
email: ''
});
}
if (state.bookingData.travelers.length > target) {
state.bookingData.travelers = state.bookingData.travelers.slice(0, target);
}
}

function getBookingPricing() {
  const pkg = PACKAGES.find(p => p.id === state.bookingData.packageId) || PACKAGES[0];
  const room = ROOM_SURCHARGES[state.bookingData.roomType] || ROOM_SURCHARGES.double;
  const pax = Math.max(1, state.bookingData.pax || 2);
  const packageTier = state.bookingData.packageTier === 8 ? 8 : 4;
  const basePerPax = packageTier === 8 ? pkg.tier8Price : pkg.tier4Price;
  const baseSubtotal = basePerPax * pax;
  const roomSubtotal = room.surcharge * pax;
  const totalBooking = baseSubtotal + roomSubtotal;
  const perPaxFinal = basePerPax + room.surcharge;

  let payableNow = totalBooking;
  if (state.bookingData.paymentTier === 'registration') payableNow = 50 * pax;
  else if (state.bookingData.paymentTier === 'deposit') payableNow = 150 * pax;

  return {
    pkg,
    room,
    pax,
    packageTier,
    basePerPax,
    baseSubtotal,
    roomSubtotal,
    totalBooking,
    perPaxFinal,
    payableNow
  };
}

function setPackageTier(tier) {
  state.bookingData.packageTier = tier === 8 ? 8 : 4;
  renderPackageDetailView();
}

function renderBookingSidebarSummary(pricing) {
const step = state.bookingStep;
const stepsMeta = [
{ num: 1, title: 'Select date', sub: step > 1 ? 'Completed' : 'Completed' },
{ num: 1, title: 'Pax & room', sub: step === 1 ? 'You are here' : 'Completed', activeMatch: step === 1, doneMatch: step > 1 },
{ num: 2, title: "Traveller's details", sub: step === 2 ? 'You are here' : (step > 2 ? 'Completed' : 'Traveller information'), activeMatch: step === 2, doneMatch: step > 2 },
{ num: 3, title: 'Booking details', sub: step === 3 ? 'You are here' : (step > 3 ? 'Completed' : 'Review your booking'), activeMatch: step === 3, doneMatch: step > 3 },
{ num: 4, title: 'Payment', sub: step === 4 ? 'You are here' : 'Confirm and pay', activeMatch: step === 4, doneMatch: false }
];

return `
<div class="space-y-5">
<!-- Booking Progress Card -->
<div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-4">
<div>
<h3 class="text-base font-bold text-slate-900">Your booking progress</h3>
<p class="text-xs text-slate-500 mt-0.5">Step ${step + 1} of 5</p>
</div>
<div class="space-y-3.5">
<!-- Step 1: Select date (Completed) -->
<div class="flex items-start gap-3">
<div class="w-6 h-6 rounded-full bg-mint-200 text-mint-800 flex items-center justify-center shrink-0 mt-0.5">
<i data-lucide="check" class="w-3.5 h-3.5"></i>
</div>
<div>
<p class="text-xs font-bold text-slate-900">Select date</p>
<p class="text-[11px] text-slate-500">Completed</p>
</div>
</div>

<!-- Step 2: Pax & room -->
<div class="flex items-start gap-3 ${step === 1 ? 'bg-mint-100/80 -mx-2 px-2 py-2 rounded-xl' : ''}">
<div class="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold ${step > 1 ? 'bg-mint-200 text-mint-800' : (step === 1 ? 'bg-slate-600 text-white' : 'bg-slate-100 text-slate-500')}">
${step > 1 ? '<i data-lucide="check" class="w-3.5 h-3.5"></i>' : '2'}
</div>
<div>
<p class="text-xs font-bold text-slate-900">Pax &amp; room</p>
<p class="text-[11px] text-slate-500">${step === 1 ? 'You are here' : 'Completed'}</p>
</div>
</div>

<!-- Step 3: Traveller's details -->
<div class="flex items-start gap-3 ${step === 2 ? 'bg-mint-100/80 -mx-2 px-2 py-2 rounded-xl' : ''}">
<div class="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold ${step > 2 ? 'bg-mint-200 text-mint-800' : (step === 2 ? 'bg-slate-600 text-white' : 'bg-slate-100 text-slate-500')}">
${step > 2 ? '<i data-lucide="check" class="w-3.5 h-3.5"></i>' : '3'}
</div>
<div>
<p class="text-xs font-bold text-slate-900">Traveller's details</p>
<p class="text-[11px] text-slate-500">${step === 2 ? 'You are here' : (step > 2 ? 'Completed' : 'Traveller information')}</p>
</div>
</div>

<!-- Step 4: Booking details -->
<div class="flex items-start gap-3 ${step === 3 ? 'bg-mint-100/80 -mx-2 px-2 py-2 rounded-xl' : ''}">
<div class="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold ${step > 3 ? 'bg-mint-200 text-mint-800' : (step === 3 ? 'bg-slate-600 text-white' : 'bg-slate-100 text-slate-500')}">
${step > 3 ? '<i data-lucide="check" class="w-3.5 h-3.5"></i>' : '4'}
</div>
<div>
<p class="text-xs font-bold text-slate-900">Booking details</p>
<p class="text-[11px] text-slate-500">${step === 3 ? 'You are here' : (step > 3 ? 'Completed' : 'Review your booking')}</p>
</div>
</div>

<!-- Step 5: Payment -->
<div class="flex items-start gap-3 ${step === 4 ? 'bg-mint-100/80 -mx-2 px-2 py-2 rounded-xl' : ''}">
<div class="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold ${step === 4 ? 'bg-slate-600 text-white' : 'bg-slate-100 text-slate-500'}">
5
</div>
<div>
<p class="text-xs font-bold text-slate-900">Payment</p>
<p class="text-[11px] text-slate-500">${step === 4 ? 'You are here' : 'Confirm and pay'}</p>
</div>
</div>
</div>
</div>

<!-- Payment Breakdown Card -->
<div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-4">
<div>
<h3 class="text-base font-bold text-slate-900">Payment breakdown</h3>
<p class="text-xs text-slate-500 mt-0.5">${pricing.pax} pax · 1 ${pricing.room.label.toLowerCase()} room</p>
</div>
<div class="space-y-2.5 text-xs">
<div class="flex justify-between gap-2">
<div>
<p class="font-semibold text-slate-800">Base package</p>
<p class="text-[11px] text-slate-500">RM ${pricing.basePerPax} × ${pricing.pax} pax</p>
</div>
<span class="font-bold text-slate-900">RM ${pricing.baseSubtotal.toLocaleString()}</span>
</div>
<div class="flex justify-between gap-2">
<div>
<p class="font-semibold text-slate-800">${pricing.room.label} room supplement</p>
<p class="text-[11px] text-slate-500">RM ${pricing.room.surcharge} × ${pricing.pax} pax</p>
</div>
<span class="font-bold text-slate-900">RM ${pricing.roomSubtotal.toLocaleString()}</span>
</div>
</div>
<div class="bg-mint-100/80 rounded-xl p-3.5">
<p class="text-[11px] text-slate-600">Estimated booking total</p>
<p class="text-xl font-extrabold text-slate-900 mt-0.5">RM ${pricing.totalBooking.toLocaleString()}</p>
<p class="text-[11px] text-slate-500 mt-0.5">RM ${pricing.perPaxFinal.toLocaleString()} per pax</p>
</div>
</div>
</div>
`;
}

function renderBookingView() {
const root = document.getElementById('booking-flow-root');
if (!root) return;
syncTravelersArray();
const pricing = getBookingPricing();

const headerBannerHtml = `
<div>
<p class="text-xs text-slate-500 mb-1">Packages / ${pricing.pkg.name} / Booking</p>
<h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900">
${state.bookingStep === 1 ? 'Select pax &amp; room' : (state.bookingStep === 2 ? "Traveller's details" : 'Booking details')}
</h1>
</div>
<div class="bg-white rounded-2xl border border-slate-200/80 p-3.5 flex items-center gap-4 shadow-2xs">
<img src="${pricing.pkg.image}" onerror="this.src='https://placehold.co/160x110/366151/FFFFFF?text=Trip'" alt="${pricing.pkg.name}" class="w-24 h-16 rounded-xl object-cover shrink-0" />
<div>
<p class="text-base font-bold text-slate-900">${pricing.pkg.name}</p>
<p class="text-xs text-slate-500">Departure: ${state.bookingData.departureDate}</p>
<p class="text-xs text-slate-500">Shared group (${pricing.packageTier} pax)</p>
</div>
</div>
`;

let leftMainHtml = '';

if (state.bookingStep === 1) {
// STEP 1: SELECT PAX & ROOM (Pax and room selection.png)
leftMainHtml = `
<div class="space-y-5">
<!-- Number of pax -->
<div class="bg-white rounded-2xl border border-slate-200/80 p-5 flex items-center justify-between shadow-2xs">
<span class="text-base font-bold text-slate-900">Number of pax</span>
<div class="inline-flex items-center border border-slate-200 rounded-xl overflow-hidden bg-white">
<button type="button" onclick="updateBookingPax(-1)" class="w-9 h-9 flex items-center justify-center text-slate-600 hover:bg-slate-50 font-bold">-</button>
<span class="w-10 text-center text-sm font-bold text-slate-900">${pricing.pax}</span>
<button type="button" onclick="updateBookingPax(1)" class="w-9 h-9 flex items-center justify-center text-slate-600 hover:bg-slate-50 font-bold">+</button>
</div>
</div>

<!-- Choose your room type -->
<div class="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-4">
<h2 class="text-base font-bold text-slate-900">Choose your room type</h2>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
${Object.entries(ROOM_SURCHARGES).map(([key, info]) => {
const selected = state.bookingData.roomType === key;
return `
<div onclick="state.bookingData.roomType='${key}'; renderBookingView();" class="rounded-2xl border p-4 cursor-pointer transition relative ${selected ? 'bg-mint-100/75 border-mint-400' : 'bg-white border-slate-200 hover:border-mint-300'}">
<div class="flex items-start justify-between gap-2">
<p class="text-sm font-bold text-slate-900">${info.label}</p>
${selected ? '<span class="px-2 py-0.5 rounded bg-slate-600 text-white text-[10px] font-semibold">Selected</span>' : ''}
</div>
<p class="text-xs text-slate-500 mt-1">${info.desc}</p>
<p class="text-sm font-bold text-slate-900 mt-3">${info.tag}</p>
<p class="text-[11px] text-slate-500 mt-0.5">RM ${pricing.basePerPax + info.surcharge} / pax</p>
</div>
`;
}).join('')}
</div>
</div>

<!-- Bottom Actions -->
<div class="flex items-center justify-between pt-1">
<button type="button" onclick="openPackageDetail('${pricing.pkg.id}')" class="px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 transition">
Back
</button>
<button type="button" onclick="state.bookingStep=2; renderBookingView();" class="px-6 py-2.5 rounded-xl bg-mint-400 hover:bg-mint-500 text-slate-900 text-xs sm:text-sm font-bold transition">
Continue
</button>
</div>
</div>
`;

} else if (state.bookingStep === 2) {
      setTimeout(() => { if (typeof updateGenderEligibility === 'function') updateGenderEligibility(); }, 0);
// STEP 2: TRAVELLER'S DETAILS (Pax details.png)
leftMainHtml = `
<div class="space-y-5">
${state.bookingData.travelers.map((t, idx) => `
<div class="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-4">
<h2 class="text-lg font-bold text-slate-900">Pax ${idx + 1}</h2>
<div>
<label class="block text-xs font-bold text-slate-800 mb-1.5">Name</label>
<input type="text" value="${t.name}" data-traveller-field="name-${idx}" oninput="formatTravellerName(${idx}, this.value)" placeholder="Enter the pax name" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-mint-500" />
</div>
<div>
<label class="block text-xs font-bold text-slate-800 mb-1.5">Identification Card Number</label>
<input type="text" inputmode="numeric" value="${t.ic}" data-traveller-field="ic-${idx}" oninput="formatTravellerIc(${idx}, this.value)" placeholder="e.g. 031025-14-0927" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-mint-500" />
</div>
<div>
<label class="block text-xs font-bold text-slate-800 mb-2">Gender</label>
<div class="flex items-center gap-8">
<label class="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-700 cursor-pointer">
<input type="radio" name="gender-${idx}" ${t.gender === 'Female' ? 'checked' : ''} onchange="state.bookingData.travelers[${idx}].gender='Female'; updateGenderEligibility()" class="w-4 h-4 accent-slate-800" />
<span>Female</span>
</label>
<label class="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-700 cursor-pointer">
<input type="radio" name="gender-${idx}" ${t.gender === 'Male' ? 'checked' : ''} onchange="state.bookingData.travelers[${idx}].gender='Male'; updateGenderEligibility()" class="w-4 h-4 accent-slate-800" />
<span>Male</span>
</label>
</div>
<p id="gender-eligibility-err" class="hidden text-[11px] italic text-red-400 mt-1"></p>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
<div>
<label class="block text-xs font-bold text-slate-800 mb-1.5">Phone number</label>
<input type="text" inputmode="numeric" value="${t.phone}" data-traveller-field="phone-${idx}" oninput="formatTravellerPhone(${idx}, this.value)" placeholder="e.g. 012-3456789" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-mint-500" />
</div>
<div>
<label class="block text-xs font-bold text-slate-800 mb-1.5">Email adress</label>
<input type="email" value="${t.email}" oninput="state.bookingData.travelers[${idx}].email=this.value" placeholder="Enter email adress" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-mint-500" />
</div>
</div>
</div>
`).join('')}

<div class="flex items-center justify-between pt-1">
<button type="button" onclick="state.bookingStep=1; renderBookingView();" class="px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 transition">
Back
</button>
<button type="button" id="booking-continue-btn" onclick="confirmTravellersAndContinue()" class="px-6 py-2.5 rounded-xl bg-mint-400 hover:bg-mint-500 text-slate-900 text-xs sm:text-sm font-bold transition">
Continue
</button>
</div>
</div>
`;
} else if (state.bookingStep === 3) {
// STEP 3: BOOKING DETAILS REVIEW (Review booking.png)
leftMainHtml = `
<div class="space-y-5">
<div class="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-5">
<!-- Booking summary -->
<div>
<h2 class="text-lg font-bold text-slate-900 mb-3">Booking summary</h2>
<div class="divide-y divide-slate-100 text-xs sm:text-sm">
<div class="py-2.5 flex justify-between"><span class="text-slate-600">Package</span><span class="font-bold text-slate-900">${pricing.pkg.name} - ${pricing.packageTier} pax</span></div>
<div class="py-2.5 flex justify-between"><span class="text-slate-600">Duration</span><span class="font-bold text-slate-900">3 Days, 2 Nights</span></div>
<div class="py-2.5 flex justify-between"><span class="text-slate-600">Depature</span><span class="font-bold text-slate-900">${state.bookingData.departureDate}</span></div>
<div class="py-2.5 flex justify-between"><span class="text-slate-600">Pax count</span><span class="font-bold text-slate-900">${pricing.pax} pax</span></div>
<div class="py-2.5 flex justify-between"><span class="text-slate-600">Room</span><span class="font-bold text-slate-900">${pricing.room.label}</span></div>
</div>
</div>

<!-- Traveller's details list -->
<div class="pt-2 border-t border-slate-100">
<h2 class="text-lg font-bold text-slate-900 mb-3">Traveller's details</h2>
<div class="space-y-4 divide-y divide-slate-100 text-xs sm:text-sm">
${state.bookingData.travelers.map((t, idx) => `
<div class="${idx > 0 ? 'pt-4' : ''}">
<p class="font-bold text-slate-900 uppercase mb-2">${idx + 1}. ${t.name || `TRAVELLER ${idx + 1}`}</p>
<div class="grid grid-cols-[130px_1fr] gap-y-1.5 pl-3 text-slate-600">
<span>IC number</span>
<span class="text-slate-800">${t.ic || '000000-00-0000'}</span>
<span>Gender</span>
<span class="text-slate-800">${t.gender || 'Female'}</span>
<span>Phone number</span>
<span class="text-slate-800">${t.phone || '012-3456789'}</span>
<span>Email</span>
<span class="text-slate-800">${t.email || 'traveller@gmail.com'}</span>
</div>
</div>
`).join('')}
</div>
</div>
</div>

<div class="flex items-center justify-between pt-1">
<button type="button" onclick="state.bookingStep=2; renderBookingView();" class="px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 transition">
Back
</button>
<button type="button" onclick="state.bookingStep=4; renderBookingView();" class="px-6 py-2.5 rounded-xl bg-mint-400 hover:bg-mint-500 text-slate-900 text-xs sm:text-sm font-bold transition">
Proceed to payment
</button>
</div>
</div>
`;
} else {
// STEP 4: PAYMENT DETAILS & METHOD (Payment.png)
const tiers = [
{
key: 'registration',
title: 'Registration',
badge: state.bookingData.paymentTier === 'registration' ? 'Selected' : '',
price: `RM ${50 * pricing.pax}`,
sub: `RM 50 × ${pricing.pax}pax -- Registration fee`
},
{
key: 'deposit',
title: 'Full Deposit',
badge: state.bookingData.paymentTier === 'deposit' ? 'Selected' : '',
price: `RM ${150 * pricing.pax}`,
sub: `RM 150 × ${pricing.pax}pax -- or pay registration fee first to secure your spot`
},
{
key: 'full',
title: 'Full Payment',
badge: state.bookingData.paymentTier === 'full' ? 'Selected' : '',
price: `RM ${pricing.totalBooking}`,
sub: 'Settle all payment now'
}
];

const methods = [
{ label: 'FPX / Online Banking', icon: 'landmark' },
{ label: 'Debit / Credit Card', icon: 'credit-card' },
{ label: 'E-wallet', icon: 'wallet' }
];

leftMainHtml = `
<div class="space-y-5">
<div class="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-4">
<h2 class="text-lg font-bold text-slate-900">Payment details</h2>
<div class="divide-y divide-slate-100 text-xs sm:text-sm">
<div class="py-2.5 flex justify-between">
<span class="text-slate-600">Base package</span>
<span class="text-slate-700">RM ${pricing.basePerPax} x ${pricing.pax} pax</span>
<span class="font-bold text-slate-900">RM ${pricing.baseSubtotal}</span>
</div>
<div class="py-2.5 flex justify-between">
<span class="text-slate-600">Room</span>
<span class="text-slate-700">RM ${pricing.room.surcharge} x ${pricing.pax} pax</span>
<span class="font-bold text-slate-900">RM ${pricing.roomSubtotal}</span>
</div>
</div>
<div class="flex items-center justify-end gap-8 pt-1 text-sm sm:text-base font-bold text-slate-900">
<span>Total :</span>
<span>RM ${pricing.totalBooking}</span>
</div>

<div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
${tiers.map(t => {
const active = state.bookingData.paymentTier === t.key;
return `
<div onclick="state.bookingData.paymentTier='${t.key}'; renderBookingView();" class="rounded-2xl border p-3.5 cursor-pointer transition ${active ? 'bg-mint-100/80 border-mint-400' : 'bg-white border-slate-200 hover:border-mint-300'}">
<div class="flex items-center justify-between gap-1">
<span class="text-xs font-bold text-slate-900">${t.title}</span>
${active ? '<span class="px-1.5 py-0.5 rounded bg-slate-600 text-white text-[10px] font-semibold">Selected</span>' : ''}
</div>
<p class="text-sm font-extrabold text-slate-900 mt-1.5">${t.price}</p>
<p class="text-[11px] text-slate-500 mt-2 leading-snug">${t.sub}</p>
</div>
`;
}).join('')}
</div>
</div>

<div class="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-4">
<h2 class="text-lg font-bold text-slate-900">Payment method</h2>
<div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
${methods.map(m => {
const active = state.bookingData.paymentMethod === m.label;
return `
<button type="button" onclick="state.bookingData.paymentMethod='${m.label}'; renderBookingView();" class="px-3.5 py-3 rounded-xl border text-left flex items-center gap-2.5 text-xs font-semibold transition ${active ? 'bg-mint-100/80 border-mint-400 text-slate-900' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'}">
<i data-lucide="${m.icon}" class="w-4 h-4 shrink-0 text-slate-800"></i>
<span class="truncate">${m.label}</span>
</button>
`;
}).join('')}
</div>

<label class="flex items-center gap-2 text-[11px] text-slate-500 cursor-pointer">
<input type="checkbox" id="booking-sim-fail" ${state.simulateFailure ? 'checked' : ''} onchange="state.simulateFailure=this.checked" class="accent-mint-600" />
<span>Simulate Error (Payment Unsuccessful)</span>
</label>

<div class="pt-1 flex items-center justify-between gap-3">
<button type="button" onclick="state.bookingStep=3; renderBookingView();" class="px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 transition">
Back
</button>
<button type="button" onclick="processBookingPayment()" class="px-5 py-2.5 rounded-xl bg-mint-400 hover:bg-mint-500 text-slate-900 text-xs sm:text-sm font-bold transition">
Proceed to payment
</button>
</div>
</div>
</div>
`;
}

root.innerHTML = `
<div class="space-y-4">${headerBannerHtml}</div>
<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
<div class="lg:col-span-8">${leftMainHtml}</div>
<div class="lg:col-span-4">${renderBookingSidebarSummary(pricing)}</div>
</div>
`;
if (window.lucide) lucide.createIcons();
if (state.bookingStep === 2) { const bdDeps = getPackageDepartures(state.bookingData.packageId, state.bookingData.packageTier === 8 ? 8 : 4); const bdActive = bdDeps.find(d => d.id === state.bookingData.departureOptionId) || bdDeps[0]; state.departureCohort = bdActive.cohort || ''; updateGenderEligibility(); }
}

function updateBookingPax(delta) {
state.bookingData.pax = Math.max(1, Math.min(12, (state.bookingData.pax || 2) + delta));
syncTravelersArray();
renderBookingView();
}

function processBookingPayment() {
const simEl = document.getElementById('booking-sim-fail');
const isFail = simEl ? simEl.checked : state.simulateFailure;
const pricing = getBookingPricing();

if (isFail) {
// Payment unsuccessfull.png
openAppModal(`
<div class="flex justify-end">
</div>
<div class="py-5 text-center space-y-4">
<h3 class="text-lg font-extrabold text-slate-900">Payment Unsuccessful</h3>
<div class="w-14 h-14 rounded-full border-2 border-red-400 text-red-500 flex items-center justify-center mx-auto">
<i data-lucide="x" class="w-8 h-8"></i>
</div>
</div>
`, 'max-w-xs');
return;
}

// Payment successfull.png -> then Booking complete! (Payment successfull (1).png)
myTravelState.paidAmount = Math.min(myTravelState.totalTripCost, myTravelState.paidAmount + pricing.payableNow);
myTravelState.paymentHistory.unshift({
title: state.bookingData.paymentTier === 'full' ? 'Full package payment' : (state.bookingData.paymentTier === 'deposit' ? 'Full deposit payment' : 'Registration payment'),
date: '11 December 2026',
method: state.bookingData.paymentMethod.includes('FPX') ? 'FPX' : state.bookingData.paymentMethod,
txnId: 'TXN00' + (myTravelState.paymentHistory.length + 1),
amount: pricing.payableNow,
status: 'Successful'
});
renderPaymentOverviewTab();

openAppModal(`

<div class="py-5 text-center space-y-4">
<h3 class="text-lg font-extrabold text-slate-900">Payment Successful</h3>
<div class="w-14 h-14 rounded-full border-2 border-mint-400 text-mint-500 flex items-center justify-center mx-auto">
<i data-lucide="check" class="w-8 h-8"></i>
</div>
<button type="button" onclick="openBookingCompleteModal()" class="mt-2 px-5 py-2 rounded-xl bg-mint-100 hover:bg-mint-200 text-mint-900 text-xs font-bold">Continue</button>
</div>
`, 'max-w-xs');
}

function openBookingCompleteModal() {
  const pricing = getBookingPricing();
  const tierPax = pricing.packageTier;
  openAppModal(`
<div class="flex items-center justify-between mb-3">
<h3 class="text-lg font-extrabold text-slate-900">Booking complete!</h3>
</div>
<div class="p-4 rounded-2xl bg-mint-100/75 border border-mint-200 flex items-start justify-between gap-3 mb-4">
<div>
<p class="text-sm font-bold text-slate-900">${pricing.pkg.name}</p>
<p class="text-[11px] text-slate-600 mt-0.5">Pahang, Malaysia · ${tierPax} pax</p>
</div>
<div class="text-right">
<p class="text-sm font-extrabold text-slate-900">RM ${pricing.basePerPax}</p>
<p class="text-[11px] text-slate-600">/pax</p>
</div>
</div>
<div class="space-y-2 text-xs border-b border-slate-100 pb-3.5 mb-3.5">
<div class="flex justify-between">
<span class="text-slate-500">Preferred date</span>
<span class="font-semibold text-slate-800">${state.bookingData.departureDate || 'Not selected'}</span>
</div>
<div class="flex justify-between">
<span class="text-slate-500">Number of pax</span>
<span class="font-bold text-slate-900">${pricing.pax} pax</span>
</div>
</div>
<div class="flex items-end justify-between mb-5">
<div>
<p class="text-xs font-bold text-slate-900">Package total</p>
<p class="text-[11px] text-slate-500">${pricing.pax} pax × RM ${pricing.basePerPax} per pax</p>
</div>
<span class="text-lg font-extrabold text-slate-900">RM ${pricing.baseSubtotal.toLocaleString()}</span>
</div>
<button type="button" onclick="closeAppModal(); navigateTo('my-travel'); switchMyTravelTab('upcoming');" class="w-full py-3 rounded-xl bg-mint-400 hover:bg-mint-500 text-slate-900 font-bold text-xs sm:text-sm transition">
See your Upcoming Travel
</button>
`, 'max-w-md');
}

// =========================================================================
// BUDGET & COST CALCULATOR + CURRENCY CONVERTOR
// =========================================================================
function renderHomeView() {
const grid = document.getElementById('home-packages-grid');
if (!grid) return;

// One card per destination; tier (4/8 pax) is chosen on the detail page
const homeCards = [
{ pkgId: 'perhentian', title: 'Perhentian Island', price: Math.min(PACKAGES.find(p => p.id === 'perhentian').tier4Price, PACKAGES.find(p => p.id === 'perhentian').tier8Price), img: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=80' },
{ pkgId: 'tioman', title: 'Tioman Island', price: Math.min(PACKAGES.find(p => p.id === 'tioman').tier4Price, PACKAGES.find(p => p.id === 'tioman').tier8Price), img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80' },
{ pkgId: 'redang', title: 'Redang Island', price: Math.min(PACKAGES.find(p => p.id === 'redang').tier4Price, PACKAGES.find(p => p.id === 'redang').tier8Price), img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80' },
{ pkgId: 'mock-langkawi', title: 'Langkawi Island', price: 445, img: 'https://images.unsplash.com/photo-1589536524047-4d6e11adb4de?auto=format&fit=crop&w=800&q=80', lgHide: true }
];

grid.innerHTML = homeCards.map(card => `
<div class="group relative rounded-2xl overflow-hidden shadow-xs h-56 sm:h-64 bg-slate-900 ${card.lgHide ? 'card-lg-hide' : ''}">
<img
src="${card.img}"
onerror="this.src='https://placehold.co/600x420/366151/FFFFFF?text=${encodeURIComponent(card.title)}'"
alt="${card.title}"
class="w-full h-full object-cover group-hover:scale-105 transition duration-300"
/>
<div class="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/20 to-transparent"></div>
<div class="absolute inset-x-0 bottom-0 p-4 text-white space-y-3">
<div class="flex items-end justify-between gap-2">
<div>
<p class="text-base sm:text-lg font-bold leading-tight">${card.title}</p>
<p class="text-xs text-white/85 mt-0.5">4 or 8 pax · Group trip</p>
</div>
<p class="text-sm sm:text-base font-extrabold whitespace-nowrap">From RM ${card.price}</p>
</div>
<button type="button" onclick="openPackageDetail('${card.pkgId}')" class="w-full py-2.5 rounded-lg bg-mint-400 hover:bg-mint-300 text-slate-900 font-bold text-xs sm:text-sm transition">
Book now
</button>
</div>
</div>
`).join('');
}

function renderPersonalExpenseSteppers() {
const container = document.getElementById('personal-expenses-steppers');
if (!container) return;
const items = [
{ key: 'insurance', label: 'Insurance' },
{ key: 'baggage', label: 'Excess baggage fee' },
{ key: 'snacks', label: 'Extra Snacks' },
{ key: 'internet', label: 'Internet' }
];
container.innerHTML = items.map(it => `
<div class="flex items-center justify-between gap-3 py-0.5">
<span class="text-xs sm:text-sm text-slate-800">${it.label}</span>
<div class="inline-flex items-center justify-between border border-slate-200 rounded-xl px-2.5 py-1.5 w-36 bg-white">
<button type="button" onclick="stepPersonalExpense('${it.key}', -5)" class="w-5 h-5 rounded-full border border-slate-300 hover:bg-slate-50 text-slate-600 flex items-center justify-center text-xs font-bold">−</button>
<span class="text-[11px] font-bold text-slate-800">RM</span>
<span id="pers-val-${it.key}" class="text-xs sm:text-sm font-semibold text-slate-900 min-w-[20px] text-center">${state.calcData.personal[it.key] || 0}</span>
<button type="button" onclick="stepPersonalExpense('${it.key}', 5)" class="w-5 h-5 rounded-full border border-slate-300 hover:bg-slate-50 text-slate-600 flex items-center justify-center text-xs font-bold">+</button>
</div>
</div>
`).join('');
}

function getPaxOptions(pkgId) {
  const pkg = PACKAGES.find(p => p.id === pkgId);
  if (!pkg) return [];
  return [
    { value: '4', label: '4 pax · RM' + pkg.tier4Price },
    { value: '8', label: '8 pax · RM' + pkg.tier8Price }
  ];
}

function onCalcPackageChange() {
  const destSelect = document.getElementById('calc-dest');
  const tierSelect = document.getElementById('calc-tier');
  const destErr = document.getElementById('calc-dest-err');
  const tierErr = document.getElementById('calc-tier-err');
  const pkgId = destSelect.value;
  // clear this dropdown's error as soon as a valid option is chosen
  if (destErr) destErr.classList.add('hidden');
  destSelect.style.borderColor = '#CBD5E1';
  const noPkgEl = document.getElementById('calc-tier-no-pkg');
  if (noPkgEl) noPkgEl.classList.add('hidden');
  if (!pkgId) {
    tierSelect.innerHTML = '<option value="" selected>-choose pax-</option>';
    tierSelect.disabled = true;
    state.calcData.activeDest = '';
    state.calcData.calculated = false;
    const noPkg = document.getElementById('calc-tier-no-pkg');
    if (noPkg) noPkg.classList.remove('hidden');
    return;
  }
  // populate pax options with rates for the chosen package
  const options = getPaxOptions(pkgId);
  tierSelect.innerHTML = '<option value="" selected>-choose pax-</option>' +
    options.map(o => '<option value="' + o.value + '">' + o.label + '</option>').join('');
  tierSelect.disabled = false;
  state.calcData.activeDest = pkgId;
  state.calcData.calculated = false;
}

function onCalcTierChange() {
  const tierSelect = document.getElementById('calc-tier');
  const tierErr = document.getElementById('calc-tier-err');
  const destSelect = document.getElementById('calc-dest');
  if (tierSelect.value) {
    if (tierErr) tierErr.classList.add('hidden');
    tierSelect.style.borderColor = '#CBD5E1';
    state.calcData.activeDest = destSelect.value;
    state.calcData.calculated = true;
    recalculateBudget();
    return;
  }
  state.calcData.calculated = false;
}

function stepPersonalExpense(key, delta) {
const current = state.calcData.personal[key] || 0;
state.calcData.personal[key] = Math.max(0, current + delta);
state.calcData.calculated = true;
const label = document.getElementById(`pers-val-${key}`);
if (label) label.textContent = state.calcData.personal[key];
recalculateBudget();
}

function stepCalcPax(delta) {
state.calcData.pax = Math.max(0, Math.min(20, (state.calcData.pax || 0) + delta));
state.calcData.calculated = true;
const el = document.getElementById('calc-pax-count');
if (el) el.textContent = state.calcData.pax;
recalculateBudget();
}

function selectCalcRoomType(roomKey) {
state.calcData.roomType = ROOM_SURCHARGES[roomKey] ? roomKey : 'quad';
state.calcData.calculated = true;
recalculateBudget();
}

function resetCalculatorDisplay() {
  const fields = ['calc-item-accom', 'calc-item-room', 'calc-item-trans', 'calc-item-tickets', 'calc-item-meals', 'calc-per-person', 'calc-group-total', 'calc-personal-total', 'calc-grand-total'];
  fields.forEach(id => { const el = document.getElementById(id); if (el) el.textContent = '0'; });
  const label = document.getElementById('calc-type-dest-label');
  const tierLabel = document.getElementById('calc-type-tier-label');
  if (label) label.textContent = '-';
  if (tierLabel) tierLabel.textContent = '-';
}
function validateCalculator() {
  const destSelect = document.getElementById('calc-dest');
  const tierSelect = document.getElementById('calc-tier');
  const destErr = document.getElementById('calc-dest-err');
  const tierErr = document.getElementById('calc-tier-err');
  let valid = true;
  if (!destSelect.value) {
    if (destErr) destErr.classList.remove('hidden');
    destSelect.style.borderColor = '#F87171';
    valid = false;
  }
  if (!tierSelect.value) {
    if (tierErr) { tierErr.textContent = 'Please choose a pax option.'; tierErr.classList.remove('hidden'); }
    tierSelect.style.borderColor = '#F87171';
    valid = false;
  }
  return valid;
}
function recalculateBudget(showFeedback = false) {
const destSelect = document.getElementById('calc-dest');
const tierSelect = document.getElementById('calc-tier');
if (!destSelect || !tierSelect) return;
if (!destSelect.value) {
  state.calcData.calculated = false;
  return;
}

const pkg = PACKAGES.find(p => p.id === destSelect.value) || PACKAGES[0];
const tier = tierSelect.value === '8' ? '8' : '4';
const bd = tier === '8' ? pkg.breakdown8 : pkg.breakdown4;
const tierPrice = tier === '8' ? pkg.tier8Price : pkg.tier4Price;

const roomKey = state.calcData.roomType || 'quad';
const roomInfo = ROOM_SURCHARGES[roomKey] || ROOM_SURCHARGES.quad;
const roomPricePerPax = roomInfo.surcharge;
const perPersonTotal = tierPrice + roomPricePerPax;

const roomSelectEl = document.getElementById('calc-room-type');
if (roomSelectEl && roomSelectEl.value !== roomKey) roomSelectEl.value = roomKey;

const roomBadgeEl = document.getElementById('calc-room-price-badge');
if (roomBadgeEl) {
roomBadgeEl.textContent = roomPricePerPax === 0
? 'Included (+RM 0 / pax)'
: `+RM ${roomPricePerPax} / pax`;
}

const roomNameInlineEl = document.getElementById('calc-room-name-inline');
if (roomNameInlineEl) roomNameInlineEl.textContent = roomInfo.label;

const destLabelEl = document.getElementById('calc-type-dest-label');
const tierLabelEl = document.getElementById('calc-type-tier-label');
if (destLabelEl) destLabelEl.textContent = pkg.name.replace(' Student Exchange', '');
if (tierLabelEl) tierLabelEl.textContent = `${tier} pax · RM${tierPrice}`;

const pax = Math.max(0, state.calcData.pax || 0);
const groupTotal = perPersonTotal * pax;
const personalTotal = Object.values(state.calcData.personal).reduce((sum, v) => sum + (Number(v) || 0), 0);
const grandTotal = groupTotal + personalTotal;

// Input side and subtotals always reflect current selections...
document.getElementById('calc-pax-count').textContent = pax;
document.getElementById('calc-item-accom').textContent = bd.accom;
document.getElementById('calc-item-room').textContent = roomPricePerPax;
document.getElementById('calc-item-trans').textContent = bd.trans;
document.getElementById('calc-item-tickets').textContent = bd.tickets;
document.getElementById('calc-item-meals').textContent = bd.meals;
document.getElementById('calc-per-person').textContent = perPersonTotal;
document.getElementById('calc-group-total').textContent = groupTotal.toLocaleString();
document.getElementById('calc-personal-total').textContent = personalTotal.toLocaleString();

if (!showFeedback && state.calcData.calculated) {
// Grand total only refreshes when Calculate is clicked.
// User changed inputs without pressing Calculate: show a "stale" hint instead.
const hint = document.getElementById('calc-stale-hint');
if (hint) hint.classList.remove('hidden');
const banner = document.getElementById('calc-grand-total')?.closest('.bg-mint-400');
if (banner) banner.classList.add('opacity-70');
if (state.calcData.lastTotals) {
document.getElementById('calc-grand-total').textContent = state.calcData.lastTotals.grand.toLocaleString();
}
return;
}

// Grand total refreshes when Calculate is clicked (or on first load)
document.getElementById('calc-grand-total').textContent = grandTotal.toLocaleString();

if (showFeedback) {
state.calcData.calculated = true;
state.calcData.lastTotals = { group: groupTotal, personal: personalTotal, grand: grandTotal };
const hint = document.getElementById('calc-stale-hint');
if (hint) hint.classList.add('hidden');
const banner = document.getElementById('calc-grand-total')?.closest('.bg-mint-400');
if (banner) banner.classList.remove('opacity-70');
convertCurrency();
showToast(`Total costs calculated: RM ${grandTotal.toLocaleString()}`);
} else if (state.calcData.calculated) {
convertCurrency();
}
}

function convertCurrency() {
const from = document.getElementById('fx-from')?.value || 'USD';
const to = document.getElementById('fx-to')?.value || 'MYR';
const amt = parseFloat(document.getElementById('fx-amount')?.value || '0') || 0;
const resEl = document.getElementById('fx-result');
if (!resEl) return;

if (!state.calcData.calculated && amt === 650 && from === 'USD' && to === 'MYR') {
resEl.textContent = '0';
return;
}

const rateFrom = FX_RATES_FROM_MYR[from] || 1;
const rateTo = FX_RATES_FROM_MYR[to] || 1;
const inMyr = amt / rateFrom;
const converted = inMyr * rateTo;
const decimals = (to === 'JPY' || to === 'KRW') ? 0 : 2;
resEl.textContent = `${converted.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })} ${to}`;
}

function swapCurrencies() {
const fromEl = document.getElementById('fx-from');
const toEl = document.getElementById('fx-to');
if (!fromEl || !toEl) return;
const tmp = fromEl.value;
fromEl.value = toEl.value;
toEl.value = tmp;
convertCurrency();
}

// =========================================================================
// MY TRAVEL SUITE & MODALS
// =========================================================================
const MY_TRAVEL_AVATARS = {
John: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80',
Laila: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80',
Akmal: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80',
Maya: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=160&q=80'
};

const myTravelState = {
activeTab: 'upcoming',
timelineMode: 'pretrip',
totalTripCost: 420,
paidAmount: 220,
paymentHistory: [
{
title: 'Initial deposit payment',
date: '15 October 2026',
method: 'FPX',
txnId: 'TXN001',
amount: 120,
status: 'Successful'
},
{
title: 'Second payment',
date: '15 November 2026',
method: 'Debit/Credit card',
txnId: 'TXN002',
amount: 100,
status: 'Successful'
}
],
checklistSections: [
{
id: 'sec-1',
title: 'Clothing & Accessories',
open: false,
items: [
{ id: 'c1', text: 'Student ID & MyKad / Passport', done: true },
{ id: 'c2', text: 'Beachwear, sunglasses & sun hat', done: false }
]
},
{
id: 'sec-2',
title: 'Personal & Health Items',
open: false,
items: [
{ id: 'c3', text: 'Reef-safe sunscreen & motion sickness pills', done: false }
]
},
{
id: 'sec-3',
title: 'Electronics & Travel Essentials',
open: false,
items: [
{ id: 'c4', text: 'Power bank, charging cable & waterproof pouch', done: false }
]
}
],
buddies: [
{ id: 'b-laila', name: 'Laila', status: 'Fully paid', remaining: 0, avatar: MY_TRAVEL_AVATARS.Laila },
{ id: 'b-akmal', name: 'Akmal', status: 'Balance: -RM 220', remaining: 220, avatar: MY_TRAVEL_AVATARS.Akmal },
{ id: 'b-maya', name: 'Maya', status: 'Balance: -RM 300', remaining: 300, avatar: MY_TRAVEL_AVATARS.Maya }
],
sharedExpenses: [
{
id: 'exp-1',
name: 'Group Lunch',
category: 'Food & Dining',
date: '28 November 2026',
description: 'Seafood lunch at Tekek beach cafe',
paidBy: 'John',
open: false,
members: [
{ name: 'Laila', paid: 15, total: 30, avatar: MY_TRAVEL_AVATARS.Laila },
{ name: 'Akmal', paid: 30, total: 30, avatar: MY_TRAVEL_AVATARS.Akmal }
]
}
]
};


    // D-day ("DAY 1") snapshot: pre-trip data is restored when switching back
    const PRETRIP_SNAPSHOT = {
      paidAmount: 220,
      paymentHistory: [
        { title: 'Initial deposit payment', date: '15 October 2026', method: 'FPX', txnId: 'TXN001', amount: 120, status: 'Successful' },
        { title: 'Second payment', date: '15 November 2026', method: 'Debit/Credit card', txnId: 'TXN002', amount: 100, status: 'Successful' }
      ],
      checklist: { c1: true, c2: false, c3: false, c4: false },
      buddies: [
        { id: 'b-laila', name: 'Laila', status: 'Fully paid', remaining: 0 },
        { id: 'b-akmal', name: 'Akmal', status: 'Balance: -RM 220', remaining: 220 },
        { id: 'b-maya', name: 'Maya', status: 'Balance: -RM 300', remaining: 300 }
      ],
      sharedExpenses: 'pretrip'
    };

    const DDAY_PAYMENT_HISTORY = [
      { title: 'Final payment (fully paid)', date: '25 November 2026', method: 'Online Banking FPX', txnId: 'TXN003', amount: 100, status: 'Successful' },
      { title: 'Second payment', date: '15 November 2026', method: 'Debit/Credit card', txnId: 'TXN002', amount: 100, status: 'Successful' },
      { title: 'Initial deposit payment', date: '15 October 2026', method: 'FPX', txnId: 'TXN001', amount: 120, status: 'Successful' }
    ];

    const DDAY_CHECKLIST = { c1: true, c2: true, c3: true, c4: true };

    const DDAY_SHARED_EXPENSES = myTravelState.sharedExpenses;

function openAppModal(innerHtml, maxWidthClass = 'max-w-md') {
const backdrop = document.getElementById('modal-backdrop');
const card = document.getElementById('modal-card');
if (!backdrop || !card) return;
card.className = `bg-white rounded-3xl shadow-2xl w-full ${maxWidthClass} p-6 relative modal-animate my-auto`;
card.innerHTML = `<button type="button" onclick="closeAppModal()" aria-label="Close" class="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition"><i data-lucide="x" class="w-4 h-4"></i></button>` + innerHtml;
backdrop.classList.remove('hidden');
if (window.lucide) lucide.createIcons();
}

function closeAppModal() {
const backdrop = document.getElementById('modal-backdrop');
if (backdrop) backdrop.classList.add('hidden');
}

function switchMyTravelTab(tabKey) {
myTravelState.activeTab = tabKey || 'upcoming';
document.querySelectorAll('.mt-subtab').forEach(btn => {
const active = btn.dataset.mtTab === myTravelState.activeTab;
btn.className = `mt-subtab py-3 px-2 text-xs sm:text-sm transition flex items-center justify-center leading-tight ${
active ? 'bg-mint-400 text-slate-900 font-bold' : 'bg-mint-100 text-slate-700 font-semibold hover:bg-mint-200/70'
}`;
});

const panels = ['upcoming', 'checklist', 'payment', 'safety', 'buddies'];
panels.forEach(p => {
const el = document.getElementById(`mt-panel-${p}`);
if (el) el.classList.toggle('hidden', p !== myTravelState.activeTab);
});

if (myTravelState.activeTab === 'checklist') renderChecklistTab();
if (myTravelState.activeTab === 'payment') renderPaymentOverviewTab();
if (myTravelState.activeTab === 'buddies') {
renderTravelBuddiesSection();
renderSharedExpensesSection();
}
if (window.lucide) lucide.createIcons();
}

function setTripTimelineMode(mode) {
myTravelState.timelineMode = mode === 'dday' ? 'dday' : 'pretrip';
const preBtn = document.getElementById('mode-pretrip-btn');
const ddayBtn = document.getElementById('mode-dday-btn');
const leftBanner = document.getElementById('hero-banner-left');
const schedBanner = document.getElementById('hero-banner-schedule');

if (myTravelState.timelineMode === 'dday') {
if (preBtn) preBtn.className = 'px-3 py-1 rounded-lg font-semibold text-slate-600 hover:text-slate-900 transition';
if (ddayBtn) ddayBtn.className = 'px-3 py-1 rounded-lg font-bold bg-mint-600 text-white transition';
if (leftBanner) leftBanner.innerHTML = `<span class="text-4xl sm:text-6xl font-extrabold leading-none tracking-tight">DAY 1</span>`;
if (schedBanner) schedBanner.textContent = 'Return 30 Nov 2026 1400';
} else {
if (preBtn) preBtn.className = 'px-3 py-1 rounded-lg font-bold bg-mint-600 text-white transition';
if (ddayBtn) ddayBtn.className = 'px-3 py-1 rounded-lg font-semibold text-slate-600 hover:text-slate-900 transition';
if (leftBanner) leftBanner.innerHTML = `<span class="text-5xl sm:text-6xl font-extrabold leading-none tracking-tight">43</span><span class="text-lg sm:text-2xl font-bold leading-tight">days<br/>left</span>`;
if (schedBanner) schedBanner.textContent = 'Departure 28 Nov 2026 0800';
}

applyTimelineSideEffects();

if (myTravelState.activeTab === 'buddies') renderTravelBuddiesSection();
if (myTravelState.activeTab === 'checklist') renderChecklistTab();
if (myTravelState.activeTab === 'payment') renderPaymentOverviewTab();
renderPaymentOverviewTab();
renderTravelBuddiesSection();
renderSharedExpensesSection();
}

// Apply data changes that reflect the selected point in the trip timeline
function applyTimelineSideEffects() {
if (myTravelState.timelineMode === 'dday') {
// Fully paid before the trip starts
myTravelState.paidAmount = myTravelState.totalTripCost;
myTravelState.paymentHistory = DDAY_PAYMENT_HISTORY;
// Most checklist items are done by departure day
Object.keys(DDAY_CHECKLIST).forEach(k => {
myTravelState.checklistSections.forEach(sec => sec.items.forEach(it => { if (it.id === k) it.done = DDAY_CHECKLIST[k]; }));
});
// Buddies have settled their balances before the trip
myTravelState.buddies.forEach(b => { b.status = 'Fully paid'; b.remaining = 0; });
// Shared expenses exist once the trip starts (buddies have met)
document.getElementById('shared-expenses-wrapper')?.classList.remove('hidden');
if (myTravelState.sharedExpenses.length === 0) myTravelState.sharedExpenses = DDAY_SHARED_EXPENSES;
} else {
// Restore the pre-trip snapshot (43 days left)
myTravelState.paidAmount = PRETRIP_SNAPSHOT.paidAmount;
myTravelState.paymentHistory = PRETRIP_SNAPSHOT.paymentHistory.map(h => ({ ...h }));
Object.keys(PRETRIP_SNAPSHOT.checklist).forEach(k => {
myTravelState.checklistSections.forEach(sec => sec.items.forEach(it => { if (it.id === k) it.done = PRETRIP_SNAPSHOT.checklist[k]; }));
});
myTravelState.buddies.forEach(b => {
const snapB = PRETRIP_SNAPSHOT.buddies.find(x => x.id === b.id);
if (snapB) { b.status = snapB.status; b.remaining = snapB.remaining; }
});
// No expenses logged yet before the trip: keep the section but empty the list
document.getElementById('shared-expenses-wrapper')?.classList.remove('hidden');
myTravelState.sharedExpenses = PRETRIP_SNAPSHOT.sharedExpenses === 'pretrip' ? [] : PRETRIP_SNAPSHOT.sharedExpenses;
}
}

// Payment history is ordered newest first
function sortPaymentHistoryNewestFirst() {
const parseDate = (str) => new Date(str.replace(/(\d+) (\w+) (\d+)/, '$2 $1 $3'));
myTravelState.paymentHistory.sort((a, b) => parseDate(b.date) - parseDate(a.date));
}

function renderMyTravelSuite() {
  if (!document.getElementById('mt-panel-upcoming') && !document.getElementById('mt-root')) return;
setTripTimelineMode(myTravelState.timelineMode);
renderPaymentOverviewTab();
renderChecklistTab();
renderTravelBuddiesSection();
renderSharedExpensesSection();
switchMyTravelTab(myTravelState.activeTab);
}

function openTicketModal(leg) {
const isOutbound = leg === 'outbound';
openAppModal(`
<div class="flex items-center justify-between mb-4">
<h3 class="text-base font-extrabold text-slate-900">${isOutbound ? 'Outbound Coach Ticket' : 'Return Coach Ticket'}</h3>
</div>
<div class="p-4 rounded-2xl bg-mint-50 border border-mint-200 space-y-2 text-xs">
<div class="flex justify-between"><span class="text-slate-500">Operator</span><span class="font-bold text-slate-900">Transnasional</span></div>
<div class="flex justify-between"><span class="text-slate-500">Booking ID</span><span class="font-bold text-slate-900">ABC1023E</span></div>
<div class="flex justify-between"><span class="text-slate-500">Route</span><span class="font-bold text-slate-900">${isOutbound ? 'TBS → Mersing Jetty' : 'Mersing Jetty → TBS'}</span></div>
<div class="flex justify-between"><span class="text-slate-500">Departure</span><span class="font-bold text-slate-900">${isOutbound ? '28 Nov 2026, 8:00 am' : '30 Nov 2026, 2:00 pm'}</span></div>
<div class="flex justify-between"><span class="text-slate-500">Seat</span><span class="font-bold text-mint-800">14A (Student Pass)</span></div>
</div>
<button type="button" onclick="closeAppModal()" class="mt-4 w-full py-2.5 rounded-xl bg-mint-400 hover:bg-mint-500 text-slate-900 font-bold text-xs">Done</button>
`, 'max-w-sm');
}

function renderChecklistTab() {
const container = document.getElementById('checklist-sections-container');
const progressLabel = document.getElementById('checklist-progress-label');
if (!container) return;

const allItems = myTravelState.checklistSections.flatMap(s => s.items);
const doneCount = allItems.filter(i => i.done).length;
if (progressLabel) progressLabel.textContent = `${doneCount} of ${allItems.length} completed`;

container.innerHTML = myTravelState.checklistSections.map(sec => `
<div class="rounded-2xl border border-mint-200/90 bg-mint-100/75 overflow-hidden">
<div class="px-5 py-3.5 flex items-center justify-between gap-2">
<button type="button" onclick="toggleChecklistSection('${sec.id}')" class="flex-1 flex items-center justify-between text-left">
<span class="text-sm font-bold ${sec.items.length > 0 && sec.items.every(i => i.done) ? 'text-slate-400 line-through' : 'text-slate-900'}">${sec.title}</span>
<i data-lucide="${sec.open ? 'chevron-up' : 'chevron-down'}" class="w-4 h-4 text-slate-700"></i>
</button>
</div>
${sec.open ? `
<div class="px-5 pb-4 pt-2 bg-white border-t border-mint-200/70 space-y-2.5">
${sec.items.map(it => `
<label class="flex items-center gap-2.5 text-xs sm:text-sm text-slate-800 cursor-pointer py-1">
<input type="checkbox" ${it.done ? 'checked' : ''} onchange="toggleChecklistItem('${sec.id}', '${it.id}')" class="w-4 h-4 accent-mint-600 rounded" />
<span class="${it.done ? 'line-through text-slate-400' : ''}">${it.text}</span>
</label>
`).join('')}
<button type="button" onclick="openNewChecklistItemModal('${sec.id}')" class="mt-1 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-mint-50 hover:bg-mint-100 border border-mint-200 text-xs font-bold text-slate-800 transition">
<span>+ New Checklist</span>
</button>
</div>
` : ''}
</div>
`).join('');
if (window.lucide) lucide.createIcons();
}

function toggleChecklistSection(secId) {
const sec = myTravelState.checklistSections.find(s => s.id === secId);
if (sec) sec.open = !sec.open;
renderChecklistTab();
}

function toggleChecklistItem(secId, itemId) {
const sec = myTravelState.checklistSections.find(s => s.id === secId);
const item = sec?.items.find(i => i.id === itemId);
if (item) item.done = !item.done;
renderChecklistTab();
}

function openNewSectionModal() {
openAppModal(`
<div class="flex items-center justify-between mb-4">
<h3 class="text-lg font-extrabold text-slate-900">New Section</h3>
</div>
<div class="space-y-3">
<div>
<label class="block text-xs font-bold text-slate-800 mb-1.5">Section Name</label>
<input id="new-sec-title" type="text" placeholder="e.g., Snorkelling & Beach Gear" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-mint-500" />
<p id="new-sec-err" class="hidden text-xs italic text-red-400 mt-1">Please enter a section name</p>
</div>
<div class="grid grid-cols-2 gap-3 pt-2">
<button type="button" onclick="closeAppModal()" class="py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700">Cancel</button>
<button type="button" onclick="saveNewSection()" class="py-2.5 rounded-xl bg-mint-300 hover:bg-mint-400 text-slate-900 text-xs sm:text-sm font-bold">Add Section</button>
</div>
</div>
`, 'max-w-sm');
}

function saveNewSection() {
const inp = document.getElementById('new-sec-title');
const err = document.getElementById('new-sec-err');
const title = inp?.value.trim();
if (!title) {
err?.classList.remove('hidden');
return;
}
myTravelState.checklistSections.push({
id: 'sec-' + Date.now(),
title,
open: true,
items: []
});
closeAppModal();
renderChecklistTab();
}

function openNewChecklistItemModal(secId) {
openAppModal(`
<div class="flex items-center justify-between mb-4">
<h3 class="text-lg font-extrabold text-slate-900">New Checklist Item</h3>
</div>
<div class="space-y-3">
<div>
<label class="block text-xs font-bold text-slate-800 mb-1.5">Item Description</label>
<input id="new-chk-item" type="text" placeholder="e.g., Extra dry socks" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-mint-500" />
<p id="new-chk-err" class="hidden text-xs italic text-red-400 mt-1">Please enter a checklist item</p>
</div>
<div class="grid grid-cols-2 gap-3 pt-2">
<button type="button" onclick="closeAppModal()" class="py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700">Cancel</button>
<button type="button" onclick="saveNewChecklistItem('${secId}')" class="py-2.5 rounded-xl bg-mint-300 hover:bg-mint-400 text-slate-900 text-xs sm:text-sm font-bold">Add Item</button>
</div>
</div>
`, 'max-w-sm');
}

function saveNewChecklistItem(secId) {
const inp = document.getElementById('new-chk-item');
const err = document.getElementById('new-chk-err');
const text = inp?.value.trim();
if (!text) {
err?.classList.remove('hidden');
return;
}
const sec = myTravelState.checklistSections.find(s => s.id === secId);
if (sec) {
sec.open = true;
sec.items.push({ id: 'chk-' + Date.now(), text, done: false });
}
closeAppModal();
renderChecklistTab();
}

function renderPaymentOverviewTab() {
const remaining = Math.max(0, myTravelState.totalTripCost - myTravelState.paidAmount);
const pct = Math.min(100, (myTravelState.paidAmount / Math.max(1, myTravelState.totalTripCost)) * 100);
const isComplete = remaining === 0;

const statusEl = document.getElementById('payment-overview-status');
const upStatusEl = document.getElementById('upcoming-payment-status');
const paidEl = document.getElementById('payment-paid-amount');
const barEl = document.getElementById('payment-progress-bar');
const remEl = document.getElementById('payment-remaining-amount');
const makeBtn = document.getElementById('btn-make-payment');
const histList = document.getElementById('payment-history-list');

if (statusEl) {
statusEl.textContent = isComplete ? 'Completed' : 'In Progress';
statusEl.className = `text-sm font-semibold mt-0.5 ${isComplete ? 'text-mint-600' : 'text-amber-500'}`;
}
if (upStatusEl) upStatusEl.textContent = isComplete ? 'Completed' : 'In Progress';
if (paidEl) paidEl.textContent = `RM ${myTravelState.paidAmount}`;
if (barEl) barEl.style.width = `${pct}%`;
if (remEl) remEl.textContent = `RM ${remaining}`;
if (makeBtn) {
makeBtn.disabled = isComplete;
makeBtn.className = isComplete
? 'px-6 py-3 rounded-xl bg-slate-200 text-slate-400 font-bold text-sm cursor-not-allowed'
: 'px-6 py-3 rounded-xl bg-mint-400 hover:bg-mint-500 text-slate-900 font-bold text-sm shadow-2xs transition';
}

sortPaymentHistoryNewestFirst();
if (histList) {
histList.innerHTML = myTravelState.paymentHistory.map(h => `
<div class="flex items-start justify-between gap-4 pb-4 border-b border-slate-100 last:border-b-0 last:pb-0">
<div>
<p class="text-sm font-bold text-slate-900">${h.title}</p>
<p class="text-xs text-slate-500 mt-0.5">${h.date}</p>
<p class="text-xs text-slate-500">${h.method} • ${h.txnId}</p>
</div>
<div class="text-right shrink-0">
<p class="text-sm font-extrabold text-slate-900">RM ${h.amount}</p>
<p class="text-xs font-semibold text-mint-600 mt-0.5">${h.status}</p>
</div>
</div>
`).join('');
}
}

let payDraft = { type: '', customAmount: '', method: '' };

function openMakePaymentModal() {
const remaining = Math.max(0, myTravelState.totalTripCost - myTravelState.paidAmount);
if (remaining <= 0) return;
payDraft = { type: 'full', customAmount: '', method: '' };
renderPaymentTypeStep();
}

function selectPayType(type) {
payDraft.type = type;
renderPaymentTypeStep();
}

function setPayCustomAmount(value) {
payDraft.customAmount = value;
}

function renderPaymentTypeStep() {
const remaining = Math.max(0, myTravelState.totalTripCost - myTravelState.paidAmount);
const isFull = payDraft.type === 'full';
const isCustom = payDraft.type === 'custom';

openAppModal(`
<div class="flex items-center justify-between mb-4">
<h3 class="text-lg font-extrabold text-slate-900">Select payment type</h3>
</div>
<div class="space-y-3">
<div onclick="selectPayType('full')" class="p-3.5 rounded-2xl border cursor-pointer transition flex items-center justify-between ${isFull ? 'bg-mint-300/70 border-mint-500' : 'bg-mint-100/70 border-mint-200 hover:bg-mint-100'}">
<div>
<p class="text-xs sm:text-sm font-bold text-slate-900">Make full payment</p>
<p class="text-xs text-slate-600 mt-0.5">RM ${remaining}</p>
</div>
<div class="w-4 h-4 rounded-full border-2 ${isFull ? 'border-slate-900 bg-white flex items-center justify-center' : 'border-slate-700'}">
${isFull ? '<span class="w-2 h-2 rounded-full bg-mint-600"></span>' : ''}
</div>
</div>

<div onclick="selectPayType('custom')" class="p-3.5 rounded-2xl border cursor-pointer transition ${isCustom ? 'bg-mint-300/70 border-mint-500' : 'bg-mint-100/70 border-mint-200 hover:bg-mint-100'}">
<div class="flex items-center justify-between">
<div>
<p class="text-xs sm:text-sm font-bold text-slate-900">Choose amount to pay</p>
<p class="text-xs text-slate-600 mt-0.5">You may enter your preferred amount</p>
</div>
<div class="w-4 h-4 rounded-full border-2 ${isCustom ? 'border-slate-900 bg-white flex items-center justify-center' : 'border-slate-700'}">
${isCustom ? '<span class="w-2 h-2 rounded-full bg-mint-600"></span>' : ''}
</div>
</div>
${isCustom ? `
<div class="mt-3" onclick="event.stopPropagation();">
<label class="block text-[11px] font-semibold text-slate-700 mb-1">Amount (RM)</label>
<input id="pay-custom-input" type="number" min="1" max="${remaining}" value="${payDraft.customAmount || ''}" oninput="setPayCustomAmount(this.value)" placeholder="Enter amount" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-mint-600 focus:ring-1 focus:ring-mint-600 text-xs sm:text-sm text-slate-800 focus:outline-none" />
</div>
` : ''}
</div>

<p id="pay-step1-err" class="hidden text-xs italic text-red-400"></p>

<div class="grid grid-cols-2 gap-3 pt-2">
<button type="button" onclick="closeAppModal()" class="py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50">Cancel</button>
<button type="button" onclick="validatePaymentTypeStep()" class="py-2.5 rounded-xl bg-mint-300 hover:bg-mint-400 text-slate-900 text-xs sm:text-sm font-bold transition">Next</button>
</div>
</div>
`, 'max-w-sm');
}

function validatePaymentTypeStep() {
const remaining = Math.max(0, myTravelState.totalTripCost - myTravelState.paidAmount);
const errEl = document.getElementById('pay-step1-err');
const inp = document.getElementById('pay-custom-input');
const showError = (msg) => {
if (!errEl) return;
errEl.textContent = msg;
errEl.classList.remove('hidden');
if (inp && msg.includes('exceeds')) inp.classList.add('border-red-400');
};

if (!payDraft.type) { showError('Please choose one'); return; }

if (payDraft.type === 'custom') {
const val = parseFloat(payDraft.customAmount);
if (!val || val <= 0) { showError('Please enter amount'); return; }
if (val > remaining) { showError(`Entered amount exceeds RM ${remaining}. Please enter RM ${remaining} or less`); return; }
}

closeAppModal();
const amountToPay = payDraft.type === 'full' ? remaining : parseFloat(payDraft.customAmount);
setTimeout(() => renderPaymentMethodStep(amountToPay, 'personal', null), 150);
}

function renderPaymentMethodStep(amountToPay, context = 'personal', sponsorMeta = null) {
const methods = ['Online Banking FPX', 'Debit/Credit card', 'E-Wallet'];
openAppModal(`
<div class="flex items-center justify-between mb-4">
<h3 class="text-lg font-extrabold text-slate-900">Choose payment method</h3>
</div>
<div class="space-y-2.5">
${methods.map(m => `
<button type="button" onclick='payDraft.method="${m}"; renderPaymentMethodStep(${amountToPay}, "${context}", ${JSON.stringify(sponsorMeta)});' class="w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm font-medium transition ${payDraft.method === m ? 'bg-mint-100/90 border-mint-400 font-bold text-slate-900' : 'border-slate-200 text-slate-700 hover:bg-slate-50'}">
${m}
</button>
`).join('')}
</div>
<p id="pay-method-err" class="hidden text-xs italic text-red-400 mt-2">Please choose payment method</p>
<label class="flex items-center gap-2 text-[11px] text-slate-500 mt-3 cursor-pointer">
<input type="checkbox" id="sim-pay-fail" class="accent-mint-600" />
<span>Simulate Error (Payment Unsuccessful)</span>
</label>
<div class="grid grid-cols-2 gap-3 pt-4">
<button type="button" onclick="closeAppModal()" class="py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50">Cancel</button>
<button type="button" onclick='finalizePaymentFlow(${amountToPay}, "${context}", ${JSON.stringify(sponsorMeta)})' class="py-2.5 rounded-xl bg-mint-300 hover:bg-mint-400 text-slate-900 text-xs sm:text-sm font-bold transition">Next</button>
</div>
`, 'max-w-sm');
}

function finalizePaymentFlow(amountToPay, context, sponsorMeta) {
if (!payDraft.method) {
document.getElementById('pay-method-err').classList.remove('hidden');
return;
}

if (document.getElementById('sim-pay-fail').checked) {
openAppModal(`
<div class="flex justify-end">
</div>
<div class="py-4 text-center space-y-4">
<h3 class="text-lg font-extrabold text-slate-900">Payment Unsuccessful</h3>
<div class="w-14 h-14 rounded-full border-2 border-red-400 text-red-500 flex items-center justify-center mx-auto">
<i data-lucide="x" class="w-8 h-8"></i>
</div>
</div>
`, 'max-w-xs');
return;
}

if (context === 'personal') {
myTravelState.paidAmount = Math.min(myTravelState.totalTripCost, myTravelState.paidAmount + amountToPay);
const shortMethod = payDraft.method.includes('FPX') ? 'FPX' : payDraft.method;
myTravelState.paymentHistory.unshift({
title: myTravelState.paidAmount >= myTravelState.totalTripCost ? 'Final balance payment' : 'Additional payment',
date: '15 October 2026',
method: shortMethod,
txnId: 'TXN00' + (myTravelState.paymentHistory.length + 1),
amount: amountToPay,
status: 'Successful'
});
renderMyTravelSuite();
} else if (context === 'sponsor' && sponsorMeta) {
const syncStatus = (b) => {
b.status = b.remaining === 0 ? 'Fully paid' : 'Balance: -RM ' + b.remaining;
};
if (sponsorMeta.mode === 'equal') {
// Equal split with integer division: the RM 1 leftovers from an uneven
// split go one-per-buddy, prioritising the buddy with the most remaining
// balance (random when tied). Payments are capped at each buddy's debt;
// any surplus from a capped buddy is redistributed the same way.
const unpaid = myTravelState.buddies.filter(b => b.remaining > 0);
let pool = amountToPay;

const pickRecipients = (units, list) => {
// choose which buddies get the extra units, most-balance first
const sorted = [...list].sort((a, b) => b.remaining - a.remaining || Math.random() - 0.5);
return sorted.slice(0, units);
};

const distribute = (recipients, payFn) => {
recipients.forEach(b => payFn(b));
};

if (unpaid.length > 0) {
// Pass 1: even split of the whole pool
const base = Math.floor(pool / unpaid.length);
let extra = pool - base * unpaid.length;

// buddies receiving the +1 extras (most balance first)
const extraRecipients = extra > 0 ? pickRecipients(Math.min(extra, unpaid.length), unpaid) : [];

unpaid.forEach(b => {
let pay = base + (extraRecipients.includes(b) ? 1 : 0);
// cap at what the buddy owes; surplus returns to the pool
const capped = Math.min(pay, b.remaining);
b.remaining -= capped;
pool -= capped;
});

// Pass 2: redistribute leftover pool (from caps or leftover extras)
let guard = 0;
while (pool > 0 && unpaid.some(b => b.remaining > 0) && guard < 100) {
guard++;
const owing = unpaid.filter(b => b.remaining > 0);
const base2 = Math.floor(pool / owing.length);
let extra2 = pool - base2 * owing.length;
const extraRecipients2 = extra2 > 0 ? pickRecipients(Math.min(extra2, owing.length), owing) : [];
owing.forEach(b => {
let pay2 = base2 + (extraRecipients2.includes(b) ? 1 : 0);
const capped2 = Math.min(pay2, b.remaining);
b.remaining -= capped2;
pool -= capped2;
});
}
unpaid.forEach(syncStatus);
}
} else if (sponsorMeta.mode === 'specific') {
const buddy = myTravelState.buddies.find(b => b.id === sponsorMeta.buddyId);
if (buddy) {
buddy.remaining = Math.max(0, buddy.remaining - amountToPay);
syncStatus(buddy);
}
}
renderTravelBuddiesSection();
}

openAppModal(`
<div class="flex justify-end">
</div>
<div class="py-4 text-center space-y-4">
<h3 class="text-lg font-extrabold text-slate-900">Payment Successful</h3>
<div class="w-14 h-14 rounded-full border-2 border-mint-400 text-mint-500 flex items-center justify-center mx-auto">
<i data-lucide="check" class="w-8 h-8"></i>
</div>
</div>
`, 'max-w-xs');
}

// --- 4. TRAVEL BUDDIES & SPONSOR BUDDIES FLOW ---
function renderTravelBuddiesSection() {
const container = document.getElementById('travel-buddies-avatars');
if (!container) return;

const isPreTrip = myTravelState.timelineMode === 'pretrip';
const allBuddiesPaid = myTravelState.buddies.every(b => b.remaining === 0);
container.innerHTML = myTravelState.buddies.map(b => `
<div class="flex flex-col items-center text-center">
<img src="${b.avatar}" onerror="this.src='https://placehold.co/120x120/599E83/FFFFFF?text=${b.name[0]}'" alt="${b.name}" class="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover shadow-xs ring-2 ring-white" />
<p class="text-sm font-bold text-slate-900 mt-2">${b.name}</p>
${isPreTrip ? `<p class="text-xs font-semibold ${b.status === 'Fully paid' ? 'text-mint-600' : 'text-amber-600'}">${b.status}</p>` : ''}
</div>
`).join('');

const sponsorBtn = document.getElementById('btn-sponsor-buddies');
if (sponsorBtn) {
if (isPreTrip && !allBuddiesPaid) {
sponsorBtn.disabled = false;
sponsorBtn.className = 'px-6 py-3.5 rounded-xl bg-mint-400 hover:bg-mint-500 text-slate-900 font-bold text-sm shadow-2xs transition self-start sm:self-center';
} else {
sponsorBtn.disabled = true;
sponsorBtn.className = 'px-6 py-3.5 rounded-xl bg-slate-200 text-slate-400 font-bold text-sm cursor-not-allowed self-start sm:self-center';
}
}
}

let sponsorFlow = { type: '', amount: '', buddyId: '' };

function openSponsorModal() {
  if (myTravelState.timelineMode !== 'pretrip') return;
  const allPaid = myTravelState.buddies.every(b => b.remaining === 0);
  if (allPaid) {
    showToast('All buddies are fully paid — no sponsorship needed.');
    return;
  }
  sponsorFlow = { type: '', amount: '', buddyId: '' };
  renderSponsorModal();
}

// Single-modal sponsor flow: type choice + inline amount/buddy input
function renderSponsorModal() {
  const unpaidBuddies = myTravelState.buddies.filter(b => b.remaining > 0);
  const maxTotal = unpaidBuddies.reduce((sum, b) => sum + b.remaining, 0);
  const t = sponsorFlow.type;
  const selectedBuddy = myTravelState.buddies.find(b => b.id === sponsorFlow.buddyId);

  const radio = (sel) => `<div class="w-4 h-4 rounded-full border-2 ${sel ? 'border-slate-900 bg-white flex items-center justify-center' : 'border-slate-700'}">${sel ? '<span class="w-2 h-2 rounded-full bg-mint-600"></span>' : ''}</div>`;

  const option = (key, title, subtitle) => {
    const selected = t === key;
    let inline = '';
    if (selected && key === 'equal') {
      inline = `<div class="mt-3" onclick="event.stopPropagation();">
        <label class="block text-[11px] font-semibold text-slate-700 mb-1">Amount (RM)</label>
        <input id="equal-sponsor-input" type="number" min="1" max="${maxTotal}" value="${sponsorFlow.amount || ''}" oninput="sponsorFlow.amount=this.value" placeholder="Enter amount" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-mint-600 focus:ring-1 focus:ring-mint-600 text-xs sm:text-sm text-slate-800 focus:outline-none" />
        <p id="equal-sponsor-hint" class="text-[11px] italic text-slate-500 mt-1">Maximum RM ${maxTotal}</p>
      </div>`;
    }
    if (selected && key === 'specific') {
      inline = `<div class="mt-3 space-y-2.5" onclick="event.stopPropagation();">
        <label class="block text-[11px] font-semibold text-slate-700 mb-1">Choose buddy</label>
        <div class="space-y-2">
        ${unpaidBuddies.map(b => `
          <div onclick="pickSponsorBuddy('${b.id}')" class="p-2.5 rounded-xl border cursor-pointer transition flex items-center justify-between ${sponsorFlow.buddyId === b.id ? 'bg-mint-100/90 border-mint-400' : 'bg-white border-slate-200 hover:bg-slate-50'}">
            <div class="flex items-center gap-2.5">
              <img src="${b.avatar}" onerror="this.src='https://placehold.co/80x80/599E83/FFFFFF?text=${b.name[0]}'" alt="${b.name}" class="w-8 h-8 rounded-full object-cover" />
              <span class="text-xs font-bold text-slate-900">${b.name}</span>
            </div>
            <span class="text-[11px] font-bold text-red-400">-RM ${b.remaining}</span>
          </div>
        `).join('')}
        </div>
        ${selectedBuddy ? `
        <div>
          <label class="block text-[11px] font-semibold text-slate-700 mb-1">Amount (RM)</label>
          <input id="specific-buddy-input" type="number" min="1" max="${selectedBuddy.remaining}" value="${sponsorFlow.amount || ''}" oninput="sponsorFlow.amount=this.value" placeholder="Enter amount" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-mint-600 focus:ring-1 focus:ring-mint-600 text-xs sm:text-sm text-slate-800 focus:outline-none" />
          <p id="specific-buddy-hint" class="text-[11px] italic text-slate-500 mt-1">Maximum RM ${selectedBuddy.remaining}</p>
        </div>
        ` : ''}
      </div>`;
    }
    return `<div onclick="selectSponsorType('${key}')" class="p-3.5 rounded-2xl border cursor-pointer transition ${selected ? 'bg-mint-300/70 border-mint-500' : 'bg-mint-100/70 border-mint-200 hover:bg-mint-100'}">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-xs sm:text-sm font-bold text-slate-900">${title}</p>
          <p class="text-xs text-slate-600 mt-0.5">${subtitle}</p>
        </div>
        ${radio(selected)}
      </div>
      ${inline}
    </div>`;
  };

  openAppModal(`
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-lg font-extrabold text-slate-900">Sponsor buddies</h3>
    </div>
    <div class="space-y-3">
      ${option('equal', 'Sponsor all equally', 'Split your sponsorship between all unpaid buddies')}
      ${option('specific', 'Sponsor specific buddy', 'Sponsor one selected buddy')}
      <p id="sponsor-step1-err" class="hidden text-xs italic text-red-400"></p>
      <div class="grid grid-cols-2 gap-3 pt-2">
        <button type="button" onclick="closeAppModal()" class="py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50">Cancel</button>
        <button type="button" onclick="validateSponsorModal()" class="py-2.5 rounded-xl bg-mint-300 hover:bg-mint-400 text-slate-900 text-xs sm:text-sm font-bold transition">Make payment</button>
      </div>
    </div>
  `, 'max-w-sm');
}

function selectSponsorType(key) {
  sponsorFlow.type = key;
  if (key === 'specific') sponsorFlow.buddyId = '';
  renderSponsorModal();
}

function pickSponsorBuddy(buddyId) {
  sponsorFlow.buddyId = buddyId;
  sponsorFlow.amount = '';
  renderSponsorModal();
}

function validateSponsorModal() {
  const unpaidBuddies = myTravelState.buddies.filter(b => b.remaining > 0);
  const maxTotal = unpaidBuddies.reduce((sum, b) => sum + b.remaining, 0);

  // In-place error: the grey 'Maximum RM X' hint under the amount field
  // turns dark red with the message, and the field flashes red briefly.
  const showFieldError = (fieldId, hintId, msg) => {
    const hint = document.getElementById(hintId);
    const field = document.getElementById(fieldId);
    if (hint) { hint.textContent = msg; hint.classList.remove('text-slate-500'); hint.classList.add('text-red-600', 'font-bold'); }
    if (field) {
      field.classList.remove('border-slate-300');
      field.classList.add('border-red-400', 'ring-1', 'ring-red-300');
      setTimeout(() => {
        field.classList.remove('border-red-400', 'ring-1', 'ring-red-300');
        field.classList.add('border-slate-300');
        if (hint) { hint.textContent = 'Maximum RM ' + (fieldId === 'specific-buddy-input' ? (myTravelState.buddies.find(b => b.id === sponsorFlow.buddyId)?.remaining ?? '') : maxTotal); hint.classList.add('text-slate-500'); hint.classList.remove('text-red-600', 'font-bold'); }
      }, 2500);
    }
  };

  if (!sponsorFlow.type) {
    const errEl = document.getElementById('sponsor-step1-err');
    if (errEl) { errEl.textContent = 'Please choose one'; errEl.classList.remove('hidden'); }
    return;
  }

  if (sponsorFlow.type === 'specific') {
    const buddy = myTravelState.buddies.find(b => b.id === sponsorFlow.buddyId);
    if (!buddy) {
      const errEl = document.getElementById('sponsor-step1-err');
      if (errEl) { errEl.textContent = 'Please select one buddy to sponsor'; errEl.classList.remove('hidden'); }
      return;
    }
    const val = parseFloat(sponsorFlow.amount);
    if (!val || val <= 0) { showFieldError('specific-buddy-input', 'specific-buddy-hint', 'Please enter amount (Maximum RM ' + buddy.remaining + ')'); return; }
    if (val > buddy.remaining) { showFieldError('specific-buddy-input', 'specific-buddy-hint', 'Entered amount exceeds RM ' + buddy.remaining + '. Please enter RM ' + buddy.remaining + ' or less'); return; }
    closeAppModal();
    setTimeout(() => renderPaymentMethodStep(val, 'sponsor', { mode: 'specific', buddyId: buddy.id }), 150);
    return;
  }

  // equal
  const val = parseFloat(sponsorFlow.amount);
  if (!val || val <= 0) { showFieldError('equal-sponsor-input', 'equal-sponsor-hint', 'Please enter value (Maximum RM ' + maxTotal + ')'); return; }
  if (val > maxTotal) { showFieldError('equal-sponsor-input', 'equal-sponsor-hint', 'Entered value exceeds RM ' + maxTotal + '. Please enter value RM ' + maxTotal + ' or less'); return; }
  closeAppModal();
  setTimeout(() => renderPaymentMethodStep(val, 'sponsor', { mode: 'equal' }), 150);
}

// --- 5. SHARED EXPENSES (ACCORDION, UPDATE & 2-STEP ADD EXPENSE) ---
function renderSharedExpensesSection() {
const list = document.getElementById('shared-expenses-list');
if (!list) return;

const emptyEl = document.getElementById('shared-expenses-empty');
if (emptyEl) emptyEl.classList.toggle('hidden', myTravelState.sharedExpenses.length > 0);

list.innerHTML = myTravelState.sharedExpenses.map(exp => `
<div class="rounded-2xl border ${exp.open ? 'border-mint-300 bg-mint-50/40' : 'border-mint-200 bg-mint-100/70'} overflow-hidden transition">
<button type="button" onclick="toggleExpenseAccordion('${exp.id}')" class="w-full px-5 py-3.5 flex items-center justify-between text-left bg-mint-100/90 hover:bg-mint-200/60 transition">
<span class="text-sm font-bold text-slate-900">${exp.name}</span>
<i data-lucide="${exp.open ? 'chevron-up' : 'chevron-down'}" class="w-4 h-4 text-slate-700"></i>
</button>
${exp.open ? `
<div class="p-5 bg-white border-t border-mint-200/70 space-y-5">
<div class="max-w-md text-xs sm:text-sm space-y-2.5">
<div class="grid grid-cols-[110px_1fr] font-bold text-slate-900 pb-1.5 border-b border-slate-100">
<span>Details</span>
<span>Information</span>
</div>
<div class="grid grid-cols-[110px_1fr] text-slate-700">
<span class="font-bold text-slate-900">Category</span>
<span>${exp.category}</span>
</div>
<div class="grid grid-cols-[110px_1fr] text-slate-700">
<span class="font-bold text-slate-900">Date</span>
<span>${exp.date}</span>
</div>
<div class="grid grid-cols-[110px_1fr] text-slate-700">
<span class="font-bold text-slate-900">Description</span>
<span>${exp.description}</span>
</div>
<div class="grid grid-cols-[110px_1fr] text-slate-700">
<span class="font-bold text-slate-900">Paid by</span>
<span>${exp.paidBy}</span>
</div>
</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
${exp.members.map(m => {
const pct = Math.min(100, (m.paid / Math.max(1, m.total)) * 100);
const rem = Math.max(0, m.total - m.paid);
return `
<div class="flex items-center gap-3">
<div class="flex flex-col items-center w-12 shrink-0">
<img src="${m.avatar}" onerror="this.src='https://placehold.co/80x80/599E83/FFFFFF?text=${m.name[0]}'" alt="${m.name}" class="w-9 h-9 rounded-full object-cover" />
<span class="text-[11px] font-bold text-slate-900 mt-1">${m.name}</span>
</div>
<div class="flex-1">
<div class="flex justify-between text-[11px] font-extrabold text-slate-900 mb-1">
<span>RM ${m.paid}</span>
<span>RM ${m.total}</span>
</div>
<div class="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
<div class="h-full bg-mint-400 rounded-full transition-all" style="width: ${pct}%"></div>
</div>
<p class="text-[10px] text-slate-500 mt-1">Remaining RM ${rem}</p>
</div>
</div>
`;
}).join('')}
</div>

<div class="flex justify-end gap-2.5 pt-2">
<button type="button" onclick="openDeleteExpenseModal('${exp.id}')" class="px-5 py-2.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 font-bold text-xs sm:text-sm transition">
Delete
</button>
<button type="button" onclick="openUpdateExpenseModal('${exp.id}')" class="px-6 py-2.5 rounded-xl bg-mint-300 hover:bg-mint-400 text-slate-900 font-bold text-xs sm:text-sm transition">
Update
</button>
</div>
</div>
` : ''}
</div>
`).join('');
if (window.lucide) lucide.createIcons();
}

function toggleExpenseAccordion(expId) {
const exp = myTravelState.sharedExpenses.find(e => e.id === expId);
if (exp) exp.open = !exp.open;
renderSharedExpensesSection();
}

function openDeleteExpenseModal(expId) {
const exp = myTravelState.sharedExpenses.find(e => e.id === expId);
if (!exp) return;
openAppModal(`
<div class="space-y-4 text-center">
<div class="mx-auto w-14 h-14 rounded-full bg-red-50 flex items-center justify-center">
<i data-lucide="trash-2" class="w-7 h-7 text-red-500"></i>
</div>
<h3 class="text-lg font-extrabold text-slate-900">Delete this expense?</h3>
<p class="text-xs text-slate-600 leading-relaxed">You are about to delete <span class="font-bold text-slate-900">${exp.name}</span> (${exp.date}). This action cannot be undone.</p>
<div class="flex gap-2.5 pt-1">
<button type="button" onclick="confirmDeleteExpense('${exp.id}')" class="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white text-xs font-bold transition">Yes, delete</button>
<button type="button" onclick="closeAppModal()" class="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold transition">Cancel</button>
</div>
</div>
`);
}

function confirmDeleteExpense(expId) {
const idx = myTravelState.sharedExpenses.findIndex(e => e.id === expId);
if (idx >= 0) myTravelState.sharedExpenses.splice(idx, 1);
closeAppModal();
renderSharedExpensesSection();
showToast('Shared expense deleted.', 'error');
}

let updateExpDraft = { expId: '', memberName: '' };

function openUpdateExpenseModal(expId) {
updateExpDraft = { expId, memberName: '' };
renderUpdateExpenseProfileStep();
}

function renderUpdateExpenseProfileStep() {
const exp = myTravelState.sharedExpenses.find(e => e.id === updateExpDraft.expId);
if (!exp) return;

openAppModal(`
<div class="flex items-center justify-between mb-4">
<h3 class="text-lg font-extrabold text-slate-900">Select profile to update</h3>
</div>
<div class="space-y-2.5">
${exp.members.map(m => {
const selected = updateExpDraft.memberName === m.name;
const pct = Math.min(100, (m.paid / Math.max(1, m.total)) * 100);
const rem = Math.max(0, m.total - m.paid);
return `
<div onclick="updateExpDraft.memberName='${m.name}'; renderUpdateExpenseProfileStep();" class="p-3 rounded-2xl border cursor-pointer transition flex items-center gap-3 ${selected ? 'bg-mint-100/80 border-mint-400' : 'bg-white border-slate-200 hover:bg-slate-50'}">
<div class="flex flex-col items-center w-11 shrink-0">
<img src="${m.avatar}" onerror="this.src='https://placehold.co/80x80/599E83/FFFFFF?text=${m.name[0]}'" alt="${m.name}" class="w-9 h-9 rounded-full object-cover" />
<span class="text-[11px] font-bold text-slate-900 mt-1">${m.name}</span>
</div>
<div class="flex-1">
<div class="flex justify-between text-[11px] font-extrabold text-slate-900 mb-1">
<span>RM ${m.paid}</span>
<span>RM ${m.total}</span>
</div>
<div class="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
<div class="h-full bg-mint-400 rounded-full" style="width: ${pct}%"></div>
</div>
<p class="text-[10px] text-slate-500 mt-1">Remaining RM ${rem}</p>
</div>
</div>
`;
}).join('')}
</div>
${updateExpDraft.memberName ? `
<div class="grid grid-cols-2 gap-3 pt-4">
<button type="button" onclick="closeAppModal()" class="py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50">Cancel</button>
<button type="button" onclick="renderUpdateExpenseAmountStep()" class="py-2.5 rounded-xl bg-mint-300 hover:bg-mint-400 text-slate-900 text-xs sm:text-sm font-bold transition">Next</button>
</div>
` : ''}
`, 'max-w-sm');
}

function renderUpdateExpenseAmountStep() {
const exp = myTravelState.sharedExpenses.find(e => e.id === updateExpDraft.expId);
const member = exp.members.find(m => m.name === updateExpDraft.memberName);
const pct = Math.min(100, (member.paid / Math.max(1, member.total)) * 100);
const rem = Math.max(0, member.total - member.paid);

openAppModal(`
<div class="flex items-center justify-between mb-4">
<h3 class="text-lg font-extrabold text-slate-900">Update ${member.name}’s expense</h3>
</div>
<div class="p-4 rounded-2xl bg-mint-50/70 border border-mint-200 space-y-3">
<div class="flex items-center gap-3">
<div class="flex flex-col items-center w-11 shrink-0">
<img src="${member.avatar}" onerror="this.src='https://placehold.co/80x80/599E83/FFFFFF?text=${member.name[0]}'" alt="${member.name}" class="w-9 h-9 rounded-full object-cover" />
<span class="text-[11px] font-bold text-slate-900 mt-1">${member.name}</span>
</div>
<div class="flex-1">
<div class="flex justify-between text-[11px] font-extrabold text-slate-900 mb-1">
<span>RM ${member.paid}</span>
<span>RM ${member.total}</span>
</div>
<div class="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
<div class="h-full bg-mint-400 rounded-full" style="width: ${pct}%"></div>
</div>
<p class="text-[10px] text-slate-500 mt-1">Remaining RM ${rem}</p>
</div>
</div>
<div>
<label class="block text-xs font-bold text-slate-800 mb-1.5">Enter paid amount</label>
<input id="update-paid-input" type="number" placeholder="Enter amount" class="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-mint-500" />
<p id="update-paid-err" class="hidden text-xs italic text-red-400 mt-1.5">Please enter paid amount</p>
</div>
</div>
<label class="flex items-center gap-2 text-[11px] text-slate-500 mt-3 cursor-pointer">
<input type="checkbox" id="sim-upd-exp-fail" class="accent-mint-600" />
<span>Simulate Error ("Something went wrong. Please try again.")</span>
</label>
<p id="update-exp-server-err" class="hidden text-xs italic text-red-400 mt-1.5">Something went wrong. Please try again.</p>
<div class="grid grid-cols-2 gap-3 pt-4">
<button type="button" onclick="closeAppModal()" class="py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50">Cancel</button>
<button type="button" onclick="submitUpdateExpenseAmount()" class="py-2.5 rounded-xl bg-mint-300 hover:bg-mint-400 text-slate-900 text-xs sm:text-sm font-bold transition">Update</button>
</div>
`, 'max-w-sm');
}

function submitUpdateExpenseAmount() {
const inp = document.getElementById('update-paid-input');
const err = document.getElementById('update-paid-err');
const serverErr = document.getElementById('update-exp-server-err');
const simFail = document.getElementById('sim-upd-exp-fail').checked;
const val = parseFloat(inp.value);

serverErr.classList.add('hidden');
if (isNaN(val) || val < 0 || inp.value.trim() === '') {
inp.classList.add('border-red-300');
err.classList.remove('hidden');
return;
}
inp.classList.remove('border-red-300');
err.classList.add('hidden');

if (simFail) {
serverErr.classList.remove('hidden');
return;
}

const exp = myTravelState.sharedExpenses.find(e => e.id === updateExpDraft.expId);
const member = exp.members.find(m => m.name === updateExpDraft.memberName);
member.paid = Math.min(member.total, val);

closeAppModal();
renderSharedExpensesSection();
}

let newExpDraft = {
name: '',
category: '',
date: '',
description: '',
paidBy: '',
involved: [],
splitMode: '',
sameAmount: '',
diffAmounts: {}
};

function openAddExpenseModal() {
newExpDraft = {
name: '',
category: '',
date: '',
description: '',
paidBy: '',
involved: [],
splitMode: '',
sameAmount: '',
diffAmounts: {}
};
renderAddExpenseStep1();
}

function renderAddExpenseStep1() {
const allPeople = ['John', 'Laila', 'Maya', 'Akmal'];
openAppModal(`
<div class="flex items-center justify-between mb-3">
<h3 class="text-lg font-extrabold text-slate-900">Add expense</h3>
</div>
<div class="space-y-3 max-h-[75vh] overflow-y-auto px-0.5">
<div>
<label class="block text-xs font-bold text-slate-800 mb-1">Name</label>
<input id="add-exp-name" type="text" value="${newExpDraft.name}" oninput="newExpDraft.name=this.value" placeholder="Enter expense name" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-mint-500" />
<p id="err-exp-name" class="hidden text-[11px] italic text-red-400 mt-1">Please enter expense name</p>
</div>
<div>
<label class="block text-xs font-bold text-slate-800 mb-1">Category</label>
<input id="add-exp-cat" type="text" value="${newExpDraft.category}" oninput="newExpDraft.category=this.value" placeholder="Enter category" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-mint-500" />
<p id="err-exp-cat" class="hidden text-[11px] italic text-red-400 mt-1">Please enter category</p>
</div>
<div>
<label class="block text-xs font-bold text-slate-800 mb-1">Date</label>
<input id="add-exp-date" type="text" value="${newExpDraft.date}" oninput="newExpDraft.date=this.value" placeholder="Enter date" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-mint-500" />
<p id="err-exp-date" class="hidden text-[11px] italic text-red-400 mt-1">Please enter date</p>
</div>
<div>
<label class="block text-xs font-bold text-slate-800 mb-1">Description</label>
<input id="add-exp-desc" type="text" value="${newExpDraft.description}" oninput="newExpDraft.description=this.value" placeholder="Enter description" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-mint-500" />
<p id="err-exp-desc" class="hidden text-[11px] italic text-red-400 mt-1">Please enter description</p>
</div>

<div>
<label class="block text-xs font-bold text-slate-800 mb-1">Paid by</label>
<div class="p-2.5 rounded-2xl border border-slate-200 grid grid-cols-2 gap-2">
${allPeople.map(person => {
const selected = newExpDraft.paidBy === person;
return `
<button type="button" onclick="selectNewExpensePayer('${person}')" class="flex items-center gap-2.5 p-2 rounded-xl border text-left transition ${selected ? 'bg-mint-100/90 border-mint-400' : 'bg-white border-mint-200/70 hover:bg-mint-50'}">
<img src="${MY_TRAVEL_AVATARS[person]}" onerror="this.src='https://placehold.co/60x60/599E83/FFFFFF?text=${person[0]}'" alt="${person}" class="w-7 h-7 rounded-full object-cover" />
<span class="text-xs font-bold text-slate-900">${person}</span>
</button>
`;
}).join('')}
</div>
<p id="err-exp-payer" class="hidden text-[11px] italic text-red-400 mt-1">Please select payer</p>
</div>

<div>
<label class="block text-xs font-bold text-slate-800 mb-1">Involved member(s)</label>
<div class="p-2.5 rounded-2xl border border-slate-200 grid grid-cols-2 gap-2">
${allPeople.map(person => {
const isPayer = newExpDraft.paidBy === person;
const isChecked = newExpDraft.involved.includes(person);
return `
<button type="button" ${isPayer ? 'disabled' : ''} onclick="toggleNewExpenseInvolved('${person}')" class="flex items-center gap-2.5 p-2 rounded-xl border text-left transition ${isPayer ? 'bg-slate-100 border-slate-200 opacity-50 cursor-not-allowed' : isChecked ? 'bg-mint-100/90 border-mint-400' : 'bg-white border-mint-200/70 hover:bg-mint-50'}">
<img src="${MY_TRAVEL_AVATARS[person]}" onerror="this.src='https://placehold.co/60x60/599E83/FFFFFF?text=${person[0]}'" alt="${person}" class="w-7 h-7 rounded-full object-cover" />
<span class="text-xs font-bold text-slate-900">${person}</span>
</button>
`;
}).join('')}
</div>
<p id="err-exp-involved" class="hidden text-[11px] italic text-red-400 mt-1">Please select involved member</p>
</div>
</div>

<div class="grid grid-cols-2 gap-3 pt-4 mt-2 border-t border-slate-100">
<button type="button" onclick="closeAppModal()" class="py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50">Cancel</button>
<button type="button" onclick="validateAddExpenseStep1()" class="py-2.5 rounded-xl bg-mint-300 hover:bg-mint-400 text-slate-900 text-xs sm:text-sm font-bold transition">Next</button>
</div>
`, 'max-w-md');
}

function selectNewExpensePayer(person) {
newExpDraft.paidBy = person;
newExpDraft.involved = newExpDraft.involved.filter(p => p !== person);
renderAddExpenseStep1();
}

function toggleNewExpenseInvolved(person) {
if (newExpDraft.involved.includes(person)) {
newExpDraft.involved = newExpDraft.involved.filter(p => p !== person);
} else {
newExpDraft.involved.push(person);
}
renderAddExpenseStep1();
}

function validateAddExpenseStep1() {
const checks = [
{ val: newExpDraft.name.trim(), errId: 'err-exp-name' },
{ val: newExpDraft.category.trim(), errId: 'err-exp-cat' },
{ val: newExpDraft.date.trim(), errId: 'err-exp-date' },
{ val: newExpDraft.description.trim(), errId: 'err-exp-desc' },
{ val: newExpDraft.paidBy, errId: 'err-exp-payer' },
{ val: newExpDraft.involved.length > 0, errId: 'err-exp-involved' }
];

let valid = true;
checks.forEach(c => {
const el = document.getElementById(c.errId);
if (!c.val) {
el.classList.remove('hidden');
valid = false;
} else {
el.classList.add('hidden');
}
});

if (!valid) return;
renderAddExpenseStep2();
}

function renderAddExpenseStep2() {
const isSame = newExpDraft.splitMode === 'same';
const isDiff = newExpDraft.splitMode === 'different';

openAppModal(`
<div class="flex items-center justify-between mb-4">
<h3 class="text-lg font-extrabold text-slate-900">Add expense</h3>
</div>
<div class="space-y-4">
<div>
<label class="block text-xs font-bold text-slate-800 mb-1.5">Member of expense</label>
<div class="p-2.5 rounded-2xl border border-slate-200 grid grid-cols-2 gap-2">
${newExpDraft.involved.map(person => `
<div class="flex items-center gap-2.5 p-2 rounded-xl bg-mint-100/80 border border-mint-300">
<img src="${MY_TRAVEL_AVATARS[person]}" onerror="this.src='https://placehold.co/60x60/599E83/FFFFFF?text=${person[0]}'" alt="${person}" class="w-7 h-7 rounded-full object-cover" />
<span class="text-xs font-bold text-slate-900">${person}</span>
</div>
`).join('')}
</div>
</div>

<div class="space-y-2.5">
<label class="flex items-center gap-2.5 cursor-pointer text-xs sm:text-sm font-medium text-slate-800">
<input type="radio" name="splitMode" ${isSame ? 'checked' : ''} onchange="newExpDraft.splitMode='same'; renderAddExpenseStep2();" class="w-4 h-4 accent-mint-600" />
<span>Same value</span>
</label>
<label class="flex items-center gap-2.5 cursor-pointer text-xs sm:text-sm font-medium text-slate-800">
<input type="radio" name="splitMode" ${isDiff ? 'checked' : ''} onchange="newExpDraft.splitMode='different'; renderAddExpenseStep2();" class="w-4 h-4 accent-mint-600" />
<span>Different value</span>
</label>
</div>

${isSame ? `
<div>
<label class="block text-xs font-bold text-slate-800 mb-1.5">Enter to pay amount</label>
<input id="add-exp-same-amt" type="number" value="${newExpDraft.sameAmount}" oninput="newExpDraft.sameAmount=this.value" placeholder="Enter amount" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-mint-500" />
<p id="err-exp-same-amt" class="hidden text-xs italic text-red-400 mt-1">Please enter amount</p>
</div>
` : ''}

${isDiff ? `
<div class="space-y-2.5 max-h-56 overflow-y-auto pr-1">
${newExpDraft.involved.map(person => `
<div class="p-3 rounded-2xl border border-slate-200 flex items-center gap-3">
<div class="flex flex-col items-center w-11 shrink-0">
<img src="${MY_TRAVEL_AVATARS[person]}" onerror="this.src='https://placehold.co/60x60/599E83/FFFFFF?text=${person[0]}'" alt="${person}" class="w-8 h-8 rounded-full object-cover" />
<span class="text-[11px] font-bold text-slate-900 mt-1">${person}</span>
</div>
<div class="flex-1">
<label class="block text-xs font-bold text-slate-800 mb-1">Enter to pay amount</label>
<input id="add-exp-diff-${person}" type="number" value="${newExpDraft.diffAmounts[person] || ''}" oninput="newExpDraft.diffAmounts['${person}']=this.value" placeholder="Enter amount" class="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-mint-500" />
<p id="err-exp-diff-${person}" class="hidden text-[11px] italic text-red-400 mt-1">Please enter amount</p>
</div>
</div>
`).join('')}
</div>
` : ''}

<p id="err-exp-split-mode" class="hidden text-xs italic text-red-400">Please choose either one</p>

<label class="flex items-center gap-2 text-[11px] text-slate-500 cursor-pointer">
<input type="checkbox" id="sim-add-exp-fail" class="accent-mint-600" />
<span>Simulate Error ("Something went wrong. Please try again.")</span>
</label>
<p id="err-exp-server" class="hidden text-xs italic text-red-400">Something went wrong. Please try again</p>

<div class="grid grid-cols-2 gap-3 pt-2">
<button type="button" onclick="renderAddExpenseStep1()" class="py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50">Back</button>
<button type="button" onclick="submitNewExpense()" class="py-2.5 rounded-xl bg-mint-300 hover:bg-mint-400 text-slate-900 text-xs sm:text-sm font-bold transition">Add</button>
</div>
</div>
`, 'max-w-md');
}

function submitNewExpense() {
const modeErr = document.getElementById('err-exp-split-mode');
const serverErr = document.getElementById('err-exp-server');
const simFail = document.getElementById('sim-add-exp-fail').checked;

modeErr.classList.add('hidden');
serverErr.classList.add('hidden');

if (!newExpDraft.splitMode) {
modeErr.classList.remove('hidden');
return;
}

let membersList = [];

if (newExpDraft.splitMode === 'same') {
const val = parseFloat(newExpDraft.sameAmount);
const sameErr = document.getElementById('err-exp-same-amt');
if (!val || val <= 0) {
sameErr.classList.remove('hidden');
return;
}
sameErr.classList.add('hidden');
membersList = newExpDraft.involved.map(p => ({
name: p,
paid: 0,
total: val,
avatar: MY_TRAVEL_AVATARS[p]
}));
} else {
let allValid = true;
newExpDraft.involved.forEach(p => {
const val = parseFloat(newExpDraft.diffAmounts[p]);
const errEl = document.getElementById(`err-exp-diff-${p}`);
if (!val || val <= 0) {
errEl.classList.remove('hidden');
allValid = false;
} else {
errEl.classList.add('hidden');
membersList.push({
name: p,
paid: 0,
total: val,
avatar: MY_TRAVEL_AVATARS[p]
});
}
});
if (!allValid) return;
}

if (simFail) {
serverErr.classList.remove('hidden');
return;
}

myTravelState.sharedExpenses.push({
id: 'exp-' + Date.now(),
name: newExpDraft.name.trim(),
category: newExpDraft.category.trim(),
date: newExpDraft.date.trim(),
description: newExpDraft.description.trim(),
paidBy: newExpDraft.paidBy,
open: true,
members: membersList
});

closeAppModal();
renderSharedExpensesSection();
}

// =========================================================================
// FLOATING SMARTTRIP AI & SETTINGS HELPERS
// =========================================================================
function toggleAiChat(forceOpen) {
const win = document.getElementById('ai-chat-window');
if (!win) return;
const next = typeof forceOpen === 'boolean' ? forceOpen : win.classList.contains('hidden');
state.aiOpen = next;
win.classList.toggle('hidden', !next);
if (next) {
renderAiMessages();
if (window.lucide) lucide.createIcons();
}
}

function renderAiMessages() {
const box = document.getElementById('ai-chat-messages');
if (!box) return;
const nowTime = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
box.innerHTML = state.aiMessages.map((m, idx) => {
if (m.sender === 'user') {
return `
<div class="flex justify-end">
<div class="max-w-[80%] px-3.5 py-2 rounded-2xl rounded-br-sm bg-mint-400 text-slate-900 text-xs font-medium leading-relaxed shadow-2xs">
${m.text}
</div>
</div>
`;
}
const stamp = m.time || nowTime;
return `
<div class="space-y-1">
<div class="relative max-w-[80%] ml-8 px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-[#E3E7E5] text-slate-900 text-xs font-medium leading-snug shadow-xs">
<p>${m.text}</p>
<div class="mt-1.5 flex justify-end -mb-4">
<div class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#8CD5B6] text-slate-900 shadow-2xs">
<button type="button" onclick="copyAiMessage(${idx})" class="hover:opacity-75 transition" title="Copy response">
<i data-lucide="clipboard-list" class="w-3 h-3"></i>
</button>
<button type="button" onclick="showToast('Thanks for the feedback!')" class="hover:opacity-75 transition" title="Helpful">
<i data-lucide="thumbs-up" class="w-3 h-3"></i>
</button>
<button type="button" onclick="showToast('Feedback noted')" class="hover:opacity-75 transition" title="Not helpful">
<i data-lucide="thumbs-down" class="w-3 h-3"></i>
</button>
</div>
</div>
</div>
<div class="flex items-center gap-1.5 pl-0.5">
<div class="w-6 h-6 rounded-full bg-[#8CD5B6] flex items-center justify-center shrink-0">
<svg viewBox="0 0 32 32" class="w-4 h-4" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 6C9 4.89543 9.89543 4 11 4H21C22.1046 4 23 4.89543 23 6V8H25C26.1046 8 27 8.89543 27 10V13C27 14.1046 26.1046 15 25 15H22.8L16.5 20L14.8 16H7C5.89543 16 5 15.1046 5 14V10C5 8.89543 5.89543 8 7 8H9V6Z" fill="#FFFFFF"/>
<rect x="9.5" y="9.5" width="13" height="4.5" rx="2.25" fill="#0F172A"/>
<circle cx="13" cy="11.75" r="1" fill="#38BDF8"/>
<circle cx="19" cy="11.75" r="1" fill="#38BDF8"/>
<path d="M10.5 21.5C10.5 20.1193 11.6193 19 13 19H19C20.3807 19 21.5 20.1193 21.5 21.5V23.5C21.5 24.8807 20.3807 26 19 26H15.5L12.5 28.8V26H13C11.6193 26 10.5 24.8807 10.5 23.5V21.5Z" fill="#FFFFFF"/>
<circle cx="14" cy="22.5" r="0.8" fill="#0F172A"/>
<circle cx="16" cy="22.5" r="0.8" fill="#0F172A"/>
<circle cx="18" cy="22.5" r="0.8" fill="#0F172A"/>
</svg>
</div>
<span class="text-[10px] text-slate-400 font-medium">${stamp}</span>
</div>
</div>
`;
}).join('');
box.scrollTop = box.scrollHeight;
if (window.lucide) lucide.createIcons();
}

function copyAiMessage(index) {
const msg = state.aiMessages[index];
if (!msg) return;
const temp = document.createElement('textarea');
temp.value = msg.text;
document.body.appendChild(temp);
temp.select();
try {
document.execCommand('copy');
showToast('Copied AI response');
} catch (e) {
showToast('Unable to copy text', 'error');
}
temp.remove();
}

function getAiReply(prompt) {
const q = (prompt || '').toLowerCase();
const rem = Math.max(0, myTravelState.totalTripCost - myTravelState.paidAmount);
if (q.includes('pricing') || q.includes('price') || q.includes('cost')) {
return 'Tioman Island student group rates start from RM 360 (8 pax) and RM 420 (4 pax), with optional room upgrades.';
}
if (q.includes('package') || q.includes('island')) {
return 'Available packages include Tioman Island, Redang Island, Perhentian Island, and Paris Student Exchange.';
}
if (q.includes('balance') || q.includes('payment') || q.includes('remaining')) {
return `Your Tioman Island balance is currently RM ${rem} (RM ${myTravelState.paidAmount} paid out of RM ${myTravelState.totalTripCost}).`;
}
return 'I can help check student package prices, remaining trip balance, or shared expense splits. Try a quick chip below!';
}

function sendAiQuickChip(label) {
state.aiMessages.push({ sender: 'user', text: label });
state.aiMessages.push({ sender: 'ai', text: getAiReply(label) });
renderAiMessages();
}

function handleAiChatSubmit(event) {
event.preventDefault();
const inp = document.getElementById('ai-chat-input');
if (!inp) return;
const text = inp.value.trim();
if (!text) return;
inp.value = '';
state.aiMessages.push({ sender: 'user', text });
state.aiMessages.push({ sender: 'ai', text: getAiReply(text) });
renderAiMessages();
}

function resetPrototypeData() {
myTravelState.paidAmount = 220;
myTravelState.timelineMode = 'pretrip';
applyTimelineSideEffects();
myTravelState.buddies = [
{ id: 'b-laila', name: 'Laila', status: 'Fully paid', remaining: 0, avatar: MY_TRAVEL_AVATARS.Laila },
{ id: 'b-akmal', name: 'Akmal', status: 'Balance: -RM 220', remaining: 220, avatar: MY_TRAVEL_AVATARS.Akmal },
{ id: 'b-maya', name: 'Maya', status: 'Balance: -RM 300', remaining: 300, avatar: MY_TRAVEL_AVATARS.Maya }
];
myTravelState.sharedExpenses = [
{
id: 'exp-1',
name: 'Group Lunch',
category: 'Food & Dining',
date: '28 November 2026',
description: 'Seafood lunch at Tekek beach cafe',
paidBy: 'John',
open: false,
members: [
{ name: 'Laila', paid: 15, total: 30, avatar: MY_TRAVEL_AVATARS.Laila },
{ name: 'Akmal', paid: 30, total: 30, avatar: MY_TRAVEL_AVATARS.Akmal }
]
}
];
renderMyTravelSuite();
showToast('Demo data reset to initial state.');
}

// Initialize My Travel default sub-tab on page load
document.addEventListener('DOMContentLoaded', () => {
renderAiMessages();
const page = document.body.dataset.page || '';
if (page === 'travel-packages') {
renderPackagesView();
renderSpecialProgrammesView();
renderBookingView();
const p = new URLSearchParams(location.search).get('page');
navigateTo(p === 'detail' ? 'package-detail' : p === 'booking' ? 'booking' : 'packages');
// Deep link: scroll to a section anchor (e.g. #special-programmes) after views render
if (location.hash) {
  const target = document.querySelector(location.hash);
  if (target) setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
}
} else if (page === 'budget') {
  document.querySelectorAll('#view-calculator').forEach(el => el.classList.remove('hidden'));
  renderPersonalExpenseSteppers();
  recalculateBudget();
} else if (page === 'my-travel') {
if (requireLogin()) { renderMyTravelSuite(); switchMyTravelTab('upcoming'); }
} else if (page === 'home-member') {
  const params = new URLSearchParams(location.search);
  if (params.get('mode') === 'guest') {
    try { sessionStorage.removeItem('st_user'); } catch (e) {}
    state.loggedIn = false;
  }
  const user = sessionStorage.getItem('st_user');
  if (user) {
    state.loggedIn = true;
    state.userName = user;
  }
  // Same homepage for guests and members; guests get hero CTAs + a notice bar
  renderHomeView();
  renderHomeSpecialProgrammes();
  document.querySelectorAll('#view-home').forEach(el => el.classList.remove('hidden'));
  if (!user) {
    document.getElementById('guest-hero-ctas')?.classList.remove('hidden');
    document.getElementById('guest-notice')?.classList.remove('hidden');
  }
}
setActiveNav(document.body.dataset.nav || '');
applySidebarCollapsedState();
if (window.lucide) lucide.createIcons();
});
