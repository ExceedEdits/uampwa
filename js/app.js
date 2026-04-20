// ============================================================
// DATA
// ============================================================

const GRADES = [
  { subject: 'Cálculo II',           code: 'MAT204', n1: 7.5, n2: 8.0,  nf: 7.75, status: 'cursando'    },
  { subject: 'Física Experimental',  code: 'FIS102', n1: 6.0, n2: null, nf: null, status: 'cursando'    },
  { subject: 'Programação I',        code: 'CC101',  n1: 9.5, n2: 9.0,  nf: 9.25, status: 'aprovado'   },
  { subject: 'Álgebra Linear',       code: 'MAT201', n1: 5.5, n2: 7.0,  nf: 6.25, status: 'aprovado'   },
  { subject: 'Inglês Instrumental',  code: 'LET101', n1: 4.0, n2: null, nf: null, status: 'recuperacao' },
  { subject: 'Ética e Cidadania',    code: 'HUM101', n1: 8.0, n2: 9.0,  nf: 8.50, status: 'aprovado'   },
];

const SCHEDULE = {
  seg: [
    { time: '08:00', end: '10:00', subject: 'Cálculo II',          room: 'B204',       professor: 'Prof. Carlos Mendes',    color: 'blue'   },
    { time: '10:00', end: '12:00', subject: 'Física Experimental', room: 'Lab. 3',     professor: 'Prof.ª Ana Lima',        color: 'purple' },
    { time: '14:00', end: '16:00', subject: 'Programação I',       room: 'Lab. Info 2',professor: 'Prof. Roberto Souza',    color: 'green'  },
  ],
  ter: [
    { time: '08:00', end: '10:00', subject: 'Álgebra Linear',      room: 'A101',       professor: 'Prof. Marcos Costa',     color: 'orange' },
    { time: '14:00', end: '16:00', subject: 'Inglês Instrumental', room: 'C305',       professor: 'Prof.ª Sarah Johnson',   color: 'pink'   },
  ],
  qua: [
    { time: '08:00', end: '10:00', subject: 'Cálculo II',          room: 'B204',       professor: 'Prof. Carlos Mendes',    color: 'blue'   },
    { time: '10:00', end: '12:00', subject: 'Programação I',       room: 'Lab. Info 2',professor: 'Prof. Roberto Souza',    color: 'green'  },
    { time: '19:00', end: '21:00', subject: 'Ética e Cidadania',   room: 'D102',       professor: 'Prof.ª Claudia Reis',    color: 'teal'   },
  ],
  qui: [
    { time: '08:00', end: '10:00', subject: 'Álgebra Linear',      room: 'A101',       professor: 'Prof. Marcos Costa',     color: 'orange' },
    { time: '10:00', end: '12:00', subject: 'Física Experimental', room: 'Lab. 3',     professor: 'Prof.ª Ana Lima',        color: 'purple' },
  ],
  sex: [
    { time: '14:00', end: '16:00', subject: 'Inglês Instrumental', room: 'C305',       professor: 'Prof.ª Sarah Johnson',   color: 'pink'   },
    { time: '16:00', end: '18:00', subject: 'Ética e Cidadania',   room: 'D102',       professor: 'Prof.ª Claudia Reis',    color: 'teal'   },
  ],
  sab: [],
};

const NOTICES = [
  { id: 1, category: 'academic',  label: 'Acadêmico',  urgent: true,  date: '18/04/2026',
    title: 'Rematrícula aberta até 30/04',
    body:  'Acesse o SIGA para realizar sua rematrícula para o próximo semestre. Atenção ao prazo!' },
  { id: 2, category: 'financial', label: 'Financeiro', urgent: false, date: '15/04/2026',
    title: 'Boleto de Maio disponível',
    body:  'O boleto referente ao mês de maio já está disponível para download no portal financeiro.' },
  { id: 3, category: 'academic',  label: 'Acadêmico',  urgent: false, date: '12/04/2026',
    title: 'Semana de Provas — Calendário N2',
    body:  'Confira o calendário das provas N2 disponível na secretaria e no portal acadêmico.' },
  { id: 4, category: 'general',   label: 'Geral',      urgent: false, date: '10/04/2026',
    title: 'Feira de Estágios 2025',
    body:  'Mais de 50 empresas participarão da Feira de Estágios no dia 25/04. Inscreva-se!' },
  { id: 5, category: 'financial', label: 'Financeiro', urgent: false, date: '05/04/2026',
    title: 'Desconto para pagamento antecipado',
    body:  'Pague a mensalidade até o dia 5 e ganhe 5% de desconto. Válido para todos os cursos.' },
  { id: 6, category: 'general',   label: 'Geral',      urgent: false, date: '03/04/2026',
    title: 'Biblioteca: novos horários',
    body:  'A biblioteca central passa a funcionar de segunda a sábado das 7h às 22h a partir de 20/04.' },
];

