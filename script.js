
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
            text-align:center;
            background:#f4f4f4;
            border:1px solid #ddd;
            padding:10px;
          ">
            ${avatar(me.colors)}
            <b>${escapeHTML(me.nick)}</b>
            <p style="font-size:12px;color:#888">Player</p>
            <a href="#avatar">Edit Avatar</a>
          </section>

          <section style="
            border:1px solid #ccc;
            padding:14px;
            background:white;
          ">
            <h2 style="margin-top:0;border-bottom:1px solid #ddd;padding-bottom:9px">
              Friends
            </h2>
            <div id="home-friends">Loading friends...</div>
          </section>
        </div>
      </div>

      <div class="box">
        <h2 style="margin-top:0">Featured Games</h2>
        <div class="grid">
          ${games.slice(0,3).map(([name,color]) => `
            <div class="thumb" style="background:${color}">
              <b>${escapeHTML(name)}</b>
              <a href="#games" style="
                background:white;color:#333;padding:7px;
                text-align:center;font-weight:bold;
              ">View Game</a>
            </div>
          `).join('')}
        </div>
        <p><a href="#games">See all games →</a></p>
      </div>
    `;

    const friendsBox = host.querySelector('#home-friends');

    try {
      const requests = await run(
        db.from('friend_requests')
          .select('sender_id,receiver_id')
          .eq('status','accepted')
          .or(`sender_id.eq.${me.id},receiver_id.eq.${me.id}`)
      );

      const ids = requests.map(request =>
        request.sender_id === me.id
          ? request.receiver_id : request.sender_id
      );

      if (!ids.length) {
        friendsBox.innerHTML = `
          <p style="color:#777">You don't have any friends yet.</p>
          <a href="#friends">Find friends</a>
        `;
        return;
      }

      const friends = await run(
        db.from('profiles')
          .select('id,nick,head,torso,legs')
          .in('id',ids)
      );

      friendsBox.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(90px,1fr));gap:10px">
          ${friends.map(friend => `
            <div style="text-align:center;border:1px solid #ddd;padding:7px">
              ${avatar({head:friend.head,torso:friend.torso,legs:friend.legs})}
              <b style="font-size:12px;overflow-wrap:anywhere">${escapeHTML(friend.nick)}</b>
            </div>
          `).join('')}
        </div>
      `;

      friendsBox.querySelectorAll('.avatar').forEach(element => {
        element.style.transform = 'scale(.55)';
        element.style.transformOrigin = 'top center';
        element.style.margin = '5px auto -40px';
      });
    } catch (error) {
      friendsBox.textContent = 'Could not load friends: ' + error.message;
    }
  },

  games() {
    const host = pageHost();

    host.innerHTML = `
      <div class="box">
        <h1>Games</h1>
        <p style="color:#777">Discover games made by the community.</p>
        <input id="game-search" placeholder="Search games..." style="width:100%;margin-bottom:15px">
        <div class="grid" id="game-list"></div>
      </div>
    `;

    const list = host.querySelector('#game-list');

    function draw(query = '') {
      const filtered = games.filter(game =>
        game[0].toLowerCase().includes(query.toLowerCase())
      );

      list.innerHTML = filtered.map(([name,color]) => `
        <div class="thumb" style="background:${color}">
          <b>${escapeHTML(name)}</b>
          <button type="button">Play</button>
        </div>
      `).join('') || '<p>No games found.</p>';

      list.querySelectorAll('button').forEach(button => {
        button.onclick = () => {
          button.textContent = 'Coming soon';
        };
      });
    }

    host.querySelector('#game-search').oninput = event => draw(event.target.value);
    draw();
  },

  avatar() {
    const host = pageHost();
    const colors = {...me.colors};

    host.innerHTML = `
      <div class="box">
        <h1>Avatar</h1>
        <p>Customize your classic character.</p>
        <div id="preview">${avatar(colors)}</div>

        <div style="display:grid;gap:12px;max-width:300px">
          ${Object.keys(colors).map(part => `
            <label style="display:flex;justify-content:space-between;align-items:center">
              ${part.charAt(0).toUpperCase()+part.slice(1)}
              <input type="color" data-part="${part}" value="${colors[part]}">
            </label>
          `).join('')}
        </div>

        <p id="avatar-status"></p>
      </div>
    `;

    host.querySelectorAll('[data-part]').forEach(input => {
      input.oninput = () => {
        colors[input.dataset.part] = input.value;
        host.querySelector('#preview').innerHTML = avatar(colors);
      };

      input.onchange = async () => {
        const part = input.dataset.part;
        const status = host.querySelector('#avatar-status');

        try {
          await run(
            db.from('profiles')
              .update({[part]:colors[part]})
              .eq('id',me.id)
          );
          me.colors[part] = colors[part];
          status.textContent = 'Avatar saved!';
        } catch(error) {
          status.textContent = error.message;
        }
      };
    });
  },

  async friends() {
    const host = pageHost();

    host.innerHTML = '<div class="box"><h1>Friends</h1>Loading...</div>';

    try {
      const requests = await run(
