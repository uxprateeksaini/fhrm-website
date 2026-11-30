/* =============================================================
   FHRM — site behaviour
   No dependencies. Every feature checks for its markup first,
   so the same file runs on every page.
   ============================================================= */
(function () {
  'use strict';

  document.documentElement.classList.add('js');
  // safety: never leave the page hidden if something below throws
  window.setTimeout(function () { document.documentElement.classList.remove('anim-pending'); }, 2500);

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Sticky header shadow ---------- */
  var header = $('.site-header');
  if (header) {
    var headerTick = false;
    var onScroll = function () {
      headerTick = false;
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', function () {
      if (!headerTick) { headerTick = true; window.requestAnimationFrame(onScroll); }
    }, { passive: true });
  }

  /* ---------- Desktop dropdowns ---------- */
  var dropdownTriggers = $$('.nav__link[aria-haspopup="true"]');
  function closeDropdowns(except) {
    dropdownTriggers.forEach(function (t) {
      if (t === except) return;
      t.setAttribute('aria-expanded', 'false');
      var menu = document.getElementById(t.getAttribute('aria-controls'));
      if (menu) menu.classList.remove('is-open');
    });
  }
  dropdownTriggers.forEach(function (trigger) {
    var menu = document.getElementById(trigger.getAttribute('aria-controls'));
    var item = trigger.closest('.nav__item');
    var open = function () {
      closeDropdowns(trigger);
      trigger.setAttribute('aria-expanded', 'true');
      menu.classList.add('is-open');
    };
    var close = function () {
      trigger.setAttribute('aria-expanded', 'false');
      menu.classList.remove('is-open');
    };
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      trigger.getAttribute('aria-expanded') === 'true' ? close() : open();
    });
    item.addEventListener('mouseenter', open);
    item.addEventListener('mouseleave', close);
    item.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { close(); trigger.focus(); }
    });
    item.addEventListener('focusout', function (e) {
      if (!item.contains(e.relatedTarget)) close();
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav__item')) closeDropdowns();
  });

  /* ---------- Mobile / tablet menu ---------- */
  var menu = $('#mobile-menu');
  var menuOpenBtn = $('.menu-toggle');
  var menuCloseBtn = $('.mobile-menu__close');
  if (menu && menuOpenBtn) {
    var lastFocus = null;
    var openMenu = function () {
      lastFocus = document.activeElement;
      menu.classList.add('is-open');
      menu.removeAttribute('aria-hidden');
      menuOpenBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('menu-open');
      // wait a frame so the panel is visible before moving focus into it
      if (menuCloseBtn) window.requestAnimationFrame(function () { menuCloseBtn.focus(); });
    };
    var closeMenu = function () {
      menu.classList.remove('is-open');
      menu.setAttribute('aria-hidden', 'true');
      menuOpenBtn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
      if (lastFocus) lastFocus.focus();
    };
    menuOpenBtn.addEventListener('click', openMenu);
    if (menuCloseBtn) menuCloseBtn.addEventListener('click', closeMenu);
    menu.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
      if (e.key === 'Tab') {
        // keep focus inside the open menu
        var focusables = $$('a, button', menu).filter(function (el) { return el.offsetParent !== null; });
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    $$('.mobile-menu__toggle', menu).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var sub = document.getElementById(btn.getAttribute('aria-controls'));
        var expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!expanded));
        sub.classList.toggle('is-open', !expanded);
      });
    });
    // close if the window grows to desktop
    window.matchMedia('(min-width: 1280px)').addEventListener('change', function (mq) {
      if (mq.matches && menu.classList.contains('is-open')) closeMenu();
    });
  }

  /* ---------- Home: service switcher (tabs on desktop, accordion below) ---------- */
  $$('.services-switch').forEach(function (root) {
    var items = $$('.services-switch__item', root);
    var panelImg = $('.services-switch__panel img', root);
    var panelTitle = $('[data-panel-title]', root);
    var panelNums = $$('[data-panel-num]', root);
    var panelList = $('.services-switch__glass ul', root);
    var desktop = window.matchMedia('(min-width: 1024px)');

    function select(item, toggle) {
      var isOpen = item.classList.contains('is-open');
      if (toggle && isOpen && !desktop.matches) {
        item.classList.remove('is-open');
        $('.services-switch__trigger', item).setAttribute('aria-expanded', 'false');
        return;
      }
      items.forEach(function (it) {
        var on = it === item;
        it.classList.toggle('is-open', on);
        $('.services-switch__trigger', it).setAttribute('aria-expanded', String(on));
      });
      if (panelImg && item.dataset.image && panelImg.getAttribute('src') !== item.dataset.image) {
        // cross-fade the painting instead of swapping it abruptly
        panelImg.style.opacity = '0';
        window.setTimeout(function () {
          panelImg.src = item.dataset.image;
          var show = function () { panelImg.style.opacity = '1'; };
          if (panelImg.decode) panelImg.decode().then(show, show); else show();
        }, 160);
      }
      panelNums.forEach(function (n) { n.textContent = item.dataset.num || ''; });
      if (panelTitle) panelTitle.textContent = $('.services-switch__title', item).textContent;
      var src = $('.services-switch__inline ul', item);
      if (panelList && src) panelList.innerHTML = src.innerHTML;
    }

    items.forEach(function (item) {
      var trigger = $('.services-switch__trigger', item);
      trigger.addEventListener('click', function () { select(item, true); });
      trigger.addEventListener('mouseenter', function () { if (desktop.matches) select(item, false); });
    });
  });

  /* ---------- Disclosures (leadership bios, job cards) ---------- */
  var isPhone = window.matchMedia('(max-width: 767.98px)');
  $$('.disclosure__trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      // leadership bios only collapse on phones; on larger screens they stay open
      if (trigger.hasAttribute('data-mobile-only') && !isPhone.matches) return;
      var panel = document.getElementById(trigger.getAttribute('aria-controls'));
      var expanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!expanded));
      panel.hidden = expanded;
      var profile = trigger.closest('.profile');
      if (profile) profile.classList.toggle('is-collapsed', expanded);
    });
  });

  // Leadership bios start collapsed on phones only (except the first)
  if (isPhone.matches) {
    $$('[data-collapse-mobile]').forEach(function (trigger) {
      var panel = document.getElementById(trigger.getAttribute('aria-controls'));
      trigger.setAttribute('aria-expanded', 'false');
      panel.hidden = true;
      var profile = trigger.closest('.profile');
      if (profile) profile.classList.add('is-collapsed');
    });
  }

  /* ---------- Back to top (appears after the 2nd fold) + progress ring ---------- */
  var toTop = $('.back-to-top');
  if (toTop) {
    var ticking = false;
    var updateTop = function () {
      ticking = false;
      var y = window.scrollY;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      toTop.classList.toggle('is-visible', y > window.innerHeight * 2);
      toTop.style.setProperty('--progress', String(100 - Math.min(100, (y / Math.max(max, 1)) * 100)));
    };
    updateTop();
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(updateTop); }
    }, { passive: true });
    window.addEventListener('resize', updateTop);
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Cookie notice ---------- */
  var cookie = $('.cookie-banner');
  if (cookie) {
    var stored = null;
    try { stored = window.localStorage.getItem('fhrm-cookie-choice'); } catch (e) { /* storage unavailable */ }
    if (!stored) cookie.classList.add('is-visible');
    $$('[data-cookie]', cookie).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var choice = btn.getAttribute('data-cookie');
        if (choice === 'manage') return; // hook up a preferences dialog here
        try { window.localStorage.setItem('fhrm-cookie-choice', choice); } catch (e) { /* ignore */ }
        cookie.classList.remove('is-visible');
      });
    });
  }

  /* ---------- File upload label ---------- */
  $$('.upload input[type="file"]').forEach(function (input) {
    var zone = input.closest('.upload');
    var label = $('.upload__file', zone);
    input.addEventListener('change', function () {
      if (label) label.textContent = input.files.length ? input.files[0].name : '';
    });
    ['dragenter', 'dragover'].forEach(function (ev) {
      input.addEventListener(ev, function () { zone.classList.add('is-dragover'); });
    });
    ['dragleave', 'drop'].forEach(function (ev) {
      input.addEventListener(ev, function () { zone.classList.remove('is-dragover'); });
    });
  });

  /* ---------- Policy pages: highlight the section in view ---------- */
  var tocLinks = $$('.policy__toc a');
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var byId = {};
    tocLinks.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var tocObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          tocLinks.forEach(function (a) { a.classList.remove('is-active'); });
          var link = byId[entry.target.id];
          if (link) link.classList.add('is-active');
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    $$('.policy__body section[id]').forEach(function (s) { tocObserver.observe(s); });
  }

  /* ---------- Scroll animations ----------
     Section by section, and inside each section: every "unit" (heading,
     paragraph, card, list item, image) is revealed when it enters the
     viewport. Units that enter together are staggered in reading order,
     so a row of cards cascades left to right. */
  var root = document.documentElement;
  var main = $('main');

  function finish(el) {
    el.removeAttribute('data-anim');
    el.classList.remove('is-in');
    el.style.removeProperty('--delay');
    el.style.removeProperty('will-change');
  }

  if (reduceMotion || !main || !('IntersectionObserver' in window)) {
    root.classList.remove('anim-pending');
  } else {
    // Order matters: earlier entries win, and a unit is never placed inside another unit.
    root.classList.add('anim-setup');
    var UNITS = [
      ['.home-hero__stat', 'up-sm'],
      ['.hero__image, .strip-hero__bg', 'zoom-out'],
      ['.home-hero__image, .careers-card, .cycle-card, .services-switch__panel, .media, .bento__tile--image, ' +
       '.gallery > li, .rewards__image, .profile__photo, .svc-card__image', 'zoom'],
      ['.card, .stat, .org-card, .bento__tile, .inquiry-card, .office, .job, .profile, .leader-chip, .svc-card, ' +
       '.cap-card, .story, .focus, .glass-card, .mv__card, .services-switch__item, .form-card, .policy__toc, ' +
       '.policy__body section, .people-section__card, .confirm__card, .notice-404__panel', 'up'],
      ['.ticks > li, .numbered > li, .check-list > li, .roles > li, .focus li, .tag-list > li', 'up-sm'],
      ['.eyebrow, .brand-bar, .btn-group, .closing__actions, .link-arrow, .link-chevron', 'up-sm'],
      ['h1, h2, h3, p, address', 'up']
    ];
    var units = [];
    UNITS.forEach(function (pair) {
      $$(pair[0], main).forEach(function (el) {
        if (el.hasAttribute('data-anim')) return;
        if (el.parentElement && el.parentElement.closest('[data-anim]')) return;
        // a parent that already holds animated units only fades (no double movement)
        var isZoom = pair[1] === 'zoom' || pair[1] === 'zoom-out';
        el.setAttribute('data-anim', el.querySelector('[data-anim]') && !isZoom ? 'fade' : pair[1]);
        units.push(el);
      });
    });
    // Bands fade in behind their content; footer columns rise gently
    $$('.band, .closing, .people-section', main).forEach(function (el) {
      if (!el.hasAttribute('data-anim')) { el.setAttribute('data-anim', 'fade'); units.push(el); }
    });
    $$('.site-footer__top > *, .site-footer__bottom').forEach(function (el) {
      el.setAttribute('data-anim', 'up-sm'); units.push(el);
    });

    // Anything already scrolled past (e.g. page opened at #apply) appears instantly
    var vh = window.innerHeight;
    units.forEach(function (el) {
      if (el.getBoundingClientRect().bottom < 0) finish(el);
    });
    void document.body.offsetHeight; // apply the hidden start state now, with no transition
    root.classList.remove('anim-setup');
    root.classList.remove('anim-pending');

    var STEP = 70;      // ms between units that enter together
    var MAX_STEPS = 8;  // cap so long lists never wait too long
    var io;
    var queue = [];
    var flushTimer = 0;

    // Reveal a batch of units in reading order with a cascading delay.
    var reveal = function (list) {
      if (!list.length) return;
      list.sort(function (a, b) {
        return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
      });
      // each section runs its own cascade, so a fast scroll that brings in the
      // end of one section and the start of the next doesn't queue them in one line
      var counts = new Map();
      list.forEach(function (el) {
        var group = el.closest('.band, .closing, .people-section, section, footer') || document.body;
        var i = counts.get(group) || 0;
        counts.set(group, i + 1);
        if (io) io.unobserve(el);
        var mode = el.getAttribute('data-anim');
        // images sit beside text, so they come in early instead of waiting their turn
        var isImage = mode === 'zoom' || mode === 'zoom-out' || mode === 'settle';
        var delay = (isImage ? Math.min(i, 2) : Math.min(i, MAX_STEPS)) * STEP + (isImage ? 120 : 0);
        el.style.setProperty('--delay', delay + 'ms');
        el.style.willChange = 'opacity, transform';
        // two frames later, so the start state is painted before the transition begins
        window.requestAnimationFrame(function () {
          window.requestAnimationFrame(function () { el.classList.add('is-in'); });
        });
        var total = (mode === 'zoom-out' || mode === 'settle' ? 1800 : 1100) + delay + 100;
        window.setTimeout(function () { finish(el); }, total);
      });
    };

    // First screen: everything visible on load animates in as one cascade
    var firstScreen = units.filter(function (el) {
      if (!el.hasAttribute('data-anim') || el.offsetParent === null) return false;
      var r = el.getBoundingClientRect();
      return r.top < vh && r.bottom > 0;
    });

    // The page title and the hero painting are the largest things on the first
    // screen. They stay fully visible and only glide / settle into place, so the
    // page reads as loaded straight away (better perceived and measured speed).
    root.classList.add('anim-setup');
    firstScreen.forEach(function (el) {
      var r = el.getBoundingClientRect();
      var big = r.width * Math.min(r.height, vh - r.top) > 30000;
      if (/^(H1|H2|P)$/.test(el.tagName) && (el.tagName === 'H1' || big)) el.setAttribute('data-anim', 'rise');
      else if (el.matches('.home-hero__image, .hero__image, .strip-hero__bg, .careers-card')) el.setAttribute('data-anim', 'settle');
    });
    void document.body.offsetHeight;
    root.classList.remove('anim-setup');

    // Everything else: as it scrolls into view
    // Units that enter within ~80ms of each other (e.g. two rows of a grid)
    // are revealed as one batch, so the cascade stays in reading order.
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && queue.indexOf(e.target) === -1) {
          queue.push(e.target);
          io.unobserve(e.target);
        }
      });
      if (queue.length && !flushTimer) {
        flushTimer = window.setTimeout(function () {
          flushTimer = 0;
          var batch = queue;
          queue = [];
          reveal(batch);
        }, 80);
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
    units.forEach(function (el) {
      if (el.hasAttribute('data-anim') && firstScreen.indexOf(el) === -1) io.observe(el);
    });
    reveal(firstScreen);
  }

  /* ---------- Count-up for numeric stats (e.g. 20+) ---------- */
  var counters = $$('.stat__value, .home-hero__stat strong').filter(function (el) {
    return /^\d+\+?$/.test(el.textContent.trim());
  });
  if (counters.length && !reduceMotion && 'IntersectionObserver' in window) {
    var countIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        countIO.unobserve(entry.target);
        var el = entry.target;
        // only the number's text node changes; the red "+" span stays in place
        var node = el.firstChild;
        if (!node || node.nodeType !== 3) return;
        var target = parseInt(node.data, 10);
        var start = null;
        var dur = 1600;
        // reserve the final width so the label beside it never shifts
        el.style.minWidth = el.getBoundingClientRect().width + 'px';
        el.style.display = 'inline-block';
        node.data = '0';
        var step = function (t) {
          if (start === null) start = t;
          var p = Math.min(1, (t - start) / dur);
          var eased = 1 - Math.pow(1 - p, 4);
          node.data = String(Math.round(target * eased));
          if (p < 1) window.requestAnimationFrame(step);
        };
        window.setTimeout(function () { window.requestAnimationFrame(step); }, 250);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { countIO.observe(el); });
  }
})();
