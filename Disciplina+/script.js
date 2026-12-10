// Clave secreta de demostración para registrarse como Jefe/a de Estudios
const CLAVE_JEFATURA_DEMO = 'JEFATURA2026';
const STORAGE_KEY = 'disciplina_plus_demo_v1';

// Datos iniciales basados en el modelo relacional del IES María Zambrano
const INITIAL_DATA = {
  profesores: [
    {
      id_profesor: 1,
      nombre: 'Carlos',
      apellidos: 'Ruiz Mendoza',
      email: 'carlos.ruiz@iesmariazambrano.es',
      password: '1234',
      rol: 'PROFESOR'
    },
    {
      id_profesor: 2,
      nombre: 'Elena',
      apellidos: 'Morales Vega',
      email: 'jefatura@iesmariazambrano.es',
      password: '1234',
      rol: 'JEFE_ESTUDIOS'
    },
    {
      id_profesor: 3,
      nombre: 'Javier',
      apellidos: 'Sánchez Ortiz',
      email: 'javier.sanchez@iesmariazambrano.es',
      password: '1234',
      rol: 'PROFESOR'
    }
  ],
  cursos: [
    { id_curso: 1, nombre: '1º ESO', grupo: 'A', tutor: 'Carlos Ruiz Mendoza' },
    { id_curso: 2, nombre: '1º ESO', grupo: 'B', tutor: 'Javier Sánchez Ortiz' },
    { id_curso: 3, nombre: '2º ESO', grupo: 'A', tutor: 'Elena Morales Vega' },
    { id_curso: 4, nombre: '3º ESO', grupo: 'B', tutor: 'Laura Jiménez Pérez' },
    { id_curso: 5, nombre: '4º ESO', grupo: 'A', tutor: 'Miguel Torres Navarro' }
  ],
  alumnos: [
    {
      id_alumno: 101,
      nombre: 'Alejandro',
      apellidos: 'Gómez Navarro',
      id_curso: 1,
      tutor_legal: 'Marta Navarro (Madre) · 654 112 233'
    },
    {
      id_alumno: 102,
      nombre: 'Lucía',
      apellidos: 'Fernández Castro',
      id_curso: 1,
      tutor_legal: 'Antonio Fernández (Padre) · 611 445 566'
    },
    {
      id_alumno: 103,
      nombre: 'Hugo',
      apellidos: 'Martín Delgado',
      id_curso: 2,
      tutor_legal: 'Sara Delgado (Madre) · 622 778 899'
    },
    {
      id_alumno: 104,
      nombre: 'Sofía',
      apellidos: 'Romero Gil',
      id_curso: 3,
      tutor_legal: 'Pedro Romero (Padre) · 633 990 011'
    },
    {
      id_alumno: 105,
      nombre: 'Daniel',
      apellidos: 'Herrera Blanco',
      id_curso: 4,
      tutor_legal: 'Carmen Blanco (Madre) · 644 223 344'
    },
    {
      id_alumno: 106,
      nombre: 'Paula',
      apellidos: 'Vargas Serrano',
      id_curso: 5,
      tutor_legal: 'Luis Vargas (Padre) · 655 889 900'
    }
  ],
  partes: [
    {
      id_parte: 1,
      fecha: '2026-11-18',
      hora: '10:30',
      trimestre: 1,
      motivo: 'Interrupción reiterada en clase',
      aclaraciones: 'Habla continuamente pese a varias advertencias.',
      gravedad: 'Leve',
      notificado_familia: true,
      fecha_familia: '2026-11-18',
      expulsion: null,
      id_profesor: 1,
      id_alumno: 101
    },
    {
      id_parte: 2,
      fecha: '2026-11-24',
      hora: '12:15',
      trimestre: 1,
      motivo: 'Falta grave de respeto',
      aclaraciones: 'Contesta de malas formas en el cambio de clase.',
      gravedad: 'Grave',
      notificado_familia: true,
      fecha_familia: '2026-11-24',
      expulsion: {
        fecha_expulsion: '2026-11-25',
        fecha_readmision: '2026-11-27'
      },
      id_profesor: 3,
      id_alumno: 103
    },
    {
      id_parte: 3,
      fecha: '2026-12-02',
      hora: '09:15',
      trimestre: 1,
      motivo: 'Uso indebido de móvil',
      aclaraciones: 'Utilizando el teléfono móvil durante la explicación.',
      gravedad: 'Leve',
      notificado_familia: false,
      fecha_familia: '',
      expulsion: null,
      id_profesor: 1,
      id_alumno: 104
    },
    {
      id_parte: 4,
      fecha: '2026-12-04',
      hora: '11:45',
      trimestre: 1,
      motivo: 'Daños materiales en el centro',
      aclaraciones: 'Pintadas en el pupitre del aula 204.',
      gravedad: 'Grave',
      notificado_familia: true,
      fecha_familia: '2026-12-04',
      expulsion: {
        fecha_expulsion: '2026-12-09',
        fecha_readmision: '2026-12-11'
      },
      id_profesor: 2,
      id_alumno: 105
    }
  ]
};

