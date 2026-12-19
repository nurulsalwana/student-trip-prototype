// Move write buttons to top of each panel + functional like (turns red).
const fs = require('fs');
let s = fs.readFileSync('community-review.html', 'utf8');
const nl = s.includes('\r\n') ? '\r\n' : '\n';
const L = (a) => a.join(nl);

// ---------- 1. Stories panel: button to top ----------
const oldStoriesPanel = L([
  "      <!-- STORIES & BLOGS -->",
  "      <div id=\"cr-panel-stories\" class=\"space-y-4\">",
  "        <div id=\"stories-list\" class=\"grid grid-cols-1 md:grid-cols-2 gap-4\"></div>",
  "        <button type=\"button\" onclick=\"guardThen(openShareStoryModal)\" class=\"w-full py-3 rounded-2xl border-2 border-dashed border-mint-300 hover:bg-mint-50 text-sm font-bold text-mint-800 transition\">+ Share your own story</button>",
  "      </div>"
]);
const newStoriesPanel = L([
  "      <!-- STORIES & BLOGS -->",
  "      <div id=\"cr-panel-stories\" class=\"space-y-4\">",
  "        <button type=\"button\" onclick=\"guardThen(openShareStoryModal)\" class=\"w-full py-3 rounded-2xl border-2 border-dashed border-mint-300 hover:bg-mint-50 text-sm font-bold text-mint-800 transition\">+ Share your own story</button>",
  "        <div id=\"stories-list\" class=\"grid grid-cols-1 md:grid-cols-2 gap-4\"></div>",
  "      </div>"
]);
if (!s.includes(oldStoriesPanel)) { console.log('stories panel NOT FOUND'); process.exit(1); }
s = s.replace(oldStoriesPanel, newStoriesPanel);

// ---------- 2. Reviews panel: button to top ----------
const oldReviewsPanel = L([
  "      <div id=\"cr-panel-reviews\" class=\"hidden space-y-4\">",
  "        <div id=\"reviews-list\" class=\"space-y-4\"></div>",
  "        <button type=\"button\" onclick=\"guardThen(openWriteReviewModal)\" class=\"w-full py-3 rounded-2xl border-2 border-dashed border-mint-300 hover:bg-mint-50 text-sm font-bold text-mint-800 transition\">+ Write a review</button>",
  "        <p class=\"text-[11px] text-slate-400 text-center\">Only students who have completed a travel booking can leave a review.</p>",
  "      </div>"
]);
const newReviewsPanel = L([
  "      <div id=\"cr-panel-reviews\" class=\"hidden space-y-4\">",
  "        <button type=\"button\" onclick=\"guardThen(openWriteReviewModal)\" class=\"w-full py-3 rounded-2xl border-2 border-dashed border-mint-300 hover:bg-mint-50 text-sm font-bold text-mint-800 transition\">+ Write a review</button>",
  "        <div id=\"reviews-list\" class=\"space-y-4\"></div>",
  "        <p class=\"text-[11px] text-slate-400 text-center\">Only students who have completed a travel booking can leave a review.</p>",
  "      </div>"
]);
if (!s.includes(oldReviewsPanel)) { console.log('reviews panel NOT FOUND'); process.exit(1); }
s = s.replace(oldReviewsPanel, newReviewsPanel);

// ---------- 3. Advice panel: button to top ----------
const oldAdvicePanel = L([
  "      <div id=\"cr-panel-advice\" class=\"hidden space-y-4\">",
  "        <div id=\"advice-list\" class=\"space-y-4\"></div>",
  "        <button type=\"button\" onclick=\"guardThen(openWriteAdviceModal)\" class=\"w-full py-3 rounded-2xl border-2 border-dashed border-mint-300 hover:bg-mint-50 text-sm font-bold text-mint-800 transition\">+ Write advice</button>",
  "      </div>"
]);
const newAdvicePanel = L([
  "      <div id=\"cr-panel-advice\" class=\"hidden space-y-4\">",
  "        <button type=\"button\" onclick=\"guardThen(openWriteAdviceModal)\" class=\"w-full py-3 rounded-2xl border-2 border-dashed border-mint-300 hover:bg-mint-50 text-sm font-bold text-mint-800 transition\">+ Write advice</button>",
  "        <div id=\"advice-list\" class=\"space-y-4\"></div>",
  "      </div>"
]);
if (!s.includes(oldAdvicePanel)) { console.log('advice panel NOT FOUND'); process.exit(1); }
s = s.replace(oldAdvicePanel, newAdvicePanel);

// ---------- 4. Functional like button: turns red, increments count, no demo toast ----------
const oldLike = L([
  "            <button type=\"button\" onclick=\"showToast('Liked! (demo)')\" class=\"inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-mint-700 transition\"><i data-lucide=\"heart\" class=\"w-3.5 h-3.5\"></i>${s.likes}</button>"
]);
const newLike = L([
  "            <button type=\"button\" onclick=\"toggleStoryLike(${i}, this)\" class=\"inline-flex items-center gap-1.5 text-xs font-bold transition ${s.liked ? 'text-red-500' : 'text-slate-500 hover:text-red-400'}\"><i data-lucide=\"heart\" class=\"w-3.5 h-3.5 ${s.liked ? 'fill-red-500' : ''}\"></i>${s.likes}</button>"
]);
if (!s.includes(oldLike)) { console.log('LIKE NOT FOUND'); process.exit(1); }
s = s.replace(oldLike, newLike);

// add toggleStoryLike function
const anchor = "    function requireLoginThen(fn) {";
if (!s.includes(anchor)) { console.log('like anchor NOT FOUND'); process.exit(1); }
const likeFn = L([
  "    function toggleStoryLike(i, btn) {",
  "      const st = STORIES[i];",
  "      if (!st) return;",
  "      if (st.liked) { st.liked = false; st.likes--; }",
  "      else { st.liked = true; st.likes++; }",
  "      // update just the button styling and count without re-rendering the list",
  "      btn.className = `inline-flex items-center gap-1.5 text-xs font-bold transition ${st.liked ? 'text-red-500' : 'text-slate-500 hover:text-red-400'}`;",
  "      const icon = btn.querySelector('svg');",
  "      if (icon) icon.classList.toggle('fill-red-500', st.liked);",
  "      btn.innerHTML = `<i data-lucide=\"heart\" class=\"w-3.5 h-3.5 ${st.liked ? 'fill-red-500' : ''}\"></i>${st.likes}`;",
  "      if (window.lucide) lucide.createIcons();",
  "    }",
  "",
]);
s = s.replace(anchor, likeFn + anchor);

fs.writeFileSync('community-review.html', s);
console.log('buttons moved + like functional');
