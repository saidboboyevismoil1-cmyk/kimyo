import './style.css';
import { substances, typeLabels, stateLabels } from './data/substances.js';
import { reactions, presetExperiments, combineSubstances } from './logic/reactionEngine.js';

/* ================================================================
   DOM REFERENCES
   ================================================================ */
const substanceList     = document.getElementById('substanceList');
const searchInput       = document.getElementById('searchInput');
const clearSearchBtn    = document.getElementById('clearSearch');
const tabGroup          = document.getElementById('tabGroup');
const dropZone          = document.getElementById('dropZone');
const presetsGrid       = document.getElementById('presetsGrid');
const reactionLog       = document.getElementById('reactionLog');
const reactionResult    = document.getElementById('reactionResult');
const resultCategory    = document.getElementById('resultCategory');
const resultEquation    = document.getElementById('resultEquation');
const resultMessage     = document.getElementById('resultMessage');
const resultTemp        = document.getElementById('resultTemp');
const resultProducts    = document.getElementById('resultProducts');
const resultClose       = document.getElementById('resultClose');
const chipsArea         = document.getElementById('chipsArea');
const reactBtn          = document.getElementById('reactBtn');
const clearBtn          = document.getElementById('clearBtn');
const infoBtn           = document.getElementById('infoBtn');
const reactionCountNum  = document.getElementById('reactionCountNum');
const modalOverlay      = document.getElementById('modalOverlay');
const modalContent      = document.getElementById('modalContent');
const modalClose        = document.getElementById('modalClose');
const beakerGlow        = document.getElementById('beakerGlow');
const beakerWrapper     = document.getElementById('beakerWrapper');
const liquidContainer   = document.getElementById('liquidContainer');
const foamLayer         = document.getElementById('foamLayer');
const bubblesGroup      = document.getElementById('bubblesGroup');
const particlesGroup    = document.getElementById('particlesGroup');
const labArea           = document.getElementById('labArea');
const flaskStats        = document.getElementById('flaskStats');
const fireContainer     = document.getElementById('fireContainer');
const mercury           = document.getElementById('mercury');
const tempDisplay       = document.getElementById('tempDisplay');

/* ================================================================
   STATE
   ================================================================ */
let currentFilter   = 'all';
let inFlask         = [];          // array of substance IDs
let isReacting      = false;
let totalReactions  = 0;
let bubblesInterval = null;
let fireInterval    = null;
let currentTemp     = 25;

/* ================================================================
   INIT
   ================================================================ */
function init() {
  renderSubstances();
  renderPresets();
  setupTabs();
  setupSearch();
  setupDragDrop();
  setupButtons();
  setupModal();
  setup3DRotation();
}

function setup3DRotation() {
  labArea.addEventListener('mousemove', e => {
    if (isReacting) return;
    const { width, height, left, top } = labArea.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    
    // Immersive perspective shift
    const rotateY = ((x / width) - 0.5) * 80; 
    const rotateX = ((y / height) - 0.5) * -50;
    
    // Liquid tilt (inverse of beaker rotation for inertia)
    const tiltX = ((y / height) - 0.5) * 15;
    const tiltY = ((x / width) - 0.5) * -15;
    
    // Move the beaker slightly in X/Y for parallax effect
    const moveX = ((x / width) - 0.5) * 30;
    const moveY = ((y / height) - 0.5) * 20;
    
    beakerWrapper.style.transform = `
      translate3d(${moveX}px, ${moveY}px, 10px)
      rotateX(${rotateX}deg) 
      rotateY(${rotateY}deg)
    `;
    
    // Apply tilt to liquid container
    liquidContainer.style.setProperty('--tilt-x', `${tiltX}deg`);
    liquidContainer.style.setProperty('--tilt-y', `${tiltY}deg`);
  });
  
  labArea.addEventListener('mouseleave', () => {
    if (isReacting) return;
    beakerWrapper.style.transform = `translate3d(0,0,0) rotateX(0deg) rotateY(0deg)`;
    liquidContainer.style.setProperty('--tilt-x', `0deg`);
    liquidContainer.style.setProperty('--tilt-y', `0deg`);
  });
}

function updateLiquid(heightPercent, color) {
  liquidContainer.style.height = heightPercent + '%';
  document.body.style.setProperty('--liquid-color', color);
}

/* ================================================================
   FIRE PARTICLE SYSTEM
   =============================================================== */
function startFire() {
  if (fireInterval) return;
  fireInterval = setInterval(() => {
    createFireParticle();
  }, 30);
}

function stopFire() {
  if (fireInterval) {
    clearInterval(fireInterval);
    fireInterval = null;
  }
}

function createFireParticle() {
  const p = document.createElement('div');
  p.className = 'fire-particle';
  const duration = Math.random() * 0.6 + 0.3;
  const swing = (Math.random() - 0.5) * 100;
  p.style.setProperty('--duration', `${duration}s`);
  p.style.setProperty('--swing', `${swing}px`);
  p.style.left = `calc(50% + ${(Math.random() - 0.5) * 60}px)`;
  fireContainer.appendChild(p);
  setTimeout(() => p.remove(), duration * 1000);
}

