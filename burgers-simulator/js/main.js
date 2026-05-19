// main.js — global neon + utility effects

// Scanline effect (subtle)
(function(){
  const line = document.createElement('div');
  line.style.cssText = `
    position:fixed;top:0;left:0;right:0;height:2px;
    background:linear-gradient(90deg,transparent,rgba(0,212,255,0.08),transparent);
    pointer-events:none;z-index:9999;
    animation:scanline 6s linear infinite;
  `;
  document.body.appendChild(line);
})();

// Cursor glow dot
(function(){
  const dot = document.createElement('div');
  dot.style.cssText = `
    position:fixed;width:12px;height:12px;border-radius:50%;
    background:rgba(244,121,32,0.6);pointer-events:none;z-index:9998;
    transition:transform 0.1s,opacity 0.2s;
    box-shadow:0 0 8px #f47920;
    transform:translate(-50%,-50%);
    opacity:0;
  `;
  document.body.appendChild(dot);
  document.addEventListener('mousemove',e=>{
    dot.style.left = e.clientX+'px';
    dot.style.top  = e.clientY+'px';
    dot.style.opacity = '1';
  });
  document.addEventListener('mouseleave',()=>{ dot.style.opacity='0'; });
})();

// Utility: format time HH:MM:SS
window.formatTime = function(sec){
  const h = Math.floor(sec/3600).toString().padStart(2,'0');
  const m = Math.floor((sec%3600)/60).toString().padStart(2,'0');
  const s = Math.floor(sec%60).toString().padStart(2,'0');
  return `${h}:${m}:${s}`;
};
