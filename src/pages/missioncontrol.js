import { state } from '../state.js';

export function renderMissionControl() {
  return `
  <div class="px-mobile pt-md">
    <div class="flex-between mb-lg">
      <div>
        <div class="flex-center gap-sm mb-sm"><span class="pulse-dot red"></span><span class="label-caps primary-text">LIVE SESSION: QUALIFYING P1</span></div>
        <h2 class="display-lg-mobile white-text italic">MISSION CONTROL LIVE</h2>
      </div>
      <div class="text-right">
        <p class="label-caps tiny-text muted-text">UPTIME</p>
        <p class="data-mono cyan-text">04:12:45:02</p>
      </div>
    </div>

    <div class="mc-grid">
      <!-- Circuit & Active Map -->
      <div class="mc-circuit-full glass-panel p-md relative">
        <div class="scanline-overlay" style="opacity:.05"></div>
        <div class="absolute top-4 left-4 z-10">
          <div class="chip-mono primary-chip mb-sm">SECTOR 1: 28.452s</div>
          <div class="chip-mono cyan-chip">SECTOR 2: 34.112s</div>
        </div>
        <div class="absolute bottom-4 right-4 z-10 flex-col-center gap-sm">
          <button class="icon-btn glass-panel" onclick="window.AG.showToast('Switching Camera: T-CAM','info')"><span class="material-symbols-outlined">videocam</span></button>
          <button class="icon-btn glass-panel" onclick="window.AG.showToast('Map Zoom Reset','info')"><span class="material-symbols-outlined">zoom_in_map</span></button>
        </div>
        <div class="flex-center justify-center h-full">
           <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3Qf7G7ZS7V1ppmDdv40ZpkdlkTev3nbIaFITj-cDbnKRpDgDYJ9UkrQLfwYaYFtch-g8NaTxTyF7dnzDRC8UlpurKqej3XCg4Nm3fFEa2wejGD9DgUIo_1MzaCRhVcd1SUK01FcRmc4QPXiAVjJWDZQuMN7t3UigdQOEKxRnlMUWQki-F05DLn2I-MBckBAlxUIMdGQBEEnCkGMOxvQJr6wnZFrS8Yw1A3BZbhmEX4w6ibYpE65PHO1n0n9-EfzulQwm6ZDzN-2I" alt="Circuit Map" style="max-width:80%;opacity:.4;filter:hue-rotate(160deg) brightness(1.5)">
           <div class="absolute" style="top:30%;left:45%"><div class="pulse-dot cyan animate-ping"></div><p class="data-mono tiny-text cyan-text" style="position:absolute;top:-20px;left:10px">VER_33</p></div>
           <div class="absolute" style="top:55%;left:52%"><div class="pulse-dot red animate-ping"></div><p class="data-mono tiny-text primary-text" style="position:absolute;top:-20px;left:10px">LEC_16</p></div>
        </div>
      </div>

      <!-- Side Stats Panel -->
      <div class="mc-telemetry-panel">
        <div class="glass-panel p-md rounded-xl">
          <h4 class="label-caps tiny-text cyan-text mb-md">TYRE DEGRADATION</h4>
          <div class="space-y-md">
            ${['FL','FR','RL','RR'].map(t=>`
            <div>
              <div class="flex-between mb-sm"><span class="data-mono tiny-text white-text">${t}</span><span class="data-mono tiny-text primary-text">82%</span></div>
              <div class="telem-bar-track" style="height:4px"><div class="telem-bar-fill" style="width:82%;background:#ffb4aa"></div></div>
            </div>`).join('')}
          </div>
        </div>
        <div class="glass-panel p-md rounded-xl">
          <h4 class="label-caps tiny-text cyan-text mb-md">FUEL CONSUMPTION</h4>
          <div class="flex-col-center py-sm">
            <div style="position:relative;width:100px;height:100px">
              <svg width="100" height="100" style="transform:rotate(-90deg)" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="rgba(255,255,255,.05)" stroke-width="3"/>
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#00eefc" stroke-width="3" stroke-dasharray="45 100" stroke-linecap="round"/>
              </svg>
              <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center">
                <span class="data-mono white-text" style="font-size:18px">45.2%</span>
                <span class="label-caps tiny-text muted-text" style="font-size:8px">KG REMAIN</span>
              </div>
            </div>
          </div>
        </div>
        <div class="glass-panel p-md rounded-xl bento-cell">
           <span class="material-symbols-outlined primary-text">warning</span>
           <div class="mt-md">
             <div class="data-mono white-text">STRATEGY ALERT</div>
             <div class="label-caps tiny-text primary-text">WINDOW: LAP 22-24</div>
           </div>
        </div>
      </div>
    </div>

    <!-- Live Action Feed -->
    <section class="mt-lg mb-lg">
      <div class="flex-between mb-md"><h3 class="headline-md white-text italic">LIVE ACTION FEED</h3><span class="label-caps tiny-text cyan-text animate-pulse">ENCRYPTED STREAM</span></div>
      <div class="glass-panel rounded-xl overflow-hidden">
        <div class="p-md space-y-md">
           <div class="flex gap-md"><span class="data-mono tiny-text muted-text">14:22:10</span><p class="body-sm white-text"><strong class="cyan-text">LEC</strong> improved sector 1 by <span class="primary-text">-0.045s</span></p></div>
           <div class="flex gap-md"><span class="data-mono tiny-text muted-text">14:21:45</span><p class="body-sm white-text"><strong class="cyan-text">VER</strong> entered pit lane - Hard compound fitted</p></div>
           <div class="flex gap-md"><span class="data-mono tiny-text muted-text">14:20:12</span><p class="body-sm white-text"><strong class="primary-text">STRATEGY</strong> AI suggests shift to Plan B due to track temp</p></div>
        </div>
        <div class="telem-sweep-line"></div>
      </div>
    </section>
  </div>`;
}

export function initPage() {}
