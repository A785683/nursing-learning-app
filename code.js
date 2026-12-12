function saveTheme(id) { try { localStorage.setItem('nursely-theme', id); } catch (e) {} }
(function () {
  try {
    var s = localStorage.getItem('nursely-theme');
    if (s && document.getElementById(s)) document.getElementById(s).checked = true;
    var u = localStorage.getItem('nursely-user');
    if (u) {
      var nameEl = document.getElementById('dash-user-name');
      if (nameEl) nameEl.textContent = u;
      var avEl = document.getElementById('user-avatar');
      if (avEl) avEl.textContent = u.charAt(0).toUpperCase();
    }
  } catch (e) {}
})();

function setLang(lang) {
  var hi = lang === 'hi';
  document.querySelectorAll('.en-txt').forEach(function (el) { el.classList.toggle('hidden', hi); });
  document.querySelectorAll('.hi-txt').forEach(function (el) { el.classList.toggle('hidden', !hi); });
  var bEn = document.getElementById('lang-en-btn');
  var bHi = document.getElementById('lang-hi-btn');
  if (bEn && bHi) {
    bEn.style.background = !hi ? 'var(--c1)' : 'transparent';
    bEn.style.color = !hi ? 'var(--on)' : 'var(--mute)';
    bHi.style.background = hi ? 'var(--c1)' : 'transparent';
    bHi.style.color = hi ? 'var(--on)' : 'var(--mute)';
  }
}

function openSampleMCQ() {
  var panel = document.getElementById('mcq-panel');
  if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function checkMcq(correct, btn) {
  var fb = document.getElementById('mcq-feedback');
  if (!fb) return;
  fb.classList.remove('hidden');
  btn.style.borderColor = correct ? 'var(--c1)' : 'var(--c2)';
  fb.textContent = correct
    ? 'Correct! Hypokalemia allows Digoxin to bind more strongly to Na+/K+-ATPase pumps, causing toxicity.'
    : 'Not quite — low potassium (Hypokalemia) increases Digoxin binding and toxicity risk.';
}

var SEMESTER_DATA = {
  1: [
    { tag: 'SEM 1', title: 'Anatomy & Physiology', meta: '6 Credits · 12 Units' },
    { tag: 'SEM 1', title: 'Nursing Foundations I', meta: '8 Credits · Clinical Lab' },
    { tag: 'SEM 2', title: 'Applied Biochemistry', meta: '4 Credits · Nutrition' },
    { tag: 'SEM 2', title: 'Health & Nursing Informatics', meta: '3 Credits · Practical' }
  ],
  2: [
    { tag: 'SEM 3', title: 'Applied Microbiology', meta: '4 Credits · Infection Control' },
    { tag: 'SEM 3', title: 'Pharmacology & Pathology', meta: '6 Credits · Drug Cards' },
    { tag: 'SEM 4', title: 'Medical-Surgical Nursing I', meta: '8 Credits · Adult Health' },
    { tag: 'SEM 4', title: 'Professionalism & Ethics', meta: '2 Credits · INC Core' }
  ],
  3: [
    { tag: 'SEM 5', title: 'Child Health Nursing I', meta: '6 Credits · Pediatrics' },
    { tag: 'SEM 5', title: 'Mental Health Nursing I', meta: '5 Credits · Psychiatry' },
    { tag: 'SEM 6', title: 'Community Health Nursing I', meta: '6 Credits · Field Posting' },
    { tag: 'SEM 6', title: 'Nursing Management', meta: '4 Credits · Leadership' }
  ],
  4: [
    { tag: 'SEM 7', title: 'Midwifery & OBG Nursing', meta: '8 Credits · Labour Room' },
    { tag: 'SEM 7', title: 'Nursing Research & Stats', meta: '4 Credits · Project' },
    { tag: 'SEM 8', title: 'Internship (Clinical)', meta: '22 Weeks · Ward Rotation' },
    { tag: 'SEM 8', title: 'NORCET Readiness Prep', meta: 'Full Mock Series · INC' }
  ]
};

function selectSemester(group, btn) {
  var grid = document.getElementById('semester-grid');
  if (!grid || !SEMESTER_DATA[group]) return;
  document.querySelectorAll('.sem-tab').forEach(function (t) {
    t.style.background = 'transparent';
    t.style.color = 'var(--mute)';
  });
  if (btn) {
    btn.style.background = 'var(--c1)';
    btn.style.color = 'var(--on)';
  }
  grid.innerHTML = SEMESTER_DATA[group].map(function (item) {
    return '<div class="m" onclick="window.location.href=\'../index.html#mcq-panel\'">'
      + '<em class="not-italic inline-block px-2.5 py-0.5 rounded-full text-label-sm font-extrabold text-white tracking-wider" style="background: var(--k);">' + item.tag + '</em>'
      + '<h4 class="text-title-lg font-extrabold mt-8 mb-2">' + item.title + '</h4>'
      + '<p class="text-body-sm font-bold" style="color: var(--mute);">' + item.meta + '</p>'
      + '<span class="go">→</span>'
      + '</div>';
  }).join('');
}

function switchAuthTab(tab) {
  var isLogin = tab === 'login';
  var lf = document.getElementById('login-form');
  var sf = document.getElementById('signup-form');
  var tl = document.getElementById('tab-login');
  var ts = document.getElementById('tab-signup');
  var fb = document.getElementById('auth-feedback');
  if (lf) lf.classList.toggle('hidden', !isLogin);
  if (sf) sf.classList.toggle('hidden', isLogin);
  if (fb) fb.classList.add('hidden');
  if (tl && ts) {
    tl.style.background = isLogin ? 'var(--c1)' : 'transparent';
    tl.style.color = isLogin ? 'var(--on)' : 'var(--mute)';
    ts.style.background = !isLogin ? 'var(--c1)' : 'transparent';
    ts.style.color = !isLogin ? 'var(--on)' : 'var(--mute)';
  }
}

function handleAuthSubmit(e, mode) {
  e.preventDefault();
  var fb = document.getElementById('auth-feedback');
  var name = 'Priya';
  if (mode === 'signup') {
    var nameInput = document.getElementById('signup-name');
    if (nameInput && nameInput.value.trim()) name = nameInput.value.trim().split(' ')[0];
  } else {
    var emailInput = document.getElementById('login-email');
    if (emailInput && emailInput.value.trim()) {
      var raw = emailInput.value.trim().split('@')[0];
      name = raw.charAt(0).toUpperCase() + raw.slice(1);
    }
  }
  try { localStorage.setItem('nursely-user', name); } catch (err) {}
  if (fb) {
    fb.classList.remove('hidden');
    fb.textContent = (mode === 'signup' ? 'Account created! ' : 'Signed in! ') + 'Redirecting to your Dashboard...';
  }
  setTimeout(function () {
    window.location.href = '../student-dashboard-desktop/StudentDashboardDesktop.html';
  }, 700);
}