// ============================================================
// ACTIVE DATA (localStorage com fallback nos defaults acima)
// ============================================================

function loadData(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) || fallback; }
  catch { return fallback; }
}

let activeGrades   = loadData('portal-grades',   GRADES);
let activeSchedule = loadData('portal-schedule',  SCHEDULE);
let activeNotices  = loadData('portal-notices',   NOTICES);

// ============================================================
// STYLE MAPS
// ============================================================

const CLASS_COLORS = {
  blue:   { border: 'border-blue-500',   time: 'text-blue-700'   },
  purple: { border: 'border-purple-500', time: 'text-purple-700' },
  green:  { border: 'border-green-500',  time: 'text-green-700'  },
  orange: { border: 'border-orange-500', time: 'text-orange-700' },
  pink:   { border: 'border-pink-500',   time: 'text-pink-700'   },
  teal:   { border: 'border-teal-500',   time: 'text-teal-700'   },
};

const NOTICE_COLORS = {
  academic:  { chip: 'bg-yellow-100 text-yellow-700', border: 'border-yellow-400' },
  financial: { chip: 'bg-blue-100 text-blue-700',     border: 'border-blue-400'   },
  general:   { chip: 'bg-gray-100 text-gray-500',     border: 'border-gray-300'   },
};

const GRADE_STATUS = {
  aprovado:    { cls: 'badge-aprovado',    label: 'Aprovado'    },
  reprovado:   { cls: 'badge-reprovado',   label: 'Reprovado'   },
  cursando:    { cls: 'badge-cursando',    label: 'Em curso'    },
  recuperacao: { cls: 'badge-recuperacao', label: 'Recuperação' },
};

// ============================================================
// RENDER: Grades
// ============================================================

function renderGrades() {
  const container = document.getElementById('grades-list');
  container.innerHTML = activeGrades.map(g => {
    const { cls, label } = GRADE_STATUS[g.status] || GRADE_STATUS.cursando;
    const fmt = v => v !== null ? v.toFixed(1) : '—';
    return `
      <div class="card">
        <div class="flex items-start justify-between mb-3">
          <div>
            <p class="font-semibold text-gray-800">${g.subject}</p>
            <p class="text-xs text-gray-400">${g.code}</p>
          </div>
          <span class="text-xs font-bold px-2.5 py-1 rounded-full ${cls} flex-shrink-0 ml-2">${label}</span>
        </div>
        <div class="grid grid-cols-3 gap-2">
          <div class="bg-gray-50 rounded-xl p-2.5 text-center">
            <p class="text-xs text-gray-400 mb-0.5">N1</p>
            <p class="font-bold text-gray-800">${fmt(g.n1)}</p>
          </div>
          <div class="bg-gray-50 rounded-xl p-2.5 text-center">
            <p class="text-xs text-gray-400 mb-0.5">N2</p>
            <p class="font-bold text-gray-800">${fmt(g.n2)}</p>
          </div>
          <div class="bg-blue-50 rounded-xl p-2.5 text-center">
            <p class="text-xs text-blue-400 mb-0.5">Média</p>
            <p class="font-bold text-blue-800">${fmt(g.nf)}</p>
          </div>
        </div>
      </div>`;
  }).join('');
}

// ============================================================
// RENDER: Schedule
// ============================================================

let activeDay = 'seg';

function renderSchedule(day) {
  const container = document.getElementById('schedule-list');
  const classes = activeSchedule[day] || [];

  if (classes.length === 0) {
    container.innerHTML = `
      <div class="text-center py-14 text-gray-400">
        <svg class="w-14 h-14 mx-auto mb-3 opacity-30" fill="currentColor" viewBox="0 0 24 24">
          <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/>
        </svg>
        <p class="font-semibold text-gray-500">Sem aulas neste dia</p>
        <p class="text-sm mt-1">Aproveite para estudar ou descansar!</p>
      </div>`;
    return;
  }

  container.innerHTML = classes.map(cls => {
    const colors = CLASS_COLORS[cls.color] || CLASS_COLORS.blue;
    return `
      <div class="card flex items-center gap-4 border-l-4 ${colors.border}">
        <div class="text-center min-w-[56px] flex-shrink-0">
          <p class="${colors.time} font-bold">${cls.time}</p>
          <p class="text-gray-400 text-xs">${cls.end}</p>
        </div>
        <div class="min-w-0">
          <p class="font-semibold text-gray-800 truncate">${cls.subject}</p>
          <p class="text-xs text-gray-500 truncate">${cls.professor}</p>
          <p class="text-xs text-gray-400 mt-0.5">📍 ${cls.room}</p>
        </div>
      </div>`;
  }).join('');
}

