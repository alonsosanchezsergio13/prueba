:root {
  --bg: #f1f5f9;
  --surface: #ffffff;
  --navy: #0f172a;
  --blue: #1d4ed8;
  --blue-dark: #1e40af;
  --blue-soft: #eff6ff;
  --amber: #d97706;
  --amber-soft: #fef3c7;
  --red: #dc2626;
  --red-dark: #b91c1c;
  --red-soft: #fee2e2;
  --green: #15803d;
  --green-soft: #dcfce7;
  --text: #1e293b;
  --muted: #64748b;
  --border: #cbd5e1;
  --radius: 14px;
  --shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.08);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  background-color: var(--bg);
  color: var(--text);
  min-height: 100vh;
  line-height: 1.5;
}

.hidden {
  display: none !important;
}

/* Barra superior demo GitHub Pages */
.demo-banner {
  background: var(--navy);
  color: #f8fafc;
  padding: 8px 20px;
  font-size: 0.82rem;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.demo-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.btn-demo {
  background: var(--blue);
  color: #fff;
  border: none;
  padding: 5px 11px;
  border-radius: 6px;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
}

.btn-demo:hover {
  background: var(--blue-dark);
}

.btn-demo-gold {
  background: var(--amber);
}

.btn-demo-red {
  background: var(--red);
}

.btn-demo-ghost {
  background: transparent;
  border: 1px solid #475569;
  color: #cbd5e1;
}

/* Navegación de vistas */
.view {
  display: none;
  min-height: calc(100vh - 42px);
}

.view.active {
  display: block;
}

.top-bar {
  padding: 20px 32px;
}

.brand-badge {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: var(--surface);
  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid var(--border);
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.05);
  cursor: pointer;
}

.brand-icon {
  width: 34px;
  height: 34px;
}

.brand-name {
  font-weight: 800;
  font-size: 1.15rem;
  color: var(--navy);
  letter-spacing: -0.02em;
}

.brand-name .plus,
.main-title .plus {
  color: var(--blue);
}

/* Tarjetas generales */
.center-container {
  max-width: 820px;
  margin: 10px auto 40px;
  padding: 0 20px;
}

.card {
  background: var(--surface);
  border-radius: var(--radius);
  border: 1px solid var(--border);
  box-shadow: var(--shadow);
  padding: 32px;
}

.card-home {
  text-align: center;
  padding: 44px 36px;
}

.main-title {
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--navy);
  letter-spacing: -0.03em;
  margin-bottom: 8px;
}

.sub-title-underlined {
  display: inline-block;
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--navy);
  border-bottom: 3px solid var(--blue);
  padding-bottom: 4px;
  margin-bottom: 18px;
}

.lead-text {
  max-width: 560px;
  margin: 0 auto 28px;
  color: var(--muted);
  font-size: 1rem;
}

.inner-ies-box {
  max-width: 520px;
  margin: 0 auto;
  border: 1.5px solid var(--border);
  border-radius: 12px;
  padding: 24px;
  background: #f8fafc;
}

.ies-header-row {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-bottom: 18px;
  margin-bottom: 20px;
  border-bottom: 1.5px solid var(--border);
  text-align: left;
}

.ies-crest {
  width: 54px;
  height: 54px;
  border-radius: 50%;
  background: var(--navy);
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 0.9rem;
  border: 3px solid var(--amber);
  flex-shrink: 0;
}

.ies-crest small {
  font-size: 0.65rem;
  color: #fcd34d;
}

.ies-crest.lg {
  width: 84px;
  height: 84px;
  font-size: 1.25rem;
}

.ies-crest.sm {
  width: 44px;
  height: 44px;
  font-size: 0.8rem;
}

.ies-info strong {
  display: block;
  font-size: 1.05rem;
  color: var(--navy);
}

.ies-info span {
  font-size: 0.88rem;
  color: var(--muted);
}

.home-buttons {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

/* Botones */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 20px;
  border-radius: 9px;
  font-weight: 700;
  font-size: 0.92rem;
  cursor: pointer;
  border: 1.5px solid transparent;
  transition: all 0.15s ease;
}

.btn-sm {
  padding: 6px 12px;
  font-size: 0.8rem;
}

