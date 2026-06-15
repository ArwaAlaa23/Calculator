/* ===========================
   ARWA CALC — script.js
   =========================== */

const disp = document.getElementById('display');
const expr = document.getElementById('expression');
const logo = document.getElementById('logo');
let isDark = true;
let logoColorIdx = 0;

/* ── Button definitions ── */
const buttons = [
  { l: 'sin',   t: 'sci',  a: () => addFunc('sin')  },
  { l: 'cos',   t: 'sci',  a: () => addFunc('cos')  },
  { l: 'tan',   t: 'sci',  a: () => addFunc('tan')  },
  { l: 'sin⁻¹', t: 'sci',  a: () => addFunc('asin') },
  { l: 'cos⁻¹', t: 'sci',  a: () => addFunc('acos') },
  { l: 'tan⁻¹', t: 'sci',  a: () => addFunc('atan') },
  { l: 'log',   t: 'sci',  a: () => addFunc('log')  },
  { l: '√',     t: 'sci',  a: () => addFunc('sqrt') },
  { l: 'x²',    t: 'sci',  a: () => add('**2')      },
  { l: 'ln',    t: 'sci',  a: () => addFunc('ln')   },
  { l: 'AC',    t: 'util', a: () => clearDisp()      },
  { l: 'DE',    t: 'util', a: () => deleteLast()     },
  { l: '9',     t: 'num',  a: () => add('9')         },
  { l: '8',     t: 'num',  a: () => add('8')         },
  { l: '7',     t: 'num',  a: () => add('7')         },
  { l: '÷',     t: 'op',   a: () => add('/')         },
  { l: '×',     t: 'op',   a: () => add('*')         },
  { l: '6',     t: 'num',  a: () => add('6')         },
  { l: '5',     t: 'num',  a: () => add('5')         },
  { l: '4',     t: 'num',  a: () => add('4')         },
  { l: '−',     t: 'op',   a: () => add('-')         },
  { l: '+',     t: 'op',   a: () => add('+')         },
  { l: '3',     t: 'num',  a: () => add('3')         },
  { l: '2',     t: 'num',  a: () => add('2')         },
  { l: '1',     t: 'num',  a: () => add('1')         },
  { l: '.',     t: 'num',  a: () => add('.')         },
  { l: '0',     t: 'num',  a: () => add('0')         },
  { l: '(',     t: 'op',   a: () => add('(')         },
  { l: ')',     t: 'op',   a: () => add(')')         },
  { l: '=',     t: 'eq',   a: () => calculate()      },
];

/* ── Build grid ── */
const grid = document.getElementById('btnGrid');
buttons.forEach(b => {
  const btn = document.createElement('button');
  btn.className = 'cbtn ' + b.t;
  btn.textContent = b.l;
  btn.onclick = (e) => { createRipple(e, btn); b.a(); };
  grid.appendChild(btn);
});

