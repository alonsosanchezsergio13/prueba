// Claves de autorización para cargos directivos en la demo
const CLAVE_JEFATURA_DEMO = 'JEFATURA2026';
const CLAVE_DIRECTOR_DEMO = 'DIRECCION2026';
const STORAGE_KEY = 'disciplina_plus_maria_inmaculada_v2';

// Datos iniciales del IES María Inmaculada (Mairena del Alcor)
const INITIAL_DATA = {
  profesores: [
    {
      id_profesor: 1,
      nombre: 'Carlos',
      apellidos: 'Ruiz Mendoza',
      email: 'carlos.ruiz@iesmariainmaculada.es',
      password: '1234',
      rol: 'PROFESOR'
    },
    {
      id_profesor: 2,
      nombre: 'Elena',
      apellidos: 'Morales Vega',
      email: 'jefatura@iesmariainmaculada.es',
      password: '1234',
      rol: 'JEFE_ESTUDIOS'
    },
    {
      id_profesor: 3,
      nombre: 'Antonio',
      apellidos: 'Benítez Caballero',
      email: 'director@iesmariainmaculada.es',
      password: '1234',
      rol: 'DIRECTOR'
    },
    {
      id_profesor: 4,
      nombre: 'Javier',
      apellidos: 'Sánchez Ortiz',
      email: 'javier.sanchez@iesmariainmaculada.es',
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
      motivos: [
        { texto: 'Interrupción reiterada del desarrollo de la clase', gravedad: 'Leve' }
      ],
      aclaraciones: 'Habla continuamente pese a varias advertencias.',
      gravedad: 'Leve',
      notificado_familia: true,
      fecha_familia: '2026-11-18',
      hora_familia: '11:15',
      resolucion_director: {
        estado: 'NO_EXPULSADO',
        fecha_expulsion: '',
        fecha_readmision: '',
        observaciones: 'Apercibimiento oral en Jefatura.'
      },
      id_profesor: 1,
      id_alumno: 101
    },
    {
      id_parte: 2,
      fecha: '2026-11-24',
      hora: '12:15',
      trimestre: 1,
      motivos: [
        { texto: 'Desconsideración o falta grave de respeto', gravedad: 'Grave' }
      ],
      aclaraciones: 'Contesta de malas formas en el cambio de clase.',
      gravedad: 'Grave',
      notificado_familia: true,
      fecha_familia: '2026-11-24',
      hora_familia: '13:05',
      resolucion_director: {
        estado: 'EXPULSADO',
        fecha_expulsion: '2026-11-25',
        fecha_readmision: '2026-11-27',
        observaciones: 'Resolución firmada por Dirección y comunicada a familia.'
      },
      id_profesor: 4,
      id_alumno: 103
    },
    {
      id_parte: 3,
      fecha: '2026-12-02',
      hora: '09:15',
      trimestre: 1,
      motivos: [
        { texto: 'Uso no autorizado de teléfono móvil en el aula', gravedad: 'Leve' }
      ],
      aclaraciones: 'Utilizando el teléfono móvil durante la explicación.',
      gravedad: 'Leve',
      notificado_familia: false,
      fecha_familia: '',
      hora_familia: '',
      resolucion_director: null,
      id_profesor: 1,
      id_alumno: 104
    },
    {
      id_parte: 4,
      fecha: '2026-12-09',
      hora: '11:45',
      trimestre: 1,
      motivos: [
        { texto: 'Deterioro intencionado de instalaciones o material', gravedad: 'Grave' },
        { texto: 'Desconsideración o falta grave de respeto', gravedad: 'Grave' }
      ],
      aclaraciones: 'Pintadas en el pupitre del aula 204 y negativa a limpiarlo.',
      gravedad: 'Grave',
      notificado_familia: true,
      fecha_familia: '2026-12-09',
      hora_familia: '12:10',
      resolucion_director: null,
      id_profesor: 2,
      id_alumno: 105
    }
  ]
};

let db = loadState();
let currentUser = null;
let motivosSeleccionados = [];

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
  motivosSeleccionados = [];
  showToast('Datos de demostración restaurados.');
  if (currentUser) renderPortal();
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 3200);
}

// Utilidades de fecha y hora actual
function getCurrentDateStr() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getCurrentTimeStr() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

