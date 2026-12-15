// BOJ Rewards — render page from Supabase (falls back to js/content.js)
(function () {
  const I = window.BOJ_ICONS;
  const TEXTURES = ['tex-pink', 'tex-cream', 'tex-rose', 'tex-sage'];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (id) => document.getElementById(id);

  async function loadContent() {
    const base = window.BOJ_DEFAULT;
    const C = window.BOJ_CONFIG || {};
    if (!window.supabase || !C.SUPABASE_URL || !C.SUPABASE_ANON_KEY) return base;
    try {
      const sb = window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY);
      const [copyRes, itemRes] = await Promise.all([
        sb.from('rewards_copy').select('key,value'),
        sb.from('rewards_items').select('*').eq('visible', true).order('section').order('sort')
      ]);
      if (copyRes.error || itemRes.error) throw copyRes.error || itemRes.error;
      if (!itemRes.data.length) return base;
      const copy = { ...base.copy };
      copyRes.data.forEach((r) => { copy[r.key] = r.value; });
      return { copy, items: itemRes.data };
    } catch (e) {
      console.info('[BOJ Rewards] Supabase content not available, using defaults.', e && e.message);
      return base;
    }
  }

  const bySection = (items, s) => items.filter((i) => i.section === s && i.visible !== false).sort((a, b) => a.sort - b.sort);

  function render({ copy, items }) {
    document.querySelectorAll('[data-copy]').forEach((el) => {
      const v = copy[el.dataset.copy];
      if (v != null && v !== '') el.textContent = v;
    });

    $('steps').innerHTML = bySection(items, 'steps').map((s) => `
      <div class="step">
        <div class="step__num">${esc(s.value)}</div>
        <h3 class="step__title">${esc(s.title)}</h3>
        <p class="step__body">${esc(s.body)}</p>
      </div>`).join('');

    $('tiers').innerHTML = bySection(items, 'tiers').map((t) => `
      <article class="tier">
        <div class="tier__head">
          <div class="tier__icon">${I[t.icon] || I.amber}</div>
          <h3 class="tier__name">${esc(t.title)}</h3>
          <div class="tier__req">${esc(t.value)}</div>
        </div>
        <ul class="tier__list">${String(t.body || '').split('\n').filter(Boolean)
          .map((b) => `<li>${I.check}<span>${esc(b)}</span></li>`).join('')}</ul>
      </article>`).join('');

    $('earn').innerHTML = bySection(items, 'earn').map((e, i) => `
      <div class="earn" style="background-image:url('img/${TEXTURES[i % TEXTURES.length]}.jpg')">
        <button class="earn__toggle" type="button" aria-label="${esc(e.title)}: ${esc(e.value)}"></button>
        <div class="earn__front" aria-hidden="true">
          <div class="earn__icon">${I[e.icon] || I.star}</div>
          <div class="earn__value">${esc(e.value)}</div>
          <div class="earn__label">${esc(e.title)}</div>
        </div>
        <div class="earn__back">
          <p class="earn__hint">${esc(e.body)}</p>
          <a href="#" class="btn btn--accent">${esc(e.cta || 'Sign Up')}</a>
          <div class="earn__member">Already a member? <a href="#">Sign In</a></div>
        </div>
      </div>`).join('');

    $('redeem').innerHTML = bySection(items, 'redeem').map((r) => `
      <div class="reward">
        <div class="reward__tile">${I[r.icon] || I.gift}</div>
        <div class="reward__name">${esc(r.title)}</div>
        <div class="reward__cost">${esc(r.value)}</div>
      </div>`).join('');

    $('savings').innerHTML = bySection(items, 'savings').map((s) => `
      <div class="saving">
        <div class="saving__value">${esc(s.value)}</div>
        <div class="saving__cost">${esc(s.title)}</div>
      </div>`).join('');

    $('faq').innerHTML = bySection(items, 'faq').map((f, i) => `
      <div class="faq__item">
        <button class="faq__q" type="button" aria-expanded="false" aria-controls="faq-a-${i}">
          <span>${esc(f.title)}</span><span class="faq__sign">${I.plus}</span>
        </button>
        <div class="faq__a" id="faq-a-${i}" role="region"><div><p>${esc(f.body)}</p></div></div>
      </div>`).join('');
  }

  function bindDynamic() {
    // Earn cards: hover on desktop, tap to flip on touch
    document.querySelectorAll('.earn').forEach((card) => {
      card.querySelector('.earn__toggle').addEventListener('click', () => {
        const open = card.classList.contains('is-open');
        document.querySelectorAll('.earn.is-open').forEach((c) => c.classList.remove('is-open'));
        if (!open) card.classList.add('is-open');
      });
    });
    // FAQ accordion
    document.querySelectorAll('.faq__q').forEach((q) => {
      q.addEventListener('click', () => {
        const item = q.parentElement;
        const open = item.classList.toggle('is-open');
        q.setAttribute('aria-expanded', open);
      });
    });
    if (window.__bojCarouselUpdate) window.__bojCarouselUpdate();
  }

  function bindStatic() {
    document.addEventListener('click', (ev) => {
      if (!ev.target.closest('.earn')) document.querySelectorAll('.earn.is-open').forEach((c) => c.classList.remove('is-open'));
    });
    // Redeem carousel (desktop arrows; mobile uses native swipe)
    const track = $('redeem');
    const prev = document.querySelector('.carousel__btn--prev');
    const next = document.querySelector('.carousel__btn--next');
    let index = 0;
    const perView = () => (window.innerWidth <= 1024 ? 3 : 4);
    const update = () => {
      const cards = track.children;
      const max = Math.max(0, cards.length - perView());
      index = Math.min(index, max);
      const step = cards[0] ? cards[0].getBoundingClientRect().width + 20 : 0;
      track.style.transform = `translateX(${-index * step}px)`;
      prev.disabled = index === 0;
      next.disabled = index >= max;
      prev.style.visibility = next.style.visibility = max === 0 ? 'hidden' : 'visible';
    };
    prev.addEventListener('click', () => { index = Math.max(0, index - 1); update(); });
    next.addEventListener('click', () => { index += 1; update(); });
    window.addEventListener('resize', update);
    window.__bojCarouselUpdate = update;
    update();
  }

  // Render defaults at once (no blank page), then swap in Supabase content
  render(window.BOJ_DEFAULT);
  bindStatic();
  bindDynamic();
  loadContent().then((data) => {
    if (data !== window.BOJ_DEFAULT) { render(data); bindDynamic(); }
  });
})();