let db = loadState();
let currentUser = null;

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DATA));
  return JSON.parse(JSON.stringify(INITIAL_DATA));
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function resetDemoData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DATA));
  db = JSON.parse(JSON.stringify(INITIAL_DATA));
  showToast('Datos de demostración restaurados.');
  if (currentUser) renderPortal();
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 3200);
}

// Navegación entre vistas principales
function navigate(viewName) {
  document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Accesos rápidos de demostración para enseñar al cliente
function demoLogin(tipo) {
  const email =
    tipo === 'jefatura'
      ? 'jefatura@iesmariazambrano.es'
      : 'carlos.ruiz@iesmariazambrano.es';
  const user = db.profesores.find((p) => p.email === email) || db.profesores[0];
  currentUser = user;
  renderPortal();
  navigate('portal');
  if (tipo === 'jefatura') {
    switchPortalTab('jefatura');
  } else {
    switchPortalTab('registrar');
  }
  showToast(`Sesión iniciada como ${user.nombre} ${user.apellidos} (${user.rol})`);
}

// Registro de usuario (Boceto 4)
function toggleJefaturaKey() {
  const checked = document.getElementById('reg-es-jefatura').checked;
  const box = document.getElementById('jefatura-key-box');
  box.classList.toggle('hidden', !checked);
}

function handleRegister(e) {
  e.preventDefault();
  const nombre = document.getElementById('reg-nombre').value.trim();
  const ap1 = document.getElementById('reg-apellido1').value.trim();
  const ap2 = document.getElementById('reg-apellido2').value.trim();
  const email = document.getElementById('reg-email').value.trim().toLowerCase();
  const password = document.getElementById('reg-password').value;
  const esJefatura = document.getElementById('reg-es-jefatura').checked;
  const claveJefatura = document.getElementById('reg-clave-jefatura').value.trim();
  const errorBox = document.getElementById('register-error');

  errorBox.classList.add('hidden');

  if (db.profesores.some((p) => p.email === email)) {
    errorBox.textContent = 'Ya existe una cuenta registrada con ese correo electrónico.';
    errorBox.classList.remove('hidden');
    return;
  }

  if (esJefatura && claveJefatura !== CLAVE_JEFATURA_DEMO) {
    errorBox.textContent = 'Contraseña de Jefe de Estudios incorrecta (para demo usa: JEFATURA2026).';
    errorBox.classList.remove('hidden');
    return;
  }

  const apellidos = `${ap1} ${ap2}`.trim();
  const nuevoProf = {
    id_profesor: Date.now(),
    nombre,
    apellidos,
    email,
    password,
    rol: esJefatura ? 'JEFE_ESTUDIOS' : 'PROFESOR'
  };

  db.profesores.push(nuevoProf);
  saveState();

  document.getElementById('welcome-fullname').textContent = `${nombre} ${apellidos}`;
  document.getElementById('welcome-role-badge').textContent =
    esJefatura ? 'Rol asignado: Jefatura de Estudios' : 'Rol asignado: Profesorado';
  document.getElementById('login-email').value = email;

  document.getElementById('form-register').reset();
  document.getElementById('jefatura-key-box').classList.add('hidden');
  navigate('welcome');
}

// Inicio de sesión (Boceto 3)
function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const password = document.getElementById('login-password').value;
  const errorBox = document.getElementById('login-error');

  errorBox.classList.add('hidden');

  const user = db.profesores.find(
    (p) => p.email.toLowerCase() === email && p.password === password
  );

  if (!user) {
    errorBox.textContent = 'Credenciales incorrectas. Prueba con los botones superiores de acceso rápido.';
    errorBox.classList.remove('hidden');
    return;
  }

  currentUser = user;
  document.getElementById('form-login').reset();
  renderPortal();
  navigate('portal');
  switchPortalTab(user.rol === 'JEFE_ESTUDIOS' ? 'jefatura' : 'registrar');
}

