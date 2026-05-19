// simulacion.js — Cronómetro + física Burgers (diferencias finitas)

window.BurgersSimulator = (function(){
  let timer = null;
  let elapsed = 0;
  let running = false;
  let paused = false;
  let onTick = null;

  // ── Burgers equation solver (Lax-Wendroff) ──
  function solve(u0, nu, dx, dt, steps){
    const N = u0.length;
    let u = [...u0];
    const history = [u.slice()];
    for(let t=0; t<steps; t++){
      const un = u.slice();
      for(let i=1; i<N-1; i++){
        const conv  = un[i] * (un[i]-un[i-1]) / dx;
        const diff  = nu * (un[i+1] - 2*un[i] + un[i-1]) / (dx*dx);
        u[i] = un[i] - dt*conv + dt*diff;
      }
      // boundary
      u[0] = u[N-1] = 0;
      if(t % 10 === 0) history.push(u.slice());
    }
    return { final: u, history };
  }

  // ── Create initial condition (Gaussian) ──
  function initialCondition(N, x0, sigma, amp){
    const u = [];
    for(let i=0;i<N;i++){
      const x = i/(N-1);
      u.push(amp * Math.exp(-Math.pow(x - x0, 2) / (2*sigma*sigma)));
    }
    return u;
  }

  // ── Timer ──
  function start(tickCb){
    if(running) return;
    running = true; paused = false;
    onTick = tickCb;
    let last = performance.now();
    timer = setInterval(()=>{
      const now = performance.now();
      elapsed += (now - last)/1000;
      last = now;
      if(onTick) onTick(elapsed);
    }, 100);
  }

  function pause(){
    if(!running || paused) return;
    clearInterval(timer); timer = null;
    paused = true; running = false;
  }

  function resume(tickCb){
    if(running) return;
    start(tickCb || onTick);
  }

  function reset(){
    clearInterval(timer); timer = null;
    elapsed = 0; running = false; paused = false;
    if(onTick) onTick(0);
  }

  function getElapsed(){ return elapsed; }
  function isRunning(){ return running; }
  function isPaused(){ return paused; }

  return { start, pause, resume, reset, getElapsed, isRunning, isPaused, solve, initialCondition };
})();
