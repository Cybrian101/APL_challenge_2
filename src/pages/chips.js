import { state } from '../state.js';

export function renderChips() {
  return `
  <div class="px-mobile pt-md">
    <!-- Chips Tab Bar -->
    <div class="chips-tabs glass-panel mb-lg gap-sm p-sm">
      <button class="chips-tab ${state.chipsTab==='global'?'chips-tab-active':''}" onclick="setChipsTab('global')">GLOBAL</button>
      <button class="chips-tab ${state.chipsTab==='friends'?'chips-tab-cyan':''}" onclick="setChipsTab('friends')">FRIENDS</button>
      <button class="chips-tab ${state.chipsTab==='chat'?'chips-tab-cyan':''}" onclick="setChipsTab('chat')">CHAT</button>
    </div>
    <div id="chips-content">${getChipsContent(state.chipsTab)}</div>
  </div>`;
}

function podium(board, championLabel='CHAMPION') {
  const p2 = board[1], p1 = board[0], p3 = board[2];
  const img = (p) => p.avatar
    ? `<img src="${p.avatar}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;border-radius:50%">`
    : `<div style="width:100%;height:100%;border-radius:50%;background:#2a2a2b;display:flex;align-items:center;justify-content:center;font-family:'JetBrains Mono';font-size:10px;color:#00eefc">${p.name.slice(0,2)}</div>`;
  return `
  <div class="podium-wrap mb-lg">
    <!-- 2nd -->
    <div class="podium-col">
      <div class="podium-avatar-wrap cyan-ring"><div class="podium-avatar">${img(p2)}</div><div class="podium-badge cyan-badge">2ND</div></div>
      <div class="podium-block h-24 cyan-block"><p class="label-caps tiny-text cyan-text">${p2.name}</p><span class="data-mono tiny-text cyan-text">${p2.xp.toLocaleString()}</span></div>
    </div>
    <!-- 1st -->
    <div class="podium-col z-10" style="margin-top:-32px">
      <div class="podium-avatar-wrap red-ring large-ring"><div class="podium-avatar large-avatar">${img(p1)}</div><div class="podium-badge red-badge animate-pulse">${championLabel}</div></div>
      <div class="podium-block h-32 red-block"><p class="label-caps headline-md primary-text">${p1.name}</p><span class="data-mono headline-md primary-text">${p1.xp.toLocaleString()}</span><div class="flex-center gap-sm mt-sm"><span class="material-symbols-outlined primary-text" style="font-size:14px">trending_up</span><span class="label-caps tiny-text primary-text">+1,200 XP</span></div></div>
    </div>
    <!-- 3rd -->
    <div class="podium-col">
      <div class="podium-avatar-wrap dim-ring"><div class="podium-avatar">${img(p3)}</div><div class="podium-badge dim-badge">3RD</div></div>
      <div class="podium-block h-20 dim-block"><p class="label-caps tiny-text muted-text">${p3.name}</p><span class="data-mono tiny-text muted-text">${p3.xp.toLocaleString()}</span></div>
    </div>
  </div>`;
}

function lbRow(entry) {
  const trendIcon = entry.trend==='up'
    ? '<span class="material-symbols-outlined trend-up" style="font-size:16px">expand_less</span>'
    : entry.trend==='down'
    ? '<span class="material-symbols-outlined trend-down" style="font-size:16px">expand_more</span>'
    : '<span class="material-symbols-outlined" style="font-size:16px;color:#888">horizontal_rule</span>';
  const rowClass = entry.isUser ? 'lb-row lb-row-user' : 'lb-row';
  return `
  <div class="${rowClass}">
    ${entry.isUser ? '<div class="lb-user-glow"></div>' : ''}
    <div class="lb-pos data-mono ${entry.isUser?'primary-text':entry.pos<=3?'cyan-text':'muted-text'}">${String(entry.pos).padStart(2,'0')}</div>
    <div class="flex-center gap-md flex-1" style="position:relative;z-index:1">
      <div class="lb-avatar ${entry.isUser?'lb-avatar-user':''}">
        ${entry.avatar
          ? `<img src="${entry.avatar}" alt="${entry.name}" style="width:100%;height:100%;object-fit:cover;border-radius:50%">`
          : `<div style="width:100%;height:100%;border-radius:50%;background:#2a2a2b;display:flex;align-items:center;justify-content:center;color:#00eefc;font-family:'JetBrains Mono';font-size:9px">${(entry.name||'').slice(0,2)}</div>`}
        ${entry.online !== undefined ? `<div class="status-dot ${entry.online ? 'online-dot' : 'offline-dot'}"></div>` : ''}
      </div>
      <span class="label-caps ${entry.isUser?'primary-text':''}">${entry.name}</span>
    </div>
    <div style="width:60px;display:flex;justify-content:flex-end">${trendIcon}</div>
    <div class="lb-xp data-mono ${entry.isUser?'primary-text':'white-text'}">${entry.xp.toLocaleString()}</div>
    ${entry.isUser ? '' : `<button class="lb-challenge" onclick="window.AG.showToast('Challenge sent!','success')">CHALLENGE</button>`}
  </div>`;
}