function logout() {
  currentUser = null;
  navigate('home');
}

// Renderizado general del Portal
function renderPortal() {
  if (!currentUser) return;

  const isJefatura = currentUser.rol === 'JEFE_ESTUDIOS';
  document.getElementById('portal-profesor-name').textContent =
    `${currentUser.nombre} ${currentUser.apellidos}`;
  document.getElementById('parte-profesor').value =
    `${currentUser.nombre} ${currentUser.apellidos}`;

  const roleTag = document.getElementById('portal-role-tag');
  roleTag.textContent = isJefatura ? 'JEFATURA DE ESTUDIOS' : 'PROFESORADO';
  roleTag.classList.toggle('jefatura', isJefatura);

  // Mostrar/ocultar botón exclusivo de Jefatura
  document
    .getElementById('tab-btn-jefatura')
    .classList.toggle('hidden', !isJefatura);

  // Fecha y hora por defecto en el formulario
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('parte-fecha').value = today;
  document.getElementById('parte-hora').value = '10:00';

  // Cargar selector de cursos
  const selectCurso = document.getElementById('parte-curso');
  selectCurso.innerHTML = db.cursos
    .map((c) => `<option value="${c.id_curso}">${c.nombre} - Grupo ${c.grupo}</option>`)
    .join('');

  filtrarAlumnosPorCurso();

  // Cargar selector historial por alumno
  const selectHistAlumno = document.getElementById('select-hist-alumno');
  selectHistAlumno.innerHTML = db.alumnos
    .map((a) => {
      const c = db.cursos.find((cur) => cur.id_curso === a.id_curso);
      return `<option value="${a.id_alumno}">${a.apellidos}, ${a.nombre} (${c ? c.nombre + ' ' + c.grupo : ''})</option>`;
    })
    .join('');

  renderMisPartes();
  renderHistorialAlumno();
  if (isJefatura) {
    populateJefaturaFilters();
    renderJefaturaPanel();
  }
}

function switchPortalTab(tabName) {
  document.querySelectorAll('.portal-tab-content').forEach((el) => el.classList.remove('active'));
  document.querySelectorAll('.btn-tab').forEach((btn) => btn.classList.remove('active'));

  const content = document.getElementById(`portal-tab-${tabName}`);
  const btn = document.getElementById(`tab-btn-${tabName}`);
  if (content) content.classList.add('active');
  if (btn) btn.classList.add('active');
}

function filtrarAlumnosPorCurso() {
  const idCurso = Number(document.getElementById('parte-curso').value);
  const alumnosCurso = db.alumnos.filter((a) => a.id_curso === idCurso);
  const selectAlumno = document.getElementById('parte-alumno');
  selectAlumno.innerHTML = alumnosCurso
    .map((a) => `<option value="${a.id_alumno}">${a.apellidos}, ${a.nombre}</option>`)
    .join('');
}

function toggleExpulsionBox() {
  const checked = document.getElementById('parte-expulsion').checked;
  document.getElementById('expulsion-dates-box').classList.toggle('hidden', !checked);
}

