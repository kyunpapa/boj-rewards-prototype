// BOJ Rewards admin — edit rewards_copy / rewards_items in Supabase
(function () {
  const C = window.BOJ_CONFIG;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const sb = window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY);

  const TABS = [
    { id: 'copy', label: '카피·버튼', hint: '배너 카피, 섹션 제목, 버튼 문구입니다.' },
    { id: 'steps', label: 'How It Works', hint: '번호(value) · 제목 · 설명', fields: { value: '번호', title: '제목', body: '설명' } },
    { id: 'tiers', label: 'VIP Tiers', hint: '혜택은 한 줄에 하나씩 적어 주세요.', fields: { title: '등급명', value: '조건', body: '혜택 (줄바꿈으로 구분)', icon: '아이콘' }, icons: ['amber', 'jade', 'pearl', 'sapphire'] },
    { id: 'earn', label: 'Ways to Earn', hint: '카드 앞면: 적립 젬 · 항목명 / 마우스 오버: 설명 · 버튼', fields: { value: '적립 젬', title: '항목명', body: '마우스 오버 설명', cta: '버튼 문구', icon: '아이콘' }, icons: ['user', 'bag', 'star', 'friends', 'tiktok', 'instagram', 'cake', 'mail'] },
    { id: 'redeem', label: 'Redeem', hint: '리워드명 · 필요 젬 · 픽토그램', fields: { title: '리워드명', value: '필요 젬', icon: '픽토그램' }, icons: ['gift', 'coupon', 'ticket'] },
    { id: 'savings', label: 'Convert', hint: '할인 금액 · 필요 젬', fields: { value: '할인', title: '필요 젬' } },
    { id: 'faq', label: 'FAQ', hint: '질문 · 답변', fields: { title: '질문', body: '답변' } }
  ];

  let tab = 'copy';
  let copy = {};
  let items = [];
  let removed = [];

  const say = (text, ok = true) => { const m = $('msg'); m.textContent = text; m.className = 'msg ' + (ok ? 'is-ok' : 'is-err'); };
  const clearMsg = () => { $('msg').className = 'msg'; };

  async function init() {
    const { data: { session } } = await sb.auth.getSession();
    if (!session) { $('login').hidden = false; return; }
    if (/access_token|code=/.test(location.hash + location.search)) history.replaceState(null, '', location.pathname);
    const { data: isAdmin } = await sb.rpc('is_admin');
    if (!isAdmin) { say('관리자 권한이 없는 계정이에요.', false); $('logout').hidden = false; return; }
    $('logout').hidden = false;
    await load();
    $('editor').hidden = false;
    renderTabs(); renderPanel();
  }

  async function load() {
    const [c, i] = await Promise.all([
      sb.from('rewards_copy').select('key,value'),
      sb.from('rewards_items').select('*').order('section').order('sort')
    ]);
    if (c.error || i.error) {
      say('Supabase에 rewards 테이블이 없어요. supabase/schema.sql 을 SQL Editor에서 먼저 실행해 주세요.', false);
      throw c.error || i.error;
    }
    copy = { ...window.BOJ_DEFAULT.copy };
    c.data.forEach((r) => { copy[r.key] = r.value; });
    items = i.data;
    removed = [];
  }

  function renderTabs() {
    $('tabs').innerHTML = TABS.map((t) => `<button type="button" role="tab" class="tab ${t.id === tab ? 'is-active' : ''}" data-tab="${t.id}" aria-selected="${t.id === tab}">${t.label}</button>`).join('');
    $('tabs').querySelectorAll('.tab').forEach((b) => b.addEventListener('click', () => { collect(); tab = b.dataset.tab; clearMsg(); renderTabs(); renderPanel(); }));
  }

  function renderPanel() {
    const t = TABS.find((x) => x.id === tab);
    $('tabHint').textContent = t.hint;
    $('addRow').hidden = tab === 'copy';
    if (tab === 'copy') {
      $('panel').innerHTML = Object.keys(copy).map((k) => `
        <div class="copy-row"><code>${esc(k)}</code><textarea data-key="${esc(k)}" rows="1">${esc(copy[k])}</textarea></div>`).join('');
      return;
    }
    const rows = items.filter((r) => r.section === tab).sort((a, b) => a.sort - b.sort);
    $('panel').innerHTML = rows.map((r) => rowHtml(r, t)).join('') || '<p class="hint">항목이 없어요. “+ 항목 추가”를 눌러 주세요.</p>';
    $('panel').querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', () => {
      collect();
      const id = b.dataset.del;
      const r = items.find((x) => (x.id || x._tmp) === id);
      if (r && r.id) removed.push(r.id);
      items = items.filter((x) => (x.id || x._tmp) !== id);
      renderPanel();
    }));
  }

  function rowHtml(r, t) {
    const key = r.id || r._tmp;
    const f = (name) => {
      if (!t.fields[name]) return '';
      const wide = name === 'body' ? 'row__wide' : '';
      if (name === 'icon') return `<label>${t.fields.icon}<select data-f="icon">${t.icons.map((ic) => `<option ${ic === r.icon ? 'selected' : ''}>${ic}</option>`).join('')}</select></label>`;
      if (name === 'body') return `<label class="${wide}">${t.fields.body}<textarea data-f="body" rows="3">${esc(r.body)}</textarea></label>`;
      return `<label>${t.fields[name]}<input data-f="${name}" value="${esc(r[name])}"></label>`;
    };
    return `<div class="row" data-row="${esc(key)}">
      <label>순서<input data-f="sort" type="number" value="${esc(r.sort)}"></label>
      ${f('value')}${f('title')}${f('cta')}${f('icon')}${f('body')}
      <div class="row__actions">
        <label><input type="checkbox" data-f="visible" ${r.visible !== false ? 'checked' : ''}> 페이지에 표시</label>
        <button type="button" class="link-btn" data-del="${esc(key)}">삭제</button>
      </div>
    </div>`;
  }

  function collect() {
    if (tab === 'copy') {
      $('panel').querySelectorAll('[data-key]').forEach((el) => { copy[el.dataset.key] = el.value; });
      return;
    }
    $('panel').querySelectorAll('[data-row]').forEach((rowEl) => {
      const r = items.find((x) => (x.id || x._tmp) === rowEl.dataset.row);
      if (!r) return;
      rowEl.querySelectorAll('[data-f]').forEach((el) => {
        const k = el.dataset.f;
        r[k] = k === 'visible' ? el.checked : k === 'sort' ? Number(el.value) || 0 : (el.value.trim() === '' ? null : el.value);
      });
      r._dirty = true;
    });
  }

  $('addRow').addEventListener('click', () => {
    collect();
    const t = TABS.find((x) => x.id === tab);
    const max = Math.max(0, ...items.filter((r) => r.section === tab).map((r) => r.sort));
    items.push({ _tmp: 'tmp' + Date.now(), section: tab, sort: max + 1, visible: true, icon: t.icons ? t.icons[0] : null });
    renderPanel();
  });

  $('save').addEventListener('click', async () => {
    collect();
    const btn = $('save'); btn.disabled = true; btn.textContent = '저장 중…';
    try {
      if (tab === 'copy') {
        const rows = Object.entries(copy).map(([key, value]) => ({ key, value: value ?? '', updated_at: new Date().toISOString() }));
        const { error } = await sb.from('rewards_copy').upsert(rows);
        if (error) throw error;
      } else {
        if (removed.length) {
          const { error } = await sb.from('rewards_items').delete().in('id', removed);
          if (error) throw error;
        }
        const pick = ({ id, section, sort, title, value, body, icon, cta, visible }) => ({ ...(id ? { id } : {}), section, sort, title: title ?? null, value: value ?? null, body: body ?? null, icon: icon ?? null, cta: cta ?? null, visible, updated_at: new Date().toISOString() });
        const dirty = items.filter((r) => r.section === tab && (r._dirty || r._tmp));
        const existing = dirty.filter((r) => r.id).map(pick);
        const fresh = dirty.filter((r) => !r.id).map(pick);
        if (existing.length) { const { error } = await sb.from('rewards_items').upsert(existing); if (error) throw error; }
        if (fresh.length) { const { error } = await sb.from('rewards_items').insert(fresh); if (error) throw error; }
      }
      await load(); renderPanel();
      say('저장했어요. 페이지를 새로고침하면 반영돼요.');
    } catch (e) {
      say('저장하지 못했어요: ' + (e.message || e), false);
    } finally {
      btn.disabled = false; btn.textContent = '저장';
    }
  });

  // Login: email magic link by default, password as an option
  let usePassword = false;
  $('pwToggle').addEventListener('click', () => {
    usePassword = !usePassword;
    $('pwField').hidden = !usePassword;
    $('password').required = usePassword;
    $('loginBtn').textContent = usePassword ? '로그인' : '로그인 링크 받기';
    $('pwToggle').textContent = usePassword ? '이메일 링크로 로그인' : '비밀번호로 로그인';
    clearMsg();
  });

  $('login').addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const email = $('email').value.trim();
    const btn = $('loginBtn'); btn.disabled = true;
    try {
      if (usePassword) {
        const { error } = await sb.auth.signInWithPassword({ email, password: $('password').value });
        if (error) throw error;
        $('login').hidden = true; clearMsg(); await init();
      } else {
        const { error } = await sb.auth.signInWithOtp({
          email,
          options: { shouldCreateUser: false, emailRedirectTo: location.origin + location.pathname }
        });
        if (error) throw error;
        say(email + ' 로 로그인 링크를 보냈어요. 메일함(스팸함 포함)을 확인해 주세요.');
      }
    } catch (e) {
      say('로그인하지 못했어요: ' + (e.message || e), false);
    } finally {
      btn.disabled = false;
    }
  });
  $('logout').addEventListener('click', async () => { await sb.auth.signOut(); location.reload(); });

  // Coming back from the email link: the session arrives in the URL
  let started = false;
  const start = () => { if (started) return; started = true; init().catch((e) => console.error(e)); };
  sb.auth.onAuthStateChange((event, session) => {
    if (event === 'SIGNED_IN' && session && !$('login').hidden) {
      $('login').hidden = true; clearMsg(); started = false; start();
      history.replaceState(null, '', location.pathname);
    }
  });
  start();
})();
