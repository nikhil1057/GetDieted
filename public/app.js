/* ═══════════════════════════════════════════
   GetDieted v2 — app.js
   Mobile-ready API, guest mode, tabbed results
   ═══════════════════════════════════════════ */

// ── Guest Session (localStorage) ──
const GuestStore = {
  _key: 'getdieted_plans',
  getPlans() { return JSON.parse(localStorage.getItem(this._key) || '[]'); },
  savePlan(plan) {
    const plans = this.getPlans();
    plans.unshift({ ...plan, saved_at: new Date().toISOString() });
    if (plans.length > 10) plans.pop();
    localStorage.setItem(this._key, JSON.stringify(plans));
  },
  deletePlan(id) {
    const plans = this.getPlans().filter(p => p.plan_id !== id);
    localStorage.setItem(this._key, JSON.stringify(plans));
  }
};

// ── DOM References ──
const form = document.getElementById('diet-form');
const generateBtn = document.getElementById('generate-btn');
const resultSec = document.getElementById('result-section');
const resultBody = document.getElementById('result-body');
const resultMeta = document.getElementById('result-meta');
const errorBox = document.getElementById('error-box');
const errorMsg = document.getElementById('error-msg');
const copyBtn = document.getElementById('copy-btn');
const printBtn = document.getElementById('print-btn');
const regenBtn = document.getElementById('regenerate-btn');

// ── State ──
let currentPlan = null;
let currentTab = 'plan';

// ── Form submit ──
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  await generateDietPlan();
});

regenBtn.addEventListener('click', () => {
  resultSec.style.display = 'none';
  generateDietPlan();
});

// ── Copy button ──
copyBtn.addEventListener('click', async () => {
  const text = resultBody.innerText;
  try {
    await navigator.clipboard.writeText(text);
    copyBtn.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> Copied!`;
    setTimeout(() => { copyBtn.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> Copy`; }, 2000);
  } catch { alert('Unable to copy.'); }
});

// ── Print button ──
printBtn.addEventListener('click', () => window.print());

// ── Main generator ──
async function generateDietPlan() {
  hideError();

  const weight = document.getElementById('weight').value.trim();
  const height = document.getElementById('height').value.trim();
  const age = document.getElementById('age').value.trim();
  const calories = document.getElementById('calories').value.trim();
  const gender = document.querySelector('input[name="gender"]:checked')?.value || 'Male';
  const diet = document.querySelector('input[name="diet"]:checked')?.value || 'Vegetarian';
  const activity = document.getElementById('activity').value;
  const goal = document.getElementById('goal').value;
  const notes = document.getElementById('notes').value.trim();
  const proteinPowder = document.getElementById('protein-powder').checked;

  // Validate
  const errors = [];
  if (!weight || isNaN(weight)) errors.push({ id: 'weight', msg: 'Enter a valid weight.' });
  if (!height || isNaN(height)) errors.push({ id: 'height', msg: 'Enter a valid height.' });
  if (!age || isNaN(age)) errors.push({ id: 'age', msg: 'Enter a valid age.' });
  if (!calories || isNaN(calories)) errors.push({ id: 'calories', msg: 'Enter daily calories burnt.' });

  document.querySelectorAll('.mf-input, .fb-textarea').forEach(el => el.classList.remove('error'));
  document.querySelectorAll('.field-error-msg').forEach(el => el.remove());

  if (errors.length) {
    errors.forEach(err => {
      const el = document.getElementById(err.id);
      if (el) el.classList.add('error');
    });
    showError(errors[0].msg);
    return;
  }

  // UI: loading state with progress
  generateBtn.classList.add('loading');
  generateBtn.disabled = true;
  resultSec.style.display = 'none';
  showProgress();

  try {
    const response = await fetch('/api/v1/diet', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        weight: +weight, height: +height, age: +age,
        gender, diet, activity, goal, notes,
        proteinPowder, tdee: +calories
      })
    });

    const data = await response.json();
    hideProgress();

    if (data.status !== 'success') {
      throw new Error(data?.message || `Server error ${response.status}`);
    }

    currentPlan = data.data;
    currentTab = 'plan';

    // Render
    const bmi = currentPlan.profile?.bmi || (weight / ((height/100)**2)).toFixed(1);
    const bmiCat = currentPlan.profile?.bmiCategory || '';
    resultMeta.textContent = `${gender} • ${diet} • ${weight} kg • ${height} cm • BMI ${bmi} (${bmiCat})`;
    renderTabs();
    renderCurrentTab();
    resultSec.style.display = 'block';
    resultSec.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // Auto-save to localStorage for guests
    GuestStore.savePlan(currentPlan);

  } catch (err) {
    hideProgress();
    let msg = err.message || 'Unknown error';
    if (msg.includes('Failed to fetch') || msg.includes('NetworkError')) {
      msg = 'Cannot reach the server. Make sure you ran: npm run dev';
    }
    showError(msg);
  } finally {
    generateBtn.classList.remove('loading');
    generateBtn.disabled = false;
  }
}