function toggleFechaFamilia() {
  const checked = document.getElementById('parte-notificado').checked;
  const input = document.getElementById('parte-fecha-familia');
  input.disabled = !checked;
  if (checked && !input.value) {
    input.value = new Date().toISOString().split('T')[0];
  }
}

// Guardar nuevo parte disciplinario (Boceto 5)
function handleCrearParte(e) {
  e.preventDefault();
  if (!currentUser) return;

  const checkboxes = Array.from(document.querySelectorAll('input[name="conducta"]:checked'));
  if (checkboxes.length === 0) {
    showToast('Selecciona al menos una conducta en la tabla.');
    return;
  }

  const motivos = checkboxes.map((cb) => cb.value).join(' + ');
  const esGrave = checkboxes.some((cb) => cb.dataset.gravedad === 'Grave');
  const tieneExpulsion = document.getElementById('parte-expulsion').checked;
  const fechaExp = document.getElementById('parte-fecha-expulsion').value;
  const fechaReadm = document.getElementById('parte-fecha-readmision').value;

  if (tieneExpulsion && (!fechaExp || !fechaReadm)) {
    showToast('Indica la fecha de expulsión y de readmisión.');
    return;
  }

  const nuevoParte = {
    id_parte: db.partes.length + 1,
    fecha: document.getElementById('parte-fecha').value,
    hora: document.getElementById('parte-hora').value,
    trimestre: Number(document.getElementById('parte-trimestre').value),
    motivo: motivos,
    aclaraciones: document.getElementById('parte-aclaraciones').value.trim(),
    gravedad: esGrave ? 'Grave' : 'Leve',
    notificado_familia: document.getElementById('parte-notificado').checked,
    fecha_familia: document.getElementById('parte-fecha-familia').value,
    expulsion: tieneExpulsion
      ? { fecha_expulsion: fechaExp, fecha_readmision: fechaReadm }
      : null,
    id_profesor: currentUser.id_profesor,
    id_alumno: Number(document.getElementById('parte-alumno').value)
  };

  db.partes.unshift(nuevoParte);
  saveState();

  // Reset parcial del formulario
  checkboxes.forEach((cb) => (cb.checked = false));
  document.getElementById('parte-aclaraciones').value = '';
  document.getElementById('parte-expulsion').checked = false;
  document.getElementById('expulsion-dates-box').classList.add('hidden');
  document.getElementById('parte-notificado').checked = false;
  document.getElementById('parte-fecha-familia').disabled = true;

  renderMisPartes();
  renderHistorialAlumno();
  if (currentUser.rol === 'JEFE_ESTUDIOS') {
    renderJefaturaPanel();
  }

  showToast('Parte disciplinario registrado correctamente.');
}

// Render historial propio del profesor
function renderMisPartes() {
  if (!currentUser) return;
  const misPartes = db.partes.filter((p) => p.id_profesor === currentUser.id_profesor);
  document.getElementById('count-mis-partes').textContent = `${misPartes.length} partes`;

  const tbody = document.getElementById('tbody-mis-partes');
  if (misPartes.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7">Aún no has registrado ningún parte.</td></tr>';
    return;
  }

  tbody.innerHTML = misPartes
    .map((p) => {
      const alum = db.alumnos.find((a) => a.id_alumno === p.id_alumno);
      const curso = alum ? db.cursos.find((c) => c.id_curso === alum.id_curso) : null;
      return `
        <tr>
          <td>#${p.id_parte}</td>
          <td>${p.fecha} · ${p.hora}</td>
          <td><strong>${alum ? alum.nombre + ' ' + alum.apellidos : '-'}</strong></td>
          <td>${curso ? curso.nombre + ' ' + curso.grupo : '-'}</td>
          <td><span class="${p.gravedad === 'Grave' ? 'pill-grave' : 'pill-leve'}">${p.gravedad}</span></td>
          <td>${p.motivo}</td>
          <td>${p.notificado_familia ? '<span class="pill-ok">Avisada</span>' : 'Pendiente'}</td>
        </tr>
      `;
    })
    .join('');
}

