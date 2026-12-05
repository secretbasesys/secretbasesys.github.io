(() => {
  const gridEl = document.getElementById('grid');
  const chipsEl = document.getElementById('chips');
  const countEl = document.getElementById('count');
  const totalEl = document.getElementById('totalNum');
  const footCountEl = document.getElementById('footCount');
  const footDateEl = document.getElementById('footDate');
  const emptyEl = document.getElementById('empty');
  const errorEl = document.getElementById('loadError');
  const searchEl = document.getElementById('q');
  const toggleEl = document.getElementById('newtab');
  const resetEl = document.getElementById('reset');

  const state = { games: [], genres: [], q: '', genre: 'all', newTab: true };

  try {
    const saved = localStorage.getItem('arcade:newtab');
    if (saved === '0') state.newTab = false;
  } catch (e) { /* storage unavailable */ }

  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  const genreName = (key) => {
    const g = state.genres.find((x) => x.key === key);
    return g ? g.name : '';
  };

  const prettyDate = (iso) => iso.replace(/-/g, '.');

  function targetAttrs() {
    return state.newTab ? ' target="_blank" rel="noopener"' : '';
  }

  function cardHTML(game, index) {
    const accent = game.accent || '#f5c542';
    const num = String(index + 1).padStart(2, '0');
    // 태그는 검색용 낱말 — 카드에는 앞의 열 개만 보이고 나머지는 +N으로 접습니다(버전이 쌓여도 카드가 길어지지 않게).
    const allTags = game.tags || [];
    const MAX_TAGS = 10;
    const tags = allTags.slice(0, MAX_TAGS).map((t) => `<li>#${esc(t)}</li>`).join('')
      + (allTags.length > MAX_TAGS ? `<li class="more" title="${esc(allTags.slice(MAX_TAGS).join(', '))}">+${allTags.length - MAX_TAGS}</li>` : '');
    const flag = game.badge ? `<span class="flag">${esc(game.badge)}</span>` : '';
    const t = targetAttrs();
    const url = esc(game.url);
    return `
      <article class="card" style="--acc:${esc(accent)}">
        <div class="thumb">
          <a href="${url}"${t} aria-label="${esc(game.title)} 바로 플레이">
            <img src="${esc(game.thumb)}" alt="${esc(game.title)} 화면" width="960" height="540" loading="${index < 2 ? 'eager' : 'lazy'}" decoding="async">
          </a>
          <span class="rank">NO.${num}</span>
          ${flag}
        </div>
        <div class="card-b">
          <p class="meta">
            <span class="ver">${esc(game.version)}</span>
            <span class="sep">/</span>
            <span class="date">${esc(prettyDate(game.date))}</span>
            <span class="genre">${esc(genreName(game.genre))}</span>
          </p>
          <h2><a href="${url}"${t}>${esc(game.title)}</a></h2>
          <p class="en">${esc(game.en)}</p>
          <p class="desc">${esc(game.desc)}</p>
          <ul class="tags">${tags}</ul>
        </div>
        <a class="play" href="${url}"${t}><span class="tri" aria-hidden="true"></span>바로 플레이</a>
      </article>`;
  }

  function matches(game) {
    if (state.genre !== 'all' && game.genre !== state.genre) return false;
    const q = state.q.trim().toLowerCase();
    if (!q) return true;
    const hay = [game.title, game.en, game.desc, genreName(game.genre), ...(game.tags || [])]
      .join(' ').toLowerCase();
    return hay.includes(q);
  }

  function render() {
    const list = state.games.filter(matches);
    gridEl.innerHTML = list.map(cardHTML).join('');
    emptyEl.hidden = list.length !== 0;

    if (state.genre === 'all') {
      countEl.textContent = `총 ${list.length}종`;
    } else {
      countEl.textContent = `${genreName(state.genre)} ${list.length}종`;
    }

    chipsEl.querySelectorAll('button').forEach((b) => {
      const on = b.dataset.key === state.genre;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function buildChips() {
    chipsEl.innerHTML = state.genres.map((g) => {
      const n = g.key === 'all'
        ? state.games.length
        : state.games.filter((x) => x.genre === g.key).length;
      return `<button type="button" data-key="${esc(g.key)}" aria-pressed="${g.key === state.genre}">${esc(g.name)} <span class="chip-n">${n}</span></button>`;
    }).join('');
  }

  chipsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-key]');
    if (!btn) return;
    state.genre = btn.dataset.key;
    render();
  });

  searchEl.addEventListener('input', () => {
    state.q = searchEl.value;
    render();
  });

  searchEl.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { searchEl.value = ''; state.q = ''; render(); }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== searchEl) {
      e.preventDefault();
      searchEl.focus();
    }
  });

  function applyTarget() {
    toggleEl.setAttribute('aria-checked', state.newTab ? 'true' : 'false');
    gridEl.querySelectorAll('a[href]').forEach((a) => {
      if (state.newTab) {
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener');
      } else {
        a.removeAttribute('target');
        a.removeAttribute('rel');
      }
    });
  }

  toggleEl.addEventListener('click', () => {
    state.newTab = !state.newTab;
    try { localStorage.setItem('arcade:newtab', state.newTab ? '1' : '0'); } catch (e) {}
    applyTarget();
  });

  resetEl.addEventListener('click', () => {
    state.q = ''; searchEl.value = '';
    state.genre = 'all';
    render();
    searchEl.focus();
  });

  fetch('games.json', { cache: 'no-cache' })
    .then((r) => {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then((data) => {
      state.games = (data.games || []).slice().sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
      state.genres = data.genres || [];
      totalEl.textContent = state.games.length;
      footCountEl.textContent = `${state.games.length}종`;
      footDateEl.textContent = prettyDate(data.updated || '');
      document.title = `픽셀 아케이드 — 게임 ${state.games.length}종`;
      buildChips();
      render();
      applyTarget();
    })
    .catch(() => {
      errorEl.hidden = false;
    });
})();