function createFoamEffect() {
  const foamInterval = setInterval(() => {
    const p = document.createElement('div');
    p.className = 'foam-particle';
    const duration = Math.random() * 1.5 + 1;
    const tx = (Math.random() - 0.5) * 150;
    const ty = -(Math.random() * 200 + 100);
    p.style.setProperty('--duration', `${duration}s`);
    p.style.setProperty('--tx', `${tx}px`);
    p.style.setProperty('--ty', `${ty}px`);
    fireContainer.appendChild(p);
    setTimeout(() => p.remove(), duration * 1000);
  }, 40);
  setTimeout(() => clearInterval(foamInterval), 4000);
}


/* ================================================================
   THERMOMETER LOGIC
   =============================================================== */
function updateThermometer(temp) {
  currentTemp = temp;
  tempDisplay.textContent = `${Math.round(temp)}°C`;
  const height = Math.min(100, Math.max(5, (temp / 500) * 100));
  mercury.style.height = `${height}%`;
}

/* ================================================================
   RENDER HANDLERS
   ================================================================ */
function renderSubstances() {
  const query  = searchInput.value.toLowerCase().trim();
  const type   = currentFilter;
  const filtered = substances.filter(s => {
    const matchSearch = !query || s.name.toLowerCase().includes(query) || s.formula.toLowerCase().includes(query);
    const matchType = type === 'all' || s.type === type;
    return matchSearch && matchType;
  });
  substanceList.innerHTML = '';
  if (!filtered.length) {
    substanceList.innerHTML = `<div class="no-results"><span>🔍</span>Natija topilmadi</div>`;
    return;
  }
  filtered.forEach(sub => substanceList.appendChild(makeSubstanceCard(sub)));
}

function makeSubstanceCard(sub) {
  const card = document.createElement('div');
  card.className = 'substance-card' + (inFlask.includes(sub.id) ? ' in-flask' : '');
  card.dataset.id = sub.id;
  card.draggable = true;
  const typeLabel = typeLabels[sub.type] || sub.type;
  const iconBg = sub.color.startsWith('rgba') ? 'rgba(255,255,255,0.06)' : `${sub.color}22`;
  card.innerHTML = `
    <div class="sub-icon" style="background:${iconBg}">${sub.emoji || '🧪'}</div>
    <div class="sub-text">
      <div class="sub-name">${sub.name}</div>
      <div class="sub-meta">
        <span class="sub-formula">${sub.formula}</span>
        <span class="sub-type-badge type-${sub.type}">${typeLabel}</span>
      </div>
    </div>
    <div class="card-indicator"></div>
  `;
  card.addEventListener('click', () => inFlask.includes(sub.id) ? removeFromFlask(sub.id) : addToFlask(sub.id));
  card.addEventListener('dragstart', e => { e.dataTransfer.setData('text/plain', sub.id); card.classList.add('dragging'); });
  card.addEventListener('dragend', () => card.classList.remove('dragging'));
  return card;
}

function addToFlask(id) {
  if (inFlask.includes(id) || isReacting) return;
  inFlask.push(id);
  refreshFlaskUI();
  hideResult();
}

function removeFromFlask(id) {
  if (isReacting) return;
  inFlask = inFlask.filter(x => x !== id);
  refreshFlaskUI();
  hideResult();
}

function clearFlask() {
  if (isReacting) return;
  inFlask = [];
  refreshFlaskUI();
  hideResult();
  resetBeaker();
}

function refreshFlaskUI() {
  renderSubstances();
  renderChips();
  updateFlaskStats();
  reactBtn.disabled = inFlask.length < 2;
  const filled = inFlask.length;
  if (filled === 0) {
    updateLiquid(0, 'rgba(147,197,253,0.2)');
    beakerGlow.style.background = '';
  } else {
    const h = Math.min(90, filled * 20);
    const col = getMixedColor();
    updateLiquid(h, col);
    beakerGlow.style.background = `radial-gradient(circle, ${col} 0%, transparent 70%)`;
  }
}

function updateFlaskStats() {
  if (inFlask.length === 0) {
    flaskStats.innerHTML = '<p class="log-empty">Kolba bo\'sh</p>';
    return;
  }
  const subs = inFlask.map(id => getSub(id)).filter(Boolean);
  const totalMM = subs.reduce((s, sub) => s + (sub.molarMass || 0), 0);
  flaskStats.innerHTML = `
    <div class="flask-stat-row"><span>Moddalar</span><span>${subs.length} ta</span></div>
    <div class="flask-stat-row"><span>Massa</span><span>${totalMM.toFixed(1)}</span></div>
  `;
}

function renderChips() {
  chipsArea.innerHTML = '';
  inFlask.forEach(id => {
    const sub = getSub(id);
    const chip = document.createElement('div');
    chip.className = 'chip';
    chip.innerHTML = `<div class="chip-dot" style="background:${sub.color}"></div>${sub.name}<span class="chip-remove">✕</span>`;
    chip.addEventListener('click', () => removeFromFlask(id));
    chipsArea.appendChild(chip);
  });
}

