export function renderAuth() {
  return `
  <main class="auth-main flex items-center justify-center min-h-screen">
    <div class="auth-card-wrap w-full max-w-md mx-auto">
      <div class="glass-panel auth-card">
        <div class="text-center mb-8">
          <div class="brand-logo" style="font-size:32px">APEXGRID</div>
          <p class="label-caps tiny-text cyan-text mt-2">SECURE GRID UPLINK</p>
        </div>
        <div class="scanline-overlay"></div>
        <div class="auth-tabs">
          <button class="auth-tab active" id="tab-signin" onclick="authTab('signin')">SIGN IN</button>
          <button class="auth-tab" id="tab-signup" onclick="authTab('signup')">SIGN UP</button>
        </div>
        <div id="auth-form-area" class="auth-form-area"></div>
        <div class="auth-footer mt-6">
          <div class="auth-status"><span class="pulse-dot cyan"></span><span class="data-mono small-text">GRID STATUS: READY</span></div>
          <span class="data-mono small-text muted-text">VER: 2.11.0_F1</span>
        </div>
      </div>
    </div>
  </main>`;
}

function getSigninForm() {
  return `
  <div class="auth-social-grid">
    <button class="glass-panel social-btn" onclick="window.AG.showToast('Google auth coming soon','info')">
      <span class="material-symbols-outlined cyan-text">cloud</span><span class="label-caps">GOOGLE</span>
    </button>
    <button class="glass-panel social-btn" onclick="window.AG.showToast('Apple auth coming soon','info')">
      <span class="material-symbols-outlined primary-text">ios</span><span class="label-caps">APPLE</span>
    </button>
  </div>
  <div class="auth-divider"><div class="divider-line"></div><span class="data-mono tiny-text muted-text">OR USE TELEMETRY KEY</span><div class="divider-line"></div></div>
  <form class="auth-form" onsubmit="doSignIn(event)">
    <div class="form-group">
      <label class="label-caps tiny-text muted-text">DRIVER IDENTIFIER</label>
      <div class="input-wrap">
        <input id="signin-email" type="email" class="apex-input" placeholder="CHECO_11@REDBULL.COM">
        <div class="input-scan-line cyan"></div>
      </div>
    </div>
    <div class="form-group">
      <label class="label-caps tiny-text muted-text">PADDOCK PASSCODE</label>
      <div class="input-wrap">
        <input id="signin-pass" type="password" class="apex-input" placeholder="••••••••••••">
        <div class="input-scan-line red"></div>
      </div>
    </div>
    <div class="auth-remember">
      <label class="remember-label"><input type="checkbox" class="apex-checkbox"><span class="data-mono tiny-text">REMEMBER SESSION</span></label>
      <a href="#" class="data-mono tiny-text primary-text">RESET ENCRYPTION</a>
    </div>
    <button type="submit" class="btn-primary full-width italic">INITIALIZE LOGIN</button>
  </form>`;
}

function getSignupForm() {
  return `
  <form class="auth-form" onsubmit="doSignUp(event)">
    <div class="form-group">
      <label class="label-caps tiny-text muted-text">DRIVER NAME</label>
      <div class="input-wrap">
        <input type="text" class="apex-input" placeholder="ENTER FULL NAME">
        <div class="input-scan-line cyan"></div>
      </div>
    </div>
    <div class="form-group">
      <label class="label-caps tiny-text muted-text">PADDOCK EMAIL</label>
      <div class="input-wrap">
        <input type="email" class="apex-input" placeholder="CHECO_11@REDBULL.COM">
        <div class="input-scan-line cyan"></div>
      </div>
    </div>
    <div class="form-group">
      <label class="label-caps tiny-text muted-text">CREATE PASSCODE</label>
      <div class="input-wrap">
        <input type="password" class="apex-input" placeholder="••••••••••••">
        <div class="input-scan-line red"></div>
      </div>
    </div>
    <div class="form-group">
      <label class="label-caps tiny-text muted-text">CONFIRM PASSCODE</label>
      <div class="input-wrap">
        <input type="password" class="apex-input" placeholder="••••••••••••">
        <div class="input-scan-line red"></div>
      </div>
    </div>
    <button type="submit" class="btn-primary full-width italic">INITIALIZE REGISTRATION</button>
  </form>
  <div class="auth-divider"><div class="divider-line"></div><span class="data-mono tiny-text muted-text">OR USE SOCIAL IDENTITY</span><div class="divider-line"></div></div>
  <div class="auth-social-grid">
    <button class="glass-panel social-btn" onclick="window.AG.showToast('Google auth coming soon','info')">
      <span class="material-symbols-outlined cyan-text">cloud</span><span class="label-caps">GOOGLE</span>
    </button>
    <button class="glass-panel social-btn" onclick="window.AG.showToast('Apple auth coming soon','info')">
      <span class="material-symbols-outlined primary-text">ios</span><span class="label-caps">APPLE</span>
    </button>
  </div>`;
}

window.authTab = function(tab) {
  document.querySelectorAll('.auth-tab').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + tab)?.classList.add('active');
  const area = document.getElementById('auth-form-area');
  if (area) area.innerHTML = tab === 'signin' ? getSigninForm() : getSignupForm();
};

window.doSignIn = function(e) {
  e.preventDefault();
  const email = document.getElementById('signin-email')?.value;
  const pass = document.getElementById('signin-pass')?.value;
  if (!email || !pass) { window.AG.showToast('Enter credentials', 'error'); return; }
  window.AG.showToast('GRID ACCESS GRANTED', 'success');
  setTimeout(() => window.AG.showMainApp(), 800);
};

window.doSignUp = function(e) {
  e.preventDefault();
  window.AG.showToast('REGISTRATION COMPLETE — WELCOME TO THE GRID', 'success');
  setTimeout(() => window.AG.showMainApp(), 1000);
};

export function initAuthPage() {
  window.authTab('signin');
}
