import { state } from '../state.js';

export function renderGarage() {
  return `
  <!-- Background clan banner -->
  <div class="clan-bg-banner">
    <span class="clan-bg-text">RED BULL<br>SYNDICATE</span>
  </div>
  <!-- Rank progress bar -->
  <div class="rank-progress-bar">
    <div class="glass-panel rank-bar-inner">
      <div class="flex-between mb-sm">
        <span class="label-caps tiny-text cyan-text animate-pulse">RANK PROGRESS: 98%</span>
        <span class="label-caps tiny-text primary-text">NEXT: GRID MASTER</span>
      </div>
      <div class="progress-track"><div class="progress-fill gradient-fill" style="width:98%;box-shadow:0 0 10px #00eefc"></div></div>
    </div>
  </div>

  <main class="px-mobile" style="padding-top:5.5rem">
    <!-- Car Showcase -->
    <section class="car-showcase">
      <div class="hud-tl glass-panel">
        <p class="label-caps tiny-text cyan-text">AERODYNAMICS</p>
        <p class="data-mono" style="font-size:24px;color:#fff">98.2%</p>
      </div>
      <div class="hud-bl glass-panel">
        <p class="label-caps tiny-text primary-text">DOWNFORCE</p>
        <p class="data-mono" style="font-size:24px;color:#fff">12.4kN</p>
      </div>
      <div class="car-glow-platform"></div>
      <div class="car-glow-platform small"></div>
      <div class="car-rotating">
        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3rXnrfvzfB1UiKAM9Wz6sp7fH2EHft387OnAhdNEO2Z6QWcEZKnS9rozuOM20KkbDSLrkFtN1LhKrIJb0PV2SBPTBIYTI0342IAGG3mwscHoJ4HsQ3VlxlVd3RwyITF-w-qWTAm9Za5BblfirpNyZQy7jVeZ_CaQkcgYy4lH0tt_-b4kGcJ4YuPG8IWSbVhuQNi-FlxfJpz4qZP7BCHoBz4wyQ5FtUeQB2ltXIAey76z56QKamTPsPsUR8lTXweL2BEhaW7VXSow" alt="F1 Car" class="car-img neon-underglow">
      </div>
      <div class="car-caption">
        <h1 class="display-lg-mobile white-text italic">AMR-24 CUSTOM</h1>
        <div class="flex-center gap-sm"><span class="pulse-dot cyan animate-ping"></span><p class="label-caps cyan-text tracking-widest">ELITE SPEC ACTIVE</p></div>
      </div>
    </section>

    <!-- Chassis Config -->
    <section class="glass-panel p-md rounded-2xl mb-md">
      <div class="flex-center gap-sm mb-md">
        <span class="material-symbols-outlined primary-text" style="font-size:16px">tune</span>
        <h2 class="label-caps white-text">CHASSIS CONFIGURATION</h2>
      </div>
      <div class="space-y-md">
        ${[
          {name:'SUSPENSION STIFFNESS',val:74,color:'#ffb4aa'},
          {name:'BRAKE BIAS',val:52,color:'#00eefc'},
          {name:'WING ANGLE',val:45,color:'#e5e2e3'}
        ].map((s,i) => `
        <div>
          <div class="flex-between mb-sm"><span class="label-caps tiny-text muted-text">${s.name}</span><span class="label-caps tiny-text white-text" id="slval-${i}">${s.val}${s.name.includes('ANGLE')?'°':'%'}</span></div>
          <input type="range" class="apex-slider" value="${s.val}" style="--fill:${s.color}" oninput="updateSlider(this,${i},'${s.name.includes('ANGLE')?'°':'%'}')">
        </div>`).join('')}
      </div>
    </section>

    <!-- Legacy Vault -->
    <section class="mb-md">
      <div class="flex-between mb-md">
        <h2 class="headline-md white-text italic uppercase" style="font-size:18px">Legacy Vault</h2>
        <span class="label-caps tiny-text primary-text">SCANNING...</span>
      </div>
      <div class="bento-grid">
        <div class="holographic-card rounded-2xl p-md flex-col-center gap-sm">
          <div class="relative"><span class="material-symbols-outlined" style="font-size:48px;color:#00eefc;filter:drop-shadow(0 0 15px #00eefc)">emoji_events</span><div class="holo-glow-cyan"></div></div>
          <div class="text-center"><p class="label-caps tiny-text muted-text">HOLOGRAPHIC</p><p class="body-sm white-text" style="font-weight:bold">MONACO<br>GRAND PRIX '24</p></div>
        </div>
        <div class="holographic-card rounded-2xl p-md flex-col-center gap-sm">
          <div class="relative"><span class="material-symbols-outlined" style="font-size:48px;color:#ffb4aa;filter:drop-shadow(0 0 15px #ff5546)">fingerprint</span><div class="holo-glow-red"></div></div>
          <div class="text-center"><p class="label-caps tiny-text muted-text">BIOMETRIC DATA</p><p class="body-sm white-text" style="font-weight:bold">DRIVER DNA<br>#V001-APEX</p></div>
        </div>
      </div>
    </section>

    <!-- Career Stats -->
    <section class="glass-panel p-md rounded-2xl mb-md flex-between" style="background:linear-gradient(to right,rgba(255,180,170,.05),transparent)">
      <div><p class="label-caps tiny-text muted-text">CAREER POINTS</p><p class="display-lg-mobile white-text" style="font-size:28px">${state.user.xp.toLocaleString()}</p></div>
      <div class="text-right"><p class="label-caps tiny-text primary-text">GLOBAL RANK</p><p class="data-mono white-text" style="font-size:18px">#${state.user.rank}</p></div>
    </section>

    <!-- CTA -->
    <button class="btn-primary full-width gradient-btn italic mb-lg" style="font-size:20px;padding:20px" onclick="window.AG.showToast('GRID MASTER MODE ACTIVATED! 🚀','success')">
      Launch Grid Master
    </button>
  </main>`;
}

window.updateSlider = function(el, i, unit) {
  const v = document.getElementById('slval-' + i);
  if (v) v.textContent = el.value + unit;
};

export function initPage() {}
