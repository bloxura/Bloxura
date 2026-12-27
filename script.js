
const app = document.querySelector('#app');
const userBox = document.querySelector('#user');
const topLogin = document.querySelector('#top-login');

const SUPABASE_URL = 'https://caintdyewpyvarjtumzf.supabase.co';
const SUPABASE_KEY = 'sb_publishable_pgiyhRwCTbboJpBYfpRZpg_bDA6cpHQ';
const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const games = [
  ['Natural Disaster Survival', '#6598bd'],
  ['Work at a Pizza Place', '#d99b43'],
  ['Speed Run', '#6c9d70'],
  ['Build a Boat', '#4b9eb5'],
  ['Tower of Hell', '#bd6868'],
  ['Classic Obby', '#8d79ad']
];

let me = null;
let authReady = false;

const pageHost = () => document.querySelector('#page-content') || app;

async function run(query) {
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return data;
}

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;',
    '"': '&quot;', "'": '&#39;'
  })[char]);
}

function toAuthEmail(nick) {
  return nick.toLowerCase() + '@accounts.better18.invalid';
}

async function loadMe(session = null) {
  if (!session) {
    const result = await run(db.auth.getSession());
    session = result.session;
  }

  if (!session) {
    me = null;
    return;
  }

  const profile = await run(
    db.from('profiles')
      .select('*')
      .eq('id', session.user.id)
      .single()
  );

  me = {
    id: profile.id,
    nick: profile.nick,
    colors: {
      head: profile.head,
      torso: profile.torso,
      legs: profile.legs
    },
    birthday: profile.birthday || null,
    gender: profile.gender || null
  };
}

const avatar = colors => `
  <div class="avatar">
    <div class="head" style="background:${colors.head}"></div>
    <div class="torso" style="background:${colors.torso}"></div>
    <div class="legs" style="background:${colors.legs}"></div>
  </div>
`;

function authenticatedShell() {
  app.innerHTML = `
    <div class="site-layout" style="
      display:grid;
      grid-template-columns:190px minmax(0,1fr) 160px;
      gap:16px;
      width:min(1250px,96%);
      margin:18px auto;
      align-items:start;
    ">
      <aside style="
        background:#f7f7f7;
        border:1px solid #ccc;
        padding:12px;
      ">
        <div style="
          font-size:12px;
          color:#888;
          font-weight:bold;
          padding:5px 8px 12px;
          border-bottom:1px solid #ddd;
        ">MENU</div>

        <nav style="display:grid;gap:4px;margin-top:10px">
          ${[
            ['home','⌂','Home'],
            ['games','▣','Games'],
            ['avatar','♟','Avatar'],
            ['friends','♧','Friends']
          ].map(([url, icon, label]) => `
            <a href="#${url}" style="
              display:block;
              padding:11px 9px;
              background:${location.hash === '#' + url ? '#dceef8' : 'transparent'};
              color:#444;
              font-size:14px;
              font-weight:bold;
              border:1px solid ${location.hash === '#' + url ? '#b5d7e9' : 'transparent'};
            ">${icon} &nbsp; ${label}</a>
          `).join('')}
        </nav>

        <div style="
          margin-top:22px;
          padding:10px 8px;
          border-top:1px solid #ddd;
          color:#888;
          font-size:11px;
        ">BETTER18 CLASSIC</div>
      </aside>

      <section id="page-content" style="min-width:0"></section>

      <aside style="display:grid;gap:12px">
        <div style="
          background:#fff;
          border:1px solid #ccc;
          padding:8px;
          text-align:center;
        ">
          <small style="color:#999">ADVERTISEMENT</small>
          <div style="
            min-height:230px;
            display:grid;
            place-items:center;
            background:#f0f0f0;
            color:#aaa;
            font-size:13px;
            margin-top:8px;
          ">Your ad here</div>
        </div>

        <div style="
          background:#fff;
          border:1px solid #ccc;
          padding:10px;
          text-align:center;
        ">
          <small style="color:#999">ADVERTISEMENT</small>
          <div style="
            min-height:130px;
            display:grid;
            place-items:center;
            background:#f0f0f0;
            color:#aaa;
            margin-top:8px;
            font-size:12px;
          ">Ad space</div>
        </div>
      </aside>
    </div>

    <style>
      @media(max-width:850px) {
        .site-layout {
          grid-template-columns:155px minmax(0,1fr) !important;
        }
        .site-layout > aside:last-child {
          display:none !important;
        }
      }
      @media(max-width:560px) {
        .site-layout {
          grid-template-columns:1fr !important;
        }
        .site-layout > aside:first-child nav {
          grid-template-columns:repeat(4,1fr) !important;
        }
        .site-layout > aside:first-child nav a {
          text-align:center;
          padding:9px 3px !important;
          font-size:12px !important;
        }
      }
    </style>
  `;
}

const pages = {
  async home() {
    const host = pageHost();

    host.innerHTML = `
      <div class="box">
        <h1>Hello, ${escapeHTML(me.nick)}!</h1>
        <div style="
          display:grid;
          grid-template-columns:150px minmax(0,1fr);
          gap:18px;
          align-items:start;
        " id="home-layout">
          <section style="
