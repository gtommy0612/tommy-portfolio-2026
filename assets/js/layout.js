// Shared E3 header and footer, written once and used by every E3 page.
//
// Usage (load this in <head>, after e3.css, without defer/async so there's no flash):
//   <script src="assets/js/layout.js"></script>
//   ...
//   <site-header home></site-header>   <!-- `home` = on index.html: anchors stay in-page -->
//   <site-footer></site-footer>
//
// Optional `base` attribute for pages in a subfolder, e.g. <site-header base="../">.
// Each tag is replaced by plain <header>/<footer> markup, so e3.css and site.js
// see exactly the same DOM as before.
//
// Services site (freelance clients, separate from the portfolio):
//   <site-header services="zh" base="../" home></site-header>  on services/index.html
//   <site-footer services="zh" base="../"></site-footer>
// Case studies opened from a services page carry ?from=services-zh. Then their header and footer become the services ones, "All work" goes
// back to the services #work section, and links to the other case study keep ?from.
(function () {
  var EMAIL = 'gtommy0612@gmail.com';
  var CAL = 'https://calendar.app.google/aiQuTahNJ9bZhg839';
  var arrow = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var out = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>';

  // Copy for the services header and footer, per language.
  var SVC = {
    zh: {
      from: 'services-zh', path: 'services/index.html',
      top: 'Tommy Chi 設計接案服務，回到頂端', home: 'Tommy Chi 設計接案服務首頁',
      links: [['packages', '方案'], ['process', '合作流程'], ['work', '案例'], ['faq', '常見問題']],
      cta: '預約諮詢', ctaLong: '預約 30 分鐘諮詢', mail: 'Email 聯絡', menu: '開啟選單', nav: '主要導覽', mobile: '行動版導覽',
      head: '從免費的第一步開始', contact: '聯絡', elsewhere: '其他', copy: '© 2026 Tommy Chi Design'
    },
    // Package B landing page (services/part-time.html), the one link sent to bosses hiring a designer.
    // Its nav stays on that page, and pages opened from it with ?from=services-b come back to it, never to the overview.
    'zh-b': {
      from: 'services-b', path: 'services/part-time.html', wall: true,
      top: '資深設計兼職，回到頂端', home: '資深設計兼職方案',
      links: [['check', '免費健檢'], ['work', '案例'], ['pricing', '費用'], ['faq', '常見問題']],
      cta: '申請免費健檢', ctaLong: '申請免費健檢', ctaHash: 'contact', mail: '預約 30 分鐘諮詢', menu: '開啟選單', nav: '主要導覽', mobile: '行動版導覽',
      apply: { subject: '申請免費健檢', body: '公司名稱：\n產品或官網網址：\n最想先改善的地方（可留空）：\n' },
      more: ['services/index.html', '全部方案（投標原型、外銷官網）'],
      head: '免費健檢，<br>看完再決定。', contact: '聯絡', elsewhere: '其他', copy: '© 2026 Tommy Chi Design'
    }
  };
  var applyHref = function (t) {
    return 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(t.apply.subject) + '&body=' + encodeURIComponent(t.apply.body);
  };
  var fromParam = new URLSearchParams(location.search).get('from');
  var fromSvc = null;
  Object.keys(SVC).forEach(function (k) { if (SVC[k].from === fromParam) fromSvc = k; });
  var svcBase = '';

  function opts(el) {
    var base = el.getAttribute('base') || '';
    var home = el.hasAttribute('home');
    // ?from= wins over the page's own services="zh", so a work page opened from the B page keeps the B header.
    var svc = fromSvc || el.getAttribute('services');
    if (svc) svcBase = base;
    return { base: base, home: home, page: home ? '' : base + 'index.html', svc: svc ? SVC[svc] : null };
  }

  function svcHeader(o) {
    var t = o.svc;
    var page = o.home ? '' : o.base + t.path;
    var brand = '<a href="' + (o.home ? '#' : page) + '" class="brand flex items-baseline gap-2" aria-label="' + (o.home ? t.top : t.home) + '">Tommy Chi</a>';
    // The CTA books a call, or (B page) jumps to the apply block in the footer.
    var cta = t.ctaHash ? 'href="' + page + '#' + t.ctaHash + '"' : 'href="' + CAL + '" target="_blank" rel="noopener noreferrer"';
    return '' +
      '<header class="bar" data-bar>' +
        '<div class="bar-in">' + brand +
          '<div class="flex items-center gap-5 lg:gap-7">' +
            '<nav class="nav gap-5 lg:gap-7 whitespace-nowrap" aria-label="' + t.nav + '">' +
              t.links.map(function (l) { return '<a href="' + page + '#' + l[0] + '" class="nav-link">' + l[1] + '</a>'; }).join('') +
              '<a ' + cta + ' class="pill pill-ink pill-sm">' + t.cta + '</a>' +
            '</nav>' +
            '<div class="flex items-center gap-2">' +
              '<button type="button" class="menu-btn" data-menu-btn aria-label="' + t.menu + '" aria-expanded="false" aria-controls="mobile-menu">' +
                '<svg class="i-menu" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16"/></svg>' +
                '<svg class="i-close" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div id="mobile-menu" class="sheet" hidden>' +
          '<nav class="sheet-in" aria-label="' + t.mobile + '">' +
            t.links.map(function (l, i) { return '<a href="' + page + '#' + l[0] + '" class="sheet-link" style="animation-delay:' + (i * 0.04) + 's">' + l[1] + ' ' + arrow + '</a>'; }).join('') +
            '<div class="sheet-foot">' +
              '<a ' + cta + ' class="pill pill-ink justify-center">' + t.ctaLong + '</a>' +
              '<a href="mailto:' + EMAIL + '" class="sheet-mail">' + EMAIL + '</a>' +
            '</div>' +
          '</nav>' +
        '</div>' +
      '</header>';
  }

  function svcFooter(o) {
    var t = o.svc;
    var item = function (href, label, ext) {
      return '<li><a href="' + href + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : '') + ' class="flink">' + label + ' ' + out + '</a></li>';
    };
    return '' +
      '<footer id="contact" class="site-foot">' +
        '<div class="site-foot-in">' +
          '<div class="flex flex-wrap gap-12 justify-between items-start">' +
            '<div class="flex flex-col gap-7 items-start">' +
              '<h2 class="font-semibold leading-[1.1] tracking-[-0.04em] max-w-[13ch] [text-wrap:balance]" style="font-size: clamp(40px, 5vw, 64px)">' + t.head + '</h2>' +
              '<div class="flex flex-wrap gap-3">' +
                (t.apply
                  ? '<a href="' + applyHref(t) + '" class="pill pill-ink">' + t.ctaLong + '</a>' +
                    '<a href="' + CAL + '" target="_blank" rel="noopener noreferrer" class="pill pill-white">' + t.mail + '</a>'
                  : '<a href="' + CAL + '" target="_blank" rel="noopener noreferrer" class="pill pill-ink">' + t.ctaLong + '</a>' +
                    '<a href="mailto:' + EMAIL + '" class="pill pill-white">' + t.mail + '</a>') +
              '</div>' +
            '</div>' +
            '<div class="flex flex-wrap gap-x-[72px] gap-y-10">' +
              '<div><h3 class="cap mb-3.5">' + t.contact + '</h3><ul class="flex flex-col gap-3.5">' +
                item('mailto:' + EMAIL, EMAIL) +
              '</ul></div>' +
              '<div><h3 class="cap mb-3.5">' + t.elsewhere + '</h3><ul class="flex flex-col gap-3.5">' +
                item('https://www.linkedin.com/in/tommychi', 'LinkedIn', true) +
                item('https://www.behance.net/godiswonderful', 'Behance', true) +
                (t.more ? item(o.base + t.more[0], t.more[1]) : '') +
              '</ul></div>' +
            '</div>' +
          '</div>' +
          '<div class="mt-section flex flex-wrap items-baseline justify-between gap-3 text-caption text-muted">' +
            '<p>' + t.copy + '</p>' +
          '</div>' +
        '</div>' +
      '</footer>';
  }

  // On a page opened from the services site, keep the reader there.
  // Case studies: "All work" goes back to that services page's #work; the other case study keeps ?from.
  // Work pages (services/work/) opened from the B page: 全部作品 goes back to the B page too, and the next work keeps ?from.
  if (fromSvc) {
    document.addEventListener('DOMContentLoaded', function () {
      var t = SVC[fromSvc];
      var back = svcBase + t.path + '#work';
      var inWork = /\/services\/work\//.test(location.pathname);
      [].forEach.call(document.querySelectorAll('main a[href]'), function (a) {
        var href = a.getAttribute('href');
        if (/^index\.html(#.*)?$/.test(href)) a.setAttribute('href', back);
        else if (/^us-state-gov-[\w-]+\.html$/.test(href) && !/-demo\.html$/.test(href)) a.setAttribute('href', href + '?from=' + t.from);
        else if (inWork && t.wall && href === 'works.html') a.setAttribute('href', back);
        else if (inWork && /^[\w-]+\.html$/.test(href) && href !== 'works.html') a.setAttribute('href', href + '?from=' + t.from);
        else if (inWork && /^(\.\.\/)+us-state-gov-[\w-]+\.html$/.test(href)) a.setAttribute('href', href + '?from=' + t.from);
      });
    });
  }

  function header(o) {
    var brand = o.home
      ? '<a href="#" class="brand" aria-label="Tommy Chi, back to top">Tommy Chi</a>'
      : '<a href="' + o.page + '" class="brand" aria-label="Tommy Chi, home">Tommy Chi</a>';
    var links = [['works', 'Work'], ['about', 'About'], ['contact', 'Contact']];
    var href = function (id) { return id === 'contact' ? '#contact' : o.page + '#' + id; };
    var resume = o.base + 'assets/Resume_TommyChi.pdf';
    return '' +
      '<header class="bar" data-bar>' +
        '<div class="bar-in">' + brand +
          '<nav class="nav" aria-label="Main">' +
            links.map(function (l) { return '<a href="' + href(l[0]) + '" class="nav-link">' + l[1] + '</a>'; }).join('') +
            '<a href="' + resume + '" target="_blank" rel="noopener" class="pill pill-ink pill-sm">Resume</a>' +
          '</nav>' +
          '<button type="button" class="menu-btn" data-menu-btn aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">' +
            '<svg class="i-menu" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16"/></svg>' +
            '<svg class="i-close" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
          '</button>' +
        '</div>' +
        '<div id="mobile-menu" class="sheet" hidden>' +
          '<nav class="sheet-in" aria-label="Mobile">' +
            links.map(function (l) { return '<a href="' + href(l[0]) + '" class="sheet-link">' + l[1] + ' ' + arrow + '</a>'; }).join('') +
            '<div class="sheet-foot">' +
              '<a href="' + resume + '" target="_blank" rel="noopener" class="pill pill-ink justify-center">Download resume</a>' +
              '<a href="mailto:' + EMAIL + '" class="sheet-mail">' + EMAIL + '</a>' +
            '</div>' +
          '</nav>' +
        '</div>' +
      '</header>';
  }

  function footer(o) {
    var item = function (href, label, ext) {
      return '<li><a href="' + href + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : '') + ' class="flink">' + label + ' ' + out + '</a></li>';
    };
    return '' +
      '<footer id="contact" class="site-foot">' +
        '<div class="site-foot-in">' +
          '<div class="flex flex-wrap gap-12 justify-between items-start">' +
            '<div class="flex flex-col gap-7 items-start">' +
              '<h2 class="font-semibold leading-[1.02] tracking-[-0.04em] max-w-[13ch]" style="font-size: clamp(40px, 5vw, 64px)">Hiring a senior product designer?</h2>' +
              '<div class="flex flex-wrap gap-3">' +
                '<a href="mailto:' + EMAIL + '" class="pill pill-ink">Email me</a>' +
                '<a href="' + o.base + 'assets/Resume_TommyChi.pdf" target="_blank" rel="noopener" class="pill pill-white">Resume PDF</a>' +
              '</div>' +
            '</div>' +
            '<div class="flex flex-wrap gap-x-[72px] gap-y-10">' +
              '<div><h3 class="cap mb-3.5">Contact</h3><ul class="flex flex-col gap-3.5">' +
                item('mailto:' + EMAIL, EMAIL) +
              '</ul></div>' +
              '<div><h3 class="cap mb-3.5">Elsewhere</h3><ul class="flex flex-col gap-3.5">' +
                item('https://www.linkedin.com/in/tommychi', 'LinkedIn', true) +
                item('https://www.behance.net/godiswonderful', 'Behance', true) +
              '</ul></div>' +
            '</div>' +
          '</div>' +
          '<div class="mt-section flex flex-wrap items-baseline justify-between gap-3 text-caption text-muted">' +
            '<p>© 2026 Tommy Chi Design</p>' +
          '</div>' +
        '</div>' +
      '</footer>';
  }

  function define(name, render) {
    if (customElements.get(name)) return;
    customElements.define(name, class extends HTMLElement {
      connectedCallback() {
        var tpl = document.createElement('template');
        tpl.innerHTML = render(opts(this));
        this.replaceWith(tpl.content);
      }
    });
  }

  define('site-header', function (o) { return o.svc ? svcHeader(o) : header(o); });
  define('site-footer', function (o) { return o.svc ? svcFooter(o) : footer(o); });
})();
