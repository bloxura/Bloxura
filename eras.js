
(() => {
  'use strict';

  const eras = {
    2016: {
      blue: '#0072bc',
      dark: '#005b96',
      page: '#e7e7e7',
      panel: '#fff',
      text: '#333',
      muted: '#777',
      border: '#c7c7c7',
      button: '#00a650',
      radius: '2px',
      font: 'Arial, Helvetica, sans-serif'
    },
    2018: {
      blue: '#263e50',
      dark: '#192e3d',
      page: '#e5eaed',
      panel: '#fff',
      text: '#24323b',
      muted: '#71808a',
      border: '#c5d0d6',
      button: '#008c83',
      radius: '3px',
      font: '"Trebuchet MS", Arial, sans-serif'
    },
    2020: {
      blue: '#191b20',
      dark: '#101216',
      page: '#f1f3f5',
      panel: '#fff',
      text: '#24272c',
      muted: '#747b84',
      border: '#dfe3e8',
      button: '#335fff',
      radius: '9px',
      font: 'Arial, Helvetica, sans-serif'
    },
    2022: {
      blue: '#171b2b',
      dark: '#101321',
      page: '#101522',
      panel: '#1c2538',
      text: '#edf1ff',
      muted: '#9ba8c0',
      border: '#303d58',
      button: '#6757df',
      radius: '12px',
      font: 'system-ui, sans-serif'
    },
    2024: {
      blue: '#111416',
      dark: '#080a0b',
      page: '#101315',
      panel: '#1b2023',
      text: '#f1f4f5',
      muted: '#9aa5aa',
      border: '#30393e',
      button: '#3978ed',
      radius: '16px',
      font: 'system-ui, sans-serif'
    },
    2026: {
      blue: '#24132f',
      dark: '#160d20',
      page: '#100b17',
      panel: '#21172c',
      text: '#fff5ff',
      muted: '#b6a6c1',
      border: '#493453',
      button: '#bd4b91',
      radius: '20px',
      font: 'system-ui, sans-serif'
    }
  };

  const storageKey = 'better18-era';

  function getSavedEra() {
    try {
      const value = localStorage.getItem(storageKey);
      return eras[value] ? value : '2016';
    } catch {
      return '2016';
    }
  }

  function applyEra(year) {
    const era = eras[year] || eras[2016];
    const root = document.documentElement;

    root.style.setProperty('--blue', era.blue);
    root.style.setProperty('--dark-blue', era.dark);
    root.style.setProperty('--page', era.page);
    root.style.setProperty('--panel', era.panel);
    root.style.setProperty('--text', era.text);
    root.style.setProperty('--muted', era.muted);
    root.style.setProperty('--border', era.border);
    root.style.setProperty('--button', era.button);
    root.style.setProperty('--radius', era.radius);
    root.style.setProperty('--font', era.font);

    document.body.dataset.era = String(year);
    document.body.style.fontFamily = era.font;

    try {
      localStorage.setItem(storageKey, String(year));
    } catch {}
  }

  const style = document.createElement('style');

  style.textContent = `
    body {
      background: var(--page);
      color: var(--text);
      font-family: var(--font);
      transition: background .2s, color .2s;
    }

    a { color: var(--button); }

    .topbar {
      background: var(--blue) !important;
      border-color: var(--dark-blue) !important;
    }

    .box {
      background: var(--panel) !important;
      color: var(--text);
      border: 1px solid var(--border) !important;
      border-radius: var(--radius) !important;
    }

    .box h1, .box h2 {
      color: var(--text) !important;
      border-color: var(--border) !important;
    }

    .box button, .thumb button {
      background: var(--button) !important;
      border-color: var(--button) !important;
      border-radius: var(--radius) !important;
    }

    .site-layout {
      color: var(--text);
    }

    .site-layout > aside {
      background: var(--panel) !important;
      color: var(--text);
      border: 1px solid var(--border) !important;
      border-radius: var(--radius);
    }

    .site-layout > aside a {
      color: var(--text) !important;
    }

    .site-layout > aside:last-child > div {
      background: var(--panel) !important;
      border-color: var(--border) !important;
    }

    #home-layout > section {
      background: var(--panel) !important;
      color: var(--text);
      border-color: var(--border) !important;
    }

    .thumb {
      border-radius: var(--radius);
    }

    .signup-card {
      border-radius: var(--radius) !important;
    }

    .signup-card button {
      background: var(--button) !important;
    }

    .b18-era-picker {
      display: flex;
      align-items: center;
      gap: 7px;
      margin-left: 8px;
    }

    .b18-era-picker select {
      height: 32px;
      padding: 4px 10px;
      border: 1px solid rgba(0,0,0,.2);
      border-radius: var(--radius);
      background: var(--panel);
      color: var(--text);
      font: bold 12px var(--font);
    }

    /* 2016 CLASSIC */

    body[data-era="2016"] .topbar {
      min-height: 58px;
      border-bottom: 3px solid #005b96 !important;
      box-shadow: none;
    }

    body[data-era="2016"] .site-layout {
      grid-template-columns: 190px minmax(0,1fr) 160px !important;
      gap: 16px !important;
    }

    body[data-era="2016"] .site-layout > aside {
      border-radius: 0;
      box-shadow: none;
    }

    body[data-era="2016"] .box {
      border-radius: 0 !important;
      box-shadow: 0 1px 2px rgba(0,0,0,.08);
    }

    body[data-era="2016"] .thumb {
      border-radius: 0;
    }

    body[data-era="2016"] .top-nav a {
      border-radius: 0;
    }

    /* 2018 */

    body[data-era="2018"] .topbar {
      min-height: 55px;
    }

    body[data-era="2018"] .site-layout {
      grid-template-columns: 175px minmax(0,1fr) 145px !important;
      gap: 13px !important;
    }

    body[data-era="2018"] .site-layout > aside {
      border-top: 3px solid var(--button) !important;
    }

    body[data-era="2018"] .box {
      box-shadow: 0 2px 5px rgba(24,49,65,.1);
    }

    body[data-era="2018"] .thumb {
      min-height: 150px;
    }

    /* 2020 */

    body[data-era="2020"] .topbar {
      min-height: 64px;
      padding-left: 3%;
      padding-right: 3%;
    }

    body[data-era="2020"] .site-layout {
      grid-template-columns: 170px minmax(0,1fr) !important;
      gap: 20px !important;
    }

    body[data-era="2020"] .site-layout > aside:last-child {
      display: none !important;
    }

    body[data-era="2020"] .site-layout > aside {
      padding: 16px !important;
    }

    body[data-era="2020"] .box {
      padding: 22px !important;
      box-shadow: 0 3px 12px rgba(20,30,50,.08);
    }

    body[data-era="2020"] .thumb {
      min-height: 185px;
    }

    /* 2022 */

    body[data-era="2022"] .topbar {
      min-height: 68px;
      border-bottom: 1px solid var(--border) !important;
    }

    body[data-era="2022"] .site-layout {
      grid-template-columns: 210px minmax(0,1fr) !important;
      gap: 18px !important;
    }

    body[data-era="2022"] .site-layout > aside:last-child {
      display: none !important;
    }

    body[data-era="2022"] .site-layout > aside {
      padding: 16px !important;
    }

    body[data-era="2022"] .top-nav a {
      border-radius: 999px;
    }

    body[data-era="2022"] .box {
      padding: 22px !important;
    }

    body[data-era="2022"] .signup-card {
      background: var(--panel) !important;
      border-color: var(--border) !important;
    }

    body[data-era="2022"] .signup-card label,
    body[data-era="2022"] .signup-card h2,
    body[data-era="2022"] .signup-card legend {
      color: var(--text) !important;
    }

    /* 2024 */

    body[data-era="2024"] .topbar {
      min-height: 72px;
      padding: 8px 4%;
      border-bottom: 1px solid var(--border) !important;
    }

    body[data-era="2024"] .site-layout {
      grid-template-columns: 220px minmax(0,1fr) !important;
      gap: 22px !important;
    }

    body[data-era="2024"] .site-layout > aside:last-child {
      display: none !important;
    }

    body[data-era="2024"] .site-layout > aside {
      padding: 18px !important;
    }

    body[data-era="2024"] .top-nav a {
      text-transform: uppercase;
      letter-spacing: .7px;
      font-size: 13px;
    }

    body[data-era="2024"] .box {
      padding: 24px !important;
    }

    body[data-era="2024"] .thumb {
      min-height: 205px;
    }

    body[data-era="2024"] .signup-card {
      background: var(--panel) !important;
      border-color: var(--border) !important;
    }

    body[data-era="2024"] .signup-card label,
    body[data-era="2024"] .signup-card h2,
    body[data-era="2024"] .signup-card legend {
      color: var(--text) !important;
    }

    /* 2026 */

    body[data-era="2026"] .topbar {
      min-height: 76px;
      background: linear-gradient(100deg,#24132f,#47204f,#25152f) !important;
      border-bottom: 1px solid #68436f !important;
    }

    body[data-era="2026"] .site-layout {
      grid-template-columns: 200px minmax(0,1fr) !important;
      gap: 20px !important;
    }

    body[data-era="2026"] .site-layout > aside:last-child {
      display: none !important;
    }

    body[data-era="2026"] .site-layout > aside {
      padding: 18px !important;
      background: linear-gradient(145deg,#2b1d37,#1d1428) !important;
    }

    body[data-era="2026"] .box {
      padding: 24px !important;
      background: linear-gradient(145deg,#2a1b35,#1c1427) !important;
      box-shadow: 0 12px 36px rgba(0,0,0,.3);
    }

    body[data-era="2026"] .top-nav a {
      border-radius: 999px;
    }

    body[data-era="2026"] .thumb {
      min-height: 210px;
      box-shadow: 0 12px 30px rgba(0,0,0,.22);
    }

    body[data-era="2026"] .signup-card {
      background: var(--panel) !important;
      border-color: var(--border) !important;
    }

    body[data-era="2026"] .signup-card label,
    body[data-era="2026"] .signup-card h2,
    body[data-era="2026"] .signup-card legend {
      color: var(--text) !important;
    }

    @media(max-width:760px) {
      .b18-era-picker {
        margin-left: auto;
      }

      .b18-era-picker:before {
        display: none;
      }

      body[data-era="2020"] .site-layout,
      body[data-era="2022"] .site-layout,
      body[data-era="2024"] .site-layout,
      body[data-era="2026"] .site-layout {
        grid-template-columns: 1fr !important;
      }
    }

    @media(prefers-reduced-motion:reduce) {
      * {
        transition: none !important;
      }
    }
  `;

  document.head.appendChild(style);

  function createPicker() {
    const topbar = document.querySelector('.topbar');

    if (!topbar || document.querySelector('.b18-era-picker')) {
      return;
    }

    const wrapper = document.createElement('div');
    wrapper.className = 'b18-era-picker';

    const select = document.createElement('select');
    select.setAttribute('aria-label', 'Choose Better18 era');

    Object.keys(eras).forEach(year => {
      const option = document.createElement('option');
      option.value = year;
      option.textContent = year;
      select.appendChild(option);
    });

    select.value = getSavedEra();

    select.addEventListener('change', () => {
      applyEra(select.value);
    });

    wrapper.appendChild(select);
    topbar.appendChild(wrapper);
  }

  function start() {
    applyEra(getSavedEra());
    createPicker();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