// ── Progress Indicator ──
let progressInterval;
function showProgress() {
  let el = document.getElementById('progress-bar');
  if (!el) {
    el = document.createElement('div');
    el.id = 'progress-bar';
    el.innerHTML = `<div class="progress-track"><div class="progress-fill"></div></div><p class="progress-text">Crafting your personalized plan...</p>`;
    generateBtn.parentNode.insertBefore(el, generateBtn.nextSibling);
  }
  el.style.display = 'block';
  const fill = el.querySelector('.progress-fill');
  let width = 0;
  const messages = ['Analyzing your profile...', 'Selecting Indian recipes...', 'Balancing macros...', 'Building grocery list...', 'Almost done...'];
  let msgIdx = 0;
  progressInterval = setInterval(() => {
    width = Math.min(width + Math.random() * 8, 90);
    fill.style.width = width + '%';
    if (width > (msgIdx + 1) * 18 && msgIdx < messages.length - 1) {
      msgIdx++;
      el.querySelector('.progress-text').textContent = messages[msgIdx];
    }
  }, 500);
}

function hideProgress() {
  clearInterval(progressInterval);
  const el = document.getElementById('progress-bar');
  if (el) {
    el.querySelector('.progress-fill').style.width = '100%';
    setTimeout(() => { el.style.display = 'none'; }, 300);
  }
}

// ── Tabbed Results ──
function renderTabs() {
  let tabBar = document.getElementById('result-tabs');
  if (!tabBar) {
    tabBar = document.createElement('div');
    tabBar.id = 'result-tabs';
    tabBar.className = 'result-tabs';
    resultBody.parentNode.insertBefore(tabBar, resultBody);
  }
  const tabs = [
    { id: 'plan', label: '📋 Meal Plan', icon: '' },
    { id: 'grocery', label: '🛒 Grocery List', icon: '' },
    { id: 'tips', label: '🌿 Tips & Info', icon: '' },
  ];
  tabBar.innerHTML = tabs.map(t =>
    `<button class="tab-btn ${currentTab === t.id ? 'active' : ''}" data-tab="${t.id}">${t.label}</button>`
  ).join('');
  tabBar.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentTab = btn.dataset.tab;
      tabBar.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderCurrentTab();
    });
  });
}

function renderCurrentTab() {
  if (!currentPlan) return;
  switch (currentTab) {
    case 'plan': resultBody.innerHTML = renderMealPlan(currentPlan); break;
    case 'grocery': resultBody.innerHTML = renderGroceryList(currentPlan); break;
    case 'tips': resultBody.innerHTML = renderTips(currentPlan); break;
  }
}

// ── Render: Meal Plan Tab ──
function renderMealPlan(plan) {
  if (plan.raw_markdown) return markdownToHtml(plan.raw_markdown);

  let html = '';

  // Summary card
  if (plan.summary) {
    const s = plan.summary;
    html += `<div class="macro-cards">
      <div class="macro-card"><span class="macro-val">${s.target_calories}</span><span class="macro-label">Calories</span></div>
      <div class="macro-card"><span class="macro-val">${s.protein_g}g</span><span class="macro-label">Protein</span></div>
      <div class="macro-card"><span class="macro-val">${s.carbs_g}g</span><span class="macro-label">Carbs</span></div>
      <div class="macro-card"><span class="macro-val">${s.fat_g}g</span><span class="macro-label">Fat</span></div>
      <div class="macro-card accent"><span class="macro-val">-${s.weekly_loss_kg} kg</span><span class="macro-label">Per Week</span></div>
    </div>`;
  }

  // Days
  if (plan.days?.length) {
    html += '<div class="days-container">';
    plan.days.forEach(day => {
      html += `<div class="day-card">
        <div class="day-header"><h3>Day ${day.day}</h3><span class="day-cal">${day.total_calories} kcal</span></div>
        <div class="meals-list">`;
      (day.meals || []).forEach(m => {
        html += `<div class="meal-item">
          <div class="meal-time">${m.time || m.type}</div>
          <div class="meal-info"><strong>${m.name}</strong><p>${(m.items || []).join(', ')}</p></div>
          <div class="meal-cal">${m.calories} cal</div>
        </div>`;
      });
      html += '</div></div>';
    });
    html += '</div>';
  }

  return html;
}

