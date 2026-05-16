import { state } from './state.js';
import { initRouter, navigateTo } from './router.js';
import { renderAuth } from './pages/auth.js';

window.AG = { navigateTo };

function boot() {
  const loading = document.getElementById('loading-screen');
  const auth = document.getElementById('auth-screen');
  const shell = document.getElementById('app-shell');

  console.log('RECOVERY: INITIATING STABLE HANDSHAKE...');

  setTimeout(() => {
    if (loading) loading.classList.add('hidden');
    
    if (state.auth.isAuthenticated) {
      if (shell) shell.classList.remove('hidden');
      initRouter();
    } else {
      if (auth) {
        auth.classList.remove('hidden');
        auth.innerHTML = renderAuth();
        import('./pages/auth.js').then(m => m.initPage && m.initPage());
      }
    }
    console.log('RECOVERY: SYSTEMS STABILIZED.');
  }, 1200);
}

document.addEventListener('DOMContentLoaded', boot);
