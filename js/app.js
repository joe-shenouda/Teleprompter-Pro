// Minimal app bootstrap for Teleprompter PRO
// Keeps the project modular so features can be added later.

const app = document.getElementById('app');

app.innerHTML = `
  <div class="topbar">
    <div style="font-weight:700">Teleprompter PRO</div>
    <div class="controls">
      <button class="button" id="startBtn">Start</button>
      <button class="button" id="stopBtn" style="background:#d0463b">Stop</button>
    </div>
  </div>
  <div class="preview" id="preview">
    <div id="placeholder" style="opacity:0.6;text-align:center;max-width:80%;">Your teleprompter text will appear here.</div>
  </div>
`;

// Placeholder behavior (no teleprompter logic yet)
document.getElementById('startBtn').addEventListener('click', () => {
  const p = document.getElementById('placeholder');
  p.style.opacity = '1';
  p.textContent = 'This is a placeholder — teleprompter functionality will be added here.';
});
document.getElementById('stopBtn').addEventListener('click', () => {
  const p = document.getElementById('placeholder');
  p.style.opacity = '0.6';
  p.textContent = 'Your teleprompter text will appear here.';
});