.btn-lg {
  padding: 13px 22px;
  font-size: 0.95rem;
}

.btn-block {
  width: 100%;
}

.btn-primary {
  background: var(--blue);
  color: #fff;
}

.btn-primary:hover {
  background: var(--blue-dark);
}

.btn-danger {
  background: var(--red);
  color: #fff;
}

.btn-danger:hover {
  background: var(--red-dark);
}

.btn-outline {
  background: #fff;
  color: var(--blue);
  border-color: var(--blue);
}

.btn-outline:hover {
  background: var(--blue-soft);
}

.btn-ghost {
  background: transparent;
  color: var(--text);
  border-color: var(--border);
}

.btn-ghost:hover {
  background: #e2e8f0;
}

/* Layout de 3 columnas (Login y Registro) */
.three-col-layout {
  display: grid;
  grid-template-columns: 200px minmax(340px, 560px) 240px;
  justify-content: center;
  gap: 28px;
  padding: 28px 24px 48px;
  align-items: start;
}

.side-col {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.vertical-label {
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  font-weight: 800;
  letter-spacing: 0.18em;
  color: #94a3b8;
  font-size: 1.05rem;
  margin: 40px auto 0;
}

.back-link {
  background: none;
  border: none;
  color: var(--blue);
  font-weight: 600;
  cursor: pointer;
  margin-bottom: 14px;
  font-size: 0.9rem;
}

.auth-header {
  text-align: center;
  margin-bottom: 22px;
}

.icon-circle {
  width: 52px;
  height: 52px;
  border-radius: 12px;
  background: var(--blue-soft);
  color: var(--blue);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.35rem;
  font-weight: 700;
  margin-bottom: 10px;
}

.auth-header h2 {
  font-size: 1.45rem;
  color: var(--navy);
}

.auth-header p {
  color: var(--muted);
  font-size: 0.88rem;
  margin-top: 4px;
}

/* Formularios */
.form-group {
  margin-bottom: 15px;
  text-align: left;
}

.form-group label {
  display: block;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--navy);
  margin-bottom: 6px;
}

input[type="text"],
input[type="email"],
input[type="password"],
input[type="date"],
input[type="time"],
select,
textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1.5px solid var(--border);
  border-radius: 8px;
  font-family: inherit;
  font-size: 0.92rem;
  color: var(--text);
  background: #fff;
}

input:focus,
select:focus,
textarea:focus {
  outline: none;
  border-color: var(--blue);
  box-shadow: 0 0 0 3px rgba(29, 78, 216, 0.12);
}

input[readonly],
input:disabled {
  background: #f1f5f9;
  color: var(--muted);
}

.input-with-icon {
  position: relative;
  display: flex;
  align-items: center;
}

.input-with-icon span {
  position: absolute;
  left: 11px;
  font-size: 0.95rem;
}

.input-with-icon input {
  padding-left: 36px;
}

.form-row-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.align-end {
  align-items: end;
}

.checkbox-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  font-size: 0.85rem;
  cursor: pointer;
}

.checkbox-label input[type="checkbox"] {
  width: 17px;
  height: 17px;
  accent-color: var(--blue);
}

.form-error {
  background: var(--red-soft);
  color: var(--red);
  padding: 10px 12px;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: 14px;
}

.auth-footer {
  text-align: center;
  margin-top: 18px;
  font-size: 0.88rem;
  color: var(--muted);
}

.auth-footer a {
  color: var(--blue);
  font-weight: 700;
}

/* Columna derecha Login y Registro */
.photo-card {
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--border);
  box-shadow: var(--shadow);
}

.photo-placeholder {
  height: 165px;
  display: flex;
  align-items: flex-end;
  padding: 14px;
  color: #fff;
}