// Navegación entre vistas principales
function navigate(viewName) {
  document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Accesos rápidos de demostración
function demoLogin(tipo) {
  let email = 'carlos.ruiz@iesmariainmaculada.es';
  if (tipo === 'jefatura') email = 'jefatura@iesmariainmaculada.es';
  if (tipo === 'director') email = 'director@iesmariainmaculada.es';

  const user = db.profesores.find((p) => p.email === email) || db.profesores[0];
  currentUser = user;
  renderPortal();
  navigate('portal');

  if (tipo === 'jefatura') {
    switchPortalTab('jefatura');
  } else if (tipo === 'director') {
    switchPortalTab('director');
  } else {
    switchPortalTab('registrar');
  }
  showToast(`Sesión iniciada como ${user.nombre} ${user.apellidos} (${user.rol})`);
}

// Registro de usuario
function toggleCargoKey() {
  const rol = document.getElementById('reg-rol').value;
  const box = document.getElementById('cargo-key-box');
  const label = document.getElementById('cargo-key-label');
  const input = document.getElementById('reg-clave-cargo');

  if (rol === 'JEFE_ESTUDIOS') {
    box.classList.remove('hidden');
    label.textContent = 'Contraseña Jefe/a de Estudios *';
    input.placeholder = 'Demo: JEFATURA2026';
  } else if (rol === 'DIRECTOR') {
    box.classList.remove('hidden');
    label.textContent = 'Contraseña Director/a *';
    input.placeholder = 'Demo: DIRECCION2026';
  } else {
    box.classList.add('hidden');
    input.value = '';
  }
}

function handleRegister(e) {
  e.preventDefault();
  const nombre = document.getElementById('reg-nombre').value.trim();
  const ap1 = document.getElementById('reg-apellido1').value.trim();
  const ap2 = document.getElementById('reg-apellido2').value.trim();
  const email = document.getElementById('reg-email').value.trim().toLowerCase();
  const password = document.getElementById('reg-password').value;
  const rol = document.getElementById('reg-rol').value;
  const claveCargo = document.getElementById('reg-clave-cargo').value.trim();
  const errorBox = document.getElementById('register-error');

  errorBox.classList.add('hidden');

  if (db.profesores.some((p) => p.email === email)) {
    errorBox.textContent = 'Ya existe una cuenta registrada con ese correo electrónico.';
    errorBox.classList.remove('hidden');
    return;
  }

  if (rol === 'JEFE_ESTUDIOS' && claveCargo !== CLAVE_JEFATURA_DEMO) {
    errorBox.textContent = 'Contraseña de Jefe de Estudios incorrecta (usa: JEFATURA2026).';
    errorBox.classList.remove('hidden');
    return;
  }

  if (rol === 'DIRECTOR' && claveCargo !== CLAVE_DIRECTOR_DEMO) {
    errorBox.textContent = 'Contraseña de Dirección incorrecta (usa: DIRECCION2026).';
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
    rol
  };

  db.profesores.push(nuevoProf);
  saveState();

  const etiquetasRol = {
    PROFESOR: 'Profesorado',
    JEFE_ESTUDIOS: 'Jefatura de Estudios',
    DIRECTOR: 'Dirección del Centro'
  };

  document.getElementById('welcome-fullname').textContent = `${nombre} ${apellidos}`;
  document.getElementById('welcome-role-badge').textContent = `Rol asignado: ${etiquetasRol[rol]}`;
  document.getElementById('login-email').value = email;

  document.getElementById('form-register').reset();
  document.getElementById('cargo-key-box').classList.add('hidden');
  navigate('welcome');
}

// Inicio de sesión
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
    errorBox.textContent = 'Credenciales incorrectas. Usa los botones superiores de acceso rápido.';
    errorBox.classList.remove('hidden');
    return;
  }

  currentUser = user;
  document.getElementById('form-login').reset();
  renderPortal();
  navigate('portal');

  if (user.rol === 'JEFE_ESTUDIOS') switchPortalTab('jefatura');
  else if (user.rol === 'DIRECTOR') switchPortalTab('director');
  else switchPortalTab('registrar');
}

function logout() {
  currentUser = null;
  navigate('home');
}

