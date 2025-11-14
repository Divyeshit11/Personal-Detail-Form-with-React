// =========================
// time.js
// Displays current Date & Time in footer
// =========================

(function(){
  function update(){
    const el = document.getElementById('datetime');
    if(!el) return;

    const now = new Date();
    const s = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')} `
             +`${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}:${String(now.getSeconds()).padStart(2,'0')}`;
    
    el.textContent = s;
  }

  // Update immediately, then every second
  update(); 
  setInterval(update, 1000);
})();
