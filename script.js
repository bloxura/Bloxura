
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

function presenceBadge(friend) {
  const status = String(
    friend.presence_status || friend.status || ''
  ).toLowerCase();

  if (['online', 'active'].includes(status)) {
    return '<span class="friend-presence online" title="Online"></span>';
  }

  if (['studio', 'in_studio', 'in studio'].includes(status)) {
    return `
      <span class="friend-presence studio" title="In Studio">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4l-3.1 3.1-3-3z"/>
        </svg>
      </span>
    `;
  }

  if (['game', 'in_game', 'in game', 'playing'].includes(status)) {
    return `
      <span class="friend-presence ingame" title="In Game">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 8h10a4 4 0 0 1 3.8 5l-1 3.2a2 2 0 0 1-3.2 1l-2.1-1.7h-5L7.4 17.2a2 2 0 0 1-3.2-1L3.2 13A4 4 0 0 1 7 8z"/>
          <path d="M8 10.5v4M6 12.5h4M16 11.5h.01M18 13.5h.01"/>
        </svg>
      </span>
    `;
  }

  return '';
}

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
      .home-welcome {
        display:flex;
        align-items:center;
        gap:11px;
        margin-bottom:15px;
      }

      .home-welcome .avatar {
        width:42px;
        height:48px;
        flex:0 0 42px;
        transform:scale(.62);
        transform-origin:center;
        margin:0 -8px 0 -7px;
      }

      .home-welcome h1 {
        margin:0;
        font-size:25px;
      }

      .friends-strip {
        display:flex;
        gap:17px;
        overflow-x:auto;
        overflow-y:hidden;
        padding:12px 5px 15px;
        scroll-behavior:smooth;
        scrollbar-width:thin;
        scrollbar-color:#9bbbd0 #e8e8e8;
      }

      .friend-tile {
        flex:0 0 76px;
        width:76px;
        text-align:center;
        min-width:0;
      }

      .friend-avatar-wrap {
        width:62px;
        height:62px;
        margin:0 auto 7px;
        position:relative;
        display:flex;
        align-items:center;
        justify-content:center;
        border-radius:50%;
        background:#e5e5e5;
        border:2px solid #c7c7c7;
        overflow:visible;
      }

      .friend-avatar-wrap .avatar {
        transform:scale(.58);
        transform-origin:center;
        margin:0;
        flex:0 0 auto;
      }

      .friend-presence {
        position:absolute;
        width:19px;
        height:19px;
        right:-3px;
        bottom:-2px;
        border:2px solid white;
        border-radius:50%;
        display:flex;
        align-items:center;
        justify-content:center;
        box-sizing:border-box;
      }

      .friend-presence.online {
        background:#00b84a;
      }

      .friend-presence.studio {
        background:#168bea;
      }

      .friend-presence.ingame {
        background:#f3c928;
      }

      .friend-presence svg {
        width:12px;
        height:12px;
        fill:none;
        stroke:white;
        stroke-width:2;
        stroke-linecap:round;
        stroke-linejoin:round;
      }

      .friend-name {
        display:block;
        font-size:12px;
        color:#333;
        font-weight:bold;
        overflow-wrap:anywhere;
        line-height:15px;
      }

      .friends-heading {
        margin:0;
        padding:0 0 9px;
        border-bottom:1px solid #ddd;
        color:#444;
        font-size:19px;
      }

      .friends-strip-shell {
        border:1px solid #ccc;
        background:#fff;
        padding:13px;
      }

      .gender-options {
        display:flex;
        justify-content:center;
        gap:14px;
        margin:10px 0;
      }

      .gender-option {
        position:relative;
        cursor:pointer;
      }

      .gender-option input {
        position:absolute;
        opacity:0;
        width:1px;
        height:1px;
      }

      .gender-circle {
        width:43px;
        height:43px;
        border:2px solid #aaa;
        border-radius:50%;
        display:flex;
        align-items:center;
        justify-content:center;
        color:#555;
        background:#f5f5f5;
        font-size:23px;
        font-weight:bold;
        transition:background .12s,border-color .12s,color .12s;
      }

      .gender-option input:checked + .gender-circle {
        background:#d8edfa;
        border-color:#00a2e8;
        color:#0076b8;
        box-shadow:0 0 0 2px #b8e4f8;
      }

      .gender-option input:focus-visible + .gender-circle {
        outline:2px solid #168bea;
        outline-offset:3px;
      }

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
        <div class="home-welcome">
          ${avatar(me.colors)}
          <h1>Hello, ${escapeHTML(me.nick)}!</h1>
        </div>

        <section class="friends-strip-shell">
          <h2 class="friends-heading">Friends</h2>
          <div id="home-friends" class="friends-strip">
            Loading friends...
          </div>
        </section>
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
          .select('*')
          .in('id',ids)
      );

      friendsBox.innerHTML = friends.map(friend => `
        <div class="friend-tile">
          <div class="friend-avatar-wrap">
            ${avatar({
              head:friend.head,
              torso:friend.torso,
              legs:friend.legs
            })}
            ${presenceBadge(friend)}
          </div>
          <span class="friend-name">${escapeHTML(friend.nick)}</span>
        </div>
      `).join('');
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
        db.from('friend_requests')
          .select('*')
          .or(`sender_id.eq.${me.id},receiver_id.eq.${me.id}`)
          .order('created_at',{ascending:false})
      );

      const ids = [...new Set(requests.flatMap(request => [
        request.sender_id,request.receiver_id
      ]))].filter(id => id !== me.id);

      const people = ids.length ? await run(
        db.from('profiles').select('id,nick').in('id',ids)
      ) : [];

      const getNick = id => escapeHTML(
        people.find(person => person.id === id)?.nick || 'Unknown player'
      );

      const incoming = requests.filter(r => r.receiver_id === me.id && r.status === 'pending');
      const sent = requests.filter(r => r.sender_id === me.id && r.status === 'pending');
      const accepted = requests.filter(r => r.status === 'accepted');

      const rows = (items, renderItem) =>
        items.map(renderItem).join('') || '<p style="color:#888">Nothing here.</p>';

      host.innerHTML = `
        <div class="box">
          <h1>Friends</h1>
          <form id="add-friend" style="display:flex;gap:8px;flex-wrap:wrap">
            <input name="nick" placeholder="Player username" required>
            <button type="submit">Add Friend</button>
          </form>
          <p id="friend-error" style="color:#b33"></p>
        </div>

        <div class="box">
          <h2>Incoming Requests</h2>
          ${rows(incoming,r => `
            <p><b>${getNick(r.sender_id)}</b>
              <button data-act="accept" data-id="${r.id}">Accept</button>
              <button data-act="reject" data-id="${r.id}">Reject</button>
            </p>
          `)}
        </div>

        <div class="box">
          <h2>Your Friends</h2>
          ${rows(accepted,r => `
            <p><b>${getNick(r.sender_id === me.id ? r.receiver_id : r.sender_id)}</b></p>
          `)}
        </div>

        <div class="box">
          <h2>Sent Requests</h2>
          ${rows(sent,r => `
            <p><b>${getNick(r.receiver_id)}</b>
              <button data-act="cancel" data-id="${r.id}">Cancel</button>
            </p>
          `)}
        </div>
      `;

      async function act(action,id) {
        const errorBox = host.querySelector('#friend-error');

        try {
          if (action === 'send') {
            const nick = id.toLowerCase();

            const other = await run(
              db.from('profiles').select('id').eq('nick',nick).maybeSingle()
            );

            if (!other) throw new Error('Player not found.');
            if (other.id === me.id) throw new Error('You cannot add yourself.');

            const existing = await run(
              db.from('friend_requests')
                .select('id,status')
                .or(`and(sender_id.eq.${me.id},receiver_id.eq.${other.id}),and(sender_id.eq.${other.id},receiver_id.eq.${me.id})`)
            );

            if (existing.length) throw new Error('Request or friendship already exists.');

            await run(db.from('friend_requests').insert({
              sender_id:me.id,receiver_id:other.id,status:'pending'
            }));
          }

          if (action === 'accept' || action === 'reject') {
            await run(
              db.from('friend_requests')
                .update({status:action === 'accept' ? 'accepted' : 'rejected'})
                .eq('id',id)
                .eq('receiver_id',me.id)
                .eq('status','pending')
            );
          }

          if (action === 'cancel') {
            await run(
              db.from('friend_requests')
                .delete()
                .eq('id',id)
                .eq('sender_id',me.id)
                .eq('status','pending')
            );
          }

          await pages.friends();
        } catch(error) {
          errorBox.textContent = error.message;
        }
      }

      host.querySelector('#add-friend').onsubmit = event => {
        event.preventDefault();
        act('send',event.target.nick.value.trim());
      };

      host.querySelectorAll('[data-act]').forEach(button => {
        button.onclick = () => act(button.dataset.act,button.dataset.id);
      });
    } catch(error) {
      host.innerHTML = `<div class="box"><h1>Friends</h1><p>${escapeHTML(error.message)}</p></div>`;
    }
  }
};

function bindTopLogin() {
  if (!topLogin) return;

  topLogin.hidden = !!me;

  topLogin.onsubmit = async event => {
    event.preventDefault();

    const errorBox = document.querySelector('#top-login-error');
    const button = topLogin.querySelector('button');
    errorBox.textContent = '';
    button.disabled = true;

    const nick = topLogin.elements.nick.value.trim().toLowerCase();
    const password = topLogin.elements.pass.value;

    try {
      if (!/^[a-z0-9_]{3,20}$/.test(nick)) throw new Error('Invalid username.');

      await run(db.auth.signInWithPassword({
        email:toAuthEmail(nick),password
      }));

      await loadMe();
      if (!me) throw new Error('Profile not found.');

      location.hash = 'home';
      await render();
    } catch(error) {
      errorBox.textContent = error.message === 'Invalid login credentials'
        ? 'Wrong username or password.'
        : error.message;
    } finally {
      button.disabled = false;
    }
  };
}

function login() {
  const months = [
    'January','February','March','April','May','June',
    'July','August','September','October','Nove