// ============================================================
// RENDER: Notices
// ============================================================

let activeFilter = 'all';

function renderNotices(filter) {
  const container = document.getElementById('notices-list');
  const list = filter === 'all' ? activeNotices : activeNotices.filter(n => n.category === filter);

  if (list.length === 0) {
    container.innerHTML = `<div class="text-center py-10 text-gray-400"><p class="font-medium">Nenhum aviso nesta categoria.</p></div>`;
    return;
  }

  container.innerHTML = list.map(n => {
    const colors = NOTICE_COLORS[n.category] || NOTICE_COLORS.general;
    const urgentBadge = n.urgent
      ? '<span class="chip bg-red-100 text-red-600">Urgente</span>'
      : '';
    return `
      <div class="card border-l-4 ${colors.border}">
        <div class="flex items-center gap-2 flex-wrap mb-2">
          <span class="chip ${colors.chip}">${n.label}</span>
          ${urgentBadge}
          <span class="text-xs text-gray-400 ml-auto">${n.date}</span>
        </div>
        <p class="font-semibold text-gray-800 text-sm">${n.title}</p>
        <p class="text-xs text-gray-500 mt-1 leading-relaxed">${n.body}</p>
      </div>`;
  }).join('');
}

// ============================================================
// PROFILE MANAGEMENT
// ============================================================

const DEFAULT_PROFILE = {
  name: 'Giovanni Alves Abreu',
  course: 'Ciência da Computação',
  period: '5º Semestre',
  registration: '125111360561',
  campus: 'Paulista',
  turno: 'Matutino',
  validity: 'Dez / 2027',
  avatar: null,
};

function getInitials(name) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function loadProfile() {
  try { return { ...DEFAULT_PROFILE, ...JSON.parse(localStorage.getItem('portal-profile')) }; }
  catch { return { ...DEFAULT_PROFILE }; }
}

function saveProfileData(p) {
  localStorage.setItem('portal-profile', JSON.stringify(p));
}

function applyAvatar(src) {
  ['hero-avatar', 'card-avatar', 'menu-avatar'].forEach(id => {
    const img = document.getElementById(id);
    if (!img) return;
    img.src = src || 'icons/avatar.jpg';
    img.style.display = '';
  });
}

function generateQR(text) {
  const el = document.getElementById('student-qrcode');
  if (!el) return;
  el.innerHTML = '';
  if (typeof QRCode !== 'undefined') {
    new QRCode(el, { text, width: 120, height: 120, colorDark: '#004f46', colorLight: '#ffffff' });
  }
}

function applyProfile(p) {
  const initials = getInitials(p.name);
  const barcodeText = p.registration + '-' + p.period.replace('º Semestre', 'SEM').replace(/\s/g, '') + '-' + p.validity.replace(/\D/g, '').slice(-4);

  document.getElementById('hero-name').textContent = p.name;
  document.getElementById('hero-course').textContent = p.course + ' · ' + p.period;
  document.getElementById('hero-initials').textContent = initials;

  document.getElementById('card-name').textContent = p.name;
  document.getElementById('card-registration').textContent = p.registration;
  document.getElementById('card-course').textContent = p.course;
  document.getElementById('card-period').textContent = p.period;
  document.getElementById('card-validity').textContent = p.validity;
  document.getElementById('card-turno').textContent = p.turno;
  document.getElementById('card-campus').textContent = p.campus;
  document.getElementById('card-barcode-text').textContent = barcodeText;
  generateQR(barcodeText);

  document.getElementById('menu-initials').textContent = initials;
  document.getElementById('menu-profile-name').textContent = p.name;
  document.getElementById('menu-profile-course').textContent = p.course;
  document.getElementById('form-name').value = p.name;
  document.getElementById('form-registration').value = p.registration;
  document.getElementById('form-course').value = p.course;
  document.getElementById('form-period').value = p.period;
  document.getElementById('form-validity').value = p.validity;
  document.getElementById('form-campus').value = p.campus;
  document.getElementById('form-turno').value = p.turno;

  applyAvatar(p.avatar);
}