// Render historial por alumno
function renderHistorialAlumno() {
  const idAlumno = Number(document.getElementById('select-hist-alumno').value);
  const alum = db.alumnos.find((a) => a.id_alumno === idAlumno);
  if (!alum) return;

  const curso = db.cursos.find((c) => c.id_curso === alum.id_curso);
  const partesAlum = db.partes.filter((p) => p.id_alumno === idAlumno);
  const leves = partesAlum.filter((p) => p.gravedad === 'Leve').length;
  const graves = partesAlum.filter((p) => p.gravedad === 'Grave').length;

  document.getElementById('alumno-summary-banner').innerHTML = `
    <strong>${alum.nombre} ${alum.apellidos}</strong> ·
    Curso: <strong>${curso ? curso.nombre + ' ' + curso.grupo : '-'}</strong> ·
    Total partes: <strong>${partesAlum.length}</strong> (${leves} leves, ${graves} graves) ·
    Contacto familiar: <strong>${alum.tutor_legal}</strong>
  `;

  const tbody = document.getElementById('tbody-hist-alumno');
  if (partesAlum.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6">Este alumno/a no tiene partes registrados.</td></tr>';
    return;
  }

  tbody.innerHTML = partesAlum
    .map((p) => {
      const prof = db.profesores.find((pr) => pr.id_profesor === p.id_profesor);
      return `
        <tr>
          <td>${p.fecha} (${p.hora})</td>
          <td><span class="${p.gravedad === 'Grave' ? 'pill-grave' : 'pill-leve'}">${p.gravedad}</span></td>
          <td>${p.motivo}${p.aclaraciones ? '<br><small>' + p.aclaraciones + '</small>' : ''}</td>
          <td>${prof ? prof.nombre + ' ' + prof.apellidos : '-'}</td>
          <td>${p.expulsion ? `Del ${p.expulsion.fecha_expulsion} al ${p.expulsion.fecha_readmision}` : 'No'}</td>
          <td>${p.notificado_familia ? 'Sí (' + (p.fecha_familia || p.fecha) + ')' : 'No'}</td>
        </tr>
      `;
    })
    .join('');
}

// Panel de Jefatura de Estudios
function populateJefaturaFilters() {
  document.getElementById('filtro-jef-profesor').innerHTML =
    '<option value="">Todos los profesores</option>' +
    db.profesores
      .map((p) => `<option value="${p.id_profesor}">${p.nombre} ${p.apellidos}</option>`)
      .join('');

  document.getElementById('filtro-jef-alumno').innerHTML =
    '<option value="">Todos los alumnos</option>' +
    db.alumnos
      .map((a) => `<option value="${a.id_alumno}">${a.apellidos}, ${a.nombre}</option>`)
      .join('');

  const nombresCurso = [...new Set(db.cursos.map((c) => c.nombre))];
  document.getElementById('filtro-jef-curso').innerHTML =
    '<option value="">Todos los cursos</option>' +
    nombresCurso.map((n) => `<option value="${n}">${n}</option>`).join('');

  const grupos = [...new Set(db.cursos.map((c) => c.grupo))];
  document.getElementById('filtro-jef-grupo').innerHTML =
    '<option value="">Todos los grupos</option>' +
    grupos.map((g) => `<option value="${g}">Grupo ${g}</option>`).join('');
}