// Renderizado del Portal
function renderPortal() {
  if (!currentUser) return;

  const isJefatura = currentUser.rol === 'JEFE_ESTUDIOS';
  const isDirector = currentUser.rol === 'DIRECTOR';

  document.getElementById('portal-profesor-name').textContent =
    `${currentUser.nombre} ${currentUser.apellidos}`;
  document.getElementById('parte-profesor').value =
    `${currentUser.nombre} ${currentUser.apellidos}`;

  const roleTag = document.getElementById('portal-role-tag');
  roleTag.classList.remove('jefatura', 'director');
  if (isDirector) {
    roleTag.textContent = 'DIRECCIÓN DEL CENTRO';
    roleTag.classList.add('director');
  } else if (isJefatura) {
    roleTag.textContent = 'JEFATURA DE ESTUDIOS';
    roleTag.classList.add('jefatura');
  } else {
    roleTag.textContent = 'PROFESORADO';
  }

  document.getElementById('tab-btn-jefatura').classList.toggle('hidden', !isJefatura);
  document.getElementById('tab-btn-director').classList.toggle('hidden', !isDirector);

  // Fecha y hora actual por defecto en el parte
  document.getElementById('parte-fecha').value = getCurrentDateStr();
  document.getElementById('parte-hora').value = getCurrentTimeStr();

  // Cargar cursos
  const selectCurso = document.getElementById('parte-curso');
  selectCurso.innerHTML = db.cursos
    .map((c) => `<option value="${c.id_curso}">${c.nombre} - Grupo ${c.grupo}</option>`)
    .join('');

  filtrarAlumnosPorCurso();
  renderMotivosSeleccionados();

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
  if (isDirector) {
    renderDirectorPanel();
  }
}

function switchPortalTab(tabName) {
  document.querySelectorAll('.portal-tab-content').forEach((el) => el.classList.remove('active'));
  document.querySelectorAll('.btn-tab').forEach((btn) => btn.classList.remove('active'));

  const content = document.getElementById(`portal-tab-${tabName}`);
  const btn = document.getElementById(`tab-btn-${tabName}`);
  if (content) content.classList.add('active');
  if (btn) btn.classList.add('active');

  if (tabName === 'jefatura') {
    populateJefaturaFilters();
    renderJefaturaPanel();
  } else if (tabName === 'director') {
    renderDirectorPanel();
  }
}

function filtrarAlumnosPorCurso() {
  const idCurso = Number(document.getElementById('parte-curso').value);
  const alumnosCurso = db.alumnos.filter((a) => a.id_curso === idCurso);
  const selectAlumno = document.getElementById('parte-alumno');
  selectAlumno.innerHTML = alumnosCurso
    .map((a) => `<option value="${a.id_alumno}">${a.apellidos}, ${a.nombre}</option>`)
    .join('');
}

// Desplegable acumulativo de motivos
function agregarMotivoSeleccionado() {
  const select = document.getElementById('select-motivo');
  const option = select.options[select.selectedIndex];
  const texto = select.value;
  if (!texto) return;

  const gravedad = option.dataset.gravedad || 'Leve';

  if (motivosSeleccionados.some((m) => m.texto === texto)) {
    showToast('Ese motivo ya está añadido a la lista.');
    select.value = '';
    return;
  }

  motivosSeleccionados.push({ texto, gravedad });
  select.value = '';
  renderMotivosSeleccionados();
}

function eliminarMotivoSeleccionado(index) {
  motivosSeleccionados.splice(index, 1);
  renderMotivosSeleccionados();
}

function renderMotivosSeleccionados() {
  const ul = document.getElementById('lista-motivos-seleccionados');
  const count = document.getElementById('motivos-count');
  count.textContent = `${motivosSeleccionados.length} ${motivosSeleccionados.length === 1 ? 'motivo' : 'motivos'}`;

  if (motivosSeleccionados.length === 0) {
    ul.innerHTML = '<li class="empty-motivos">Aún no has seleccionado ningún motivo.</li>';
    return;
  }

  ul.innerHTML = motivosSeleccionados
    .map(
      (m, idx) => `
      <li class="motivo-item">
        <div class="motivo-item-info">
          <span class="${m.gravedad === 'Grave' ? 'pill-grave' : 'pill-leve'}">${m.gravedad}</span>
          <span>${m.texto}</span>
        </div>
        <button type="button" class="btn-remove-motivo" title="Quitar motivo" onclick="eliminarMotivoSeleccionado(${idx})">✕</button>
      </li>
    `
    )
    .join('');
}

// Al marcar "Comunicado a la familia", rellena directamente la fecha y hora actual
function toggleFechaFamilia() {
  const checked = document.getElementById('parte-notificado').checked;
  const inputFecha = document.getElementById('parte-fecha-familia');
  const inputHora = document.getElementById('parte-hora-familia');

  inputFecha.disabled = !checked;
  inputHora.disabled = !checked;

  if (checked) {
    const fechaActual = getCurrentDateStr();
    const horaActual = getCurrentTimeStr();
    inputFecha.value = fechaActual;
    inputHora.value = horaActual;
    // También actualiza fecha y hora del parte al momento actual
    document.getElementById('parte-fecha').value = fechaActual;
    document.getElementById('parte-hora').value = horaActual;
  } else {
    inputFecha.value = '';
    inputHora.value = '';
  }
}

