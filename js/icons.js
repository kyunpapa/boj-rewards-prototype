// Line icons / pictograms (stroke = currentColor)
(function () {
  const s24 = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const s48 = (d) => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

  // tier gem: fill tint differs per tier, outline in accent
  const gem = (fill, extra = '') => `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true">
    <path d="M11 8h18l7 9-16 17L4 17z" fill="${fill}"/><path d="M4 17h32M15 8l-3 9 8 17 8-17-3-9"/>${extra}</svg>`;

  window.BOJ_ICONS = {
    // earn
    user: s24('<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1-4 4-6 7.5-6s6.5 2 7.5 6"/>'),
    bag: s24('<path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>'),
    star: s24('<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>'),
    friends: s24('<circle cx="8.5" cy="8.5" r="3.2"/><circle cx="17" cy="9.5" r="2.6"/><path d="M2.5 20c.8-3.5 3.1-5.2 6-5.2s5.2 1.7 6 5.2M15 15.3c2.8-.4 5.7.9 6.5 4.7"/>'),
    tiktok: s24('<path d="M14 3.5v11a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3.5c.4 2.6 2.2 4.4 5 4.6"/>'),
    instagram: s24('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".7" fill="currentColor" stroke="none"/>'),
    cake: s24('<path d="M4 12.5h16v7.5H4zM3 20h18M6.5 12.5V9.5h11v3M12 9.5V7"/><path d="M12 3.6c.9.9.9 1.9 0 2.7-.9-.8-.9-1.8 0-2.7z"/><path d="M4 15.5c1.3 1 2.7 1 4 0s2.7-1 4 0 2.7 1 4 0 2.7-1 4 0"/>'),
    mail: s24('<rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>'),

    // redeem pictograms
    gift: s48('<rect x="7" y="17" width="34" height="8" rx="1"/><path d="M10 25v16h28V25M24 17v24"/><path d="M24 17c-3-6.5-11-7.5-11-2.6 0 2.6 4.4 2.6 11 2.6zM24 17c3-6.5 11-7.5 11-2.6 0 2.6-4.4 2.6-11 2.6z"/>'),
    coupon: s48('<path d="M6 14h36v6.5a3.5 3.5 0 0 0 0 7V34H6v-6.5a3.5 3.5 0 0 0 0-7z"/><path d="M31 14v20" stroke-dasharray="2.2 3"/><path d="M14 29l9-10"/><circle cx="15" cy="19.5" r="1.8"/><circle cx="22" cy="28.5" r="1.8"/>'),
    ticket: s48('<path d="M6 18h36v5a3 3 0 0 0 0 6v5H6v-5a3 3 0 0 0 0-6z"/><path d="M31 18v16" stroke-dasharray="2 3"/><path d="M12 18l20-8 3 4"/><path d="M18.5 29.5c-3-2.2-5-4-5-6.2 0-1.5 1.2-2.5 2.5-2.5 1 0 2 .6 2.5 1.5.5-.9 1.5-1.5 2.5-1.5 1.3 0 2.5 1 2.5 2.5 0 2.2-2 4-5 6.2z"/>'),

    // tiers
    amber: gem('#F6D9A8'),
    jade: gem('#CFE3D3'),
    pearl: gem('#F4EEE6'),
    sapphire: gem('#CAD6EE', '<path d="M33 4.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z" fill="currentColor"/>'),

    check: s24('<path d="M4.5 12.5l4.5 4.5L19.5 6.5"/>'),
    plus: s24('<path d="M12 4v16M4 12h16"/>')
  };
})();