function renderJefaturaPanel() {
  // KPIs
  const total = db.partes.length;
  const leves = db.partes.filter((p) => p.gravedad === 'Leve').length;
  const graves = db.partes.filter((p) => p.gravedad === 'Grave').length;
  const expulsiones = db.partes.filter((p) => p.expulsion !== null).length;

  document.getElementById('kpi-total-partes').textContent = total;
  document.getElementById('kpi-partes-leves').textContent = leves;
  document.getElementById('kpi-partes-graves').textContent = graves;
  document.getElementById('kpi-expulsiones').textContent = expulsiones;

  // Tabla por Curso y Grupo
  const tbodyCursos = document.getElementById('tbody-jefatura-cursos');
  const grupoTotales = {};

  tbodyCursos.innerHTML = db.cursos
    .map((c) => {
      const alumnosIds = db.alumnos.filter((a) => a.id_curso === c.id_curso).map((a) => a.id_alumno);
      const partesCurso = db.partes.filter((p) => alumnosIds.includes(p.id_alumno));
      const cLeves = partesCurso.filter((p) => p.gravedad === 'Leve').length;
      const cGraves = partesCurso.filter((p) => p.gravedad === 'Grave').length;

      grupoTotales[c.grupo] = (grupoTotales[c.grupo] || 0) + partesCurso.length;

      return `
        <tr>
          <td><strong>${c.nombre}</strong></td>
          <td>Grupo ${c.grupo}</td>
          <td>${c.tutor}</td>
          <td>${cLeves}</td>
          <td>${cGraves}</td>
          <td><strong>${partesCurso.length}</strong></td>
        </tr>
      `;
    })
    .join('');

  // Barras por Grupo (A, B...)
  const barsContainer = document.getElementById('grupos-bars-container');
  const maxGrupo = Math.max(1, ...Object.values(grupoTotales));
  barsContainer.innerHTML = Object.entries(grupoTotales)
    .map(([grupo, count]) => {
      const pct = Math.round((count / maxGrupo) * 100);
      return `
        <div>
          <div class="bar-item-header">
            <span>Grupo ${grupo}</span>
            <span>${count} partes</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="width: ${pct}%"></div>
          </div>
        </div>
      `;
    })
    .join('');

  renderJefaturaHistorial();
}

function renderJefaturaHistorial() {
  const fProf = document.getElementById('filtro-jef-profesor').value;
  const fAlum = document.getElementById('filtro-jef-alumno').value;
  const fCurso = document.getElementById('filtro-jef-curso').value;
  const fGrupo = document.getElementById('filtro-jef-grupo').value;
  const fGrav = document.getElementById('filtro-jef-gravedad').value;

  const filtrados = db.partes.filter((p) => {
    const alum = db.alumnos.find((a) => a.id_alumno === p.id_alumno);
    const curso = alum ? db.cursos.find((c) => c.id_curso === alum.id_curso) : null;

    if (fProf && String(p.id_profesor) !== fProf) return false;
    if (fAlum && String(p.id_alumno) !== fAlum) return false;
    if (fCurso && (!curso || curso.nombre !== fCurso)) return false;
    if (fGrupo && (!curso || curso.grupo !== fGrupo)) return false;
    if (fGrav && p.gravedad !== fGrav) return false;
    return true;
  });

  const tbody = document.getElementById('tbody-jefatura-global');
  if (filtrados.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8">No hay partes que coincidan con los filtros seleccionados.</td></tr>';
    return;
  }

  tbody.innerHTML = filtrados
    .map((p) => {
      const prof = db.profesores.find((pr) => pr.id_profesor === p.id_profesor);
      const alum = db.alumnos.find((a) => a.id_alumno === p.id_alumno);
      const curso = alum ? db.cursos.find((c) => c.id_curso === alum.id_curso) : null;

      return `
        <tr>
          <td>${p.fecha}<br><small>${p.hora} (T${p.trimestre})</small></td>
          <td>${prof ? prof.nombre + ' ' + prof.apellidos : '-'}</td>
          <td><strong>${alum ? alum.nombre + ' ' + alum.apellidos : '-'}</strong></td>
          <td>${curso ? curso.nombre + ' ' + curso.grupo : '-'}</td>
          <td><span class="${p.gravedad === 'Grave' ? 'pill-grave' : 'pill-leve'}">${p.gravedad}</span></td>
          <td>${p.motivo}</td>
          <td>${p.expulsion ? `${p.expulsion.fecha_expulsion} → ${p.expulsion.fecha_readmision}` : '—'}</td>
          <td><small>${alum ? alum.tutor_legal : '-'}</small></td>
        </tr>
      `;
    })
    .join('');
}