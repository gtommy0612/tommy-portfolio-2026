// One work card for every services page (see DESIGN.md "Work card"). Data: assets/js/works-zh.js.
//
// Static pages: <div class="work-grid" data-works="slug,slug" data-base="../" data-from="services-b" data-h="h3" data-flat="slug,slug"></div>
// Cards are inserted at the start of the container, so a trailing tile (e.g. .work-more) stays last.
// Every link gets ?from=<data-from>, so the reader stays on the services page they came from.
(function () {
  var arrow = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  function card(w, o) {
    o = o || {};
    var base = o.base || '';
    var h = o.h || 'h3';
    var href = esc(base + w.href + (o.from ? '?from=' + o.from : ''));
    var m = w.media || {};
    // Laptop frame around the 16:10 desktop screen; a phone frame over its bottom-right when there is a phone shot.
    // media.mockup: a ready-made device mockup (transparent, its own laptop and phone frames), shown as-is instead of the CSS frames.
    // media.wide: the mockup has wide transparent margins, so show it at full card width (.is-wide).
    // o.flat: this page shows the 16:10 screen full-bleed (no frames, no phone, no scene) for the listed slugs (data-flat).
    var flat = (o.flat || []).indexOf(w.slug) > -1 && m.screen;
    var media = flat ? '<img src="' + esc(base + m.screen) + '" alt="" loading="lazy" class="work-flat">' :
      m.mockup ? '<img src="' + esc(base + m.mockup) + '" alt="" loading="lazy" class="work-mockup' + (m.wide ? ' is-wide' : '') + '">' :
      '<span class="work-device"><span class="work-device-screen"><img src="' + esc(base + m.screen) + '" alt="" loading="lazy"></span></span>' +
      (m.phone ? '<img src="' + esc(base + m.phone) + '" alt="" loading="lazy" class="work-phone">' : '');
    var tags = (w.concept ? ['<li class="work-tag is-status">2026 視覺重製</li>'] : [])
      .concat((w.tags || []).map(function (t) { return '<li class="work-tag">' + esc(t) + '</li>'; }));
    // summary is trusted data from works-zh.js; it may hold <strong class="proof"> around a result number.
    var body = w.summary ? '<p class="text-muted">' + w.summary + '</p>' : '';
    return '<article class="work-card">' +
      '<a href="' + href + '" class="tile work-media' + (flat ? ' is-flat' : m.phone && !m.mockup ? ' has-phone' : '') + '" tabindex="-1" aria-hidden="true"><span class="lift">' + media + '</span></a>' +
      '<div class="work-head">' +
        '<p class="cap">' + [w.industry, w.year].filter(Boolean).map(esc).join(' · ') + '</p>' +
        '<' + h + ' class="text-label work-title"><a href="' + href + '">' + esc(w.client + '｜' + w.title) + '</a></' + h + '>' +
      '</div>' +
      '<ul class="work-tags" aria-label="類型">' + tags.join('') + '</ul>' +
      body +
      '<a href="' + href + '" class="pill pill-grey pill-sm self-start">看作品' + (w.lang === 'en' ? '（英文）' : '') +
        '<span class="sr-only">：' + esc(w.client) + '</span>' + arrow + '</a>' +
    '</article>';
  }

  window.WorkCards = { card: card };

  var works = window.WORKS_ZH || [];
  [].forEach.call(document.querySelectorAll('[data-works]'), function (el) {
    var o = { base: el.dataset.base || '', from: el.dataset.from || '', h: el.dataset.h || 'h3',
      flat: (el.dataset.flat || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean) };
    var html = el.dataset.works.split(',').map(function (slug) {
      var w = works.filter(function (x) { return x.slug === slug.trim(); })[0];
      return w ? card(w, o) : '';
    }).join('');
    el.insertAdjacentHTML('afterbegin', html);
  });
})();
