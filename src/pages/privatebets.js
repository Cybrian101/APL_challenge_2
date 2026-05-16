import { state } from '../state.js';

export function renderPrivateBets() {
  return `
  <div class="px-mobile pt-md">
    <!-- Header: Private Radio Frequency -->
    <div class="flex-between mb-lg glass-panel p-md rounded-xl" style="border-left:4px solid #00eefc">
      <div class="flex-center gap-md">
        <div class="avatar-ring large-ring cyan-ring">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBP6J5JSK3IIc86UNdriVi24B0EbIktjYB3h7TGb0_8o0ZKu_rwIq4HgqwHGHHfeUX_TxmEyavhqNl_bCQnjdpocjLgZB2yf4asAXw741FjFQKr-Wl4dETRsexcDqHw51rEUHMY8N6E-PXdmCUZlY-kZTVHXRYGBxMZJGx659YJ31eR_FnAwB5JwZ7TMw0k2HU2tTWkfu4RMaExfih1Rat53d73WkTfOUnmnJN0RQ9xHVzRnTaRon4Yr2sHX39BM9zzeqloKx7htMg" alt="Driver">
        </div>
        <div>
          <h2 class="headline-md white-text">PRIVATE_CH: 01</h2>
          <div class="flex-center gap-sm"><span class="pulse-dot cyan small"></span><span class="label-caps tiny-text cyan-text">SECURE RADIO UPLINK ACTIVE</span></div>
        </div>
      </div>
      <div class="text-right">
        <p class="data-mono primary-text" style="font-size:18px">FREQ: 442.8 MHz</p>
        <p class="label-caps tiny-text muted-text">SIGNAL: 100%</p>
      </div>
    </div>

    <div class="mc-grid">
      <!-- Transmission Feed -->
      <div class="glass-panel p-lg rounded-xl relative overflow-hidden" style="min-height:400px;display:flex;flex-direction:column">
        <div class="scanline-overlay"></div>
        <div class="flex-1 space-y-lg">
          <div class="chat-msg-bubble cyan-bubble" style="max-width:80%">
             <span class="data-mono tiny-text cyan-text">UPLINK // 14:42</span>
             <p class="body-sm mt-sm">Driver, the new bets are live. We need to lock in the Leclerc/Verstappen duel before the window closes.</p>
          </div>
          <div class="chat-msg-bubble red-bubble" style="max-width:80%;align-self:flex-end;margin-left:auto">
             <span class="data-mono tiny-text primary-text">YOU // 14:43</span>
             <p class="body-sm mt-sm">Copy that. Looking at the S2 telemetry now. Verstappen has the edge in high-speed corners.</p>
          </div>
        </div>
        <div class="mt-lg">
          <div class="input-wrap">
            <input type="text" class="apex-input" placeholder="TRANSMIT SECURE MESSAGE...">
            <div class="input-scan-line cyan"></div>
          </div>
        </div>
      </div>

      <!-- Private Bets Panel -->
      <div class="space-y-md">
        <div class="holographic-card p-md rounded-xl">
           <h3 class="label-caps primary-text mb-md">PRIVATE_BETS_v2</h3>
           <div class="space-y-sm">
             <div class="glass-panel p-md rounded-lg flex-between">
                <div><p class="label-caps tiny-text muted-text">LECLERC P1</p><p class="data-mono cyan-text">ODDS 2.45</p></div>
                <button class="btn-sm-red" onclick="window.AG.showToast('Bet placed on Leclerc!','success')">BET</button>
             </div>
             <div class="glass-panel p-md rounded-lg flex-between">
                <div><p class="label-caps tiny-text muted-text">VERSTAPPEN P1</p><p class="data-mono cyan-text">ODDS 1.20</p></div>
                <button class="btn-sm-red" onclick="window.AG.showToast('Bet placed on Verstappen!','success')">BET</button>
             </div>
           </div>
        </div>
        <div class="glass-panel p-md rounded-xl">
           <div class="flex-between mb-sm"><span class="label-caps tiny-text cyan-text">YOUR BALANCE</span><span class="data-mono white-text">12,450 CHIPS</span></div>
           <div class="progress-track"><div class="progress-fill gradient-fill" style="width:65%"></div></div>
        </div>
      </div>
    </div>
  </div>`;
}

export function initPage() {}
