// arduino.js — Web Serial API bridge for Arduino

window.ArduinoSerial = (function(){
  let port = null;
  let reader = null;
  let writer = null;
  let onData = null;
  let readLoop = false;

  async function connect(baudRate, dataCb){
    if(!('serial' in navigator)){
      log('Web Serial API no soportado en este navegador.', 'err');
      return false;
    }
    try {
      port = await navigator.serial.requestPort();
      await port.open({ baudRate: baudRate || 9600 });
      onData = dataCb;
      readLoop = true;
      startReading();
      writer = port.writable.getWriter();
      log('Conectado al puerto serial.', 'ok');
      updateBadge(true);
      return true;
    } catch(e) {
      log('Error: ' + e.message, 'err');
      return false;
    }
  }

  async function disconnect(){
    readLoop = false;
    if(reader){ try{ await reader.cancel(); } catch(_){} reader = null; }
    if(writer){ try{ writer.releaseLock(); } catch(_){} writer = null; }
    if(port){ try{ await port.close(); } catch(_){} port = null; }
    log('Desconectado.', 'err');
    updateBadge(false);
  }

  async function send(text){
    if(!writer){ log('No conectado.','err'); return; }
    const enc = new TextEncoder();
    await writer.write(enc.encode(text + '\n'));
    log('> ' + text, 'in');
  }

  async function startReading(){
    const decoder = new TextDecoderStream();
    port.readable.pipeTo(decoder.writable);
    reader = decoder.readable.getReader();
    let buf = '';
    while(readLoop){
      try {
        const { value, done } = await reader.read();
        if(done) break;
        buf += value;
        const lines = buf.split('\n');
        buf = lines.pop();
        for(const line of lines){
          const trimmed = line.trim();
          if(!trimmed) continue;
          log(trimmed, 'data');
          if(onData) onData(trimmed);
        }
      } catch(e) { break; }
    }
  }

  function log(msg, type){
    const monitor = document.getElementById('serial-monitor');
    if(!monitor) return;
    const line = document.createElement('div');
    line.className = 'serial-line type-' + (type||'data');
    const ts = document.createElement('span');
    ts.className = 'serial-timestamp';
    ts.textContent = new Date().toLocaleTimeString('es',{hour12:false});
    line.appendChild(ts);
    line.appendChild(document.createTextNode(msg));
    monitor.appendChild(line);
    monitor.scrollTop = monitor.scrollHeight;
  }

  function updateBadge(connected){
    const badge = document.getElementById('serial-badge');
    if(!badge) return;
    badge.className = 'arduino-status-badge ' + (connected ? 'badge-connected' : 'badge-disconnected');
    badge.querySelector('.badge-text').textContent = connected ? 'CONECTADO' : 'DESCONECTADO';
  }

  // Parse Arduino data format: "T:25.3,D:10,V:3.5"
  function parseArduinoData(raw){
    const out = {};
    raw.split(',').forEach(pair=>{
      const [k,v] = pair.split(':');
      if(k && v) out[k.trim()] = parseFloat(v.trim());
    });
    return out;
  }

  function isConnected(){ return port !== null; }

  return { connect, disconnect, send, log, parseArduinoData, isConnected };
})();
