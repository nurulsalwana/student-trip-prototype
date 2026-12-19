// Move write buttons to top + functional like (turns red, increments).
// Run once: node _fix_community2.js
const fs = require('fs');
let s = fs.readFileSync('community-review.html', 'utf8');

// ---------- 1. Stories panel: button to top ----------
const oldSP = `      <div id="cr-panel-stories" class="space-y-4">
        <div id="stories-list" class="grid grid-cols-1 md:grid-cols-2 gap-4"></div>
        <button type="button" onclick="guardThen(openShareStoryModal)" class="w-full py-3 rounded-2xl border-2 border-dashed border-mint-300 hover:bg-mint-50 text-sm font-bold text-mint-800 transition">+ Share your own story</button>
      </div>`;
const newSP = `      <div id="cr-panel-stories" class="space-y-4">
        <button type="button" onclick="guardThen(openShareStoryModal)" class="w-full py-3 rounded-2xl border-2 border-dashed border-mint-300 hover:bg-mint-50 text-sm font-bold text-mint-800 transition">+ Share your own story</button>
        <div id="stories-list" class="grid grid-cols-1 md:grid-cols-2 gap-4"></div>
      </div>`;
if (s.includes(oldSP)) { s = s.replace(oldSP, newSP); console.log('stories panel reordered'); }
else console.log('stories panel already reordered');

// ---------- 2. Reviews panel ----------
const oldRP = `      <div id="cr-panel-reviews" class="hidden space-y-4">
        <div id="reviews-list" class="space-y-4"></div>
        <button type="button" onclick="guardThen(openWriteReviewModal)" class="w-full py-3 rounded-2xl border-2 border-dashed border-mint-300 hover:bg-mint-50 text-sm font-bold text-mint-800 transition">+ Write a review</button>
        <p class="text-[11px] text-slate-400 text-center">Only students who have completed a travel booking can leave a review.</p>
      </div>`;
const newRP = `      <div id="cr-panel-reviews" class="hidden space-y-4">
        <button type="button" onclick="guardThen(openWriteReviewModal)" class="w-full py-3 rounded-2xl border-2 border-dashed border-mint-300 hover:bg-mint-50 text-sm font-bold text-mint-800 transition">+ Write a review</button>
        <div id="reviews-list" class="space-y-4"></div>
        <p class="text-[11px] text-slate-400 text-center">Only students who have completed a travel booking can leave a review.</p>
      </div>`;
if (s.includes(oldRP)) { s = s.replace(oldRP, newRP); console.log('reviews panel reordered'); }
else console.log('reviews panel already reordered');

// ---------- 3. Advice panel ----------
const oldAP = `      <div id="cr-panel-advice" class="hidden space-y-4">
        <div id="advice-list" class="space-y-4"></div>
        <button type="button" onclick="guardThen(openWriteAdviceModal)" class="w-full py-3 rounded-2xl border-2 border-dashed border-mint-300 hover:bg-mint-50 text-sm font-bold text-mint-800 transition">+ Write advice</button>
      </div>`;
const newAP = `      <div id="cr-panel-advice" class="hidden space-y-4">
        <button type="button" onclick="guardThen(openWriteAdviceModal)" class="w-full py-3 rounded-2xl border-2 border-dashed border-mint-300 hover:bg-mint-50 text-sm font-bold text-mint-800 transition">+ Write advice</button>
        <div id="advice-list" class="space-y-4"></div>
      </div>`;
if (s.includes(oldAP)) { s = s.replace(oldAP, newAP); console.log('advice panel reordered'); }
else console.log('advice panel already reordered');

// ---------- 4. Like button: functional, turns red ----------
const oldLike = `<button type="button" onclick="showToast('Liked! (demo)')" class="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-mint-700 transition"><i data-lucide="heart" class="w-3.5 h-3.5"></i>${s.likes}</button>`;
const newLike = `<button type="button" onclick="toggleStoryLike(${i}, this)" class="inline-flex items-center gap-1.5 text-xs font-bold transition ${s.liked ? 'text-red-500' : 'text-slate-500 hover:text-red-400'}"><i data-lucide="heart" class="w-3.5 h-3.5 ${s.liked ? 'fill-red-500' : ''}"></i>${s.likes}</button>`;
if (s.includes(oldLike)) { s = s.replace(oldLike, newLike); console.log('like button updated'); }
else console.log('like button pattern NOT FOUND');

// ---------- 5. toggleStoryLike function ----------
const anchor = `    function guardThen(fn) {`;
const likeFn = `    function toggleStoryLike(i, btn) {
      const st = STORIES[i];
      if (!st) return;
      if (st.liked) { st.liked = false; st.likes--; }
      else { st.liked = true; st.likes++; }
      btn.className = \`inline-flex items-center gap-1.5 text-xs font-bold transition \${st.liked ? 'text-red-500' : 'text-slate-500 hover:text-red-400'}\`;
      btn.innerHTML = \`<i data-lucide="heart" class="w-3.5 h-3.5 \${st.liked ? 'fill-red-500' : ''}"></i>\${st.likes}\`;
      if (window.lucide) lucide.createIcons();
    }

`;
if (s.includes(anchor) && !s.includes('function toggleStoryLike')) {
  s = s.replace(anchor, likeFn + anchor);
  console.log('toggleStoryLike added');
} else console.log('toggleStoryLike already present or anchor missing');

fs.writeFileSync('community-review.html', s);
console.log('done');
