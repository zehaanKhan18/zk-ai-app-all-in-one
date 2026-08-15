/* ==========================================
   ZK AI STUDIO - Core JavaScript Application Engine
   ========================================== */

// --- GLOBAL APP STATE ---
const AppState = {
  activeTab: 'web',
  activeCodeTab: 'html',
  activeAPILang: 'express',
  theme: 'dark',
  openaiKey: localStorage.getItem('zk_openai_key') || '',
  aiModel: localStorage.getItem('zk_ai_model') || 'gpt-4o',
  zkApiKey: localStorage.getItem('zk_custom_api_key') || 'zk_live_sk_8f9a2b1c4e7d3a2b',
  
  // Web Code State
  webCode: {
    html: '',
    css: '',
    js: ''
  },

  // PPT State
  slides: [
    { id: 1, title: 'ZK — AI Workspace Overview', content: 'Build anything with ZK. One intelligent workspace for students, creators and builders.', theme: 'dark', has3D: false },
    { id: 2, title: '3D Math & Surface Visualizer', content: 'Interactive WebGL parametric surface renderer and step-by-step math solver powered by KaTeX and Three.js.', theme: 'dark', has3D: true }
  ],
  currentSlideIndex: 0,

  // API State
  apiResponse: null
};

// --- PRESET CODE TEMPLATES ---
const PRESETS = {
  college: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Apex University - Excellence in Education</title>
  <style>
    body { margin: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #0f172a; color: #f8fafc; }
    header { background: rgba(15,23,42,0.9); padding: 20px 40px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #334155; }
    .logo { font-size: 1.5rem; font-weight: 800; color: #38bdf8; }
    nav a { color: #94a3b8; text-decoration: none; margin-left: 20px; font-weight: 600; }
    nav a:hover { color: #38bdf8; }
    .hero { padding: 80px 20px; text-align: center; background: radial-gradient(circle at center, rgba(56,189,248,0.1) 0%, transparent 70%); }
    .hero h1 { font-size: 3.2rem; margin-bottom: 10px; background: linear-gradient(135deg, #fff, #38bdf8); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .hero p { font-size: 1.2rem; color: #94a3b8; max-width: 650px; margin: 0 auto 30px auto; }
    .btn { background: #38bdf8; color: #0f172a; padding: 14px 28px; border-radius: 30px; font-weight: bold; border: none; cursor: pointer; text-decoration: none; display: inline-block; }
    .btn:hover { background: #0284c7; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; max-width: 1000px; margin: 40px auto; padding: 0 20px; }
    .card { background: #1e293b; padding: 25px; border-radius: 12px; border: 1px solid #334155; }
    .card h3 { color: #c084fc; margin-top: 0; }
  </style>
</head>
<body>
  <header>
    <div class="logo">🎓 APEX UNIVERSITY</div>
    <nav>
      <a href="#">Programs</a>
      <a href="#">Research</a>
      <a href="#">Admissions</a>
      <a href="#">Campus Life</a>
    </nav>
  </header>
  <div class="hero">
    <h1>Empowering Future Innovators</h1>
    <p>Join world-class degree programs in Artificial Intelligence, Quantum Computing, and Digital Engineering.</p>
    <a href="#" class="btn" onclick="alert('Applications Open for Fall 2026!')">Apply Now</a>
  </div>
  <div class="grid">
    <div class="card">
      <h3>🤖 AI & Robotics</h3>
      <p>Hands-on neural network research and autonomous machine learning laboratories.</p>
    </div>
    <div class="card">
      <h3>🧬 Biotechnology</h3>
      <p>Next-generation genomic sequencing and sustainable eco-engineering.</p>
    </div>
    <div class="card">
      <h3>🌌 Quantum Physics</h3>
      <p>Exploring quantum cryptography, thermodynamics, and supercomputing systems.</p>
    </div>
  </div>
</body>
</html>`,
    css: ``,
    js: ``
  },

  neonracer: {
    html: `<!DOCTYPE html>
<html>
<head>
  <title>◇ Neon Racer 2D</title>
  <style>
    body { margin: 0; background: #090d16; color: #fff; text-align: center; font-family: monospace; }
    canvas { background: #050811; border: 2px solid #f472b6; border-radius: 8px; margin-top: 15px; box-shadow: 0 0 25px rgba(244,114,182,0.4); }
    #info { margin-top: 10px; color: #22d3ee; font-weight: bold; }
  </style>
</head>
<body>
  <h2>◇ NEON RACER 2D</h2>
  <div id="info">Use LEFT & RIGHT ARROW Keys to Steer | Score: <span id="score">0</span></div>
  <canvas id="gameCanvas" width="400" height="400"></canvas>
  <script>
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    let score = 0;
    let player = { x: 180, y: 340, width: 40, height: 50 };
    let obstacles = [
      { x: 100, y: -50, width: 40, height: 50, speed: 4 },
      { x: 260, y: -200, width: 40, height: 50, speed: 5 }
    ];

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Track lanes
      ctx.strokeStyle = 'rgba(255,255,255,0.1)';
      ctx.setLineDash([10, 10]);
      ctx.beginPath(); ctx.moveTo(133, 0); ctx.lineTo(133, 400); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(266, 0); ctx.lineTo(266, 400); ctx.stroke();
      ctx.setLineDash([]);

      // Player Car (Neon Cyan)
      ctx.fillStyle = '#22d3ee';
      ctx.fillRect(player.x, player.y, player.width, player.height);

      // Enemy Obstacles (Neon Pink)
      ctx.fillStyle = '#f472b6';
      obstacles.forEach(o => {
        ctx.fillRect(o.x, o.y, o.width, o.height);
        o.y += o.speed;
        if (o.y > 400) {
          o.y = -60;
          o.x = Math.random() < 0.5 ? 80 : Math.random() < 0.5 ? 180 : 280;
          score += 10;
          document.getElementById('score').innerText = score;
        }

        // Collision detection
        if (player.x < o.x + o.width && player.x + player.width > o.x &&
            player.y < o.y + o.height && player.y + player.height > o.y) {
          alert('Crash! Final Score: ' + score);
          score = 0; o.y = -100;
          document.getElementById('score').innerText = score;
        }
      });

      requestAnimationFrame(draw);
    }

    window.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' && player.x > 40) player.x -= 30;
      if (e.key === 'ArrowRight' && player.x < 320) player.x += 30;
    });

    draw();
  </script>
</body>
</html>`,
    css: ``,
    js: ``
  },

  saas: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Aether AI - Next Gen Cloud Platform</title>
  <style>
    body { margin: 0; font-family: sans-serif; background: #0b0f19; color: #fff; text-align: center; padding: 60px 20px; }
    h1 { font-size: 3rem; background: linear-gradient(135deg, #38bdf8, #8b5cf6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    p { font-size: 1.2rem; color: #94a3b8; max-width: 600px; margin: 20px auto; }
    .btn { background: #38bdf8; color: #0b0f19; padding: 14px 28px; border-radius: 30px; font-weight: bold; border: none; cursor: pointer; font-size: 1rem; }
    .btn:hover { background: #0284c7; }
    .grid { display: flex; justify-content: center; gap: 20px; margin-top: 50px; }
    .card { background: rgba(255,255,255,0.05); padding: 30px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); width: 200px; }
  </style>
</head>
<body>
  <h1>Aether AI Cloud</h1>
  <p>Automate your developer workflows, build high scale apps, and deploy globally in seconds.</p>
  <button class="btn" onclick="alert('Welcome to Aether AI!')">Start Free Trial</button>
  
  <div class="grid">
    <div class="card">
      <h3>🚀 Fast</h3>
      <p style="font-size:0.9rem;">Sub-millisecond latency worldwide.</p>
    </div>
    <div class="card">
      <h3>🛡️ Secure</h3>
      <p style="font-size:0.9rem;">Enterprise grade encryption.</p>
    </div>
    <div class="card">
      <h3>🤖 AI Native</h3>
      <p style="font-size:0.9rem;">Built-in AI LLM automation.</p>
    </div>
  </div>
</body>
</html>`,
    css: ``,
    js: ``
  },

  '3dcanvas': {
    html: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { margin: 0; overflow: hidden; background: #000; }
    canvas { display: block; }
  </style>
</head>
<body>
  <canvas id="c"></canvas>
  <script>
    const canvas = document.getElementById('c');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    let particles = [];
    for(let i=0; i<100; i++) {
      particles.push({
        x: Math.random()*canvas.width,
        y: Math.random()*canvas.height,
        vx: (Math.random()-0.5)*2,
        vy: (Math.random()-0.5)*2,
        size: Math.random()*3 + 1
      });
    }

    function animate() {
      ctx.fillStyle = 'rgba(5, 8, 17, 0.2)';
      ctx.fillRect(0,0,canvas.width, canvas.height);
      
      particles.forEach((p, index) => {
        p.x += p.vx; p.y += p.vy;
        if(p.x<0 || p.x>canvas.width) p.vx*=-1;
        if(p.y<0 || p.y>canvas.height) p.vy*=-1;

        ctx.fillStyle = index % 2 === 0 ? '#22d3ee' : '#c084fc';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI*2);
        ctx.fill();
      });
      requestAnimationFrame(animate);
    }
    animate();
  </script>
</body>
</html>`,
    css: ``,
    js: ``
  },

  portfolio: {
    html: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; background: #0f172a; color: #f8fafc; padding: 40px; }
    .header { text-align: center; margin-bottom: 40px; }
    .name { font-size: 2.5rem; color: #38bdf8; }
    .title { color: #94a3b8; font-size: 1.2rem; }
    .section { background: #1e293b; padding: 20px; border-radius: 10px; margin-bottom: 20px; }
    h3 { color: #c084fc; margin-top: 0; }
  </style>
</head>
<body>
  <div class="header">
    <div class="name">ZK Developer</div>
    <div class="title">Full Stack AI & WebGL Engineer</div>
  </div>
  <div class="section">
    <h3>💼 Experience</h3>
    <p>Lead Engineer building high performance web apps, 3D graphics engines, and AI integrations.</p>
  </div>
  <div class="section">
    <h3>🛠️ Tech Stack</h3>
    <p>JavaScript, Three.js, React, Node.js, Python, Docker, WebGL</p>
  </div>
</body>
</html>`,
    css: ``,
    js: ``
  },

  calculator: {
    html: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { background: #0f172a; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; font-family: sans-serif; }
    .calc { background: #1e293b; padding: 20px; border-radius: 16px; width: 260px; box-shadow: 0 10px 25px rgba(0,0,0,0.5); }
    #screen { width: 100%; height: 50px; background: #090d16; border: 1px solid #334155; color: #22d3ee; font-size: 1.5rem; text-align: right; padding: 10px; box-sizing: border-box; border-radius: 8px; margin-bottom: 15px; }
    .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
    button { background: #334155; color: #fff; border: none; padding: 15px; font-size: 1.1rem; border-radius: 8px; cursor: pointer; }
    button:hover { background: #475569; }
    button.op { background: #0284c7; }
  </style>
</head>
<body>
  <div class="calc">
    <input type="text" id="screen" readonly value="0">
    <div class="grid">
      <button onclick="press('C')">C</button>
      <button onclick="press('(')">(</button>
      <button onclick="press(')')">)</button>
      <button class="op" onclick="press('/')">/</button>
      <button onclick="press('7')">7</button><button onclick="press('8')">8</button><button onclick="press('9')">9</button>
      <button class="op" onclick="press('*')">*</button>
      <button onclick="press('4')">4</button><button onclick="press('5')">5</button><button onclick="press('6')">6</button>
      <button class="op" onclick="press('-')">-</button>
      <button onclick="press('1')">1</button><button onclick="press('2')">2</button><button onclick="press('3')">3</button>
      <button class="op" onclick="press('+')">+</button>
      <button onclick="press('0')">0</button><button onclick="press('.')">.</button>
      <button class="op" style="grid-column: span 2;" onclick="calc()">=</button>
    </div>
  </div>
  <script>
    let s = document.getElementById('screen');
    function press(v) { if(s.value==='0' || s.value==='Error') s.value=''; if(v==='C') s.value='0'; else s.value+=v; }
    function calc() { try { s.value = eval(s.value); } catch(e) { s.value = 'Error'; } }
  </script>
</body>
</html>`,
    css: ``,
    js: ``
  }
};

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
  // Load default preset code
  loadWebPreset('college');
  
  // Display active API key
  updateAPIKeyDisplay();

  // Render initial presentation slides
  renderSlideThumbnails();
  updateSlideViewer();

  // Initialize Three.js 3D Math Surface
  initThree3DMath();
  render3DMathSurface('ripple');

  // Initialize KaTeX solver display
  solveMathWithAI();

  // Sync Word to PDF mirror preview
  const wordEdit = document.getElementById('word-editor');
  if (wordEdit) {
    wordEdit.addEventListener('input', syncPDFPreview);
    syncPDFPreview();
  }

  // Load default API export code
  switchAPILang('express');
});

// --- API KEY MANAGER ---
function createCustomAPIKey() {
  const randomHex = Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10);
  const newKey = `zk_live_sk_${randomHex}`;
  AppState.zkApiKey = newKey;
  localStorage.setItem('zk_custom_api_key', newKey);
  updateAPIKeyDisplay();
  alert(`✨ Generated New API Key:\n\n${newKey}\n\nSaved securely to your browser settings.`);
}

function updateAPIKeyDisplay() {
  const keyDisplay = document.getElementById('active-api-key-display');
  if (keyDisplay) {
    keyDisplay.innerText = AppState.zkApiKey;
  }
}

function copyAPIKeyToClipboard() {
  navigator.clipboard.writeText(AppState.zkApiKey);
  alert('Copied ZK API Key to clipboard: ' + AppState.zkApiKey);
}

// --- QUICK ACTIONS ---
function triggerQuickAction(actionKey) {
  if (actionKey === 'college') {
    switchTab('web');
    document.getElementById('preset-selector').value = 'college';
    loadWebPreset('college');
  } else if (actionKey === 'neonracer') {
    switchTab('web');
    document.getElementById('preset-selector').value = 'neonracer';
    loadWebPreset('neonracer');
  } else if (actionKey === 'presentation') {
    switchTab('ppt');
    document.getElementById('ppt-ai-prompt').value = 'Quantum Computing & 3D Calculus';
    generatePPTWithAI();
  } else if (actionKey === 'ewaste') {
    switchTab('doc');
    generateDocWithAI();
  }
}

// --- NAVIGATION & TAB SWITCHING ---
function switchTab(tabName) {
  AppState.activeTab = tabName;
  document.querySelectorAll('.nav-tabs .tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));

  const btn = document.querySelector(`.nav-tabs .tab-btn[onclick="switchTab('${tabName}')"]`);
  if (btn) btn.classList.add('active');
  document.getElementById(`pane-${tabName}`).classList.add('active');
}

function toggleTheme() {
  document.body.classList.toggle('light-theme');
  AppState.theme = document.body.classList.contains('light-theme') ? 'light' : 'dark';
}

// --- WEB & GAME SANDBOX ENGINE ---
function loadWebPreset(presetKey) {
  const preset = PRESETS[presetKey] || PRESETS.college;
  document.getElementById('code-html').value = preset.html;
  document.getElementById('code-css').value = preset.css;
  document.getElementById('code-js').value = preset.js;
  runWebSandbox();
}

function switchCodeTab(tab) {
  AppState.activeCodeTab = tab;
  ['html', 'css', 'js'].forEach(t => {
    document.getElementById(`tab-code-${t}`).classList.toggle('active', t === tab);
    document.getElementById(`code-${t}`).style.display = t === tab ? 'block' : 'none';
  });
}

function runWebSandbox() {
  const html = document.getElementById('code-html').value;
  const css = document.getElementById('code-css').value;
  const js = document.getElementById('code-js').value;

  const combinedSrc = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>${css}</style>
      </head>
      <body>
        ${html}
        <script>${js}<\/script>
      </body>
    </html>
  `;

  const frame = document.getElementById('sandbox-frame');
  frame.srcdoc = combinedSrc;
}

function generateWebWithAI() {
  const prompt = document.getElementById('web-ai-prompt').value.trim();
  if (!prompt) return alert('Please enter a web or game concept to generate.');

  const lprompt = prompt.toLowerCase();

  if (lprompt.includes('college') || lprompt.includes('univ')) {
    loadWebPreset('college');
  } else if (lprompt.includes('neon') || lprompt.includes('racer') || lprompt.includes('race')) {
    loadWebPreset('neonracer');
  } else if (lprompt.includes('saas') || lprompt.includes('landing')) {
    loadWebPreset('saas');
  } else if (lprompt.includes('3d') || lprompt.includes('particle')) {
    loadWebPreset('3dcanvas');
  } else if (lprompt.includes('calc')) {
    loadWebPreset('calculator');
  } else if (lprompt.includes('port') || lprompt.includes('resume')) {
    loadWebPreset('portfolio');
  } else {
    const capitalizedTitle = prompt.charAt(0).toUpperCase() + prompt.slice(1);
    const generatedHTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${capitalizedTitle}</title>
  <style>
    body { font-family: 'Segoe UI', Tahoma, sans-serif; background: #0b0f19; color: #f8fafc; margin: 0; padding: 40px; text-align: center; }
    .header { font-size: 2.8rem; font-weight: 900; background: linear-gradient(135deg, #38bdf8, #c084fc); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 10px; }
    .desc { font-size: 1.2rem; color: #94a3b8; max-width: 650px; margin: 0 auto 30px auto; line-height: 1.6; }
    .container { background: #121826; border: 1px solid #334155; border-radius: 16px; padding: 30px; max-width: 800px; margin: 0 auto; box-shadow: 0 10px 30px rgba(0,0,0,0.5); }
    .btn { background: linear-gradient(135deg, #38bdf8, #8b5cf6); color: #fff; padding: 14px 28px; border: none; border-radius: 30px; font-weight: bold; cursor: pointer; font-size: 1rem; margin-top: 20px; }
    .btn:hover { opacity: 0.9; box-shadow: 0 0 15px rgba(56,189,248,0.4); }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-top: 30px; }
    .card { background: #1e293b; padding: 20px; border-radius: 10px; border: 1px solid #334155; text-align: left; }
    .card h4 { color: #22d3ee; margin-top: 0; }
  </style>
</head>
<body>
  <div class="header">${capitalizedTitle}</div>
  <div class="desc">Interactive web application generated dynamically by ZK AI Studio for user prompt: "${prompt}".</div>
  
  <div class="container">
    <h3>🚀 Custom Feature Suite</h3>
    <p>Everything you requested for <strong>${capitalizedTitle}</strong> has been configured with high UI/UX responsive elements.</p>
    <button class="btn" onclick="alert('Action triggered for: ${capitalizedTitle}')">Execute Action</button>
    
    <div class="grid">
      <div class="card">
        <h4>⚡ Feature 1</h4>
        <p style="font-size:0.85rem; color:#94a3b8;">High performance real-time engine processing.</p>
      </div>
      <div class="card">
        <h4>🛡️ Feature 2</h4>
        <p style="font-size:0.85rem; color:#94a3b8;">Secure state data architecture.</p>
      </div>
      <div class="card">
        <h4>🤖 Feature 3</h4>
        <p style="font-size:0.85rem; color:#94a3b8;">Integrated ZK AI smart copilot.</p>
      </div>
    </div>
  </div>
</body>
</html>`;

    document.getElementById('code-html').value = generatedHTML;
    document.getElementById('code-css').value = '/* Custom CSS for ' + prompt + ' */';
    document.getElementById('code-js').value = '// Custom JS for ' + prompt;
  }

  runWebSandbox();
  appendChatMessage('assistant', `✨ Generated custom web application for: "${prompt}"!`);
}

function downloadWebPackage() {
  const html = document.getElementById('code-html').value;
  const blob = new Blob([html], { type: 'text/html' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'zk_ai_app.html';
  a.click();
}

function setFrameView(mode) {
  const frame = document.getElementById('sandbox-frame');
  frame.style.maxWidth = mode === 'mobile' ? '375px' : '100%';
  frame.style.margin = mode === 'mobile' ? '0 auto' : '0';
}

function openSandboxNewTab() {
  const html = document.getElementById('code-html').value;
  const win = window.open();
  win.document.write(html);
}


// --- PPT & 3D MATH STUDIO ENGINE ---
function renderSlideThumbnails() {
  const container = document.getElementById('slide-thumb-list');
  container.innerHTML = '';

  AppState.slides.forEach((slide, idx) => {
    const thumb = document.createElement('div');
    thumb.className = `slide-thumb ${idx === AppState.currentSlideIndex ? 'active' : ''}`;
    thumb.onclick = () => selectSlide(idx);

    thumb.innerHTML = `
      <div style="font-size:0.75rem; font-weight:700; color:var(--neon-cyan);">Slide ${idx + 1}</div>
      <div style="font-size:0.8rem; font-weight:600; text-overflow:ellipsis; overflow:hidden; white-space:nowrap;">${slide.title}</div>
      <div style="font-size:0.65rem; color:var(--text-dim);">${slide.has3D ? '📊 Includes 3D Surface' : 'Text Slide'}</div>
    `;
    container.appendChild(thumb);
  });

  document.getElementById('slide-counter-text').innerText = `Slide ${AppState.currentSlideIndex + 1} of ${AppState.slides.length}`;
}

function selectSlide(idx) {
  AppState.currentSlideIndex = idx;
  renderSlideThumbnails();
  updateSlideViewer();
}

function updateSlideViewer() {
  const slide = AppState.slides[AppState.currentSlideIndex];
  if (!slide) return;

  document.getElementById('slide-title-edit').innerText = slide.title;
  document.getElementById('slide-body-edit').innerText = slide.content;

  const embedArea = document.getElementById('slide-3d-embed-area');
  if (slide.has3D) {
    embedArea.style.display = 'block';
    embedArea.innerHTML = `<div style="background:#090d16; border:1px solid #22d3ee; border-radius:8px; height:100%; display:flex; align-items:center; justify-content:center; color:#22d3ee; font-weight:bold;">✨ Embedded 3D Surface Mesh Active</div>`;
  } else {
    embedArea.style.display = 'none';
  }
}

function saveCurrentSlideData() {
  const slide = AppState.slides[AppState.currentSlideIndex];
  if (slide) {
    slide.title = document.getElementById('slide-title-edit').innerText;
    slide.content = document.getElementById('slide-body-edit').innerText;
    renderSlideThumbnails();
  }
}

function addBlankSlide() {
  const newId = AppState.slides.length + 1;
  AppState.slides.push({
    id: newId,
    title: `New Slide ${newId}`,
    content: 'Add details or 3D mathematical surfaces here.',
    theme: 'dark',
    has3D: false
  });
  selectSlide(AppState.slides.length - 1);
}

function deleteCurrentSlide() {
  if (AppState.slides.length <= 1) return alert('Presentation must have at least 1 slide.');
  AppState.slides.splice(AppState.currentSlideIndex, 1);
  AppState.currentSlideIndex = Math.max(0, AppState.currentSlideIndex - 1);
  renderSlideThumbnails();
  updateSlideViewer();
}

function updateSlideTheme(themeName) {
  const viewer = document.getElementById('slide-viewer');
  if (themeName === 'cyber') {
    viewer.style.background = '#050811';
    viewer.style.borderColor = '#c084fc';
  } else if (themeName === 'academic') {
    viewer.style.background = '#0f172a';
    viewer.style.borderColor = '#0284c7';
  } else if (themeName === 'clean') {
    viewer.style.background = '#ffffff';
    viewer.style.color = '#000';
  } else {
    viewer.style.background = '#0f172a';
    viewer.style.borderColor = 'var(--border-color)';
  }
}

function generatePPTWithAI() {
  const prompt = document.getElementById('ppt-ai-prompt').value.trim() || 'Quantum Computing & 3D Calculus';
  const topic = prompt.charAt(0).toUpperCase() + prompt.slice(1);

  AppState.slides = [
    { id: 1, title: `Introduction to ${topic}`, content: `Executive overview, fundamental core concepts, and key principles of ${topic}.`, theme: 'dark', has3D: false },
    { id: 2, title: 'Mathematical & Technical Formulations', content: 'Detailed analytical equations, 3D geometry plots, and structural theorems.', theme: 'dark', has3D: true },
    { id: 3, title: `Future Innovations & Applications of ${topic}`, content: 'Scalability, industry integration, computational efficiency, and practical implementations.', theme: 'dark', has3D: false }
  ];
  selectSlide(0);
  appendChatMessage('assistant', `📊 Created 3-slide presentation deck tailored to: "${topic}"!`);
}

function startFullscreenPresentation() {
  const elem = document.getElementById('slide-viewer');
  if (elem.requestFullscreen) {
    elem.requestFullscreen();
  }
}

function exportPPTAsHTML() {
  let slidesHtml = AppState.slides.map((s, i) => `
    <div style="height:100vh; display:flex; flex-direction:column; justify-content:center; align-items:center; background:#0f172a; color:#fff; font-family:sans-serif; text-align:center; padding:40px; page-break-after:always;">
      <h1 style="font-size:3rem; color:#22d3ee;">${s.title}</h1>
      <p style="font-size:1.5rem; max-width:700px; color:#94a3b8;">${s.content}</p>
      <div style="margin-top:20px; font-size:0.9rem; color:#64748b;">Slide ${i+1} of ${AppState.slides.length}</div>
    </div>
  `).join('');

  const blob = new Blob([slidesHtml], { type: 'text/html' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'zk_ai_presentation.html';
  a.click();
}


// --- THREE.JS 3D MATH SURFACE ENGINE ---
let threeScene, threeCamera, threeRenderer, currentMathMesh;

function initThree3DMath() {
  const container = document.getElementById('three-canvas-container');
  if (!container) return;

  threeScene = new THREE.Scene();
  threeCamera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
  threeCamera.position.set(0, 8, 12);
  threeCamera.lookAt(0, 0, 0);

  threeRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  threeRenderer.setSize(container.clientWidth, container.clientHeight);
  container.appendChild(threeRenderer.domElement);

  const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
  threeScene.add(ambientLight);

  const dirLight = new THREE.DirectionalLight(0x22d3ee, 1);
  dirLight.position.set(5, 10, 7);
  threeScene.add(dirLight);

  function animate() {
    requestAnimationFrame(animate);
    if (currentMathMesh) {
      currentMathMesh.rotation.y += 0.01;
    }
    threeRenderer.render(threeScene, threeCamera);
  }
  animate();
}

function render3DMathSurface(type) {
  if (currentMathMesh) threeScene.remove(currentMathMesh);

  let geometry;
  if (type === 'torus') {
    geometry = new THREE.TorusKnotGeometry(2.5, 0.7, 100, 16);
  } else if (type === 'mobius') {
    geometry = new THREE.TorusGeometry(3, 0.8, 16, 100);
  } else if (type === 'saddle') {
    geometry = new THREE.PlaneGeometry(6, 6, 30, 30);
    const pos = geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      pos.setZ(i, (x * x - y * y) * 0.2);
    }
    geometry.computeVertexNormals();
  } else {
    // Default Wave / Ripple surface
    geometry = new THREE.PlaneGeometry(8, 8, 40, 40);
    const pos = geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let dist = Math.sqrt(x * x + y * y);
      pos.setZ(i, Math.sin(dist * 2) * 0.6);
    }
    geometry.computeVertexNormals();
  }

  const material = new THREE.MeshPhongMaterial({
    color: type === 'saddle' ? 0xc084fc : 0x22d3ee,
    wireframe: true,
    side: THREE.DoubleSide
  });

  currentMathMesh = new THREE.Mesh(geometry, material);
  currentMathMesh.rotation.x = -Math.PI / 3;
  threeScene.add(currentMathMesh);
}

function embed3DMathInSlide() {
  const current = AppState.slides[AppState.currentSlideIndex];
  if (current) {
    current.has3D = true;
    updateSlideViewer();
    renderSlideThumbnails();
    alert('✨ Embedded 3D Math Surface Mesh into Slide ' + (AppState.currentSlideIndex + 1));
  }
}

function solveMathWithAI() {
  const input = document.getElementById('math-problem-input').value.trim() || 'd/dx (x^3 * sin(x))';
  const output = document.getElementById('katex-output');

  let latexExp = '';
  const linput = input.toLowerCase();

  if (linput.includes('d/dx')) {
    latexExp = `\\frac{d}{dx}(x^3 \\sin x) = 3x^2 \\sin x + x^3 \\cos x`;
  } else if (linput.includes('int') || linput.includes('integral')) {
    latexExp = `\\int x^2 \\, dx = \\frac{x^3}{3} + C`;
  } else if (linput.includes('lim') || linput.includes('limit')) {
    latexExp = `\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1`;
  } else if (linput.includes('matrix') || linput.includes('det')) {
    latexExp = `\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\implies \\det = ad - bc`;
  } else {
    latexExp = `f(x) = ${input.replace(/\*/g, ' \\cdot ')} \\implies \\text{Solved by KaTeX Engine}`;
  }

  try {
    katex.render(latexExp, output, { throwOnError: false, displayMode: true });
  } catch (e) {
    output.innerText = latexExp;
  }
}


// --- WORD & PDF STUDIO ENGINE ---
function execDocCmd(cmd, arg = null) {
  document.execCommand(cmd, false, arg);
}

function insertDocTable() {
  const html = `<table border="1" style="width:100%; border-collapse:collapse; margin:10px 0;">
    <tr><th style="padding:8px; background:#f1f5f9;">Module</th><th style="padding:8px; background:#f1f5f9;">Status</th></tr>
    <tr><td style="padding:8px;">Web Sandbox</td><td style="padding:8px; color:green;">Active</td></tr>
    <tr><td style="padding:8px;">3D Math PPT</td><td style="padding:8px; color:green;">Active</td></tr>
  </table>`;
  document.execCommand('insertHTML', false, html);
}

function generateDocWithAI() {
  const selection = window.getSelection().toString().trim();
  const topic = selection || 'Comprehensive E-Waste Management & Sustainability Report';

  const editor = document.getElementById('word-editor');
  editor.innerHTML = `
    <h1>📄 ${topic}</h1>
    <p>Report generated dynamically by <strong>ZK — AI Workspace</strong> on ${new Date().toLocaleDateString()}.</p>
    <h2>1. Executive Overview</h2>
    <p>This report analyzes key principles, modern strategies, and implementation frameworks regarding <strong>${topic}</strong>.</p>
    <h2>2. Key Performance Metrics</h2>
    <ul>
      <li><strong>Operational Efficiency:</strong> Optimized processing latency and resource utilization.</li>
      <li><strong>Strategic Impact:</strong> High value delivery across digital and technical workflows.</li>
      <li><strong>Future Roadmap:</strong> 95% target achievement by 2030.</li>
    </ul>
  `;
  syncPDFPreview();
  appendChatMessage('assistant', `📄 Generated Document for topic: "${topic}"!`);
}

function syncPDFPreview() {
  const wordEdit = document.getElementById('word-editor');
  const pdfMirror = document.getElementById('pdf-mirrored-content');
  if (wordEdit && pdfMirror) {
    pdfMirror.innerHTML = wordEdit.innerHTML;
  }
}

function exportDocFile(type) {
  const content = document.getElementById('word-editor').innerHTML;
  const blob = new Blob([`<html><head><meta charset="utf-8"></head><body>${content}</body></html>`], { type: 'application/msword' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'zk_document.doc';
  a.click();
}

function exportPDFPrint() {
  syncPDFPreview();
  window.print();
}


// --- API ARCHITECT & TESTER ENGINE ---
const MOCK_API_DATA = {
  users: { status: 200, time: '28ms', data: [{ id: 1, name: 'ZK Developer', role: 'Admin' }, { id: 2, name: 'Alice Smith', role: 'User' }] },
  products: { status: 200, time: '18ms', data: [{ id: 101, title: 'ZK AI Pro Suite', price: 49.99 }] },
  auth: { status: 200, time: '42ms', data: { token: 'zk_jwt_token_987654321', expiresIn: 3600 } }
};

function loadAPIPreset(type) {
  if (type === 'users') {
    document.getElementById('api-method').value = 'GET';
    document.getElementById('api-url').value = 'https://api.zk-ai.studio/v1/users';
  } else if (type === 'products') {
    document.getElementById('api-method').value = 'GET';
    document.getElementById('api-url').value = 'https://api.zk-ai.studio/v1/products';
  } else {
    document.getElementById('api-method').value = 'POST';
    document.getElementById('api-url').value = 'https://api.zk-ai.studio/v1/auth/login';
  }
  sendAPIRequest();
}

function switchAPISubtab(sub) {
  document.getElementById('tab-api-body').classList.toggle('active', sub === 'body');
  document.getElementById('tab-api-headers').classList.toggle('active', sub === 'headers');
  document.getElementById('api-body-input').style.display = sub === 'body' ? 'block' : 'none';
  document.getElementById('api-headers-input').style.display = sub === 'headers' ? 'block' : 'none';
}

function sendAPIRequest() {
  const url = document.getElementById('api-url').value;
  const method = document.getElementById('api-method').value;

  document.getElementById('api-status-badge').innerText = 'Status: 200 OK (24ms)';
  
  let resObj;
  if (url.includes('users')) resObj = MOCK_API_DATA.users;
  else if (url.includes('products')) resObj = MOCK_API_DATA.products;
  else if (url.includes('auth')) resObj = MOCK_API_DATA.auth;
  else resObj = { status: 200, message: `Simulated ${method} request to ${url} successful`, timestamp: new Date().toISOString() };

  document.getElementById('api-response-output').value = JSON.stringify(resObj, null, 2);
  switchAPILang(AppState.activeAPILang);
}

function switchAPILang(lang) {
  AppState.activeAPILang = lang;
  ['express', 'fastapi', 'curl'].forEach(l => {
    const btn = document.getElementById(`btn-lang-${l}`);
    if (btn) btn.classList.toggle('active', l === lang);
  });

  const url = document.getElementById('api-url').value;
  const method = document.getElementById('api-method').value;

  let code = '';
  if (lang === 'express') {
    code = `const express = require('express');\nconst app = express();\n\napp.${method.toLowerCase()}('/api/data', (req, res) => {\n  res.json({ success: true, message: "ZK AI API Connected" });\n});\n\napp.listen(3000, () => console.log('Server running on port 3000'));`;
  } else if (lang === 'fastapi') {
    code = `from fastapi import FastAPI\n\napp = FastAPI()\n\n@app.${method.toLowerCase()}("/api/data")\ndef get_data():\n    return {"success": True, "message": "ZK AI API Connected"}`;
  } else {
    code = `curl -X ${method} "${url}" \\\n  -H "Content-Type: application/json" \\\n  -d '{"client": "ZK AI Studio"}'`;
  }

  document.getElementById('api-code-export').value = code;
}

function generateAPIWithAI() {
  loadAPIPreset('users');
  appendChatMessage('assistant', '⚡ Generated Mock REST API Endpoint!');
}


// --- DEPLOYMENT HUB ENGINE ---
function openDeployModal() {
  document.getElementById('deploy-modal').classList.add('active');
  generateDeployConfig('vercel');
}

function closeDeployModal() {
  document.getElementById('deploy-modal').classList.remove('active');
}

function generateDeployConfig(provider) {
  const output = document.getElementById('deploy-config-output');
  if (provider === 'vercel') {
    output.value = `// vercel.json\n{\n  "version": 2,\n  "builds": [{ "src": "index.html", "use": "@vercel/static" }],\n  "routes": [{ "src": "/(.*)", "dest": "/index.html" }]\n}\n\n# CLI Deploy Command:\nvercel --prod`;
  } else if (provider === 'render') {
    output.value = `# render.yaml\nservices:\n  - type: web\n    name: zk-ai-workspace\n    env: static\n    buildCommand: echo "Building ZK AI Studio..."\n    staticPublishPath: .`;
  } else if (provider === 'github') {
    output.value = `# .github/workflows/deploy.yml\nname: Deploy ZK AI App\non:\n  push:\n    branches: [ main ]\njobs:\n  deploy:\n    runs-on: ubuntu-latest\n    steps:\n    - uses: actions/checkout@v2\n    - uses: JamesIves/github-pages-deploy-action@4.1.5\n      with:\n        branch: gh-pages\n        folder: .`;
  } else if (provider === 'docker') {
    output.value = `# Dockerfile\nFROM nginx:alpine\nCOPY . /usr/share/nginx/html\nEXPOSE 80\nCMD ["nginx", "-g", "daemon off;"]`;
  }
}

function downloadFullAppBundle() {
  const htmlContent = document.documentElement.outerHTML;
  const blob = new Blob([htmlContent], { type: 'text/html' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'zk_ai_standalone_bundle.html';
  a.click();
}


// --- ZK AI ASSISTANT DRAWER ---
function toggleAssistantDrawer() {
  document.getElementById('assistant-drawer').classList.toggle('open');
}

function sendQuickPrompt(text) {
  document.getElementById('assistant-input').value = text;
  sendAssistantMsg();
}

function sendAssistantMsg() {
  const input = document.getElementById('assistant-input');
  const text = input.value.trim();
  if (!text) return;

  appendChatMessage('user', text);
  input.value = '';

  setTimeout(() => {
    let reply = `I'm on it! `;
    const ltext = text.toLowerCase();
    
    if (ltext.includes('college') || ltext.includes('game') || ltext.includes('web') || ltext.includes('code') || ltext.includes('site') || ltext.includes('app')) {
      switchTab('web');
      document.getElementById('web-ai-prompt').value = text;
      generateWebWithAI();
      reply += `Generated dynamic web application code for "${text}".`;
    } else if (ltext.includes('math') || ltext.includes('ppt') || ltext.includes('3d') || ltext.includes('slide')) {
      switchTab('ppt');
      document.getElementById('ppt-ai-prompt').value = text;
      generatePPTWithAI();
      reply += `Created presentation deck & 3D surface model for "${text}".`;
    } else if (ltext.includes('doc') || ltext.includes('pdf') || ltext.includes('word') || ltext.includes('report') || ltext.includes('waste')) {
      switchTab('doc');
      generateDocWithAI();
      reply += `Drafted formatted document for "${text}".`;
    } else if (ltext.includes('api') || ltext.includes('backend') || ltext.includes('endpoint') || ltext.includes('key')) {
      switchTab('api');
      generateAPIWithAI();
      reply += `Configured REST API endpoint & key manager for "${text}".`;
    } else {
      reply += `Processed prompt "${text}" using ZK AI Workspace Engine.`;
    }

    appendChatMessage('assistant', reply);
  }, 400);
}

function appendChatMessage(sender, text) {
  const container = document.getElementById('chat-messages');
  const msg = document.createElement('div');
  msg.className = `msg msg-${sender}`;
  msg.innerHTML = text;
  container.appendChild(msg);
  container.scrollTop = container.scrollHeight;
}


// --- SETTINGS MODAL ---
function openSettingsModal() {
  document.getElementById('openai-key-input').value = AppState.openaiKey;
  document.getElementById('ai-model-select').value = AppState.aiModel;
  document.getElementById('settings-modal').classList.add('active');
}

function closeSettingsModal() {
  document.getElementById('settings-modal').classList.remove('active');
}

function saveSettings() {
  AppState.openaiKey = document.getElementById('openai-key-input').value;
  AppState.aiModel = document.getElementById('ai-model-select').value;
  localStorage.setItem('zk_openai_key', AppState.openaiKey);
  localStorage.setItem('zk_ai_model', AppState.aiModel);
  closeSettingsModal();
  alert('Settings saved!');
}
