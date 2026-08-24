// ==UserScript==
  // @name         Psk Tweak Ui
  // @namespace    https://github.com/ApollieKastro/PskTweakUi
  // @version      2.1.5
  // @description   Этот юзер-скрипт был создан для улучшения пользовательского опыта с сайтом колледжа. Он улучашает визуальную составлющую и добавляет несколько функций, переключение по дате, показ количества пар, календарь.
  // @author       AbrikosV
  // @match        https://system.fgoupsk.ru/student/*
  // @grant        none
  // @run-at       document-end
  // @license      GPL V 0.3
  // ==/UserScript==

(function () {
  "use strict";

  // === 🛑 Защита от дублей ===
  const SCRIPT_ID = "psk-style-schetule2-v2.1.5";
  if (document.getElementById(SCRIPT_ID)) return;

  const marker = document.createElement("meta");
  marker.id = SCRIPT_ID;
  document.head.appendChild(marker);

  // === 📱 Псевдо‑WebApp мета‑теги ===
  function injectWebAppMeta() {
    const head = document.head || document.getElementsByTagName("head")[0];
    if (!head) return;

    const metas = [
      ["name", "mobile-web-app-capable", "yes"],
      ["name", "apple-mobile-web-app-capable", "yes"],
      ["name", "apple-mobile-web-app-status-bar-style", "default"],
      ["name", "theme-color", "#3b82f6"],
    ];

    metas.forEach(([attr, name, content]) => {
      if (document.querySelector(`meta[${attr}="${name}"]`)) return;
      const m = document.createElement("meta");
      m.setAttribute(attr, name);
      m.content = content;
      head.appendChild(m);
    });

    const iconUrl = "https://your.cdn/icon-192.png";

    if (!document.querySelector('link[rel="apple-touch-icon"]')) {
      const icon = document.createElement("link");
      icon.rel = "apple-touch-icon";
      icon.href = iconUrl;
      head.appendChild(icon);
    }

    if (!document.querySelector('link[rel="icon"]')) {
      const favicon = document.createElement("link");
      favicon.rel = "icon";
      favicon.href = iconUrl;
      head.appendChild(favicon);
    }
  }

  injectWebAppMeta();

  // === 🔐 ПЕРЕАДРЕСАЦИЯ ПОСЛЕ ВХОДА ===
  function setupLoginRedirect() {
    if (location.pathname === "/student/" && !location.search.includes("mode=")) {
      location.href = "https://system.fgoupsk.ru/student/?mode=ucheba";
    }
  }
  if (location.href.includes("/student/ATutor/")) {
    return;
  }
  setupLoginRedirect();

  // === 🎨 СТИЛИ ===
  const style = document.createElement("style");
  style.textContent = `
/* ===== БАЗА + ПЕРЕМЕННЫЕ ТЕМ ===== */
body.shs-enhanced {
  --bg: #eef2f8;
  --surface: #ffffff;
  --surface-2: #f4f7fb;
  --border: #e2e8f0;
  --text: #1b2430;
  --text-2: #64748b;
  --accent: #3b82f6;
  --accent-2: #2563eb;
  --accent-soft: #eef4ff;
  --shadow: 0 1px 3px rgba(16,24,40,.05), 0 8px 24px rgba(16,24,40,.06);
  --danger: #dc2626;
  --danger-bg: #7f1d1d;
  --success-bg: #166534;
  --radius: 14px;
  margin: 0 !important;
  padding: 0 !important;
  background: var(--bg) !important;
  color: var(--text) !important;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Inter", Arial, sans-serif !important;
  line-height: 1.5 !important;
  overflow-x: hidden !important;
}

body.shs-enhanced[data-theme="dark"] {
  --bg: #0f131a;
  --surface: #1a2029;
  --surface-2: #222a36;
  --border: #2c3542;
  --text: #e7ecf3;
  --text-2: #94a3b8;
  --accent: #60a5fa;
  --accent-2: #3b82f6;
  --accent-soft: #1d2940;
  --shadow: 0 1px 3px rgba(0,0,0,.3), 0 8px 24px rgba(0,0,0,.35);
  --danger-bg: #7f1d1d;
  --success-bg: #14532d;
}

.shs-enhanced *,
.shs-enhanced *::before,
.shs-enhanced *::after {
  box-sizing: border-box !important;
}

.shs-enhanced a {
  color: var(--accent-2) !important;
  text-decoration: none !important;
}
.shs-enhanced a:hover {
  color: var(--accent) !important;
  text-decoration: underline !important;
}

.shs-enhanced h1, .shs-enhanced h2, .shs-enhanced h3,
.shs-enhanced h4, .shs-enhanced h5, .shs-enhanced h6 {
  color: var(--text) !important;
}

.shs-enhanced .text-danger { color: var(--danger) !important; }
.shs-enhanced .text-success { color: var(--success-bg) !important; }

.shs-hidden { display: none !important; }

/* ===== КАРКАС СТРАНИЦЫ ===== */
.shs-enhanced .shs-shell {
  display: grid !important;
  grid-template-columns: 260px minmax(0, 1fr);
  min-height: 100vh !important;
  background: var(--bg) !important;
}

/* на странице расписания добавляется колонка календаря */
.shs-enhanced .shs-shell--schedule {
  grid-template-columns: 260px 300px minmax(0, 1fr) !important;
}

.shs-enhanced .shs-main {
  min-width: 0 !important;
  display: flex !important;
  flex-direction: column !important;
}

/* контент обычных страниц (без колонок) */
.shs-enhanced .shs-plain {
  padding: 24px 28px !important;
  min-width: 0 !important;
}

/* ===== БОКОВАЯ ПАНЕЛЬ (колонка 1) ===== */
.shs-enhanced .shs-sidebar {
  position: sticky !important;
  top: 0 !important;
  height: 100vh !important;
  display: flex !important;
  flex-direction: column !important;
  background: var(--surface) !important;
  border-right: 1px solid var(--border) !important;
}

.shs-enhanced .shs-brand {
  padding: 20px 20px 16px !important;
  font-weight: 800 !important;
  font-size: 17px !important;
  letter-spacing: .2px !important;
  border-bottom: 1px solid var(--border) !important;
}
.shs-enhanced .shs-brand a {
  color: var(--text) !important;
  text-decoration: none !important;
}
.shs-enhanced .shs-brand a:hover { text-decoration: none !important; }

.shs-enhanced .shs-sidebar-nav {
  display: flex !important;
  flex-direction: column !important;
  gap: 4px !important;
  padding: 16px 12px !important;
  flex: 1 !important;
  overflow-y: auto !important;
}

.shs-enhanced .shs-sidebar-nav a {
  display: flex !important;
  align-items: center !important;
  gap: 10px !important;
  padding: 11px 14px !important;
  border-radius: 10px !important;
  color: var(--text-2) !important;
  text-decoration: none !important;
  font-weight: 500 !important;
  font-size: 14px !important;
  transition: all .15s ease !important;
}
.shs-enhanced .shs-sidebar-nav a:hover {
  background: var(--surface-2) !important;
  color: var(--text) !important;
  text-decoration: none !important;
}
.shs-enhanced .shs-sidebar-nav a.active {
  background: var(--accent-soft) !important;
  color: var(--accent-2) !important;
  font-weight: 600 !important;
}
.shs-enhanced .shs-nav-ico {
  width: 22px !important;
  text-align: center !important;
  flex-shrink: 0 !important;
}

.shs-enhanced .shs-sidebar-footer {
  display: flex !important;
  align-items: center !important;
  gap: 8px !important;
  padding: 12px 14px !important;
  border-top: 1px solid var(--border) !important;
}

.shs-enhanced .shs-icon-link {
  width: 36px !important;
  height: 36px !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  border: 1px solid var(--border) !important;
  background: var(--surface) !important;
  color: var(--text-2) !important;
  border-radius: 10px !important;
  text-decoration: none !important;
  cursor: pointer !important;
  font-size: 15px !important;
  padding: 0 !important;
  transition: all .15s ease !important;
}
.shs-enhanced .shs-icon-link:hover {
  border-color: var(--accent) !important;
  color: var(--accent-2) !important;
  background: var(--accent-soft) !important;
  text-decoration: none !important;
}

.shs-enhanced .shs-logout {
  margin-left: auto !important;
  color: var(--danger) !important;
  font-weight: 600 !important;
  font-size: 13px !important;
  text-decoration: none !important;
  padding: 8px 10px !important;
  border-radius: 8px !important;
  transition: background .15s ease !important;
}
.shs-enhanced .shs-logout:hover {
  background: var(--surface-2) !important;
  text-decoration: none !important;
}

/* ===== КОЛОНКА КАЛЕНДАРЯ (колонка 2) ===== */
.shs-enhanced .shs-side-col {
  position: sticky !important;
  top: 0 !important;
  align-self: start !important;
  height: 100vh !important;
  display: flex !important;
  flex-direction: column !important;
  gap: 16px !important;
  padding: 24px 18px !important;
  border-right: 1px solid var(--border) !important;
  background: var(--bg) !important;
  overflow-y: auto !important;
}

/* ===== КАЛЕНДАРЬ ===== */
.shs-enhanced .shs-cal {
  width: 100% !important;
  background: var(--surface) !important;
  border: 1px solid var(--border) !important;
  border-radius: var(--radius) !important;
  box-shadow: var(--shadow) !important;
  padding: 14px !important;
}

.shs-enhanced .shs-cal-head {
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  margin-bottom: 10px !important;
}
.shs-enhanced .shs-cal-month {
  font-weight: 700 !important;
  font-size: 14px !important;
  text-transform: capitalize !important;
  color: var(--text) !important;
}
.shs-enhanced .shs-cal-nav {
  width: 30px !important;
  height: 30px !important;
  border: 1px solid var(--border) !important;
  background: var(--surface) !important;
  color: var(--text) !important;
  border-radius: 8px !important;
  cursor: pointer !important;
  font-size: 16px !important;
  line-height: 1 !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  padding: 0 !important;
  transition: all .15s ease !important;
}
.shs-enhanced .shs-cal-nav:hover {
  background: var(--surface-2) !important;
  border-color: var(--accent) !important;
  color: var(--accent-2) !important;
}

.shs-enhanced .shs-cal-dow,
.shs-enhanced .shs-cal-grid {
  display: grid !important;
  grid-template-columns: repeat(7, 1fr) !important;
  gap: 2px !important;
}
.shs-enhanced .shs-cal-dow span {
  text-align: center !important;
  font-size: 11px !important;
  font-weight: 600 !important;
  color: var(--text-2) !important;
  padding: 4px 0 !important;
}

.shs-enhanced .shs-cal-day {
  aspect-ratio: 1 !important;
  border: none !important;
  background: transparent !important;
  border-radius: 8px !important;
  font-size: 13px !important;
  color: var(--text) !important;
  cursor: pointer !important;
  padding: 0 !important;
  transition: all .12s ease !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
}
.shs-enhanced .shs-cal-day:hover {
  background: var(--surface-2) !important;
  color: var(--text) !important;
}
.shs-enhanced .shs-cal-day.blank {
  pointer-events: none !important;
  visibility: hidden !important;
}
.shs-enhanced .shs-cal-day.today {
  box-shadow: inset 0 0 0 1.5px var(--accent) !important;
  color: var(--accent-2) !important;
  font-weight: 700 !important;
}
.shs-enhanced .shs-cal-day.selected {
  background: var(--accent-2) !important;
  color: #fff !important;
  font-weight: 700 !important;
  box-shadow: none !important;
}

.shs-enhanced .shs-cal-foot {
  display: flex !important;
  gap: 6px !important;
  margin-top: 12px !important;
}
.shs-enhanced .shs-cal-foot button {
  flex: 1 !important;
  border: 1px solid var(--border) !important;
  background: var(--surface) !important;
  color: var(--text-2) !important;
  font-size: 12px !important;
  font-weight: 600 !important;
  padding: 7px 6px !important;
  border-radius: 8px !important;
  cursor: pointer !important;
  transition: all .15s ease !important;
  white-space: nowrap !important;
}
.shs-enhanced .shs-cal-foot button:hover {
  border-color: var(--accent) !important;
  color: var(--accent-2) !important;
  background: var(--accent-soft) !important;
}

/* ===== КАРТОЧКА-СВОДКА (под календарём) ===== */
.shs-enhanced .shs-summary-card {
  background: var(--surface) !important;
  border: 1px solid var(--border) !important;
  border-radius: var(--radius) !important;
  box-shadow: var(--shadow) !important;
  padding: 14px !important;
}
.shs-enhanced .shs-summary-title {
  font-weight: 700 !important;
  font-size: 12px !important;
  color: var(--text-2) !important;
  text-transform: uppercase !important;
  letter-spacing: .4px !important;
  margin-bottom: 6px !important;
}
.shs-enhanced .shs-summary-row {
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  gap: 8px !important;
  padding: 7px 0 !important;
  font-size: 13px !important;
  color: var(--text) !important;
  border-bottom: 1px solid var(--border) !important;
}
.shs-enhanced .shs-summary-row:last-child { border-bottom: none !important; }
.shs-enhanced .shs-summary-row .val {
  font-weight: 700 !important;
  color: var(--text) !important;
  text-align: right !important;
}
.shs-enhanced .shs-summary-row .val.muted { color: var(--text-2) !important; font-weight: 500 !important; }

/* ===== ШАПКА НАД ПРАВОЙ КОЛОНКОЙ ===== */
.shs-enhanced .shs-topbar {
  padding: 24px 28px 4px !important;
}

.shs-enhanced .shs-topbar-title {
  margin: 0 !important;
  font-size: 24px !important;
  font-weight: 800 !important;
  letter-spacing: -.2px !important;
}

.shs-enhanced .shs-group-line {
  margin-top: 6px !important;
  font-size: 13.5px !important;
  color: var(--text-2) !important;
  display: flex !important;
  flex-wrap: wrap !important;
  align-items: center !important;
  gap: 4px 8px !important;
}
.shs-enhanced .shs-group-line b { color: var(--text) !important; font-weight: 700 !important; }
.shs-enhanced .shs-group-line a {
  color: var(--accent-2) !important;
  font-weight: 500 !important;
  text-decoration: none !important;
}

/* ===== КОНТЕНТ ПРАВОЙ КОЛОНКИ ===== */
.shs-enhanced .shs-content {
  padding: 20px 28px 32px !important;
  display: flex !important;
  flex-direction: column !important;
  gap: 20px !important;
  min-width: 0 !important;
}

.shs-enhanced .shs-card {
  background: var(--surface) !important;
  border: 1px solid var(--border) !important;
  border-radius: var(--radius) !important;
  box-shadow: var(--shadow) !important;
  overflow: hidden !important;
}

.shs-enhanced .shs-card-head {
  display: flex !important;
  align-items: center !important;
  gap: 10px !important;
  padding: 16px 20px !important;
  border-bottom: 1px solid var(--border) !important;
  font-weight: 700 !important;
  font-size: 15px !important;
  color: var(--text) !important;
  margin: 0 !important;
}
.shs-enhanced .shs-card-sub {
  margin-left: auto !important;
  font-weight: 500 !important;
  font-size: 13px !important;
  color: var(--text-2) !important;
  white-space: nowrap !important;
}

.shs-enhanced .shs-card-body {
  padding: 0 !important;
  overflow-x: auto !important;
  -webkit-overflow-scrolling: touch !important;
}

.shs-enhanced .shs-card-foot {
  padding: 12px 20px !important;
  border-top: 1px solid var(--border) !important;
  font-size: 13px !important;
}
.shs-enhanced .shs-card-foot a {
  font-weight: 500 !important;
}

.shs-enhanced .shs-empty {
  padding: 32px 20px !important;
  text-align: center !important;
  color: var(--text-2) !important;
  font-size: 14px !important;
}

/* ===== ТАБЛИЦЫ (в карточках и на обычных страницах) ===== */
.shs-enhanced .shs-card-body table,
.shs-enhanced .shs-plain table {
  width: 100% !important;
  border-collapse: collapse !important;
  margin: 0 !important;
}
.shs-enhanced .shs-card-body thead th,
.shs-enhanced .shs-plain thead th {
  background: var(--surface-2) !important;
  color: var(--text-2) !important;
  font-weight: 600 !important;
  font-size: 12px !important;
  text-transform: uppercase !important;
  letter-spacing: .4px !important;
  padding: 11px 16px !important;
  text-align: left !important;
  border-bottom: 1px solid var(--border) !important;
  white-space: nowrap !important;
  vertical-align: middle !important;
}
.shs-enhanced .shs-card-body tbody td,
.shs-enhanced .shs-plain tbody td {
  padding: 12px 16px !important;
  font-size: 14px !important;
  line-height: 1.45 !important;
  border-bottom: 1px solid var(--border) !important;
  vertical-align: top !important;
  color: var(--text) !important;
  white-space: normal !important;
  background: var(--surface) !important;
}
.shs-enhanced .shs-card-body tbody tr:last-child td,
.shs-enhanced .shs-plain tbody tr:last-child td { border-bottom: none !important; }
.shs-enhanced .shs-card-body tbody tr:hover td,
.shs-enhanced .shs-plain tbody tr:hover td { background: var(--surface-2) !important; }

/* нейтрализуем бутстрап-полосатость (белые/чёрные полосы) и table-hover */
.shs-enhanced .shs-card-body .table-striped > tbody > tr,
.shs-enhanced .shs-card-body .table-striped > tbody > tr:nth-of-type(odd),
.shs-enhanced .shs-card-body .table-striped > tbody > tr:nth-child(odd),
.shs-enhanced .shs-plain .table-striped > tbody > tr,
.shs-enhanced .shs-plain .table-striped > tbody > tr:nth-of-type(odd),
.shs-enhanced .shs-plain .table-striped > tbody > tr:nth-child(odd) {
  background: var(--surface) !important;
}
.shs-enhanced .shs-card-body .table-striped > tbody > tr > td,
.shs-enhanced .shs-plain .table-striped > tbody > tr > td,
.shs-enhanced .shs-card-body .table-hover > tbody > tr > td,
.shs-enhanced .shs-plain .table-hover > tbody > tr > td {
  background: var(--surface) !important;
}
.shs-enhanced .shs-card-body .table-hover > tbody > tr:hover > td,
.shs-enhanced .shs-plain .table-hover > tbody > tr:hover > td {
  background: var(--surface-2) !important;
}

.shs-enhanced #sched-table thead th:first-child,
.shs-enhanced #sched-table tbody td:first-child {
  width: 52px !important;
  text-align: center !important;
}
.shs-enhanced #sched-table thead th:last-child,
.shs-enhanced #sched-table tbody td:last-child {
  width: 90px !important;
  text-align: center !important;
}

/* ===== СВОРАЧИВАЕМЫЕ ДИСЦИПЛИНЫ ===== */
.shs-enhanced .shs-toggle {
  width: 100% !important;
  border: none !important;
  background: var(--surface) !important;
  cursor: pointer !important;
  font: inherit !important;
  color: var(--text) !important;
  text-align: left !important;
  display: flex !important;
  align-items: center !important;
  gap: 10px !important;
}
.shs-enhanced .shs-toggle:hover { background: var(--surface-2) !important; }
.shs-enhanced .shs-toggle .menu-toggle {
  font-size: 15px !important;
  color: var(--text-2) !important;
  transition: transform .3s ease !important;
}
.shs-enhanced .shs-toggle-arrow {
  margin-left: auto !important;
  color: var(--text-2) !important;
  transition: transform .3s ease !important;
}
.shs-enhanced .shs-disc-card.collapsed .shs-toggle-arrow { transform: rotate(180deg) !important; }
.shs-enhanced .shs-disc-card.collapsed .shs-card-body { display: none !important; }

/* ===== МЕНЮ НАСТРОЕК ===== */
.shs-enhanced .settings-menu {
  position: fixed !important;
  background: var(--surface) !important;
  border: 1px solid var(--border) !important;
  border-radius: 12px !important;
  box-shadow: 0 8px 28px rgba(0,0,0,.18) !important;
  padding: 12px !important;
  z-index: 9999 !important;
  display: none;
  min-width: 210px !important;
  max-width: 90vw !important;
  font-size: 13px !important;
}
.shs-enhanced .settings-menu .header {
  font-weight: 700;
  color: var(--text);
  margin-bottom: 8px;
  text-align: center;
}
.shs-enhanced .settings-menu .setting-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 4px;
}
.shs-enhanced .settings-menu .setting-label {
  font-size: 13px;
  color: var(--text);
  white-space: nowrap;
}
.shs-enhanced .settings-menu .setting-select {
  padding: 5px 8px;
  font-size: 13px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  cursor: pointer;
  flex: 1;
  min-width: 0;
}
.shs-enhanced .settings-menu .setting-select:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 2px var(--accent-soft);
}

/* ===== ПРОЧИЕ БЛОКИ САЙТА ===== */
.shs-enhanced .panel,
.shs-enhanced .well,
.shs-enhanced .alert {
  background: var(--surface) !important;
  border-color: var(--border) !important;
  color: var(--text) !important;
}
.shs-enhanced .panel-heading {
  background: var(--surface-2) !important;
  border-color: var(--border) !important;
  color: var(--text) !important;
}
.shs-enhanced hr { border-color: var(--border) !important; }

.shs-enhanced input[type="text"],
.shs-enhanced input[type="password"],
.shs-enhanced input[type="email"],
.shs-enhanced input[type="date"],
.shs-enhanced select,
.shs-enhanced textarea {
  background: var(--surface) !important;
  border-color: var(--border) !important;
  color: var(--text) !important;
}
.shs-enhanced input:focus,
.shs-enhanced select:focus,
.shs-enhanced textarea:focus {
  border-color: var(--accent) !important;
  box-shadow: 0 0 0 2px var(--accent-soft) !important;
  outline: none !important;
}

.shs-enhanced .btn,
.shs-enhanced button:not([type="submit"]) {
  background: var(--surface) !important;
  border: 1px solid var(--border) !important;
  color: var(--text) !important;
  transition: all .2s !important;
}
.shs-enhanced .btn:hover,
.shs-enhanced button:not([type="submit"]):hover {
  background: var(--surface-2) !important;
  border-color: var(--accent) !important;
}
.shs-enhanced .btn-primary[type="submit"] {
  background: var(--accent-2) !important;
  border: none !important;
  color: #fff !important;
  padding: 8px 16px !important;
  border-radius: 8px !important;
  cursor: pointer !important;
}
.shs-enhanced .btn-primary[type="submit"]:hover {
  background: var(--accent) !important;
}

/* ===== FANCYBOX-МОДАЛКИ (форма «Прогул» и др.) ===== */
.shs-enhanced .fancybox-skin,
body.shs-lite .fancybox-skin {
  background: var(--surface) !important;
  color: var(--text) !important;
  border-radius: 14px !important;
}
.shs-enhanced .fancybox-skin h3,
body.shs-lite .fancybox-skin h3,
.shs-enhanced .fancybox-skin label,
body.shs-lite .fancybox-skin label {
  color: var(--text) !important;
}

.shs-enhanced #frmReason select,
.shs-enhanced #frmReason textarea,
body.shs-lite #frmReason select,
body.shs-lite #frmReason textarea {
  background: var(--surface-2) !important;
  border: 1px solid var(--border) !important;
  color: var(--text) !important;
  border-radius: 8px;
}
.shs-enhanced #frmReason select:focus,
.shs-enhanced #frmReason textarea:focus,
body.shs-lite #frmReason select:focus,
body.shs-lite #frmReason textarea:focus {
  border-color: var(--accent) !important;
  outline: none !important;
  box-shadow: 0 0 0 2px var(--accent-soft) !important;
}

.shs-enhanced #frmReason .btn-primary,
body.shs-lite #frmReason .btn-primary {
  background: var(--accent-2) !important;
  border-color: var(--accent-2) !important;
  color: #fff !important;
}

/* крестик закрытия: стандартный спрайт не виден на тёмном фоне */
.shs-enhanced .fancybox-item.fancybox-close,
body.shs-lite .fancybox-item.fancybox-close {
  background: none !important;
  width: 26px !important;
  height: 26px !important;
  color: var(--text-2);
  font-size: 22px;
  line-height: 26px;
  text-align: center;
  text-decoration: none;
}
.shs-enhanced .fancybox-item.fancybox-close::before,
body.shs-lite .fancybox-item.fancybox-close::before {
  content: "\\00d7";
}
.shs-enhanced .fancybox-item.fancybox-close:hover,
body.shs-lite .fancybox-item.fancybox-close:hover {
  color: var(--text);
  text-decoration: none;
}

/* ===== ТАБЛИЦА ПРОГУЛОВ (table-prog): современный вид ===== */
body.shs-lite .table-prog {
  border-collapse: separate !important;
  border-spacing: 0 !important;
  background: var(--surface) !important;
  border: none !important;
  border-radius: 14px;
  box-shadow: var(--shadow);
}
body.shs-lite .table-prog th,
body.shs-lite .table-prog td {
  border: none !important;
  border-bottom: 1px solid var(--border) !important;
  border-right: 1px solid var(--border) !important;
  padding: 9px 12px !important;
  font-size: 13.5px !important;
}
/* без внешних линий и с аккуратными углами */
body.shs-lite .table-prog tr > *:last-child { border-right: none !important; }
body.shs-lite .table-prog thead tr:first-child > *:first-child { border-top-left-radius: 14px; }
body.shs-lite .table-prog thead tr:first-child > *:last-child { border-top-right-radius: 14px; }
body.shs-lite .table-prog tfoot tr:last-child > *:first-child { border-bottom-left-radius: 14px; }
body.shs-lite .table-prog tfoot tr:last-child > *:last-child { border-bottom-right-radius: 14px; }

/* шапка */
body.shs-lite .table-prog thead > tr > * {
  background: var(--surface-2) !important;
  color: var(--text-2) !important;
  font-weight: 600 !important;
}

/* тело: зебра + мягкий ховер строки */
body.shs-lite .table-prog tbody tr:nth-child(even) > * { background: var(--surface-2); }
body.shs-lite .table-prog tbody tr:hover > *:not(.danger):not(.success) { background: var(--accent-soft); }

/* ячейки отметок */
body.shs-lite .table-prog tbody td[data-nb] {
  text-align: center !important;
  font-weight: 600 !important;
  color: var(--text);
  min-width: 30px;
}

/* подвал таблицы */
body.shs-lite .table-prog tfoot th {
  background: var(--surface-2) !important;
  color: var(--text-2) !important;
  font-weight: 500 !important;
}

/* ===== ПОЧТА (обычный почтовый клиент) ===== */
.shs-enhanced .shs-mail-card {
  margin: 16px 28px 28px !important;
  background: var(--surface) !important;
  border: 1px solid var(--border) !important;
  border-radius: var(--radius) !important;
  box-shadow: var(--shadow) !important;
  overflow: hidden !important;
}
.shs-enhanced .shs-mail-toolbar {
  display: flex !important;
  flex-wrap: wrap !important;
  align-items: center !important;
  gap: 10px !important;
  padding: 12px 16px !important;
  border-bottom: 1px solid var(--border) !important;
}
.shs-enhanced .shs-mail-tabs {
  display: flex !important;
  flex-wrap: wrap !important;
  gap: 6px !important;
}
.shs-enhanced .shs-mail-tabs a {
  padding: 6px 12px !important;
  border-radius: 999px !important;
  border: 1px solid var(--border) !important;
  font-size: 12px !important;
  color: var(--text-2) !important;
  text-decoration: none !important;
  transition: all .15s ease !important;
}
.shs-enhanced .shs-mail-tabs a:hover { border-color: var(--accent) !important; color: var(--accent-2) !important; text-decoration: none !important; }
.shs-enhanced .shs-mail-tabs a.active { background: var(--accent-soft) !important; border-color: var(--accent) !important; color: var(--accent-2) !important; font-weight: 600 !important; }
.shs-enhanced .shs-mail-search { margin-left: auto !important; flex: 0 1 260px !important; min-width: 160px !important; }
.shs-enhanced .shs-mail-search input {
  width: 100% !important;
  padding: 8px 12px !important;
  border-radius: 10px !important;
  border: 1px solid var(--border) !important;
  background: var(--surface-2) !important;
  color: var(--text) !important;
  font-size: 13px !important;
}
.shs-enhanced .shs-mail-search input:focus { outline: none !important; border-color: var(--accent) !important; box-shadow: 0 0 0 2px var(--accent-soft) !important; }

.shs-enhanced .shs-mail-card .shs-card-body { overflow-x: hidden !important; }

/* список писем как в почтовом клиенте */
.shs-enhanced .shs-mail-list { padding: 4px 0 !important; }
.shs-enhanced .shs-mail-row {
  display: flex !important;
  flex-direction: column !important;
  gap: 4px !important;
  padding: 12px 18px !important;
  border-bottom: 1px solid var(--border) !important;
  cursor: pointer !important;
  transition: background .12s ease !important;
}
.shs-enhanced .shs-mail-row:hover { background: var(--surface-2) !important; }
.shs-enhanced .shs-mail-row-top { display: flex !important; align-items: baseline !important; gap: 8px !important; min-width: 0 !important; }
.shs-enhanced .shs-mail-sender {
  font-weight: 600 !important;
  font-size: 13.5px !important;
  color: var(--text) !important;
  overflow: hidden !important;
  text-overflow: ellipsis !important;
  white-space: nowrap !important;
}
.shs-enhanced .shs-mail-date { margin-left: auto !important; font-size: 11.5px !important; color: var(--text-2) !important; white-space: nowrap !important; }
.shs-enhanced .shs-mail-row-bottom { display: flex !important; align-items: center !important; gap: 10px !important; min-width: 0 !important; }
.shs-enhanced .shs-mail-subject {
  font-size: 13px !important;
  color: var(--text-2) !important;
  overflow: hidden !important;
  text-overflow: ellipsis !important;
  white-space: nowrap !important;
}
.shs-enhanced .shs-mail-del {
  margin-left: auto !important;
  font-size: 18px !important;
  line-height: 1 !important;
  color: var(--text-2) !important;
  text-decoration: none !important;
  padding: 0 4px !important;
  flex-shrink: 0 !important;
}
.shs-enhanced .shs-mail-del:hover { color: var(--danger) !important; text-decoration: none !important; }

.shs-enhanced .shs-mail-row.new-message .shs-mail-sender { font-weight: 800 !important; }
.shs-enhanced .shs-mail-row.new-message .shs-mail-subject { color: var(--text) !important; font-weight: 600 !important; }
.shs-enhanced .shs-mail-row.new-message .shs-mail-sender::before {
  content: "" !important;
  display: inline-block !important;
  width: 8px !important;
  height: 8px !important;
  border-radius: 50% !important;
  background: var(--accent) !important;
  margin-right: 8px !important;
}
.shs-enhanced .shs-mail-none { padding: 30px !important; text-align: center !important; color: var(--text-2) !important; font-size: 13px !important; }
.shs-enhanced .shs-mail-pages { padding: 10px 18px !important; border-top: 1px solid var(--border) !important; }
.shs-enhanced .shs-mail-pages .pagination { margin: 0 !important; }

/* форма «Новое письмо» */
.shs-enhanced .shs-mail-compose form { max-width: 720px !important; margin: 0 auto !important; }
.shs-enhanced .shs-mail-compose .form-control,
.shs-enhanced .shs-mail-compose input[type="file"] {
  background: var(--surface-2) !important;
  color: var(--text) !important;
  border: 1px solid var(--border) !important;
  border-radius: 8px !important;
}
.shs-enhanced .shs-mail-compose .btn-primary { background: var(--accent) !important; border-color: var(--accent) !important; }

/* ===== 📱 ТЕЛЕФОНЫ ===== */
@media (max-width: 1100px) {
  .shs-enhanced .shs-shell--schedule { grid-template-columns: 230px 270px minmax(0, 1fr) !important; }
}

@media (max-width: 900px) {
  .shs-enhanced .shs-shell { display: block !important; }

  .shs-enhanced .shs-sidebar {
    position: sticky !important;
    top: 0 !important;
    z-index: 60 !important;
    width: 100% !important;
    height: auto !important;
    flex-direction: row !important;
    align-items: center !important;
    border-right: none !important;
    border-bottom: 1px solid var(--border) !important;
    padding: 0 10px !important;
  }
  .shs-enhanced .shs-brand {
    padding: 12px 8px !important;
    white-space: nowrap !important;
    font-size: 15px !important;
    border-bottom: none !important;
  }
  .shs-enhanced .shs-sidebar-nav {
    flex: 1 !important;
    flex-direction: row !important;
    flex-wrap: nowrap !important;
    overflow-x: auto !important;
    padding: 8px !important;
    gap: 4px !important;
  }
  .shs-enhanced .shs-sidebar-nav a {
    white-space: nowrap !important;
    padding: 9px 12px !important;
    font-size: 13px !important;
  }
  .shs-enhanced .shs-sidebar-footer {
    border-top: none !important;
    border-left: 1px solid var(--border) !important;
    padding: 8px !important;
  }
  .shs-enhanced .shs-logout { font-size: 0 !important; padding: 8px !important; }
  .shs-enhanced .shs-logout::after { content: "⏻"; font-size: 15px !important; }

  .shs-enhanced .shs-side-col {
    position: static !important;
    height: auto !important;
    flex-direction: row !important;
    flex-wrap: wrap !important;
    align-items: flex-start !important;
    border-right: none !important;
    border-bottom: 1px solid var(--border) !important;
    padding: 12px !important;
    gap: 12px !important;
  }
  .shs-enhanced .shs-cal { flex: 1 1 280px !important; }
  .shs-enhanced .shs-summary-card { flex: 1 1 180px !important; }

  .shs-enhanced .shs-topbar { padding: 16px !important; }
  .shs-enhanced .shs-content { padding: 14px !important; gap: 14px !important; }
  .shs-enhanced .shs-card-body table { min-width: 640px !important; }
  .shs-enhanced .shs-card-body tbody td { font-size: 15px !important; }

  .shs-enhanced .shs-mail-card { margin: 12px !important; }
  .shs-enhanced .shs-mail-compose { margin: 12px !important; }
  .shs-enhanced .shs-mail-toolbar { flex-direction: column !important; align-items: stretch !important; }
  .shs-enhanced .shs-mail-search { margin-left: 0 !important; flex: 1 1 auto !important; }
}

@media (max-width: 480px) {
  .shs-enhanced .shs-brand { display: none !important; }
  .shs-enhanced .shs-cal-day { font-size: 14px !important; }
}

/* ===== ЛЁГКИЙ РЕЖИМ (страница ?mode=ucheba&act=group&act2=prog):
   применяется ТОЛЬКО тема и боковая панель, контент не рестайлится ===== */
body.shs-lite {
  --bg: #eef2f8;
  --surface: #ffffff;
  --surface-2: #f4f7fb;
  --border: #e2e8f0;
  --text: #1b2430;
  --text-2: #64748b;
  --accent: #3b82f6;
  --accent-2: #2563eb;
  --accent-soft: #eef4ff;
  --shadow: 0 1px 3px rgba(16,24,40,.05), 0 8px 24px rgba(16,24,40,.06);
  --danger: #dc2626;
  --danger-bg: #7f1d1d;
  --success-bg: #166534;
  --radius: 14px;
  margin: 0 !important;
  padding: 0 !important;
  background: var(--bg) !important;
  color: var(--text) !important;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Inter", Arial, sans-serif !important;
  line-height: 1.5 !important;
  overflow-x: hidden !important;
}

body.shs-lite[data-theme="dark"] {
  --bg: #0f131a;
  --surface: #1a2029;
  --surface-2: #222a36;
  --border: #2c3542;
  --text: #e7ecf3;
  --text-2: #94a3b8;
  --accent: #60a5fa;
  --accent-2: #3b82f6;
  --accent-soft: #1d2940;
  --shadow: 0 1px 3px rgba(0,0,0,.3), 0 8px 24px rgba(0,0,0,.35);
  --danger-bg: #7f1d1d;
  --success-bg: #14532d;
}

body.shs-lite .shs-shell {
  display: grid !important;
  grid-template-columns: 260px minmax(0, 1fr) !important;
  min-height: 100vh !important;
  background: var(--bg) !important;
}

body.shs-lite .shs-main {
  min-width: 0 !important;
  display: flex !important;
  flex-direction: column !important;
}

/* контент (таблица) вплотную к боковой панели */
body.shs-lite .shs-main > .container,
body.shs-lite .shs-main > .container-fluid {
  margin-left: 0 !important;
}

body.shs-lite .shs-sidebar {
  position: sticky !important;
  top: 0 !important;
  height: 100vh !important;
  display: flex !important;
  flex-direction: column !important;
  background: var(--surface) !important;
  border-right: 1px solid var(--border) !important;
}

body.shs-lite .shs-brand {
  padding: 20px 20px 16px !important;
  font-weight: 800 !important;
  font-size: 17px !important;
  letter-spacing: .2px !important;
  border-bottom: 1px solid var(--border) !important;
}
body.shs-lite .shs-brand a {
  color: var(--text) !important;
  text-decoration: none !important;
}
body.shs-lite .shs-brand a:hover { text-decoration: none !important; }

body.shs-lite .shs-sidebar-nav {
  display: flex !important;
  flex-direction: column !important;
  gap: 4px !important;
  padding: 16px 12px !important;
  flex: 1 !important;
  overflow-y: auto !important;
}

body.shs-lite .shs-sidebar-nav a {
  display: flex !important;
  align-items: center !important;
  gap: 10px !important;
  padding: 11px 14px !important;
  border-radius: 10px !important;
  color: var(--text-2) !important;
  text-decoration: none !important;
  font-weight: 500 !important;
  font-size: 14px !important;
  transition: all .15s ease !important;
}
body.shs-lite .shs-sidebar-nav a:hover {
  background: var(--surface-2) !important;
  color: var(--text) !important;
  text-decoration: none !important;
}
body.shs-lite .shs-sidebar-nav a.active {
  background: var(--accent-soft) !important;
  color: var(--accent-2) !important;
  font-weight: 600 !important;
}
body.shs-lite .shs-nav-ico {
  width: 22px !important;
  text-align: center !important;
  flex-shrink: 0 !important;
}

body.shs-lite .shs-sidebar-footer {
  display: flex !important;
  align-items: center !important;
  gap: 8px !important;
  padding: 12px 14px !important;
  border-top: 1px solid var(--border) !important;
}

body.shs-lite .shs-icon-link {
  width: 36px !important;
  height: 36px !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  border: 1px solid var(--border) !important;
  background: var(--surface) !important;
  color: var(--text-2) !important;
  border-radius: 10px !important;
  text-decoration: none !important;
  cursor: pointer !important;
  font-size: 15px !important;
  padding: 0 !important;
  transition: all .15s ease !important;
}
body.shs-lite .shs-icon-link:hover {
  border-color: var(--accent) !important;
  color: var(--accent-2) !important;
  background: var(--accent-soft) !important;
  text-decoration: none !important;
}

body.shs-lite .shs-logout {
  margin-left: auto !important;
  color: var(--danger) !important;
  font-weight: 600 !important;
  font-size: 13px !important;
  text-decoration: none !important;
  padding: 8px 10px !important;
  border-radius: 8px !important;
  transition: background .15s ease !important;
}
body.shs-lite .shs-logout:hover {
  background: var(--surface-2) !important;
  text-decoration: none !important;
}

/* меню настроек в лёгком режиме (аппендится в body) */
body.shs-lite .settings-menu {
  position: fixed !important;
  background: var(--surface) !important;
  border: 1px solid var(--border) !important;
  border-radius: 12px !important;
  box-shadow: 0 8px 28px rgba(0,0,0,.18) !important;
  padding: 12px !important;
  z-index: 9999 !important;
  display: none;
  min-width: 210px !important;
  max-width: 90vw !important;
  font-size: 13px !important;
}
body.shs-lite .settings-menu .header {
  font-weight: 700;
  color: var(--text);
  margin-bottom: 8px;
  text-align: center;
}
body.shs-lite .settings-menu .setting-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 4px;
}
body.shs-lite .settings-menu .setting-label {
  font-size: 13px;
  color: var(--text);
  white-space: nowrap;
}
body.shs-lite .settings-menu .setting-select {
  padding: 5px 8px;
  font-size: 13px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  cursor: pointer;
  flex: 1;
  min-width: 0;
}
body.shs-lite .settings-menu .setting-select:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 2px var(--accent-soft);
}

/* мобильные — только панель */
@media (max-width: 900px) {
  body.shs-lite .shs-shell { display: block !important; }

  body.shs-lite .shs-sidebar {
    position: sticky !important;
    top: 0 !important;
    z-index: 60 !important;
    width: 100% !important;
    height: auto !important;
    flex-direction: row !important;
    align-items: center !important;
    border-right: none !important;
    border-bottom: 1px solid var(--border) !important;
    padding: 0 10px !important;
  }
  body.shs-lite .shs-brand {
    padding: 12px 8px !important;
    white-space: nowrap !important;
    font-size: 15px !important;
    border-bottom: none !important;
  }
  body.shs-lite .shs-sidebar-nav {
    flex: 1 !important;
    flex-direction: row !important;
    flex-wrap: nowrap !important;
    overflow-x: auto !important;
    padding: 8px !important;
    gap: 4px !important;
  }
  body.shs-lite .shs-sidebar-nav a {
    white-space: nowrap !important;
    padding: 9px 12px !important;
    font-size: 13px !important;
  }
  body.shs-lite .shs-sidebar-footer {
    border-top: none !important;
    border-left: 1px solid var(--border) !important;
    padding: 8px !important;
  }
  body.shs-lite .shs-logout { font-size: 0 !important; padding: 8px !important; }
  body.shs-lite .shs-logout::after { content: "⏻"; font-size: 15px !important; }
}

@media (max-width: 480px) {
  body.shs-lite .shs-brand { display: none !important; }
}
  `;
  document.head.appendChild(style);

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const formatDate = (d) => {
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    return `${dd}.${mm}.${d.getFullYear()}`;
  };

  const parseDate = (str) => {
    const parts = String(str || "").split(".").map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return new Date(NaN);
    return new Date(parts[2], parts[1] - 1, parts[0]);
  };

  function applyTheme() {
    const saved = localStorage.getItem("shs-theme") || "system";
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const systemPrefersDark = mq.matches;

    const themeToApply = saved === "system" ? (systemPrefersDark ? "dark" : "light") : saved;
    document.body.setAttribute("data-theme", themeToApply);

    const select = document.getElementById("theme-select");
    if (select) select.value = saved;

    mq.onchange = (e) => {
      const current = localStorage.getItem("shs-theme") || "system";
      if (current === "system") {
        document.body.setAttribute("data-theme", e.matches ? "dark" : "light");
      }
    };

    return themeToApply;
  }

  const DOM = {
    navbar: null,
    section: null,
    dateInput: null,
    searchBtn: null,
    tables: [],
    h2s: [],
    init() {
      this.navbar = $(".navbar") || null;
      this.section = $("section") || null;
      this.dateInput = $('input[name="d"]');
      this.searchBtn = $('.btn-primary[type="submit"]');
      this.tables = $$("table.table.table-striped");
      this.h2s = $$("h2");
      // старый табличный шаблон (автошкола/ЦДПО): меню в td#topmenu
      this.legacyMenu = $("td#topmenu") || null;
      return !!(this.navbar || this.section || $(".container") || this.legacyMenu);
    },
  };

  // Распознаём таблицы по содержанию шапки:
  // расписание — «Предмет/Преподаватель», дисциплины — «семестр».
  // Важно: в день без занятий таблицы расписания может не быть — это НЕ должно ломать раскладку.
  function classifyTables() {
    const sched = [];
    const disc = [];
    DOM.tables.forEach((t) => {
      const head = t.querySelector("thead");
      const txt = head ? head.textContent : "";
      if (/семестр/i.test(txt)) disc.push(t);
      else sched.push(t);
    });
    return { sched, disc };
  }

  const modules = {
    disciplineLinks: {
      map: new Map(),
      init() {
        const { disc } = classifyTables();
        const discTable = disc[0];
        if (!discTable) return;
        this.map.clear();
        $$("tbody tr", discTable).forEach((tr) => {
          const a = $("td:nth-child(2) a[href]", tr);
          if (a) this.map.set(a.textContent.trim(), a.href);
        });
      },
      apply() {
        const { sched } = classifyTables();
        const schedTable = sched[0];
        if (!schedTable) return;
        $$("tbody tr", schedTable).forEach((tr) => {
          const td = $("td:nth-child(2)", tr);
          if (!td) return;
          const name = td.textContent.trim();
          const href = this.map.get(name);
          if (href) {
            const link = document.createElement("a");
            link.href = href;
            link.textContent = name;
            link.title = "Перейти к программе дисциплины";
            td.innerHTML = "";
            td.appendChild(link);
          }
        });
      },
    },

    settingsMenu: {
      menu: null,
      init() {
        const gear = $(".shs-gear");
        if (!gear) return;

        this.menu = document.createElement("div");
        this.menu.className = "settings-menu";
        this.menu.innerHTML = `
          <div class="header">Настройки</div>
          <div class="setting-row">
            <span class="setting-label">Тема:</span>
            <select id="theme-select" class="setting-select">
              <option value="light">Светлая</option>
              <option value="dark">Тёмная</option>
              <option value="system">Системная</option>
            </select>
          </div>
        `;
        document.body.appendChild(this.menu);

        const themeSelect = $("#theme-select", this.menu);
        themeSelect.value = localStorage.getItem("shs-theme") || "system";

        themeSelect.onchange = () => {
          const value = themeSelect.value;
          localStorage.setItem("shs-theme", value);
          if (value === "system") {
            const mq = matchMedia("(prefers-color-scheme: dark)");
            document.body.setAttribute("data-theme", mq.matches ? "dark" : "light");
          } else {
            document.body.setAttribute("data-theme", value);
          }
        };

        gear.onclick = (e) => {
          e.preventDefault();
          const wasVisible = this.menu.style.display === "block";
          this.menu.style.display = wasVisible ? "none" : "block";
          if (!wasVisible) {
            const r = gear.getBoundingClientRect();
            const mh = this.menu.offsetHeight;
            let top = r.top - mh - 8;
            if (top < 8) top = r.bottom + 8;
            this.menu.style.left = `${Math.max(8, r.left - this.menu.offsetWidth + r.width)}px`;
            this.menu.style.top = `${top}px`;
          }
        };

        document.addEventListener("click", (e) => {
          if (this.menu && !this.menu.contains(e.target) && e.target !== gear) {
            this.menu.style.display = "none";
          }
        });

        document.addEventListener("keydown", (e) => {
          if (e.key === "Escape" && this.menu) this.menu.style.display = "none";
        });
      },
    },
  };

  // === 🧱 БОКОВАЯ ПАНЕЛЬ НАВИГАЦИИ (колонка 1) ===
  function buildSidebar(navbar) {
    const sidebar = document.createElement("aside");
    sidebar.className = "shs-sidebar";

    const brand = document.createElement("div");
    brand.className = "shs-brand";
    const brandA = $(".navbar-brand", navbar || document);
    const bLink = document.createElement("a");
    bLink.href = brandA ? (brandA.getAttribute("href") || "./") : "./";
    bLink.textContent = "ГБПОУ ПСК";
    brand.appendChild(bLink);
    sidebar.appendChild(brand);

    const nav = document.createElement("nav");
    nav.className = "shs-sidebar-nav";
    const icons = { "Учёба": "📚", "Автошкола": "🚗", "ЦДПО": "🎓", "Объявления": "📢" };
    const curMode = new URLSearchParams(location.search).get("mode");

    const leftUl = $(".navbar-nav:not(.navbar-right)", navbar || document);
    let hasMenu = false;
    if (leftUl) {
      leftUl.querySelectorAll("li > a").forEach((a) => {
        const item = document.createElement("a");
        item.href = a.getAttribute("href") || "#";
        const label = a.textContent.trim();
        const icon = icons[label] || "";
        const li = a.closest("li");
        item.innerHTML = `<span class="shs-nav-ico">${icon}</span><span>${label}</span>`;
        if (li && li.classList.contains("active")) item.classList.add("active");
        else if (curMode && item.getAttribute("href").includes(`mode=${curMode}`)) item.classList.add("active");
        nav.appendChild(item);
        hasMenu = true;
      });
    }

    // страницы без стандартного меню (напр. автошкола/ЦДПО): показываем основные разделы
    if (!hasMenu) {
      // старый табличный шаблон: пункты в td#topmenu
      const legacy = $("td#topmenu", navbar || document);
      if (legacy) {
        legacy.querySelectorAll("a").forEach((a) => {
          const href = a.getAttribute("href") || "#";
          if (href === "?logout" || href.includes("logout")) return;
          let label = (a.textContent || "").trim();
          if (!label) return;
          const icon = icons[label] || icons[label.toLowerCase()] || "";
          const item = document.createElement("a");
          item.href = href;
          item.innerHTML = `<span class="shs-nav-ico">${icon}</span><span>${label.replace(/^./, (c) => c.toUpperCase())}</span>`;
          if (a.classList.contains("active")) item.classList.add("active");
          nav.appendChild(item);
          hasMenu = true;
        });
      }
    }

    if (!hasMenu) {
      const std = [
        { mode: "ucheba", label: "Учёба", icon: "📚" },
        { mode: "avto", label: "Автошкола", icon: "🚗" },
        { mode: "cdpo", label: "ЦДПО", icon: "🎓" },
        { mode: "ads", label: "Объявления", icon: "📢" },
      ];
      std.forEach((m) => {
        const item = document.createElement("a");
        item.href = `?mode=${m.mode}`;
        item.innerHTML = `<span class="shs-nav-ico">${m.icon}</span><span>${m.label}</span>`;
        if (curMode === m.mode) item.classList.add("active");
        nav.appendChild(item);
      });
    }
    sidebar.appendChild(nav);

    const footer = document.createElement("div");
    footer.className = "shs-sidebar-footer";
    const rightUl = $(".navbar-right", navbar || document);
    if (rightUl) {
      rightUl.querySelectorAll("li > a").forEach((a) => {
        const label = a.textContent.trim();
        if (label === "Выход") {
          const link = document.createElement("a");
          link.href = a.getAttribute("href") || "#";
          link.textContent = "Выйти";
          link.className = "shs-logout";
          footer.appendChild(link);
        } else {
          const link = document.createElement("a");
          link.href = a.getAttribute("href") || "#";
          link.className = "shs-icon-link";
          link.innerHTML = a.innerHTML;
          footer.appendChild(link);
        }
      });
    }

    const gear = document.createElement("button");
    gear.type = "button";
    gear.className = "shs-icon-link shs-gear";
    gear.textContent = "⚙️";
    gear.setAttribute("aria-label", "Настройки");
    gear.setAttribute("role", "button");
    footer.appendChild(gear);

    sidebar.appendChild(footer);
    return sidebar;
  }

  // === 📅 КАЛЕНДАРЬ ВЫБОРА ДАТЫ ===
  function initCalendar() {
    if (!DOM.dateInput || !DOM.searchBtn) return document.createElement("div");

    let selected = parseDate(DOM.dateInput.value);
    if (isNaN(selected)) selected = new Date();
    let viewDate = new Date(selected.getFullYear(), selected.getMonth(), 1);

    const cal = document.createElement("div");
    cal.className = "shs-cal";

    const head = document.createElement("div");
    head.className = "shs-cal-head";
    const prev = document.createElement("button");
    prev.type = "button";
    prev.className = "shs-cal-nav";
    prev.textContent = "‹";
    const month = document.createElement("span");
    month.className = "shs-cal-month";
    const next = document.createElement("button");
    next.type = "button";
    next.className = "shs-cal-nav";
    next.textContent = "›";
    head.append(prev, month, next);

    const dow = document.createElement("div");
    dow.className = "shs-cal-dow";
    ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].forEach((d) => {
      const s = document.createElement("span");
      s.textContent = d;
      dow.appendChild(s);
    });

    const grid = document.createElement("div");
    grid.className = "shs-cal-grid";

    const foot = document.createElement("div");
    foot.className = "shs-cal-foot";
    const prevDay = document.createElement("button");
    prevDay.type = "button";
    prevDay.textContent = "◀ День";
    const todayBtn = document.createElement("button");
    todayBtn.type = "button";
    todayBtn.textContent = "Сегодня";
    const nextDay = document.createElement("button");
    nextDay.type = "button";
    nextDay.textContent = "День ▶";
    foot.append(prevDay, todayBtn, nextDay);

    cal.append(head, dow, grid, foot);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayKey = formatDate(today);

    function render() {
      const y = viewDate.getFullYear();
      const m = viewDate.getMonth();
      month.textContent = new Date(y, m, 1).toLocaleDateString("ru-RU", { month: "long", year: "numeric" });

      grid.innerHTML = "";
      const first = new Date(y, m, 1);
      let start = first.getDay(); // 0 = Вс
      start = start === 0 ? 6 : start - 1; // Пн = 0

      for (let i = 0; i < start; i++) {
        const b = document.createElement("span");
        b.className = "shs-cal-day blank";
        grid.appendChild(b);
      }

      const daysInMonth = new Date(y, m + 1, 0).getDate();
      const selectedKey = formatDate(selected);

      for (let d = 1; d <= daysInMonth; d++) {
        const el = document.createElement("button");
        el.type = "button";
        el.className = "shs-cal-day";
        el.textContent = d;
        const day = new Date(y, m, d);
        const key = formatDate(day);
        if (key === selectedKey) el.classList.add("selected");
        if (key === todayKey) el.classList.add("today");
        el.title = key;
        el.onclick = () => {
          DOM.dateInput.value = key;
          DOM.searchBtn.click();
        };
        grid.appendChild(el);
      }
    }

    const shiftDay = (n) => {
      const d = parseDate(DOM.dateInput.value);
      if (isNaN(d)) { DOM.dateInput.value = formatDate(new Date()); }
      else {
        d.setDate(d.getDate() + n);
        DOM.dateInput.value = formatDate(d);
      }
      DOM.searchBtn.click();
    };

    prev.onclick = () => { viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1); render(); };
    next.onclick = () => { viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1); render(); };
    prevDay.onclick = () => shiftDay(-1);
    nextDay.onclick = () => shiftDay(1);
    todayBtn.onclick = () => {
      DOM.dateInput.value = formatDate(new Date());
      DOM.searchBtn.click();
    };

    render();
    return cal;
  }

  // === 📆 Формат подзаголовка «Расписание · день недели» ===
  function formatScheduleDate(str) {
    const d = parseDate(str);
    if (isNaN(d)) return str;
    const wd = d.toLocaleDateString("ru-RU", { weekday: "long" });
    return `${str} · ${wd.charAt(0).toUpperCase()}${wd.slice(1)}`;
  }

  // === 🗂 Сворачиваемые дисциплины ===
  function initDisciplinesToggle(card, btn) {
    let hidden = localStorage.getItem("shs-disc-hidden") === "true";
    if (hidden) {
      card.classList.add("collapsed");
      btn.setAttribute("aria-expanded", "false");
    }

    btn.addEventListener("click", () => {
      hidden = !hidden;
      card.classList.toggle("collapsed", hidden);
      btn.setAttribute("aria-expanded", String(!hidden));
      localStorage.setItem("shs-disc-hidden", String(hidden));
    });

    btn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        btn.click();
      }
    });
  }

  // === 📊 Карточка-сводка за выбранный день ===
  function buildDaySummary() {
    const card = document.createElement("div");
    card.className = "shs-summary-card";

    const title = document.createElement("div");
    title.className = "shs-summary-title";
    title.textContent = "Сводка за день";
    card.appendChild(title);

    const { sched } = classifyTables();
    const schedTable = sched[0];
    const pairs = schedTable ? schedTable.querySelectorAll("tbody tr").length : 0;

    const row = (label, value, muted) => {
      const r = document.createElement("div");
      r.className = "shs-summary-row";
      const l = document.createElement("span");
      l.textContent = label;
      const v = document.createElement("span");
      v.className = "val" + (muted ? " muted" : "");
      v.textContent = value;
      r.append(l, v);
      return r;
    };

    card.appendChild(row("Пар", pairs));
    card.appendChild(row("Дата", formatScheduleDate(DOM.dateInput ? DOM.dateInput.value : ""), true));

    return card;
  }

  // === 🧱 КОЛОНКА КАЛЕНДАРЯ (колонка 2) ===
  function buildSideCol() {
    const col = document.createElement("div");
    col.className = "shs-side-col";
    col.appendChild(initCalendar());
    col.appendChild(buildDaySummary());
    return col;
  }

  // === 📧 ПОЧТА (обычная почта) ===

  // вкладки в панель почты
  function buildMailTabs(section) {
    const tabsRow = document.createElement("div");
    tabsRow.className = "shs-mail-tabs";
    const tabsUl = $(".nav-tabs", section);
    if (!tabsUl) return tabsRow;
    $$("a", tabsUl).forEach((a) => {
      const chip = document.createElement("a");
      chip.href = a.getAttribute("href") || "#";
      let label = (a.title || (a.textContent || "").trim());
      if (!label || label === "-") label = "Последние";
      chip.textContent = label;
      if (a.closest("li") && a.closest("li").classList.contains("active")) chip.classList.add("active");
      tabsRow.appendChild(chip);
    });
    return tabsRow;
  }

  // список писем (act=l / act=to / act=from)
  function buildMailPage(main) {
    const section = DOM.section;
    if (!section) return;

    const table = $("table", section);
    if (!table) return;
    const tbody = table.tBodies[0];

    const card = document.createElement("div");
    card.className = "shs-card shs-mail-card";

    // панель: вкладки + поиск
    const toolbar = document.createElement("div");
    toolbar.className = "shs-mail-toolbar";
    toolbar.appendChild(buildMailTabs(section));

    const searchWrap = document.createElement("div");
    searchWrap.className = "shs-mail-search";
    const search = document.createElement("input");
    search.type = "text";
    search.placeholder = "Поиск по письмам…";
    search.setAttribute("aria-label", "Поиск по письмам");
    searchWrap.appendChild(search);
    toolbar.appendChild(searchWrap);
    card.appendChild(toolbar);

    // строки почты
    const body = document.createElement("div");
    body.className = "shs-card-body";
    const list = document.createElement("div");
    list.className = "shs-mail-list";

    const entries = [];
    if (tbody) {
      Array.from(tbody.rows).forEach((tr) => {
        const nameEl = $("b", tr);
        const firstTd = $("td", tr);
        const date = firstTd
          ? (firstTd.textContent.replace(nameEl ? nameEl.textContent : "", "") || "").replace(/\s+/g, " ").trim()
          : "";
        const openA = $('a[href*="message="]', tr) || $('a[href*="user="]', tr);
        const delA = $('a[href*="&del"]', tr);

        const row = document.createElement("div");
        row.className = "shs-mail-row";
        if (tr.classList.contains("new-message")) row.classList.add("new-message");

        const top = document.createElement("div");
        top.className = "shs-mail-row-top";
        const sender = document.createElement("span");
        sender.className = "shs-mail-sender";
        sender.title = (nameEl ? nameEl.textContent.trim() : "") || "";
        sender.textContent = nameEl ? nameEl.textContent.trim() : "—";
        const dt = document.createElement("span");
        dt.className = "shs-mail-date";
        dt.textContent = date;
        top.append(sender, dt);

        const bottom = document.createElement("div");
        bottom.className = "shs-mail-row-bottom";
        const subject = document.createElement("span");
        subject.className = "shs-mail-subject";
        subject.textContent = openA ? openA.textContent.trim() : "";
        bottom.appendChild(subject);

        if (delA) {
          const del = document.createElement("a");
          del.className = "shs-mail-del";
          del.href = delA.getAttribute("href") || "#";
          del.title = "Удалить письмо";
          del.textContent = "×";
          del.addEventListener("click", (e) => e.stopPropagation());
          bottom.appendChild(del);
        }

        if (openA) {
          row.setAttribute("role", "link");
          row.tabIndex = 0;
          row.addEventListener("click", () => {
            location.href = openA.href;
          });
          row.addEventListener("keydown", (e) => {
            if (e.key === "Enter" && !e.target.closest("a")) location.href = openA.href;
          });
        }

        row.append(top, bottom);
        list.appendChild(row);
        entries.push({ tr, row });
      });
    }

    const empty = document.createElement("div");
    empty.className = "shs-mail-none";
    empty.textContent = "Писем нет";
    list.appendChild(empty);

    body.appendChild(list);

    // пагинация
    const pager = $("nav", section);
    if (pager) {
      pager.className = "shs-mail-pages";
      body.appendChild(pager);
    }

    card.appendChild(body);
    main.appendChild(card);

    function applyFilter() {
      const q = search.value.trim().toLowerCase();
      let visible = 0;
      entries.forEach(({ tr, row }) => {
        const hit = !q || (tr.textContent || "").toLowerCase().includes(q);
        row.style.display = hit ? "" : "none";
        if (hit) visible++;
      });
      empty.style.display = visible ? "none" : "";
      empty.textContent = q ? "Писем не найдено" : "Писем нет";
    }
    search.addEventListener("input", applyFilter);
    applyFilter();

    // исходное содержимое section уже собрано в карточку
    section.innerHTML = "";
  }

  // форма «Новое письмо» (act=new)
  function buildMailCompose(main) {
    const section = DOM.section;
    if (!section) return;

    const card = document.createElement("div");
    card.className = "shs-card shs-mail-compose";

    const toolbar = document.createElement("div");
    toolbar.className = "shs-mail-toolbar";
    toolbar.appendChild(buildMailTabs(section));
    card.appendChild(toolbar);

    const body = document.createElement("div");
    body.className = "shs-card-body";
    const row = $(".row", section);
    if (row) body.appendChild(row);
    card.appendChild(body);
    main.appendChild(card);

    section.innerHTML = "";
  }

  // === 🗓 ПРАВАЯ КОЛОНКА: СТРАНИЦА РАСПИСАНИЯ ===
  function buildSchedulePage(main, section) {
    // шапка над правой колонкой
    const topbar = document.createElement("header");
    topbar.className = "shs-topbar";

    const h1 = document.createElement("h1");
    h1.className = "shs-topbar-title";
    h1.textContent = "Расписание занятий";
    topbar.appendChild(h1);

    const groupLine = document.createElement("div");
    groupLine.className = "shs-group-line";

    // ссылка «Группа» -> программа обучения
    const groupLink = section ? $('a[href*="act=group"]:not([href*="act2="])', section) : null;
    if (groupLink) {
      try {
        const url = new URL(groupLink.href, location.origin);
        url.searchParams.set("act2", "prog");
        groupLink.href = url.toString();
        groupLink.title = "Программа обучения группы";
      } catch (e) {
        console.warn('[SHS] Не удалось обновить ссылку "Группа":', e);
      }
    }

    // переносим шапку (группа, анкета) из section
    if (section) {
      let node = section.firstChild;
      while (node) {
        const next = node.nextSibling;
        if (node.nodeType === 1 && node.tagName === "H2") break;
        if (node.nodeType === 1 && node.tagName === "HR") { node.remove(); node = next; continue; }
        groupLine.appendChild(node);
        node = next;
      }
    }
    topbar.appendChild(groupLine);
    main.appendChild(topbar);

    // контент правой колонки
    const content = document.createElement("div");
    content.className = "shs-content";

    // ---- карточка расписания ----
    const schedCard = document.createElement("div");
    schedCard.className = "shs-card shs-sched-card";

    const schedHead = document.createElement("div");
    schedHead.className = "shs-card-head";
    schedHead.textContent = "Расписание";
    const sub = document.createElement("span");
    sub.className = "shs-card-sub";
    sub.textContent = formatScheduleDate(DOM.dateInput ? DOM.dateInput.value : "");
    schedHead.appendChild(sub);
    schedCard.appendChild(schedHead);

    const schedBody = document.createElement("div");
    schedBody.className = "shs-card-body";
    const { sched, disc } = classifyTables();
    const schedTable = sched[0];
    if (schedTable) {
      schedTable.id = "sched-table";
      schedBody.appendChild(schedTable);
    } else {
      const empty = document.createElement("div");
      empty.className = "shs-empty";
      empty.textContent = "На этот день занятий нет";
      schedBody.appendChild(empty);
    }
    schedCard.appendChild(schedBody);

    const fullLink = $('a[href*="page=r"]');
    if (fullLink) fullLink.remove();
    content.appendChild(schedCard);

    // ---- карточка дисциплин (сворачиваемая) ----
    const discCard = document.createElement("div");
    discCard.className = "shs-card shs-disc-card";

    const discBtn = document.createElement("button");
    discBtn.type = "button";
    discBtn.className = "shs-card-head shs-toggle";
    discBtn.setAttribute("aria-expanded", "true");
    discBtn.setAttribute("aria-controls", "disciplines-table");
    discBtn.innerHTML = '<span class="menu-toggle">☰</span><span>Дисциплины</span><span class="shs-toggle-arrow">▾</span>';
    discCard.appendChild(discBtn);

    const discBody = document.createElement("div");
    discBody.className = "shs-card-body";
    const discTable = disc[0];
    if (discTable) {
      discTable.id = "disciplines-table";
      discBody.appendChild(discTable);
    }
    discCard.appendChild(discBody);
    content.appendChild(discCard);

    main.appendChild(content);

    initDisciplinesToggle(discCard, discBtn);

    // скрытый носитель формы даты (для отправки GET)
    const form = DOM.dateInput ? DOM.dateInput.closest("form") : null;
    const holder = document.createElement("div");
    holder.className = "shs-hidden";
    if (form) holder.appendChild(form);
    main.appendChild(holder);

    // кликабельные предметы -> программы дисциплин
    modules.disciplineLinks.init();
    modules.disciplineLinks.apply();
  }

  // === 🧱 СБОРКА ВСЕЙ СТРАНИЦЫ ===
  function buildLayout() {
    const container = $(".container");
    // старый табличный шаблон (автошкола/ЦДПО): контент внутри body > table
    const legacyTable = container ? null : $("body > table");
    const isLegacy = !!legacyTable;
    const pageRoot = container || legacyTable || document.body;
    if (!pageRoot || document.getElementById("shs-shell")) return;

    // Страница расписания определяется по форме даты (либо по заголовку «Расписание»),
    // а НЕ по наличию таблицы: в день без занятий таблицы может не быть,
    // но календарь и раскладка всё равно должны строиться.
    const isSchedule = !!(DOM.dateInput && DOM.dateInput.closest("form")) ||
      (DOM.section && !!($("h2", DOM.section)) && /расписан/i.test($("h2", DOM.section).textContent));

    // почта: список писем (mode=messages, без открытого письма)
    const sp = new URLSearchParams(location.search);
    const actParam = sp.get("act") || "";
    const isMailList =
      sp.get("mode") === "messages" &&
      !sp.get("message") &&
      !sp.get("user") &&
      ["l", "to", "from"].includes(actParam);
    const isMailCompose = sp.get("mode") === "messages" && actParam === "new" && !sp.get("message");

    const shell = document.createElement("div");
    shell.id = "shs-shell";
    shell.className = "shs-shell";
    if (isSchedule) shell.classList.add("shs-shell--schedule");

    // Раскладка с колонками применяется ТОЛЬКО на странице расписания.
    // Боковое меню выводится слева на всех страницах.
    shell.appendChild(buildSidebar(isLegacy ? document : DOM.navbar));

    // в старом шаблоне строка с верхним меню не должна дублироваться
    // (её удаляем как бы глубоко она ни была, напр. в tbody)
    if (isLegacy) {
      const topTd = $("td#topmenu", pageRoot);
      const topRow = topTd ? topTd.closest("tr") : null;
      if (topRow) topRow.remove();
    }

    const main = document.createElement("main");
    main.className = "shs-main";

    if (isSchedule) {
      // колонка 2: календарь + сводка
      shell.appendChild(buildSideCol());

      // колонка 3: шапка + расписание + дисциплины
      buildSchedulePage(main, DOM.section);
    } else if (isMailList) {
      // почта: список писем
      buildMailPage(main);
    } else if (isMailCompose) {
      // почта: написание письма
      buildMailCompose(main);
    } else {
      // остальные страницы: оригинальный контент без колонок
      const wrap = document.createElement("div");
      wrap.className = "shs-plain";
      Array.from(pageRoot.children).forEach((el) => {
        if (el === DOM.navbar) return;
        // в старом шаблоне не переносим строку с меню
        if (isLegacy && el.tagName === "TR" && $("td#topmenu", el)) return;
        wrap.appendChild(el);
      });
      main.appendChild(wrap);
    }

    shell.appendChild(main);

    document.body.appendChild(shell);

    if (pageRoot && pageRoot !== document.body) pageRoot.style.display = "none";
    if (DOM.navbar) DOM.navbar.style.display = "none";
  }

  // === 🎨 ТЁМНАЯ ЗАЛИВКА ЯЧЕЕК ИЗМЕНЕНИЙ (программа группы) ===
  // td.success (напр. -8) → тёмно-зелёный, td.danger (напр. 2) → тёмно-красный
  function paintChangesColumn() {
    $$("td.success, td.danger").forEach((td) => {
      td.style.backgroundColor = td.classList.contains("success") ? "#22590c" : "#701d1d";
      td.style.color = "#fff";
    });
  }

  // === 🧱 ЛЁГКАЯ СБОРКА (программа группы): только тема + боковая панель ===
  // Контент переносится как есть (вместе с .container), без рестайла.
  function buildLiteLayout() {
    if (document.getElementById("shs-shell")) return;

    const container = $(".container");
    const pageRoot = container || $("body > table");
    if (!pageRoot) return;

    const shell = document.createElement("div");
    shell.id = "shs-shell";
    shell.className = "shs-shell";
    shell.appendChild(buildSidebar(DOM.navbar));

    const main = document.createElement("main");
    main.className = "shs-main";
    main.appendChild(pageRoot);
    shell.appendChild(main);

    document.body.appendChild(shell);

    if (DOM.navbar) DOM.navbar.style.display = "none";

    paintChangesColumn();
  }

  // === 📱 Плашка «как установить на рабочий стол» ===
  function showInstallHint() {
    if (!/Android|iPhone|iPad/i.test(navigator.userAgent)) return;
    if (sessionStorage.getItem("shs-install-hint-shown")) return;

    const bar = document.createElement("div");
    bar.style.position = "fixed";
    bar.style.left = "8px";
    bar.style.right = "8px";
    bar.style.bottom = "8px";
    bar.style.zIndex = "10000";
    bar.style.padding = "10px 12px";
    bar.style.borderRadius = "12px";
    bar.style.background = "rgba(0,0,0,0.85)";
    bar.style.color = "#fff";
    bar.style.fontSize = "14px";
    bar.style.display = "flex";
    bar.style.justifyContent = "space-between";
    bar.style.alignItems = "center";
    bar.style.backdropFilter = "blur(8px)";

    let text = "Чтобы использовать ИС Студент как приложение, добавьте страницу на главный экран через меню браузера.";
    if (/Chrome/i.test(navigator.userAgent) && /Android/i.test(navigator.userAgent)) {
      text = "В Chrome: меню ⋮ → «Добавить на главный экран», чтобы открыть ИС Студент как приложение.";
    }

    const span = document.createElement("span");
    span.textContent = text;

    const btn = document.createElement("button");
    btn.textContent = "OK";
    btn.style.marginLeft = "12px";
    btn.style.padding = "4px 10px";
    btn.style.borderRadius = "8px";
    btn.style.border = "none";
    btn.style.background = "#3b82f6";
    btn.style.color = "#fff";
    btn.style.cursor = "pointer";
    btn.style.flexShrink = "0";

    btn.onclick = () => {
      bar.remove();
      sessionStorage.setItem("shs-install-hint-shown", "1");
    };

    bar.appendChild(span);
    bar.appendChild(btn);
    document.body.appendChild(bar);
  }

  function main() {
    // страница «Программа обучения группы»: только тема + боковая панель
    const sp = new URLSearchParams(location.search);
    const isProgPage =
      sp.get("mode") === "ucheba" &&
      sp.get("act") === "group" &&
      sp.get("act2") === "prog";

    document.body.classList.add(isProgPage ? "shs-lite" : "shs-enhanced");
    applyTheme();

    if (!DOM.init()) return;

    try {
      if (isProgPage) buildLiteLayout();
      else buildLayout();
    } catch (err) {
      console.error("[SHS] Ошибка компоновки:", err);
    }

    modules.settingsMenu.init();
    showInstallHint();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", main);
  } else {
    main();
  }
})();
