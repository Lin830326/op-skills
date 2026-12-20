/**
 * OP Skills — Full-Viewport Editorial Half-Face Comparison Engine
 * 支援 3 品牌滿版切換、Before / Half-Face / After 模式、自動平滑掃描、
 * EN / 繁中 / 简中 三語即時切換與 localStorage 持久化。
 */

import { DOCK_UI, getBrandPages } from './data/pages.js';

const STORAGE_KEY = 'op_skills_editorial_v3';

const state = {
  lang: 'en',
  pageId: 'kiri-tea',
  pos: 48,
  mode: 'split', // 'before' | 'split' | 'after'
  playing: false
};

const stageEl = document.getElementById('stage-viewport');
const beforeLayerEl = document.getElementById('layer-before');
const afterLayerEl = document.getElementById('layer-after');
const splitRangeEl = document.getElementById('split-range');
const markBeforeEl = document.getElementById('mark-before');
const markAfterEl = document.getElementById('mark-after');

const brandGroupEl = document.getElementById('brand-tabs');
const modeBtns = Array.from(document.querySelectorAll('[data-mode]'));
const langBtns = Array.from(document.querySelectorAll('[data-lang]'));
const playBtn = document.getElementById('play-wipe-btn');
const inspectBtn = document.getElementById('inspect-btn');

const modalEl = document.getElementById('prompt-modal');
const modalTitleEl = document.getElementById('modal-title');
const modalPromptLabelEl = document.getElementById('modal-prompt-label');
const modalPromptTextEl = document.getElementById('modal-prompt-text');
const modalDirLabelEl = document.getElementById('modal-dir-label');
const modalDirListEl = document.getElementById('modal-dir-list');
const modalCreditEl = document.getElementById('modal-credit');
const modalCloseBtn = document.getElementById('modal-close-btn');

let animOrigin = performance.now();
let lastFocus = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (['en', 'zh-TW', 'zh-CN'].includes(saved.lang)) state.lang = saved.lang;
    if (
      ['kiri-tea', 'kanso-arch', 'monolith-optics', 'aegis-legal', 'verdant-esg', 'meridien-fin'].includes(
        saved.pageId
      )
    ) {
      state.pageId = saved.pageId;
    }
    if (['before', 'split', 'after'].includes(saved.mode)) state.mode = saved.mode;
    if (typeof saved.pos === 'number') state.pos = saved.pos;
  } catch {
    // 忽略無效快取
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      lang: state.lang,
      pageId: state.pageId,
      mode: state.mode,
      pos: state.pos
    }));
  } catch {
    // 私密模式忽略
  }
}

function setPos(pct) {
  const clamped = Math.max(0, Math.min(100, pct));
  state.pos = clamped;
  stageEl.style.setProperty('--pos', `${clamped}%`);
  splitRangeEl.value = String(Math.round(clamped));
  markBeforeEl.style.opacity = clamped < 12 ? '0' : '1';
  markAfterEl.style.opacity = clamped > 88 ? '0' : '1';
}

function currentBrand() {
  const pages = getBrandPages(state.lang);
  return pages.find((p) => p.id === state.pageId) || pages[0];
}

function renderAll() {
  const ui = DOCK_UI[state.lang] || DOCK_UI.en;
  const pages = getBrandPages(state.lang);
  const brand = currentBrand();

  document.documentElement.lang = state.lang;
  document.title = ui.pageTitle;

  markBeforeEl.textContent = ui.beforePill;
  markAfterEl.textContent = `${ui.afterPrefix} ${brand.skillCombo}`;

  beforeLayerEl.innerHTML = brand.beforeHTML;
  afterLayerEl.innerHTML = brand.afterHTML;

  // 品牌切換按鈕
  brandGroupEl.innerHTML = '';
  for (const p of pages) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'dock-btn';
    btn.dataset.brand = p.id;
    btn.setAttribute('aria-pressed', String(p.id === brand.id));
    btn.textContent = p.shortLabel;
    btn.addEventListener('click', () => {
      state.pageId = p.id;
      saveState();
      renderAll();
    });
    brandGroupEl.appendChild(btn);
  }

  // 模式、語系與檢視文字
  document.querySelector('[data-mode="before"]').textContent = ui.modeBefore;
  document.querySelector('[data-mode="split"]').textContent = ui.modeSplit;
  document.querySelector('[data-mode="after"]').textContent = ui.modeAfter;
  modeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === state.mode)));

  langBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === state.lang)));
  playBtn.textContent = state.playing ? ui.wipePause : ui.wipePlay;
  playBtn.setAttribute('aria-pressed', String(state.playing));
  inspectBtn.textContent = ui.inspect;

  // 更新 Modal 文案
  modalCloseBtn.textContent = ui.modalClose;
  modalTitleEl.textContent = ui.modalTitle;
  modalPromptLabelEl.textContent = ui.modalPromptLabel;
  modalPromptTextEl.textContent = brand.prompt;
  modalDirLabelEl.textContent = ui.modalDirectionLabel;
  modalDirListEl.innerHTML = brand.direction.map((line) => `<li>${line}</li>`).join('');
  modalCreditEl.textContent = ui.modalCredit;

  setPos(state.pos);
}

function tick(now) {
  if (state.playing) {
    const t = (now - animOrigin) / 1000;
    const wave = 50 + 44 * Math.sin(t * 0.95);
    setPos(wave);
  }
  requestAnimationFrame(tick);
}

// 綁定互動事件
splitRangeEl.addEventListener('input', (e) => {
  state.playing = false;
  const val = Number(e.target.value);
  state.mode = val >= 95 ? 'before' : val <= 5 ? 'after' : 'split';
  setPos(val);
  saveState();
  modeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === state.mode)));
  const ui = DOCK_UI[state.lang] || DOCK_UI.en;
  playBtn.textContent = ui.wipePlay;
  playBtn.setAttribute('aria-pressed', 'false');
});

modeBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    state.playing = false;
    state.mode = btn.dataset.mode;
    const targetPos = state.mode === 'before' ? 100 : state.mode === 'after' ? 0 : 48;
    setPos(targetPos);
    saveState();
    renderAll();
  });
});

playBtn.addEventListener('click', () => {
  state.playing = !state.playing;
  if (state.playing) {
    state.mode = 'split';
    animOrigin = performance.now();
  }
  renderAll();
});

langBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    state.lang = btn.dataset.lang;
    saveState();
    renderAll();
  });
});

inspectBtn.addEventListener('click', () => {
  lastFocus = document.activeElement;
  renderAll();
  modalEl.hidden = false;
  modalCloseBtn.focus();
});

function closeModal() {
  modalEl.hidden = true;
  if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
}

modalCloseBtn.addEventListener('click', closeModal);
modalEl.addEventListener('click', (e) => {
  if (e.target === modalEl) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modalEl.hidden) closeModal();
});

// 初始化
loadState();
renderAll();
requestAnimationFrame(tick);
