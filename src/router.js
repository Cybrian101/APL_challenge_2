import { state } from './state.js';
import { sweepTransition } from './utils.js';
import { renderLive } from './pages/live.js';
import { renderPaddock } from './pages/paddock.js';
import { renderGarage } from './pages/garage.js';
import { renderPitwall } from './pages/pitwall.js';
import { renderChips } from './pages/chips.js';
import { renderMissionControl } from './pages/missioncontrol.js';
import { renderPrivateBets } from './pages/privatebets.js';

const pages = { 
  live: renderLive, 
  paddock: renderPaddock, 
  garage: renderGarage, 
  pitwall: renderPitwall, 
  chips: renderChips,
  missioncontrol: renderMissionControl,
  privatebets: renderPrivateBets
};

export function navigateTo(page) {
  if (state.currentPage === page) return;
  sweepTransition(() => {
    state.currentPage = page;
    renderPage(page);
    updateNav(page);
  });
}

export function renderPage(page) {
  const container = document.getElementById('page-container');
  if (!container || !pages[page]) return;
  container.innerHTML = pages[page]();
  // Safe init
  import(`./pages/${page}.js`).then(m => m.initPage && m.initPage()).catch(() => {});
}

export function updateNav(page) {
  document.querySelectorAll('.nav-item').forEach(b => {
    const isMatched = b.dataset.page === page || 
                     (page === 'privatebets' && b.dataset.page === 'paddock') || 
                     (page === 'missioncontrol' && b.dataset.page === 'live');
    b.classList.toggle('active', isMatched);
  });
}

export function initRouter() {
  renderPage(state.currentPage);
  updateNav(state.currentPage);
}
