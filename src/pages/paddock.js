import { state } from '../state.js';

export function renderPaddock() {
  return `
  <div class="px-mobile pt-md">
    <div class="section-tabs mb-lg">
      <button class="stab ${state.paddockTab==='comms'?'stab-active':''}" onclick="setPaddockTab('comms')">COMMS</button>
      <button class="stab ${state.paddockTab==='rivals'?'stab-active':''}" onclick="setPaddockTab('rivals')">RIVALS</button>
      <button class="stab ${state.paddockTab==='clans'?'stab-active':''}" onclick="setPaddockTab('clans')">CLANS</button>
    </div>
    <div id="paddock-content">${getPaddockContent(state.paddockTab)}</div>
  </div>`;
}

function getPaddockContent(tab) {
  if (tab === 'comms') return `
    <section class="mb-md">
      <div class="flex-between mb-md"><h2 class="label-caps cyan-text tracking-widest">PRIORITY CHANNELS</h2><span class="material-symbols-outlined" style="color:#00eefc;opacity:.5">sensors</span></div>
      <div class="h-scroll gap-md pb-sm">
        <div class="flex-shrink-0 glass-panel p-md rounded-xl" style="width:256px;position:relative;overflow:hidden">
          <div class="scanline-overlay"></div>
          <div class="flex-between mb-md">
            <span class="chip-live"><span class="pulse-dot red tiny"></span>LIVE</span>
            <span class="data-mono tiny-text muted-text">SECURE_CH:04</span>
          </div>
          <h3 class="headline-md white-text mb-sm" style="font-size:18px">Monaco Elite</h3>
          <p class="body-sm muted-text mb-md">Pro Division Qualifiers</p>
          <div class="avatar-stack"><div class="avatar-mini"></div><div class="avatar-mini"></div><div class="avatar-mini"></div><div class="avatar-mini" style="font-size:8px;font-family:'JetBrains Mono'">+12</div></div>
        </div>
        <div class="flex-shrink-0 glass-panel p-md rounded-xl" style="width:256px;position:relative;overflow:hidden">
          <div class="scanline-overlay"></div>
          <div class="flex-between mb-md">
            <span class="chip-war">WAR ROOM</span>
            <span class="data-mono tiny-text muted-text">CRYPT_V3</span>
          </div>
          <h3 class="headline-md white-text mb-sm" style="font-size:18px">Nightfall Syndicate</h3>
          <p class="body-sm muted-text mb-md">Clan Strategy Feed</p>
          <div class="flex-center gap-sm"><span class="material-symbols-outlined cyan-text" style="font-size:16px">lock</span><span class="data-mono tiny-text cyan-text">ENCRYPTED</span></div>
        </div>
        <div class="flex-shrink-0 glass-panel p-md rounded-xl" style="width:256px;opacity:.6;border-style:dashed;display:flex;align-items:center;justify-content:center;flex-direction:column;min-height:140px" onclick="window.AG.showToast('Channel creation coming soon','info')">
          <span class="material-symbols-outlined muted-text">add_circle</span>
          <span class="label-caps tiny-text muted-text mt-sm">NEW CHANNEL</span>
        </div>
      </div>
    </section>
    <div class="grid-2 gap-lg mt-md">
      <section>
        <h2 class="label-caps cyan-text tracking-widest mb-md">TACTICAL FEED</h2>
        <div class="space-y-sm">
          ${state.messages.map(msg => `
          <div class="glass-panel p-md rounded-lg flex gap-md hover-glow" onclick="window.AG.navigateTo('privatebets')">
            <div class="relative">
              <div class="tac-avatar ${msg.online?'tac-online':'tac-offline'}"></div>
              ${msg.online?'<div class="status-dot cyan-dot"></div>':''}
            </div>
            <div class="flex-1">
              <div class="flex-between mb-sm">
                <h4 style="font-family:Sora;font-size:14px;color:#e5e2e3">${msg.user}</h4>
                <span class="data-mono tiny-text cyan-text">84% SIG</span>
              </div>
              <p class="body-sm muted-text truncate">${msg.msg}</p>
            </div>
          </div>`).join('')}
        </div>
      </section>
      <div class="space-y-lg">
        <section>
          <h2 class="label-caps primary-text tracking-widest mb-md">ACTIVE RIVALS</h2>
          <div class="glass-panel rounded-xl overflow-hidden">
            <div class="p-sm flex-between" style="background:rgba(255,180,170,.05);border-bottom:1px solid rgba(255,255,255,.05)">
              <span class="data-mono tiny-text primary-text">LIVE IN-GRID CHALLENGES</span>
              <span class="material-symbols-outlined primary-text" style="font-size:16px">rocket_launch</span>
            </div>
            <div>
              ${[{name:'Nitro_Fist',lvl:'42',tier:'PRO'},{name:'Apex_Predator',lvl:'55',tier:'ELITE'}].map(r=>`
              <div class="flex-between p-md" style="border-bottom:1px solid rgba(255,255,255,.05)">
                <div class="flex-center gap-sm">
                  <div class="w8 h8 surface-bright rounded-full flex-center"><span class="material-symbols-outlined" style="font-size:16px">person</span></div>
                  <div><p style="font-family:Sora;font-size:14px;color:#e5e2e3">${r.name}</p><p class="data-mono tiny-text muted-text">LVL ${r.lvl} | ${r.tier}</p></div>
                </div>
                <button class="btn-sm-red" onclick="window.AG.showToast('Challenge sent to ${r.name}!','success')">Challenge</button>
              </div>`).join('')}
            </div>
          </div>
        </section>
        <section>
          <h2 class="label-caps cyan-text tracking-widest mb-md">AI NEURAL STREAM</h2>
          <div class="glass-panel p-md rounded-xl" style="background:linear-gradient(135deg,rgba(0,238,252,.05),transparent)">
            <div class="flex-center gap-sm mb-md">
              <span class="material-symbols-outlined cyan-text" style="font-variation-settings:'FILL' 1">psychology</span>
              <span class="label-caps tiny-text cyan-text">RACE ORACLE AI</span>
            </div>
            <p class="data-mono" style="font-size:12px;color:#00dbe9;line-height:1.6">
              <span style="color:#00eefc">&gt;</span> ANALYSIS: Track temperature increasing. Tire wear predicted +15% on Soft compounds.<br>
              <span style="color:#00eefc">&gt;</span> RECOMMENDATION: Shift pit window to Lap 22 for optimal under-cut.
            </p>
          </div>
        </section>
      </div>
    </div>`;

  if (tab === 'rivals') return `
    <section>
      <h2 class="headline-md white-text mb-lg">RIVAL NETWORK</h2>
      <div class="space-y-sm">
        ${[
          {name:'Nitro_Fist',xp:68400,lvl:42,tier:'PRO',online:true},
          {name:'Apex_Predator',xp:54800,lvl:55,tier:'ELITE',online:true},
          {name:'Shadow_Sector',xp:59100,lvl:38,tier:'PRO',online:false}
        ].map(r=>`
        <div class="glass-panel p-md rounded-xl flex-between">
          <div class="flex-center gap-md">
            <div class="relative"><div class="w10 h10 surface-bright rounded-full flex-center"><span class="material-symbols-outlined">person</span></div>${r.online?'<div class="status-dot online-dot"></div>':''}</div>
            <div><p style="font-family:Sora;font-weight:600;color:#e5e2e3">${r.name}</p><p class="data-mono tiny-text muted-text">LVL ${r.lvl} | ${r.tier} | ${r.xp.toLocaleString()} XP</p></div>
          </div>
          <button class="btn-sm-red" onclick="window.AG.showToast('Challenge sent!','success')">CHALLENGE</button>
        </div>`).join('')}
      </div>
    </section>`;

  if (tab === 'clans') return `
    <section>
      <h2 class="headline-md white-text mb-lg">CLAN ROSTER</h2>
      <div class="glass-panel p-lg rounded-xl mb-md" style="border-left:4px solid #ff5546">
        <div class="flex-between mb-md">
          <div><h3 class="headline-md white-text">RED BULL SYNDICATE</h3><p class="label-caps tiny-text muted-text">ELITE DIVISION · 24 MEMBERS</p></div>
          <span class="chip-mono primary-chip">MEMBER</span>
        </div>
        <div class="telem-bar-track mb-sm"><div class="telem-bar-fill" style="width:78%"></div></div>
        <div class="flex-between"><span class="label-caps tiny-text muted-text">SEASON POINTS</span><span class="data-mono primary-text">78,420</span></div>
      </div>
      <button class="btn-outline full-width" onclick="window.AG.showToast('Clan recruitment coming soon','info')">
        <span class="material-symbols-outlined">group_add</span>JOIN A CLAN
      </button>
    </section>`;
  return '';
}

window.setPaddockTab = function(tab) {
  state.paddockTab = tab;
  document.querySelectorAll('.stab').forEach(b => b.classList.toggle('stab-active', b.textContent.toLowerCase().includes(tab)));
  const c = document.getElementById('paddock-content');
  if (c) c.innerHTML = getPaddockContent(tab);
};

export function initPage() {}