function getChipsContent(tab) {
  if (tab === 'global') return `
    ${podium(state.leaderboard)}
    <div class="lb-header"><div style="width:32px">POS</div><div class="flex-1">DRIVER</div><div style="width:60px;text-align:right">TREND</div><div style="width:80px;text-align:right">XP</div><div style="width:80px"></div></div>
    <div class="lb-list">${state.leaderboard.slice(3).map(lbRow).join('')}</div>`;

  if (tab === 'friends') return `
    ${podium(state.friendsBoard.map(e=>({...e,avatar:null})), 'CHAMPION')}
    <div class="lb-list">${state.friendsBoard.slice(3).map(e=>lbRow({...e,avatar:null})).join('')}</div>`;

  if (tab === 'chat') return `
    <!-- RACE WEEKEND BANNER -->
    <div class="race-banner mb-md glass-panel p-sm rounded-lg flex-center gap-sm">
      <span class="material-symbols-outlined primary-text animate-pulse" style="font-size:16px">flag</span>
      <span class="label-caps tiny-text primary-text">PADDOCK COMMS FOCUSED: MONACO GP</span>
    </div>

    <!-- TACTICAL CHANNELS -->
    <div class="space-y-sm">
      ${state.messages.map(msg => `
      <div class="glass-panel p-md rounded-xl flex gap-md hover-glow ${msg.rival ? 'rival-border' : ''}" style="cursor:pointer" onclick="window.AG.navigateTo('privatebets')">
        <div class="relative flex-shrink-0">
          <div class="chat-avatar ${msg.online && !msg.rival ? 'cyan-ring-sm' : msg.rival ? 'red-ring-sm' : 'dim-ring-sm'}">
            <div class="w-full h-full rounded-full bg-surface-container-high" style="background:#2a2a2b"></div>
          </div>
          <div class="status-dot ${msg.online ? (msg.rival ? 'red-dot' : 'cyan-dot') : 'offline-dot'}"></div>
        </div>
        <div class="flex-1">
          <div class="flex-between mb-sm">
            <div class="flex-center gap-sm"><h4 style="font-family:Sora;font-size:14px;color:#e5e2e3">${msg.user}</h4>${msg.rival?'<span class="material-symbols-outlined primary-text" style="font-size:14px;font-variation-settings:\'FILL\' 1">swords</span>':''}</div>
            <span class="data-mono tiny-text muted-text" style="opacity:.4">${msg.time}</span>
          </div>
          <div class="flex-center gap-sm mb-sm"><span class="material-symbols-outlined ${msg.rival?'primary-text':'cyan-text'}" style="font-size:14px">${msg.rival?'sports_score':'visibility'}</span><span class="label-caps tiny-text ${msg.rival?'primary-text':'cyan-text'}">${msg.rival?'In Live Race Mode':'Watching Monaco GP'}</span></div>
          <div class="chat-msg-bubble ${msg.rival?'red-bubble':'cyan-bubble'}">
            <span class="data-mono tiny-text ${msg.rival?'primary-text':'cyan-text'}">${msg.rival?'RIVAL COMMS //':'PADDOCK TRANSMISSION //'}</span>
            <p class="body-sm" style="font-size:13px;color:rgba(229,226,227,.8);margin-top:2px">"${msg.msg}"</p>
          </div>
        </div>
      </div>`).join('')}
    </div>
    <div class="mt-lg">
      <button class="btn-outline full-width" onclick="window.AG.navigateTo('paddock')">VIEW ALL CHANNELS</button>
    </div>`;
  return '';
}

window.setChipsTab = function(tab) {
  state.chipsTab = tab;
  document.querySelectorAll('.chips-tab').forEach(b => {
    b.classList.remove('chips-tab-active','chips-tab-cyan');
    const lbl = b.textContent.toLowerCase();
    if (lbl === tab) b.classList.add(tab === 'global' ? 'chips-tab-active' : 'chips-tab-cyan');
  });
  const c = document.getElementById('chips-content');
  if (c) c.innerHTML = getChipsContent(tab);
};

export function initPage() {}