function resetBeaker() {
  stopBubbles();
  stopFire();
  updateLiquid(0, 'rgba(147,197,253,0.2)');
  bubblesGroup.innerHTML = '';
  particlesGroup.innerHTML = '';
  foamLayer.style.display = 'none';
  updateThermometer(25);
  beakerGlow.style.background = '';
}

function getMixedColor() {
  const colors = inFlask.map(id => getSub(id)?.color).filter(c => c && !c.startsWith('rgba'));
  return colors.length ? colors[0] + 'aa' : 'rgba(147,197,253,0.35)';
}

/* ================================================================
   REACTION LOGIC
   ================================================================ */
function performReaction() {
  if (inFlask.length < 2 || isReacting) return;
  isReacting = true;
  reactBtn.disabled = true;
  clearBtn.disabled = true;
  beakerWrapper.style.transform = 'scale(1.1) rotate(5deg)';
  const result = combineSubstances(inFlask);
  setTimeout(() => {
    beakerWrapper.style.transform = '';
    applyVisualEffect(result);
    showResult(result);
    logReaction(result);
    if (result.temperature) updateThermometer(parseInt(result.temperature));
    reactionCountNum.textContent = ++totalReactions;
    isReacting = false;
    clearBtn.disabled = false;
  }, 1000);
}

function applyVisualEffect(result) {
  stopBubbles();
  stopFire();
  if (result.colorResult) updateLiquid(inFlask.length * 20, result.colorResult);
  
  if (result.visual === 'bubbling') startBubbles(result.colorResult);
  
  if (result.visual === 'fire') {
    startFire();
    setTimeout(stopFire, 5000);
  }
  
  if (result.visual === 'explosion') {
    startFire();
    labArea.classList.add('flash-effect');
    setTimeout(() => labArea.classList.remove('flash-effect'), 500);
    setTimeout(stopFire, 2000);
  }
  
  if (result.visual === 'foam') {
    createFoamEffect();
  }
}


function startBubbles(color) {
  bubblesInterval = setInterval(() => {
    const b = document.createElement('div');
    b.className = 'bubble';
    b.style.left = Math.random() * 100 + '%';
    b.style.width = b.style.height = Math.random() * 10 + 5 + 'px';
    b.style.background = color;
    b.style.position = 'absolute';
    b.style.bottom = '0';
    b.style.borderRadius = '50%';
    b.style.opacity = '0.6';
    b.style.transition = 'all 1.5s ease-out';
    b.style.transform = "translateZ(10px)";
    bubblesGroup.appendChild(b);
    setTimeout(() => { b.style.bottom = '100%'; b.style.opacity = '0'; }, 50);
    setTimeout(() => b.remove(), 1600);
  }, 150);
}

function stopBubbles() { clearInterval(bubblesInterval); }

function showResult(result) {
  resultCategory.textContent = result.category;
  resultEquation.textContent = result.equation;
  resultMessage.textContent = result.message;
  reactionResult.classList.add('show');
}

function hideResult() { reactionResult.classList.remove('show'); }

function logReaction(result) {
  const entry = document.createElement('div');
  entry.className = 'log-entry';
  entry.innerHTML = `<strong>${inFlask.join('+')}</strong><br>${result.category}`;
  reactionLog.insertBefore(entry, reactionLog.firstChild);
}

function renderPresets() {
  presetsGrid.innerHTML = '';
  presetExperiments.forEach(p => {
    const card = document.createElement('div');
    card.className = 'preset-card';
    card.innerHTML = `${p.emoji} ${p.name}`;
    card.addEventListener('click', () => { clearFlask(); p.substances.forEach(addToFlask); setTimeout(performReaction, 500); });
    presetsGrid.appendChild(card);
  });
}

function setupTabs() {
  tabGroup.addEventListener('click', e => {
    const tab = e.target.closest('.tab');
    if (!tab) return;
    tabGroup.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentFilter = tab.dataset.type;
    renderSubstances();
  });
}

function setupSearch() {
  searchInput.addEventListener('input', () => {
    clearSearchBtn.style.display = searchInput.value ? 'block' : 'none';
    renderSubstances();
  });
}

function setupDragDrop() {
  dropZone.addEventListener('dragover', e => { e.preventDefault(); dropZone.classList.add('dragover'); });
  dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
  dropZone.addEventListener('drop', e => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    const id = e.dataTransfer.getData('text/plain');
    if (id) addToFlask(id);
  });
}

function setupButtons() {
  reactBtn.addEventListener('click', performReaction);
  clearBtn.addEventListener('click', clearFlask);
  resultClose.addEventListener('click', hideResult);
}

function setupModal() {
  modalClose.addEventListener('click', () => modalOverlay.style.display = 'none');
}

function getSub(id) { return substances.find(s => s.id === id); }

init();
