// grafica.js — Chart.js visualization for Burgers equation

window.BurgersChart = (function(){
  let chart = null;
  const CTX_ID = 'burgersChart';

  const defaultOpts = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 400 },
    plugins: {
      legend: {
        labels: {
          color: '#8fa3c4',
          font: { family: "'Share Tech Mono'", size: 11 },
          boxWidth: 14,
        }
      },
      tooltip: {
        backgroundColor: 'rgba(10,22,40,0.95)',
        borderColor: 'rgba(0,212,255,0.3)',
        borderWidth: 1,
        titleColor: '#00d4ff',
        bodyColor: '#f0f4ff',
        titleFont: { family: "'Orbitron'", size: 10 },
      }
    },
    scales: {
      x: {
        ticks: { color: '#8fa3c4', font: { family: "'Share Tech Mono'", size: 10 } },
        grid: { color: 'rgba(0,212,255,0.06)' },
      },
      y: {
        ticks: { color: '#8fa3c4', font: { family: "'Share Tech Mono'", size: 10 } },
        grid: { color: 'rgba(0,212,255,0.06)' },
      }
    }
  };

  function init(labels, datasets){
    const canvas = document.getElementById(CTX_ID);
    if(!canvas) return;
    if(chart) chart.destroy();
    chart = new Chart(canvas.getContext('2d'), {
      type: 'line',
      data: { labels, datasets },
      options: defaultOpts
    });
  }

  function updateData(labels, datasets){
    if(!chart){ init(labels, datasets); return; }
    chart.data.labels = labels;
    chart.data.datasets = datasets;
    chart.update();
  }

  function generateTemperatureVsTime(T0, nu, steps, dt){
    const N = 80;
    const dx = 1/(N-1);
    const u0 = BurgersSimulator.initialCondition(N, 0.3, 0.08, T0);
    const res = BurgersSimulator.solve(u0, nu, dx, dt, steps);
    const times = res.history.map((_,i)=> (i*10*dt).toFixed(1));
    const temps = res.history.map(h=> parseFloat((Math.max(...h)).toFixed(2)));
    return { times, temps, final: res.final };
  }

  function buildDataset(label, data, color, smooth){
    return {
      label,
      data,
      borderColor: color,
      backgroundColor: color.replace(')',',0.08)').replace('rgb','rgba'),
      borderWidth: 2,
      pointRadius: 2,
      pointHoverRadius: 5,
      tension: smooth ? 0.4 : 0.1,
      fill: true,
    };
  }

  return { init, updateData, generateTemperatureVsTime, buildDataset };
})();
