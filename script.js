// ============================================================
//  script.js  –  Shared utilities, localStorage CRUD, helpers
// ============================================================

/* ---- Email validator ---- */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ---- Show / clear form errors ---- */
function showError(id, msg) {
  const el = document.getElementById(id);
  if (el) { el.textContent = msg; el.style.display = 'block'; }
}
function clearErrors(ids) {
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.textContent = ''; el.style.display = 'none'; }
  });
}

/* ---- Toggle password visibility ---- */
function togglePass(inputId, icon) {
  const inp = document.getElementById(inputId);
  if (inp.type === 'password') { inp.type = 'text'; icon.textContent = '🙈'; }
  else { inp.type = 'password'; icon.textContent = '👁'; }
}

/* ---- Auth guard – redirect if not logged in ---- */
function requireAuth() {
  const u = getCurrentUser();
  if (!u) window.location.href = 'index.html';
  return u;
}

/* ---- localStorage helpers ---- */
function getUsers()    { return JSON.parse(localStorage.getItem('al_users')    || '[]'); }
function getMaterials(){ return JSON.parse(localStorage.getItem('al_materials')|| '[]'); }
function getByproducts(){ return JSON.parse(localStorage.getItem('al_byproducts')|| '[]'); }
function getCurrentUser(){ return JSON.parse(localStorage.getItem('currentUser') || 'null'); }

function saveUsers(arr)     { localStorage.setItem('al_users',      JSON.stringify(arr)); }
function saveMaterials(arr) { localStorage.setItem('al_materials',  JSON.stringify(arr)); }
function saveByproducts(arr){ localStorage.setItem('al_byproducts', JSON.stringify(arr)); }

/* ---- Logout ---- */
function logout() {
  localStorage.removeItem('currentUser');
  window.location.href = 'index.html';
}

/* ---- Unique ID ---- */
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2); }

/* ---- Format date ---- */
function fmtDate(ts) {
  return new Date(ts).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' });
}

/* ============================================================
   SEED SAMPLE DATA  (runs once via seedSampleData())
   ============================================================ */
function seedSampleData() {
  if (localStorage.getItem('al_seeded')) return;

  // Sample users
  const users = [
    { id: uid(), name:'Admin User',  email:'admin@smartal.com',  password:'admin123', role:'admin',  status:'approved', joined: Date.now()-8640000*30 },
    { id: uid(), name:'John Refiner', email:'user@smartal.com',  password:'user123',  role:'user',   status:'approved', joined: Date.now()-8640000*10 },
    { id: uid(), name:'Priya Sharma', email:'priya@smartal.com', password:'priya123', role:'user',   status:'pending',  joined: Date.now()-8640000*2  },
  ];

  // Sample raw materials
  const materials = [
    { id: uid(), name:'Bauxite Ore',     type:'Primary',    quantity:500, unit:'kg',  addedBy:'John Refiner',  date: Date.now()-8640000*5 },
    { id: uid(), name:'Caustic Soda',    type:'Chemical',   quantity:120, unit:'L',   addedBy:'John Refiner',  date: Date.now()-8640000*4 },
    { id: uid(), name:'Limestone',       type:'Secondary',  quantity:200, unit:'kg',  addedBy:'Admin User',    date: Date.now()-8640000*3 },
    { id: uid(), name:'Recycled Scrap',  type:'Recycled',   quantity:80,  unit:'kg',  addedBy:'John Refiner',  date: Date.now()-8640000*1 },
  ];

  // Sample by-products
  const byproducts = [
    { id: uid(), name:'Red Mud',        source:'Bayer Process', quantity:310, unit:'kg', status:'pending',   date: Date.now()-8640000*4 },
    { id: uid(), name:'Silica Residue', source:'Digestion',     quantity:45,  unit:'kg', status:'processed', date: Date.now()-8640000*3 },
    { id: uid(), name:'Soda Ash',       source:'Calcination',   quantity:22,  unit:'kg', status:'pending',   date: Date.now()-8640000*2 },
  ];

  saveUsers(users);
  saveMaterials(materials);
  saveByproducts(byproducts);
  localStorage.setItem('al_seeded','1');
}