// Guardar nuevo parte disciplinario
function handleCrearParte(e) {
  e.preventDefault();
  if (!currentUser) return;

  if (motivosSeleccionados.length === 0) {
    showToast('Añade al menos un motivo desde el desplegable.');
    return;
  }

  const esGrave = motivosSeleccionados.some((m) => m.gravedad === 'Grave');
  const notificado = document.getElementById('parte-notificado').checked;

  const nuevoParte = {
    id_parte: db.partes.length + 1,
    fecha: document.getElementById('parte-fecha').value,
    hora: document.getElementById('parte-hora').value,
    trimestre: Number(document.getElementById('parte-trimestre').value),
    motivos: [...motivosSeleccionados],
    aclaraciones: document.getElementById('parte-aclaraciones').value.trim(),
    gravedad: esGrave ? 'Grave' : 'Leve',
    notificado_familia: notificado,
    fecha_familia: notificado ? document.getElementById('parte-fecha-familia').value : '',
    hora_familia: notificado ? document.getElementById('parte-hora-familia').value : '',
    resolucion_director: null,
    id_profesor: currentUser.id_profesor,
    id_alumno: Number(document.getElementById('parte-alumno').value)
  };

  db.partes.unshift(nuevoParte);
  saveState();

  // Reset del formulario
  motivosSeleccionados = [];
  renderMotivosSeleccionados();
  document.getElementById('parte-aclaraciones').value = '';
  document.getElementById('parte-notificado').checked = false;
  document.getElementById('parte-fecha-familia').value = '';
  document.getElementById('parte-fecha-familia').disabled = true;
  document.getElementById('parte-hora-familia').value = '';
  document.getElementById('parte-hora-familia').disabled = true;
  document.getElementById('parte-fecha').value = getCurrentDateStr();
  document.getElementById('parte-hora').value = getCurrentTimeStr();

  renderMisPartes();
  renderHistorialAlumno();
  if (currentUser.rol === 'JEFE_ESTUDIOS') renderJefaturaPanel();
  if (currentUser.rol === 'DIRECTOR') renderDirectorPanel();

  showToast('Parte disciplinario registrado correctamente.');
}

function formatMotivosTexto(parte) {
  if (Array.isArray(parte.motivos)) {
    return parte.motivos.map((m) => m.texto).join(' · ');
  }
  return parte.motivo || '';
}

