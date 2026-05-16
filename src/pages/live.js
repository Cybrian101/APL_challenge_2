import { state } from '../state.js';

export function renderLive() {
  return `
  <main class="flex-grow pt-[16px] pb-[100px] px-margin-mobile md:px-margin-desktop space-y-gutter relative overflow-hidden">
<!-- Cinematic Background Visuals -->
<div class="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
<img alt="Background Racing Motion" class="w-full h-full object-cover motion-blur-bg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3Qf7G7ZS7V1ppmDdv40ZpkdlkTev3nbIaFITj-cDbnKRpDgDYJ9UkrQLfwYaYFtch-g8NaTxTyF7dnzDRC8UlpurKqej3XCg4Nm3fFEa2wejGD9DgUIo_1MzaCRhVcd1SUK01FcRmc4QPXiAVjJWDZQuMN7t3UigdQOEKxRnlMUWQki-F05DLn2I-MBckBAlxUIMdGQBEEnCkGMOxvQJr6wnZFrS8Yw1A3BZbhmEX4w6ibYpE65PHO1n0n9-EfzulQwm6ZDzN-2I">
<div class="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
</div>
<!-- Tension Meter & Race Status Header -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-stack-md items-end">
<div class="md:col-span-2">
<div class="flex items-baseline gap-3">
<h2 class="font-headline-md text-3xl text-on-surface">SAKHIR GRAND PRIX</h2>
<span class="font-data-mono text-primary text-sm">LIVE FEED</span>
</div>
<div class="flex gap-4 mt-2 font-data-mono text-xs">
<span class="text-secondary-container bg-secondary-container/10 px-2 py-0.5 rounded border border-secondary-container/30">LAP 42 / 57</span>
<span class="text-green-400 bg-green-400/10 px-2 py-0.5 rounded border border-green-400/30">DRS ENABLED</span>
<span class="text-on-surface-variant">SECTOR 2: GREEN</span>
</div>
</div>
<div class="glass-panel p-stack-sm rounded-lg tension-pulse border-primary/20">
<div class="flex justify-between font-label-caps text-[10px] mb-1">
<span>RACE TENSION INDEX</span>
<span class="text-primary">HIGH ALERT</span>
</div>
<div class="h-2 w-full bg-white/5 rounded-full overflow-hidden">
<div class="h-full bg-primary w-[82%] shadow-[0_0_10px_#ffb4aa]"></div>
</div>
</div>
</div>
<!-- High-Contrast Circuit Map Section -->
<section class="w-full h-[400px] md:h-[550px] rounded-2xl relative overflow-hidden glass-panel border-white/10 group boot-sequence">
<div class="absolute inset-0 scanline-overlay opacity-10"></div>
<!-- Map Legend/Telemetry Monospace -->
<div class="absolute top-6 left-6 z-10 flex flex-col gap-2">
<div class="glass-panel px-3 py-2 rounded border-white/5">
<p class="font-label-caps text-[10px] opacity-60">TRACK LIMITS</p>
<p class="font-data-mono text-secondary-container text-sm">OPTIMIZED</p>
</div>
<div class="glass-panel px-3 py-2 rounded border-white/5">
<p class="font-label-caps text-[10px] opacity-60">PRECIPITATION</p>
<p class="font-data-mono text-primary text-sm">4% ↑</p>
</div>
</div>
<!-- Animated High Contrast Track -->
<div class="relative w-full h-full flex items-center justify-center">
<div class="relative w-full max-w-4xl h-full flex items-center justify-center p-12">
<svg class="w-full h-full opacity-60 drop-shadow-[0_0_15px_rgba(0,238,252,0.3)]" preserveAspectRatio="xMidYMid meet" viewBox="0 0 100 100">
<path d="M 50,10 C 80,10 90,30 90,50 C 90,70 70,90 50,90 C 30,90 10,70 10,50 C 10,30 20,10 50,10" fill="none" stroke="rgba(0, 238, 252, 0.4)" stroke-dasharray="2,2" stroke-width="0.5"></path>
<path d="M 50,15 C 75,15 85,35 85,50 C 85,65 70,85 50,85 C 30,85 15,65 15,50 C 15,35 25,15 50,15" fill="none" stroke="rgba(255, 180, 170, 0.8)" stroke-linecap="round" stroke-width="2"></path>
</svg>
<!-- Moving Blips -->
<div class="absolute inset-0 flex items-center justify-center pointer-events-none">
<div class="relative w-64 h-64 blip-animate" style="animation-duration: 8s;">
<div class="absolute -top-2 left-1/2 -translate-x-1/2 flex flex-col items-center">
<div class="w-4 h-4 bg-secondary-container rounded-full neon-pulse ring-4 ring-secondary-container/20"></div>
<span class="font-data-mono text-[11px] mt-1 text-secondary-container font-bold bg-black/80 px-1 rounded">VER</span>
</div>
</div>
<div class="relative w-64 h-64 blip-animate" style="animation-duration: 12s; animation-delay: -3s;">
<div class="absolute -top-2 left-1/2 -translate-x-1/2 flex flex-col items-center">
<div class="w-4 h-4 bg-primary rounded-full neon-pulse ring-4 ring-primary/20"></div>
<span class="font-data-mono text-[11px] mt-1 text-primary font-bold bg-black/80 px-1 rounded">LEC</span>
</div>
</div>
<div class="relative w-64 h-64 blip-animate" style="animation-duration: 10s; animation-delay: -1.5s;">
<div class="absolute -top-2 left-1/2 -translate-x-1/2 flex flex-col items-center">
<div class="w-4 h-4 bg-white rounded-full neon-pulse ring-4 ring-white/20"></div>
<span class="font-data-mono text-[11px] mt-1 text-white font-bold bg-black/80 px-1 rounded">HAM</span>
</div>
</div>
</div>
</div>
</div>
<!-- Prediction Prompt Overlays -->
<div class="absolute bottom-6 left-6 z-20 space-y-3 max-w-[240px]">
<div class="glass-panel p-3 rounded-xl border-primary/30 shadow-xl backdrop-blur-3xl animate-bounce-slow">
<p class="font-label-caps text-[9px] text-primary mb-1">STRATEGY PREDICTION</p>
<p class="text-body-sm font-semibold mb-2 text-white">Will Leclerc pit in the next 3 laps?</p>
<div class="flex gap-2">
<button class="flex-1 py-1 text-[10px] font-bold bg-primary/20 border border-primary/40 rounded hover:bg-primary/40 transition-colors text-white">YES</button>
<button class="flex-1 py-1 text-[10px] font-bold bg-white/5 border border-white/10 rounded hover:bg-white/20 transition-colors text-white">NO</button>
</div>
</div>
</div>
<!-- Mini Telemetry Strip -->
<div class="absolute bottom-0 left-0 w-full bg-surface-container-highest/60 backdrop-blur-md px-6 py-2 border-t border-white/5 flex justify-between items-center overflow-x-auto whitespace-nowrap gap-8 scrollbar-hide">
<div class="flex gap-6">
<div class="flex items-center gap-2">
<span class="font-label-caps text-[10px] opacity-40">S1</span>
<span class="font-data-mono text-secondary-container">28.402</span>
</div>
<div class="flex items-center gap-2">
<span class="font-label-caps text-[10px] opacity-40">S2</span>
<span class="font-data-mono text-primary">39.112</span>
</div>
<div class="flex items-center gap-2">
<span class="font-label-caps text-[10px] opacity-40">S3</span>
<span class="font-data-mono text-secondary-container">22.901</span>
</div>
</div>
<div class="flex items-center gap-4 hidden md:flex">
<span class="font-data-mono text-[10px] text-on-surface-variant">TRACK TEMP: 34.2°C</span>
<span class="font-data-mono text-[10px] text-on-surface-variant">WIND: 14KM/H NW</span>
</div>
</div>
</section>
<!-- Mission Control Grid -->
<section class="grid grid-cols-1 md:grid-cols-12 gap-gutter mt-8">
<!-- Telemetry & Overtake Feed -->
<div class="md:col-span-8 space-y-gutter">
<!-- Overtake Feed -->
<div class="glass-panel rounded-xl overflow-hidden border-secondary-container/20 boot-sequence" style="animation-delay: 0.2s;">
<div class="bg-secondary-container/5 px-4 py-2 border-b border-white/10 flex justify-between items-center">
<span class="font-label-caps text-[10px] text-secondary-container flex items-center gap-2">
<span class="w-1.5 h-1.5 bg-secondary-container rounded-full animate-ping"></span>
                            LIVE ACTION FEED
                        </span>
</div>
<div class="h-20 flex flex-col overflow-hidden relative">
<div class="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-surface-container-lowest/40 pointer-events-none"></div>
<div class="space-y-1 p-2 animate-[scroll-up_10s_linear_infinite]">
<div class="flex items-center gap-3 px-3 py-1 bg-white/5 rounded border-l-2 border-primary">
<span class="font-data-mono text-[10px] text-primary">18:42:15</span>
<span class="font-body-sm text-sm"><span class="font-bold text-primary">LEC</span> overtakes <span class="font-bold">HAM</span> (P2)</span>
</div>
<div class="flex items-center gap-3 px-3 py-1">
<span class="font-data-mono text-[10px] opacity-40">18:41:58</span>
<span class="font-body-sm text-sm">Yellow Flag Sector 1 - Cleared</span>
</div>
<div class="flex items-center gap-3 px-3 py-1">
<span class="font-data-mono text-[10px] opacity-40">18:41:30</span>
<span class="font-body-sm text-sm"><span class="font-bold text-secondary-container">VER</span> sets Fastest Lap: 1:34.204</span>
</div>
</div>
</div>
</div>
<!-- Main Telemetry -->
<div class="holographic-card rounded-xl p-stack-lg overflow-hidden relative boot-sequence" style="animation-delay: 0.3s;">
<div class="flex justify-between items-center mb-stack-md">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-secondary-container">analytics</span>
<h3 class="font-headline-md text-xl">PRIMARY DATA STREAM</h3>
</div>
<span class="font-data-mono text-[11px] text-on-surface-variant">ENCRYPTED // SAKHIR_GP_42</span>
</div>
<div class="overflow-x-auto">
<table class="w-full font-data-mono text-sm">
<thead>
<tr class="text-[10px] text-on-surface-variant border-b border-white/10">
<th class="text-left pb-2 font-label-caps">RANK</th>
<th class="text-left pb-2 font-label-caps">DRIVER</th>
<th class="text-left pb-2 font-label-caps">INTERVAL</th>
<th class="text-left pb-2 font-label-caps">LAST LAP</th>
<th class="text-right pb-2 font-label-caps">GAP</th>
</tr>
</thead>
<tbody class="divide-y divide-white/5">
<tr class="group hover:bg-white/5">
<td class="py-3 text-secondary-container font-bold">01</td>
<td class="py-3">
<div class="flex items-center gap-2">
<span class="w-1 h-3 bg-secondary-container"></span>
                                            VERSTAPPEN
                                        </div>
</td>
<td class="py-3 opacity-60">--</td>
<td class="py-3">1:34.402</td>
<td class="py-3 text-right text-secondary-container">LEADER</td>
</tr>
<tr class="group bg-primary/5 hover:bg-primary/10">
<td class="py-3 text-primary font-bold">02</td>
<td class="py-3">
<div class="flex items-center gap-2">
<span class="w-1 h-3 bg-primary"></span>
                                            LECLERC
                                        </div>
</td>
<td class="py-3 text-primary">+2.404</td>
<td class="py-3 text-primary">1:34.112</td>
<td class="py-3 text-right text-primary">↓ 0.2</td>
</tr>
<tr class="group hover:bg-white/5">
<td class="py-3 opacity-60 font-bold">03</td>
<td class="py-3">
<div class="flex items-center gap-2">
<span class="w-1 h-3 bg-white/40"></span>
                                            HAMILTON
                                        </div>
</td>
<td class="py-3 opacity-60">+8.120</td>
<td class="py-3">1:34.801</td>
<td class="py-3 text-right opacity-60">+0.4</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
<!-- Sleek Minimalist Telemetry Panels -->
<div class="md:col-span-4 space-y-gutter">
<!-- Tyre Health (Minimalist) -->
<div class="glass-panel rounded-xl p-stack-lg border-white/10 boot-sequence" style="animation-delay: 0.4s;">
<h3 class="font-label-caps text-[11px] opacity-60 mb-6 flex items-center justify-between">
                        TYRE DEGRADATION 
                        <span class="material-symbols-outlined text-sm">settings_input_antenna</span>
</h3>
<div class="space-y-6">
<div class="relative pt-1">
<div class="flex mb-2 items-center justify-between">
<span class="text-[10px] font-data-mono text-secondary-container">VER / SOFT [C4]</span>
<span class="text-[10px] font-data-mono">45%</span>
</div>
<div class="overflow-hidden h-1.5 flex rounded bg-white/5">
<div class="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-secondary-container" style="width: 45%"></div>
</div>
</div>
<div class="relative pt-1">
<div class="flex mb-2 items-center justify-between">
<span class="text-[10px] font-data-mono text-primary">LEC / MEDIUM [C3]</span>
<span class="text-[10px] font-data-mono">68%</span>
</div>
<div class="overflow-hidden h-1.5 flex rounded bg-white/5">
<div class="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-primary" style="width: 68%"></div>
</div>
</div>
</div>
</div>
<!-- Fuel Telemetry (Minimalist) -->
<div class="glass-panel rounded-xl p-stack-lg border-white/10 boot-sequence" style="animation-delay: 0.5s;">
<h3 class="font-label-caps text-[11px] opacity-60 mb-6">FUEL CONSUMPTION</h3>
<div class="flex items-center gap-4">
<div class="relative w-20 h-20">
<svg class="w-full h-full -rotate-90" viewBox="0 0 36 36">
<path class="stroke-white/5" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke-dasharray="100, 100" stroke-width="2"></path>
<path class="stroke-primary" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke-dasharray="32, 100" stroke-linecap="round" stroke-width="2"></path>
</svg>
<div class="absolute inset-0 flex items-center justify-center">
<span class="font-data-mono text-xs">32%</span>
</div>
</div>
<div class="space-y-1">
<p class="font-label-caps text-[10px] opacity-40">DELTA TO TARGET</p>
<p class="font-data-mono text-primary">+0.42kg</p>
<p class="font-label-caps text-[10px] opacity-40 mt-2">EST. FINISH</p>
<p class="font-data-mono text-sm">LAP 57.2</p>
</div>
</div>
</div>
<!-- Quick Global Vote -->
<div class="holographic-card rounded-xl p-stack-lg border-primary/20 boot-sequence" style="animation-delay: 0.6s;">
<h3 class="font-label-caps text-[10px] text-primary mb-4">PREDICTIVE ANALYTICS</h3>
<p class="font-headline-md text-lg leading-tight mb-4">PROJECTED WINNER?</p>
<div class="space-y-2">
<button class="w-full py-3 px-4 glass-panel rounded border-white/5 hover:border-secondary-container/50 flex justify-between items-center group transition-all">
<span class="font-bold text-xs text-white">VERSTAPPEN</span>
<span class="font-data-mono text-secondary-container text-xs">64%</span>
</button>
<button class="w-full py-3 px-4 glass-panel rounded border-white/5 hover:border-primary/50 flex justify-between items-center group transition-all">
<span class="font-bold text-xs text-white">LECLERC</span>
<span class="font-data-mono text-primary text-xs">31%</span>
</button>
</div>
</div>
</div>
</section>
<!-- Bottom Feed Section -->
<section class="grid grid-cols-1 md:grid-cols-2 gap-gutter pb-12 mt-8">
<!-- Paddock Chatter -->
<div class="glass-panel rounded-xl p-stack-md flex flex-col h-[300px] boot-sequence" style="animation-delay: 0.7s;">
<div class="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
<h3 class="font-label-caps text-label-caps flex items-center gap-2">
<span class="material-symbols-outlined text-secondary-container scale-75">forum</span>
                        PADDOCK CHATTER
                    </h3>
<span class="text-[10px] font-label-caps opacity-50">1.2K ACTIVE DATA POINTS</span>
</div>
<div class="flex-grow space-y-4 overflow-y-auto pr-2 custom-scrollbar">
<div class="flex gap-3">
<div class="w-8 h-8 rounded-sm bg-surface-container-highest border border-white/5 flex-shrink-0 flex items-center justify-center font-data-mono text-[10px] text-primary">#01</div>
<div>
<p class="font-label-caps text-[10px] text-secondary-container">F1_FAN_001</p>
<p class="text-body-sm font-body-sm opacity-80">Hamilton closing the gap in S2! DRS might not be enough here.</p>
</div>
</div>
<div class="flex gap-3">
<div class="w-8 h-8 rounded-sm bg-surface-container-highest border border-white/5 flex-shrink-0 flex items-center justify-center font-data-mono text-[10px] text-primary">#02</div>
<div>
<p class="font-label-caps text-[10px] text-primary">RACE_STRAT_MASTER</p>
<p class="text-body-sm font-body-sm opacity-80">Ferrari needs to pit Leclerc now if they want to cover the undercut.</p>
</div>
</div>
<div class="flex gap-3">
<div class="w-8 h-8 rounded-sm bg-surface-container-highest border border-white/5 flex-shrink-0 flex items-center justify-center font-data-mono text-[10px] text-primary">#03</div>
<div>
<p class="font-label-caps text-[10px] text-secondary-container">GRID_WATCHER</p>
<p class="text-body-sm font-body-sm opacity-80">Yellow flag in Sector 1? Looks like a spin for Sargeant.</p>
</div>
</div>
</div>
</div>
<!-- Global Vote Display Card -->
<div class="glass-panel rounded-xl p-stack-lg border-white/10 relative overflow-hidden flex flex-col justify-center boot-sequence" style="animation-delay: 0.8s;">
<div class="absolute inset-0 scanline-overlay opacity-5"></div>
<h3 class="font-label-caps text-label-caps text-on-surface-variant mb-6">GLOBAL FAN ENGAGEMENT</h3>
<div class="space-y-4">
<div class="flex justify-between items-end mb-1">
<span class="text-xs font-bold">DRIVER OF THE DAY</span>
<span class="font-data-mono text-primary text-sm">MAX VERSTAPPEN</span>
</div>
<div class="h-12 w-full bg-white/5 rounded flex overflow-hidden">
<div class="h-full bg-secondary-container/80 w-[42%] flex items-center px-4"><span class="font-data-mono text-[10px] text-black font-bold">VER 42%</span></div>
<div class="h-full bg-primary/80 w-[38%] flex items-center px-4"><span class="font-data-mono text-[10px] text-black font-bold">LEC 38%</span></div>
<div class="h-full bg-white/20 w-[20%] flex items-center px-4"><span class="font-data-mono text-[10px] text-white font-bold">HAM 20%</span></div>
</div>
<p class="text-[10px] font-label-caps text-on-surface-variant text-center mt-2">TOTAL VOTES: 824,192 • UPDATING LIVE</p>
</div>
</div>
</section>
</main>`;
}

export function initPage() {}