// ============================================================
// NAVIGATION
// ============================================================

const SECTIONS = ['inicio', 'carteirinha', 'notas', 'horarios', 'avisos', 'menu'];

function showSection(id) {
  SECTIONS.forEach(s => {
    const el = document.getElementById('sec-' + s);
    if (el) el.classList.toggle('hidden', s !== id);
  });
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active-nav', btn.dataset.section === id);
  });
  window.scrollTo({ top: 0, behavior: 'instant' });
}

document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => showSection(btn.dataset.section));
});

// ============================================================
// DAY TABS
// ============================================================

document.querySelectorAll('.day-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.day-tab').forEach(t => t.classList.remove('active-day'));
    tab.classList.add('active-day');
    activeDay = tab.dataset.day;
    renderSchedule(activeDay);
  });
});

// ============================================================
// NOTICE FILTERS
// ============================================================

document.querySelectorAll('.notice-filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.notice-filter').forEach(b => b.classList.remove('active-filter'));
    btn.classList.add('active-filter');
    activeFilter = btn.dataset.filter;
    renderNotices(activeFilter);
  });
});

// ============================================================
// PWA INSTALL PROMPT
// ============================================================

let deferredPrompt = null;
const installBanner  = document.getElementById('install-banner');
const installBtn     = document.getElementById('install-btn');
const installDismiss = document.getElementById('install-dismiss');

window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredPrompt = e;
  installBanner.classList.remove('hidden');
});

installBtn.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  const { outcome } = await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBanner.classList.add('hidden');
});

installDismiss.addEventListener('click', () => {
  installBanner.classList.add('hidden');
});

window.addEventListener('appinstalled', () => {
  installBanner.classList.add('hidden');
});

// ============================================================
// PHOTO CHANGE
// ============================================================

document.getElementById('change-photo-btn').addEventListener('click', () => {
  document.getElementById('photo-input').click();
});

document.getElementById('photo-input').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    const p = loadProfile();
    p.avatar = ev.target.result;
    saveProfileData(p);
    applyAvatar(ev.target.result);
  };
  reader.readAsDataURL(file);
});

// ============================================================
// SAVE PROFILE
// ============================================================

document.getElementById('save-profile-btn').addEventListener('click', () => {
  const current = loadProfile();
  const updated = {
    ...current,
    name:         document.getElementById('form-name').value.trim(),
    registration: document.getElementById('form-registration').value.trim(),
    course:       document.getElementById('form-course').value.trim(),
    period:       document.getElementById('form-period').value.trim(),
    validity:     document.getElementById('form-validity').value.trim(),
    campus:       document.getElementById('form-campus').value.trim(),
    turno:        document.getElementById('form-turno').value.trim(),
  };
  saveProfileData(updated);
  applyProfile(updated);

  const btn = document.getElementById('save-profile-btn');
  btn.textContent = '✓ Alterações salvas!';
  btn.classList.add('opacity-60');
  setTimeout(() => {
    btn.textContent = 'Salvar alterações';
    btn.classList.remove('opacity-60');
  }, 2000);
});

// ============================================================
// ACCORDION TOGGLE
// ============================================================

function toggleAccordion(id) {
  document.getElementById(id).classList.toggle('hidden');
  const icon = document.getElementById(id + '-icon');
  if (icon) icon.classList.toggle('rotate-180');
}

// ============================================================
// EDITOR: Matérias
// ============================================================

function renderMateriasEditor() {
  document.getElementById('materias-list').innerHTML = activeGrades.map((g, i) => `
    <div>
      <p class="text-xs text-gray-400 mb-1">${g.code}</p>
      <input data-index="${i}" type="text" value="${g.subject.replace(/"/g, '&quot;')}"
        class="w-full px-3 py-2 bg-gray-50 rounded-xl text-sm text-gray-800 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400">
    </div>`).join('');
}