.photo-1 {
  background: linear-gradient(135deg, #1e3a8a, #2563eb);
}

.photo-2 {
  background: linear-gradient(135deg, #0f172a, #334155);
}

.photo-overlay strong {
  display: block;
  font-size: 0.95rem;
}

.photo-overlay span {
  font-size: 0.78rem;
  opacity: 0.9;
}

.center-align {
  align-items: center;
  text-align: center;
  padding-top: 20px;
}

.institute-side-title {
  color: var(--navy);
  font-size: 1.25rem;
}

.vertical-divider {
  width: 2px;
  height: 180px;
  background: var(--border);
}

/* Vista Bienvenida */
.card-welcome {
  text-align: center;
}

.role-pill {
  display: inline-block;
  background: var(--blue-soft);
  color: var(--blue);
  font-weight: 700;
  font-size: 0.82rem;
  padding: 4px 12px;
  border-radius: 999px;
  margin-bottom: 16px;
}

.welcome-message {
  max-width: 540px;
  margin: 0 auto 26px;
  color: var(--text);
}

.welcome-login-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.pulse-text {
  font-weight: 700;
  color: var(--navy);
}

.welcome-btn-row {
  display: flex;
  align-items: center;
  gap: 14px;
}

.door-icon {
  font-size: 1.4rem;
  padding: 8px 12px;
  border: 1.5px solid var(--border);
  border-radius: 8px;
  background: #fff;
}

/* Portal del Profesor, Jefatura y Dirección */
.portal-navbar {
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  padding: 12px 28px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.portal-user-controls {
  display: flex;
  align-items: center;
  gap: 12px;
}

.role-tag {
  background: var(--blue-soft);
  color: var(--blue);
  font-weight: 800;
  font-size: 0.78rem;
  padding: 5px 12px;
  border-radius: 999px;
}

.role-tag.jefatura {
  background: var(--amber-soft);
  color: #92400e;
}

.role-tag.director {
  background: var(--red-soft);
  color: var(--red);
}

.portal-main {
  max-width: 1220px;
  margin: 24px auto 48px;
  padding: 0 20px;
}

.portal-subheader {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 20px;
}

.portal-greeting {
  font-size: 1.55rem;
  color: var(--navy);
}

.portal-subtitle {
  color: var(--muted);
  font-size: 0.88rem;
}

.portal-top-buttons {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.btn-tab {
  background: #fff;
  color: var(--navy);
  border-color: var(--border);
  font-size: 0.82rem;
}

.btn-tab.active {
  background: var(--blue);
  color: #fff;
  border-color: var(--blue);
}

.btn-tab-jefatura {
  border-color: var(--amber);
  color: #92400e;
  background: #fffbeb;
}

.btn-tab-jefatura.active {
  background: var(--amber);
  color: #fff;
  border-color: var(--amber);
}

.btn-tab-director {
  border-color: var(--red);
  color: var(--red);
  background: #fef2f2;
}

.btn-tab-director.active {
  background: var(--red);
  color: #fff;
  border-color: var(--red);
}

.portal-tab-content {
  display: none;
}

.portal-tab-content.active {
  display: block;
}

/* Formulario Parte Oficial */
.parte-official-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  padding-bottom: 18px;
  margin-bottom: 22px;
  border-bottom: 2px solid var(--border);
}

.badge-registrar {
  background: var(--blue);
  color: #fff;
  font-weight: 700;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 0.92rem;
}

.center-official-title {
  display: flex;
  align-items: center;
  gap: 12px;
}

.ies-name-line {
  font-size: 0.84rem;
  color: var(--muted);
  font-weight: 600;
}

.center-official-title h2 {
  font-size: 1.4rem;
  color: var(--navy);
}

.town-emblem {
  text-align: center;
  border: 2px solid var(--navy);
  padding: 6px 12px;
  border-radius: 8px;
  font-weight: 800;
  font-size: 0.8rem;
  color: var(--navy);
}

.town-emblem small {
  display: block;
  font-size: 0.68rem;
  color: var(--blue);
}

.parte-grid-top {
  display: grid;
  grid-template-columns: 1.4fr 1fr 0.8fr 0.9fr 0.9fr;
  gap: 12px;
}

.parte-middle-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 20px;
  margin-top: 10px;
}

.section-label {
  display: block;
  font-size: 0.82rem;
  font-weight: 700;
  margin-bottom: 8px;
}

/* Lista dinámica de motivos añadidos desde desplegable */
.motivos-lista-box {
  margin-top: 12px;
  border: 1.5px solid var(--border);
  border-radius: 10px;
  background: #f8fafc;
  padding: 12px 14px;
}

.motivos-lista-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--navy);
  margin-bottom: 8px;
}

