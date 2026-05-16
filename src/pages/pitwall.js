import { state } from '../state.js';
import { getCountdown } from '../utils.js';

export function renderPitwall() {
  const cd = getCountdown(state.race.predTarget);
  return `
  <div class="px-mobile py-md">
    <!-- Hero Countdown Card -->
    <section class="holographic-card p-lg rounded-xl mb-lg relative overflow-hidden">
      <div class="scanline-overlay" style="opacity:.05"></div>
      <div class="flex-between gap-md relative" style="z-index:1;flex-wrap:wrap">
        <div>
          <div class="flex-center gap-sm mb-sm"><span class="pulse-dot red"></span><span class="label-caps primary-text">PRE-RACE PHASE: LOCKING SOON</span></div>
          <h2 class="headline-md white-text">STRATEGIC PREDICTIONS</h2>
        </div>
        <div class="flex-center gap-sm">
          <div class="glass-panel px-md py-sm rounded-lg flex-col-center" style="min-width:72px"><span class="data-mono cyan-text" id="pw-h" style="font-size:20px">${cd.h}</span><span class="label-caps tiny-text muted-text">HRS</span></div>
          <span class="cyan-text" style="font-weight:bold">:</span>
          <div class="glass-panel px-md py-sm rounded-lg flex-col-center" style="min-width:72px"><span class="data-mono cyan-text" id="pw-m" style="font-size:20px">${cd.m}</span><span class="label-caps tiny-text muted-text">MIN</span></div>
          <span class="cyan-text" style="font-weight:bold">:</span>
          <div class="glass-panel px-md py-sm rounded-lg flex-col-center" style="min-width:72px"><span class="data-mono cyan-text" id="pw-s" style="font-size:20px">${cd.s}</span><span class="label-caps tiny-text muted-text">SEC</span></div>
        </div>
      </div>
    </section>

    <div class="grid-pitwall gap-lg">
      <!-- Left: Driver Duels -->
      <div>
        <div class="flex-between mb-md">
          <h3 class="headline-md white-text flex-center gap-sm"><span class="material-symbols-outlined primary-text">compare_arrows</span>DRIVER DUELS</h3>
          <div class="flex-center gap-sm">
            <button class="stab stab-active" style="font-size:10px;padding:4px 12px">PRE-RACE</button>
            <button class="stab" style="font-size:10px;padding:4px 12px" onclick="window.AG.showToast('Live predictions lock when race starts','info')">LIVE</button>
          </div>
        </div>
        <div class="matchup-grid gap-md mb-md">
          <!-- Duel 1 -->
          <div class="glass-panel p-md rounded-xl hover-border-red" style="cursor:pointer" onclick="window.AG.showToast('Vote registered!','success')">
            <div class="flex-between mb-md" style="border-bottom:1px solid rgba(255,255,255,.05);padding-bottom:8px">
              <span class="label-caps tiny-text muted-text">MATCHUP #01</span>
              <span class="data-mono tiny-text cyan-text">ODDS 1.85 / 2.10</span>
            </div>
            <div class="flex-between relative py-sm">
              <div class="text-center"><div class="avatar-duel"><img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCeRQpuxhT-oI8pIoB5nuI1hFL6-ikd05QAEEzhH5PR5xt74BQvH9EUNt0QEi2TdOPuPQRkcpCu5HV4_8IYxdehjbpIVXHOSBP4Ig4rcF2LbMo1u2vgXFnIrVVobn_a4qsycMJSshIZuMgEo-LPWckKMIyzEfON5MmEint8yGtqaIgLjgbTY1-PqiTAWYZcRXyGb5D-pa0BRVY5yB6FygOVo-TkQEig9OG0ww9K6nmRGq5kbRxvNKjJ4nNX7tU3wIRle_drjhXwFU0" alt=""></div><p class="label-caps tiny-text white-text">LECLERC</p></div>
              <div class="vs-label">VS</div>
              <div class="text-center"><div class="avatar-duel"><img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDp2xjuUaAMEKIdeLjQDT9UtCAiPErYDSOS4VOgzi453yYx97VQIJgwlHWlYtQQS6uaQKH1sRD6hDYfl-FmlAVe2JKkN89n5nyCt-3tlv1ZOw1heJcVu48Y3M62p5DXpomvO0fdNB1qtMkTwR5mSf1RW-SVg-9zZODYON6ULHebLXaApsRSNoIVIB9VF_AXkcIKLOoCGx__8Ez7Ol98Cm_Rky_MJN_O_EQ7w3PgQ7icN2mbizaN3TS_RAgn-SPiptyUdmsol7wYDBM" alt=""></div><p class="label-caps tiny-text white-text">HAMILTON</p></div>
            </div>
            <div class="vote-grid mt-md">
              <button class="vote-btn-red" onclick="window.AG.showToast('+50 CHIPS on LECLERC!','success')">VOTE RED</button>
              <button class="vote-btn-cyan" onclick="window.AG.showToast('+50 CHIPS on HAMILTON!','success')">VOTE CYAN</button>
            </div>
          </div>
          <!-- Duel 2 (Active) -->
          <div class="glass-panel p-md rounded-xl" style="border-color:rgba(255,180,170,.4);box-shadow:0 0 15px rgba(255,180,170,.15)">
            <div class="flex-between mb-md" style="border-bottom:1px solid rgba(255,255,255,.05);padding-bottom:8px">
              <span class="label-caps tiny-text primary-text">ACTIVE PREDICTION</span>
              <span class="data-mono tiny-text cyan-text">ODDS 1.45 / 3.20</span>
            </div>
            <div class="flex-between relative py-sm">
              <div class="text-center"><div class="avatar-duel active-duel"><img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkrqDvu0mMwHnq2p8t48cx1j79RIygYn4Je7hB1yS6I2x5_noNGRKX6dwVdGFEz-XmwS9Sg5Yft9oy6o5LOy-z7vwv80ZxQK4vNHckxZ4GzlnHzwYJkgsvwy_hzDuXe_Ll_KPeoLyL4iYhcxZ_y1rGc1w77ZZtfq2TSUnP3kgMXSU1sIim40HTJK7ajqHgVd42OkwBOZqBdEiq0SSqfyc-lBnfrVGeX2p_tVlobRYJaMpBhkjNvbBMaI" alt=""></div><p class="label-caps tiny-text primary-text">VERSTAPPEN</p></div>
              <div class="vs-label">VS</div>
              <div class="text-center"><div class="avatar-duel dim-duel"><img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBH0yOi60tyyv6NY-ptuUVRumFerVBGAdmTVrmzvm7DHK32c7q1yBso1YzcEd1U7n4eCzMA5M3UBsdRgCLVeRdX7WN8B7JhkGOqhTUNEmQrHuOOK2FMyAFToUfGLFS5vr0mJgx5Xz5Oyoas6OVmWIOBPDxRfuB6VxT4gqKVTz3CMWztdvK1RO8198PD2B6ydZDCbn7pEO56yHmtukAcxrE3NgZaNwbscxu8UHLt2LuQws4W-SFjk4a94Sn__9KnasjpY3_O2UqZcoc" alt=""></div><p class="label-caps tiny-text muted-text" style="opacity:.6">NORRIS</p></div>
            </div>
            <div style="margin-top:8px"><div class="flex-between mb-sm"><span class="label-caps tiny-text primary-text">YOUR PICK: VERSTAPPEN</span><span class="label-caps tiny-text muted-text">EST. RETURN: 250 CHIPS</span></div>
            <div class="progress-track"><div class="progress-fill" style="width:75%;background:#ffb4aa"></div></div></div>
          </div>
        </div>

        <!-- Consensus -->
        <div class="glass-panel p-lg rounded-xl mb-md">
          <div class="flex-between mb-lg"><div><p class="label-caps tiny-text primary-text mb-sm">GLOBAL ANALYTICS</p><h4 class="headline-md white-text">COMMUNITY CONSENSUS</h4></div><p class="data-mono cyan-text">12,492 VOTES</p></div>
          <div class="consensus-bar mb-md"><div class="consensus-fill-red">HARD COMPOUND (65%)</div><div class="consensus-fill-cyan">MEDIUM (35%)</div></div>
          <div class="position-grid">
            ${['P1-P2','P3-P5','P6-P10','P11-P15','DNF'].map((p,i)=>`<div class="pos-cell ${i<2?'pos-active':''}">${p}</div>`).join('')}
          </div>
        </div>
      </div>

      <!-- Right: AI + Market -->
      <div class="space-y-md">
        <div class="holographic-card p-lg rounded-xl">
          <div class="flex-center gap-sm mb-lg" style="border-bottom:1px solid rgba(255,255,255,.1);padding-bottom:12px">
            <span class="material-symbols-outlined cyan-text">psychology</span>
            <h3 class="headline-md white-text">AI PREDICTOR</h3>
          </div>
          <div class="flex-col-center py-md gap-md">
            <div style="position:relative;width:128px;height:128px">
              <svg width="128" height="128" style="transform:rotate(-90deg)" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="rgba(255,255,255,.05)" stroke-width="2"/>
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#00eefc" stroke-width="2" stroke-dasharray="90 100" stroke-linecap="round" style="filter:drop-shadow(0 0 8px rgba(0,238,252,.6))"/>
              </svg>
              <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center">
                <span class="display-lg-mobile white-text">90%</span>
                <span class="label-caps tiny-text muted-text">CONFIDENCE</span>
              </div>
            </div>
            <p class="body-sm muted-text text-center">Neural engine predicts <strong style="color:#e5e2e3">Dry Track</strong> conditions for first 30 laps with 90% certainty.</p>
          </div>
          <div class="space-y-sm mt-sm">
            <div class="flex-between glass-panel p-sm rounded" style="background:rgba(255,255,255,.04)"><span class="label-caps tiny-text">PROBABILITY OF SC</span><span class="data-mono primary-text">78% HIGH</span></div>
            <div class="flex-between glass-panel p-sm rounded" style="background:rgba(255,255,255,.04)"><span class="label-caps tiny-text">TOP SPEED AVG</span><span class="data-mono cyan-text">332 KM/H</span></div>
          </div>
        </div>
        <div class="glass-panel p-lg rounded-xl">
          <h4 class="label-caps cyan-text mb-md">LIVE MARKET FEED</h4>
          <div class="space-y-sm">
            ${state.chatFeed.map((c,i)=>`
            <div class="flex-center gap-sm py-sm" style="border-bottom:1px solid rgba(255,255,255,.05)">
              <div style="width:6px;height:6px;border-radius:50%;background:${i%2===0?'#ffb4aa':'#00eefc'};flex-shrink:0"></div>
              <p class="body-sm" style="font-size:12px"><strong>${c.user}</strong> ${i===0?'placed 500 CHIPS on P1 VERSTAPPEN':i===1?'predicted 2 PIT STOPS for Ferrari':'placed 1000 CHIPS on L. HAMILTON P3'}</p>
            </div>`).join('')}
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

export function initPage() {
  const tick = setInterval(() => {
    if (!document.getElementById('pw-s')) { clearInterval(tick); return; }
    const cd = getCountdown(state.race.predTarget);
    const h = document.getElementById('pw-h');
    const m = document.getElementById('pw-m');
    const s = document.getElementById('pw-s');
    if (h) h.textContent = cd.h;
    if (m) m.textContent = cd.m;
    if (s) s.textContent = cd.s;
  }, 1000);
}