function formatResolucionBadge(res) {
  if (!res) return '<span class="pill-pending">Pendiente Dirección</span>';
  if (res.estado === 'EXPULSADO') {
    return `<span class="pill-grave">Expulsado (${res.fecha_expulsion} → ${res.fecha_readmision})</span>`;
  }
  return '<span class="pill-ok">Sin expulsión</span>';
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
          <td>${formatMotivosTexto(p)}</td>
          <td>${p.notificado_familia ? `<span class="pill-ok">Avisada (${p.fecha_familia} ${p.hora_familia || ''})</span>` : 'Pendiente'}</td>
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
          <td>${formatMotivosTexto(p)}${p.aclaraciones ? '<br><small>' + p.aclaraciones + '</small>' : ''}</td>
          <td>${prof ? prof.nombre + ' ' + prof.apellidos : '-'}</td>
          <td>${formatResolucionBadge(p.resolucion_director)}</td>
          <td>${p.notificado_familia ? `Sí (${p.fecha_familia} ${p.hora_familia || ''})` : 'No'}</td>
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
  const total = db.partes.length;
  const leves = db.partes.filter((p) => p.gravedad === 'Leve').length;
  const graves = db.partes.filter((p) => p.gravedad === 'Grave').length;
  const expulsiones = db.partes.filter(
    (p) => p.resolucion_director && p.resolucion_director.estado === 'EXPULSADO'
  ).length;

  document.getElementById('kpi-total-partes').textContent = total;
  document.getElementById('kpi-partes-leves').textContent = leves;
  document.getElementById('kpi-partes-graves').textContent = graves;
  document.getElementById('kpi-expulsiones').textContent = expulsiones;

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
          <td>${formatMotivosTexto(p)}</td>
          <td>${formatResolucionBadge(p.resolucion_director)}</td>
          <td><small>${alum ? alum.tutor_legal : '-'}</small></td>
        </tr>
      `;
    })
    .join('');
}

// Apartado exclusivo de Dirección: ver todos los partes y decretar expulsión
function renderDirectorPanel() {
  const filtroEstado = document.getElementById('filtro-dir-estado').value;

  const lista = db.partes.filter((p) => {
    const estado = p.resolucion_director ? p.resolucion_director.estado : 'PENDIENTE';
    if (filtroEstado && estado !== filtroEstado) return false;
    return true;
  });

  const tbody = document.getElementById('tbody-director-partes');
  if (lista.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6">No hay partes en este estado.</td></tr>';
    return;
  }

  tbody.innerHTML = lista
    .map((p) => {
      const prof = db.profesores.find((pr) => pr.id_profesor === p.id_profesor);
      const alum = db.alumnos.find((a) => a.id_alumno === p.id_alumno);
      const curso = alum ? db.cursos.find((c) => c.id_curso === alum.id_curso) : null;

      return `
        <tr>
          <td><strong>#${p.id_parte}</strong><br><small>${p.fecha} ${p.hora}</small></td>
          <td>
            <strong>${alum ? alum.nombre + ' ' + alum.apellidos : '-'}</strong><br>
            <small>${curso ? curso.nombre + ' ' + curso.grupo : '-'} · ${alum ? alum.tutor_legal : ''}</small>
          </td>
          <td>${prof ? prof.nombre + ' ' + prof.apellidos : '-'}</td>
          <td>
            <span class="${p.gravedad === 'Grave' ? 'pill-grave' : 'pill-leve'}">${p.gravedad}</span>
            <div style="margin-top:4px">${formatMotivosTexto(p)}</div>
            ${p.aclaraciones ? `<small style="color:#64748b">${p.aclaraciones}</small>` : ''}
          </td>
          <td>
            ${formatResolucionBadge(p.resolucion_director)}
            ${p.resolucion_director && p.resolucion_director.observaciones ? `<br><small>${p.resolucion_director.observaciones}</small>` : ''}
          </td>
          <td>
            <button type="button" class="btn btn-danger btn-sm" onclick="abrirModalExpulsion(${p.id_parte})">
              ⚖️ Resolver / Expulsar
            </button>
          </td>
        </tr>
      `;
    })
    .join('');
}

function abrirModalExpulsion(idParte) {
  const parte = db.partes.find((p) => p.id_parte === idParte);
  if (!parte) return;

  const alum = db.alumnos.find((a) => a.id_alumno === parte.id_alumno);
  const curso = alum ? db.cursos.find((c) => c.id_curso === alum.id_curso) : null;

  document.getElementById('decreto-id-parte').value = idParte;
  document.getElementById('modal-expulsion-info').textContent =
    `Parte #${parte.id_parte} · Alumno/a: ${alum ? alum.nombre + ' ' + alum.apellidos : ''} (${curso ? curso.nombre + ' ' + curso.grupo : ''}) · Gravedad: ${parte.gravedad}`;

  const res = parte.resolucion_director;
  document.getElementById('decreto-decision').value = res ? res.estado : 'EXPULSADO';
  document.getElementById('decreto-fecha-exp').value =
    res && res.fecha_expulsion ? res.fecha_expulsion : getCurrentDateStr();
  document.getElementById('decreto-fecha-readm').value =
    res && res.fecha_readmision ? res.fecha_readmision : '';
  document.getElementById('decreto-observaciones').value =
    res && res.observaciones ? res.observaciones : '';

  toggleFechasDecreto();
  document.getElementById('modal-expulsion').classList.remove('hidden');
}

function cerrarModalExpulsion() {
  document.getElementById('modal-expulsion').classList.add('hidden');
}

function toggleFechasDecreto() {
  const decision = document.getElementById('decreto-decision').value;
  document.getElementById('decreto-fechas-group').classList.toggle('hidden', decision !== 'EXPULSADO');
}

function guardarDecretoDirector(e) {
  e.preventDefault();
  const idParte = Number(document.getElementById('decreto-id-parte').value);
  const parte = db.partes.find((p) => p.id_parte === idParte);
  if (!parte) return;

  const decision = document.getElementById('decreto-decision').value;
  const fechaExp = document.getElementById('decreto-fecha-exp').value;
  const fechaReadm = document.getElementById('decreto-fecha-readm').value;
  const observaciones = document.getElementById('decreto-observaciones').value.trim();

  if (decision === 'EXPULSADO' && (!fechaExp || !fechaReadm)) {
    showToast('Indica la fecha de inicio de expulsión y la de readmisión.');
    return;
  }

  parte.resolucion_director = {
    estado: decision,
    fecha_expulsion: decision === 'EXPULSADO' ? fechaExp : '',
    fecha_readmision: decision === 'EXPULSADO' ? fechaReadm : '',
    observaciones
  };

  saveState();
  cerrarModalExpulsion();
  renderDirectorPanel();
  renderJefaturaPanel();
  renderHistorialAlumno();

  showToast(
    decision === 'EXPULSADO'
      ? 'Expulsión decretada por Dirección correctamente.'
      : 'Resolución guardada (sin expulsión).'
  );
}