.motivos-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.motivo-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  background: #fff;
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 8px 12px;
  font-size: 0.86rem;
}

.motivo-item-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.btn-remove-motivo {
  background: none;
  border: none;
  color: var(--red);
  font-weight: 800;
  cursor: pointer;
  font-size: 0.95rem;
  padding: 2px 6px;
}

.empty-motivos {
  color: var(--muted);
  font-size: 0.85rem;
  font-style: italic;
}

.required-note {
  font-size: 0.78rem;
  color: var(--muted);
  margin-top: 6px;
}

.parte-bottom-bar {
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1.5px solid var(--border);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
}

.familia-notice {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 0.88rem;
}

.familia-notice input[type="date"],
.familia-notice input[type="time"] {
  width: auto;
}

/* Tablas de datos */
.section-header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 16px;
}

.badge-count {
  background: var(--blue-soft);
  color: var(--blue);
  font-weight: 700;
  padding: 5px 12px;
  border-radius: 999px;
  font-size: 0.8rem;
}

.info-banner {
  background: #f8fafc;
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 12px 16px;
  margin-bottom: 16px;
  font-size: 0.9rem;
}

.table-responsive {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.87rem;
}

.data-table th,
.data-table td {
  padding: 10px 12px;
  border-bottom: 1px solid #e2e8f0;
  text-align: left;
  vertical-align: middle;
}

.data-table th {
  background: #f8fafc;
  color: var(--navy);
  font-weight: 700;
}

.pill-leve {
  background: var(--amber-soft);
  color: #92400e;
  padding: 3px 9px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.76rem;
}

.pill-grave {
  background: var(--red-soft);
  color: var(--red);
  padding: 3px 9px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.76rem;
}

.pill-ok {
  background: var(--green-soft);
  color: var(--green);
  padding: 3px 9px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.76rem;
}

.pill-pending {
  background: #e2e8f0;
  color: #475569;
  padding: 3px 9px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.76rem;
}

/* Panel Jefatura KPIs y gráficos */
.kpi-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
  margin-bottom: 20px;
}

.kpi-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 18px 20px;
  box-shadow: var(--shadow);
}

.kpi-label {
  display: block;
  font-size: 0.82rem;
  color: var(--muted);
  font-weight: 600;
}

.kpi-value {
  font-size: 1.9rem;
  color: var(--navy);
}

.kpi-amber .kpi-value {
  color: var(--amber);
}

.kpi-red .kpi-value {
  color: var(--red);
}

.kpi-blue .kpi-value {
  color: var(--blue);
}

.jefatura-two-col {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 18px;
}

.card-desc {
  color: var(--muted);
  font-size: 0.85rem;
  margin-bottom: 14px;
}

.mt-20 {
  margin-top: 20px;
}

.filters-bar {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 10px;
  margin-bottom: 16px;
}

.bars-container {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.bar-item-header {
  display: flex;
  justify-content: space-between;
  font-size: 0.88rem;
  font-weight: 700;
  margin-bottom: 5px;
}

.bar-track {
  width: 100%;
  height: 12px;
  background: #e2e8f0;
  border-radius: 999px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  background: var(--blue);
  border-radius: 999px;
}

/* Modal Dirección */
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 950;
}

.modal-card {
  background: #fff;
  border-radius: var(--radius);
  max-width: 500px;
  width: 100%;
  padding: 26px;
  box-shadow: 0 20px 35px rgba(0, 0, 0, 0.25);
}

.modal-card h3 {
  margin-bottom: 6px;
  color: var(--navy);
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 18px;
}

/* Toast */
.toast {
  position: fixed;
  bottom: 22px;
  right: 22px;
  background: var(--navy);
  color: #fff;
  padding: 12px 18px;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.9rem;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  z-index: 999;
}

@media (max-width: 960px) {
  .three-col-layout {
    grid-template-columns: 1fr;
  }
  .side-col {
    display: none;
  }
  .parte-grid-top,
  .parte-middle-grid,
  .jefatura-two-col,
  .kpi-grid,
  .filters-bar {
    grid-template-columns: 1fr;
  }
}