/* ── Ripple effect ── */
function createRipple(e, btn) {
  const r = document.createElement('span');
  r.className = 'ripple';
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  r.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size / 2}px;top:${e.clientY - rect.top - size / 2}px`;
  btn.appendChild(r);
  setTimeout(() => r.remove(), 600);
}

/* ── Math functions ── */
function toRad(x) { return x * Math.PI / 180; }
function sin(x)   { return Math.sin(toRad(x)); }
function cos(x)   { return Math.cos(toRad(x)); }
function tan(x)   { return Math.tan(toRad(x)); }
function asin(x)  { return Math.asin(x) * 180 / Math.PI; }
function acos(x)  { return Math.acos(x) * 180 / Math.PI; }
function atan(x)  { return Math.atan(x) * 180 / Math.PI; }
function sqrt(x)  { return Math.sqrt(x); }
function log(x)   { return Math.log10(x); }
function ln(x)    { return Math.log(x); }

/* ── Calculator actions ── */
function add(v)      { disp.value += v; animateDisplay(); }
function addFunc(n)  { disp.value += n + '('; animateDisplay(); }
function clearDisp() { expr.textContent = ''; disp.value = ''; animateDisplay(); }
function deleteLast(){ disp.value = disp.value.slice(0, -1); animateDisplay(); }

function calculate() {
  try {
    expr.textContent = disp.value;
    disp.value = parseFloat(eval(disp.value).toFixed(10));
    animateDisplay(true);
  } catch {
    disp.value = 'Error';
    disp.style.color = '#f0997b';
    setTimeout(() => { disp.style.color = '#c8fae4'; disp.value = ''; }, 1200);
  }
}

function animateDisplay(isResult) {
  if (isResult) {
    disp.style.transform = 'scale(1.04)';
    disp.style.color = '#ffffff';
    disp.style.textShadow = '0 0 30px rgba(93,202,165,0.8)';
    setTimeout(() => {
      disp.style.transform = '';
      disp.style.color = '#c8fae4';
      disp.style.textShadow = '0 0 20px rgba(93,202,165,0.4)';
    }, 350);
  } else {
    disp.style.transform = 'scale(1.01)';
    setTimeout(() => { disp.style.transform = ''; }, 100);
  }
}

/* ── Dark / Light mode ── */
const darkLogoColors  = ['#b0abf0', '#5dcaa5', '#f0997b', '#fac775', '#85b7eb'];
const lightLogoColors = ['#534ab7', '#0f6e56', '#993c1d', '#854f0b', '#185fa5'];

function toggleMode() {
  isDark = !isDark;
  const calc    = document.getElementById('calc');
  const btn     = document.getElementById('modeBtn');
  const shadowEl = document.getElementById('shadowEl');
  logoColorIdx  = (logoColorIdx + 1) % darkLogoColors.length;

  if (!isDark) {
    document.body.classList.replace('dark', 'light');
    calc.style.background  = 'linear-gradient(160deg,#d8ddf0 0%,#c8ceea 40%,#bcc3e0 100%)';
    calc.style.borderTop   = '1.5px solid rgba(255,255,255,0.9)';
    calc.style.borderLeft  = '1.5px solid rgba(255,255,255,0.7)';
    calc.style.borderRight = '1.5px solid rgba(0,0,0,0.15)';
    calc.style.borderBottom= '1.5px solid rgba(0,0,0,0.2)';
    btn.style.background   = 'linear-gradient(145deg,rgba(0,0,0,0.06),rgba(0,0,0,0.02))';
    btn.style.borderColor  = 'rgba(0,0,0,0.2)';
    btn.style.color        = '#2a2d45';
    btn.textContent        = '☀️';
    logo.style.color       = lightLogoColors[logoColorIdx];
    logo.style.textShadow  = '0 0 12px rgba(83,74,183,0.3)';
    shadowEl.style.background = 'rgba(0,0,0,0.35)';
  } else {
    document.body.classList.replace('light', 'dark');
    calc.style.background  = 'linear-gradient(160deg,#23273f 0%,#1a1d30 40%,#13162a 100%)';
    calc.style.borderTop   = '1.5px solid rgba(255,255,255,0.18)';
    calc.style.borderLeft  = '1.5px solid rgba(255,255,255,0.10)';
    calc.style.borderRight = '1.5px solid rgba(0,0,0,0.4)';
    calc.style.borderBottom= '1.5px solid rgba(0,0,0,0.5)';
    btn.style.background   = 'linear-gradient(145deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))';
    btn.style.borderColor  = 'rgba(255,255,255,0.15)';
    btn.style.color        = '#fff';
    btn.textContent        = '🌙';
    logo.style.color       = darkLogoColors[logoColorIdx];
    logo.style.textShadow  = '0 0 12px rgba(176,171,240,0.5)';
    shadowEl.style.background = 'rgba(0,0,0,0.55)';
  }
}

/* ── Three.js background particles ── */
const canvas   = document.getElementById('bgCanvas');
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
const scene    = new THREE.Scene();
const camera   = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
camera.position.set(0, 0, 8);

const particles = [];
const geo  = new THREE.SphereGeometry(0.06, 8, 8);
const cols = ['#534ab7', '#1d9e75', '#d85a30', '#5dcaa5', '#b0abf0'];

for (let i = 0; i < 60; i++) {
  const mat  = new THREE.MeshBasicMaterial({
    color: cols[Math.floor(Math.random() * cols.length)],
    transparent: true,
    opacity: 0.3 + Math.random() * 0.3
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(
    (Math.random() - 0.5) * 14,
    (Math.random() - 0.5) * 10,
    (Math.random() - 0.5) * 4
  );
  mesh.userData = {
    vx: (Math.random() - 0.5) * 0.006,
    vy: (Math.random() - 0.5) * 0.006,
    phase: Math.random() * Math.PI * 2
  };
  scene.add(mesh);
  particles.push(mesh);
}

let mx = 0, my = 0;
document.addEventListener('mousemove', e => {
  mx = (e.clientX / window.innerWidth  - 0.5) * 2;
  my = -(e.clientY / window.innerHeight - 0.5) * 2;
});

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
resize();
window.addEventListener('resize', resize);

let t = 0;
(function animate() {
  requestAnimationFrame(animate);
  t += 0.01;
  camera.position.x += (mx * 1.5 - camera.position.x) * 0.03;
  camera.position.y += (my * 1.0 - camera.position.y) * 0.03;
  camera.lookAt(0, 0, 0);
  particles.forEach(p => {
    p.position.x += p.userData.vx;
    p.position.y += p.userData.vy;
    p.position.y += Math.sin(t + p.userData.phase) * 0.003;
    if (p.position.x >  7) p.position.x = -7;
    if (p.position.x < -7) p.position.x =  7;
    if (p.position.y >  5) p.position.y = -5;
    if (p.position.y < -5) p.position.y =  5;
  });
  renderer.render(scene, camera);
})();