document.getElementById('save-materias-btn').addEventListener('click', () => {
  const nameMap = {};
  document.querySelectorAll('#materias-list input').forEach(input => {
    const i = parseInt(input.dataset.index);
    const oldName = activeGrades[i].subject;
    const newName = input.value.trim() || oldName;
    if (oldName !== newName) nameMap[oldName] = newName;
    activeGrades[i].subject = newName;
  });
  Object.values(activeSchedule).forEach(day =>
    day.forEach(cls => { if (nameMap[cls.subject]) cls.subject = nameMap[cls.subject]; })
  );
  localStorage.setItem('portal-grades',   JSON.stringify(activeGrades));
  localStorage.setItem('portal-schedule', JSON.stringify(activeSchedule));
  renderGrades();
  renderSchedule(activeDay);
  const btn = document.getElementById('save-materias-btn');
  btn.textContent = '✓ Salvo!';
  btn.classList.add('opacity-60');
  setTimeout(() => { btn.textContent = 'Salvar matérias'; btn.classList.remove('opacity-60'); }, 2000);
});

// ============================================================
// EDITOR: Avisos
// ============================================================

const CATEGORY_LABELS = { academic: 'Acadêmico', financial: 'Financeiro', general: 'Geral' };

function renderAvisosEditor() {
  document.getElementById('avisos-editor-list').innerHTML = activeNotices.map((n, i) => `
    <div class="bg-gray-50 rounded-2xl p-3 space-y-2">
      <div class="flex items-center gap-2 flex-wrap">
        <select data-index="${i}" data-field="category"
          class="text-xs bg-white rounded-lg px-2 py-1.5 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400">
          <option value="academic"  ${n.category==='academic' ?'selected':''}>Acadêmico</option>
          <option value="financial" ${n.category==='financial'?'selected':''}>Financeiro</option>
          <option value="general"   ${n.category==='general'  ?'selected':''}>Geral</option>
        </select>
        <label class="flex items-center gap-1 text-xs text-gray-500">
          <input type="checkbox" data-index="${i}" data-field="urgent" ${n.urgent?'checked':''} class="accent-blue-600"> Urgente
        </label>
        <input data-index="${i}" data-field="date" type="text" value="${n.date}"
          class="text-xs bg-white rounded-lg px-2 py-1.5 border border-gray-200 w-24 ml-auto focus:outline-none focus:ring-2 focus:ring-blue-400">
        <button onclick="deleteAviso(${i})" class="text-red-400 text-xl leading-none">&times;</button>
      </div>
      <input data-index="${i}" data-field="title" type="text" value="${n.title.replace(/"/g,'&quot;')}" placeholder="Título"
        class="w-full px-3 py-2 bg-white rounded-xl text-sm text-gray-800 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400">
      <textarea data-index="${i}" data-field="body" rows="2" placeholder="Texto do aviso"
        class="w-full px-3 py-2 bg-white rounded-xl text-sm text-gray-800 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none">${n.body}</textarea>
    </div>`).join('');
}

function deleteAviso(i) {
  activeNotices.splice(i, 1);
  renderAvisosEditor();
}

document.getElementById('add-aviso-btn').addEventListener('click', () => {
  activeNotices.unshift({
    id: Date.now(), category: 'general', label: 'Geral', urgent: false,
    date: new Date().toLocaleDateString('pt-BR'), title: 'Novo aviso', body: '',
  });
  renderAvisosEditor();
});

document.getElementById('save-avisos-btn').addEventListener('click', () => {
  document.querySelectorAll('#avisos-editor-list [data-index]').forEach(el => {
    const i = parseInt(el.dataset.index);
    if (i >= activeNotices.length) return;
    const field = el.dataset.field;
    if (el.type === 'checkbox') {
      activeNotices[i][field] = el.checked;
    } else {
      activeNotices[i][field] = el.value.trim();
      if (field === 'category') activeNotices[i].label = CATEGORY_LABELS[el.value] || el.value;
    }
  });
  localStorage.setItem('portal-notices', JSON.stringify(activeNotices));
  renderNotices(activeFilter);
  const btn = document.getElementById('save-avisos-btn');
  btn.textContent = '✓ Salvo!';
  btn.classList.add('opacity-60');
  setTimeout(() => { btn.textContent = 'Salvar avisos'; btn.classList.remove('opacity-60'); }, 2000);
});

// ============================================================
// SERVICE WORKER REGISTRATION
// ============================================================

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('service-worker.js')
      .catch(err => console.warn('SW registration failed:', err));
  });
}

// ============================================================
// INIT
// ============================================================

renderGrades();
renderSchedule(activeDay);
renderNotices(activeFilter);
renderMateriasEditor();
renderAvisosEditor();
applyProfile(loadProfile());
