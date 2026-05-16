export function getCountdown(targetDate) {
  const now = new Date().getTime();
  const diff = targetDate - now;
  if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0 };
  return {
    d: Math.floor(diff / (1000 * 60 * 60 * 24)),
    h: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    m: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    s: Math.floor((diff % (1000 * 60)) / 1000)
  };
}

export function sweepTransition(callback) {
  const sweep = document.createElement('div');
  sweep.className = 'telem-sweep-line';
  sweep.style.cssText = 'height:100vh;width:200%;background:linear-gradient(90deg,transparent,rgba(0,238,252,0.4),#00eefc,rgba(0,238,252,0.4),transparent);z-index:10000;position:fixed;top:0;left:-200%;transition:left 0.8s cubic-bezier(0.65,0,0.35,1)';
  document.body.appendChild(sweep);
  requestAnimationFrame(() => {
    sweep.style.left = '100%';
    setTimeout(() => {
      callback();
      setTimeout(() => sweep.remove(), 400);
    }, 400);
  });
}

export function showToast(msg, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `glass-panel p-md rounded-lg toast-anim fixed top-4 right-4 z-50 border-${type === 'success' ? 'cyan' : 'red'}`;
  toast.innerHTML = `<p class="label-caps tiny-text ${type === 'success' ? 'cyan-text' : 'primary-text'}">${msg}</p>`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

export function formatTime(seconds) {
  const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
  const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${h}:${m}:${s}`;
}