// ── Render: Grocery List Tab ──
function renderGroceryList(plan) {
  if (!plan.grocery_list) return '<p class="empty-state">Grocery list not available. Try regenerating.</p>';

  let html = '<div class="grocery-grid">';
  const icons = { vegetables: '🥬', fruits: '🍎', grains: '🌾', proteins: '🥩', dairy: '🥛', spices: '🫙', others: '📦' };

  Object.entries(plan.grocery_list).forEach(([cat, items]) => {
    if (!items?.length) return;
    html += `<div class="grocery-category">
      <h4>${icons[cat] || '📋'} ${cat.charAt(0).toUpperCase() + cat.slice(1)}</h4>
      <ul>${items.map(i => `<li><label><input type="checkbox" class="grocery-check"> ${i}</label></li>`).join('')}</ul>
    </div>`;
  });
  html += '</div>';
  return html;
}

// ── Render: Tips Tab ──
function renderTips(plan) {
  let html = '';
  const sections = [
    { key: 'foods_to_eat', icon: '🥗', title: 'Foods to Eat Freely' },
    { key: 'foods_to_avoid', icon: '🚫', title: 'Foods to Avoid' },
    { key: 'hydration_tips', icon: '💧', title: 'Hydration & Lifestyle' },
    { key: 'ayurvedic_tips', icon: '🌿', title: 'Ayurvedic Tips' },
    { key: 'exercise_recommendations', icon: '🏃', title: 'Exercise Pairing' },
  ];
  sections.forEach(({ key, icon, title }) => {
    if (plan[key]?.length) {
      html += `<div class="tip-section"><h3>${icon} ${title}</h3><ul>${plan[key].map(i => `<li>${i}</li>`).join('')}</ul></div>`;
    }
  });
  if (!html) html = '<p class="empty-state">Tips not available for this plan.</p>';
  html += '<p class="disclaimer">⚠️ This is AI-generated. Consult a registered dietitian for medical conditions.</p>';
  return html;
}

// ── Minimal Markdown → HTML (fallback) ──
function markdownToHtml(md) {
  let html = md
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/^#### (.+)$/gm, '<h4>$1</h4>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/^---+$/gm, '<hr/>');

  // Tables
  html = html.replace(/(\|.+\|\n)+/g, (table) => {
    const lines = table.trim().split('\n');
    if (lines.length < 2) return table;
    const header = lines[0];
    const body = lines.slice(2);
    const parseRow = (row, tag) =>
      '<tr>' + row.split('|').filter((_, i, arr) => i > 0 && i < arr.length - 1)
        .map(cell => `<${tag}>${cell.trim()}</${tag}>`).join('') + '</tr>';
    return `<table><thead>${parseRow(header, 'th')}</thead><tbody>${body.map(r => parseRow(r, 'td')).join('')}</tbody></table>`;
  });

  // Lists
  html = html.replace(/(^[*\-] .+\n?)+/gm, (block) => {
    const items = block.trim().split('\n').map(l => `<li>${l.replace(/^[*\-] /, '')}</li>`).join('');
    return `<ul>${items}</ul>`;
  });
  html = html.replace(/(^\d+\. .+\n?)+/gm, (block) => {
    const items = block.trim().split('\n').map(l => `<li>${l.replace(/^\d+\. /, '')}</li>`).join('');
    return `<ol>${items}</ol>`;
  });

  html = html.split('\n').map(line => {
    if (!line.trim()) return '';
    if (/^<(h[1-6]|ul|ol|li|table|thead|tbody|tr|th|td|hr|blockquote|p)/.test(line)) return line;
    return `<p>${line}</p>`;
  }).join('\n');

  return html;
}

// ── Error helpers ──
function showError(msg) {
  errorMsg.textContent = msg;
  errorBox.style.display = 'flex';
  errorBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
function hideError() { errorBox.style.display = 'none'; }
