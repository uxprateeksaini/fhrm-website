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

  /* ---------- Button label slide ----------
     Each button's label is doubled; on hover the visible copy slides up and
     the copy below takes its place. Screen readers get the plain label from
     an sr-only span. */
  $$('.btn, .leader-linkedin, .site-footer__social, .cookie-banner__btn, .email-row, .cycle-card a').forEach(function (btn) {
    var textNode = null;
    var host = btn;
    Array.prototype.forEach.call(btn.childNodes, function (n) {
      if (n.nodeType === 3 && n.textContent.trim()) textNode = n;
    });
    // label wrapped in a plain <span> (e.g. the email rows)
    if (!textNode) {
      Array.prototype.forEach.call(btn.children, function (el) {
        if (!textNode && el.tagName === 'SPAN' && el.childNodes.length === 1 && el.firstChild.nodeType === 3) {
          textNode = el.firstChild;
          host = el;
        }
      });
    }
    if (!textNode) return;
    var label = textNode.textContent.trim();
    var wrap = document.createElement('span');
    wrap.className = 'btn__label';
    var sr = document.createElement('span');
    sr.className = 'sr-only';
    sr.textContent = label;
    // two copies of the label stacked; on hover the pair slides up as one
    var roll = document.createElement('span');
    roll.className = 'btn__char';
    roll.setAttribute('aria-hidden', 'true');
    var a = document.createElement('span');
    var b = document.createElement('span');
    a.textContent = label;
    b.textContent = label;
    roll.appendChild(a);
    roll.appendChild(b);
    wrap.appendChild(sr);
    wrap.appendChild(roll);
    host.replaceChild(wrap, textNode);
    btn.classList.add('has-roll');
  });

  /* ---------- Sticky header shadow ---------- */
  var header = $('.site-header');
  if (header) {
    var headerTick = false;
    var onScroll = function () {
      headerTick = false;
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    window.requestAnimationFrame(onScroll);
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
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) closeMenu();
    });
    menu.addEventListener('keydown', function (e) {
      if (e.key === 'Tab') {
        // keep focus inside the open menu
        var focusables = $$('a, button', menu).filter(function (el) { return el.offsetParent !== null; });
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    // close if the window grows to desktop
    window.matchMedia('(min-width: 1280px)').addEventListener('change', function (mq) {
      if (mq.matches && menu.classList.contains('is-open')) closeMenu();
    });
  }

  /* ---------- Home: service showcase ----------
     Hovering (or focusing) a service previews it in the card; clicking opens
     its page. The tour advances every 5s, drawn by a JS timer so the line
     resumes exactly where it paused. It holds while the pointer is on the
     list or the card, while focus is inside, when paused by the visitor,
     or while the section is off screen. */
  $$('.svc-show').forEach(function (root) {
    var tabs = $$('.svc-show__tab', root);
    var panes = $$('.svc-show__pane', root);
    var card = $('.svc-show__card', root);
    var list = $('.svc-show__tabs', root);
    var toggle = $('.svc-show__toggle', root);
    var DURATION = 5000;
    var idx = 0, elapsed = 0, last = 0;
    var holds = { user: false, hover: false, focus: false, offscreen: false };
    if (reduceMotion && toggle) toggle.hidden = true;

    function held() { return holds.user || holds.hover || holds.focus || holds.offscreen || reduceMotion; }
    function paint() { tabs[idx].style.setProperty('--p', String(Math.min(elapsed / DURATION, 1))); }

    function select(i) {
      if (i === idx) return;
      tabs[idx].style.setProperty('--p', '0');
      idx = i;
      elapsed = 0;
      tabs.forEach(function (t, k) {
        t.classList.toggle('is-active', k === i);
        if (k === i) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
      });
      panes.forEach(function (p, k) {
        p.classList.toggle('is-active', k === i);
        p.setAttribute('aria-hidden', String(k !== i));
      });
      paint();
    }

    var rafId = 0;
    function tick(now) {
      if (held()) { rafId = 0; last = 0; return; } // loop sleeps until resume()
      if (last) {
        elapsed += now - last;
        if (elapsed >= DURATION) select((idx + 1) % tabs.length);
        paint();
      }
      last = now;
      rafId = window.requestAnimationFrame(tick);
    }
    function resume() { if (!rafId && !held()) rafId = window.requestAnimationFrame(tick); }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('mouseenter', function () { select(i); });
      tab.addEventListener('focus', function () { select(i); });
    });
    [list, card].forEach(function (el) {
      // only a real mouse holds the tour: on touch screens a tap fires mouseenter but never mouseleave
      el.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') holds.hover = true; });
      el.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { holds.hover = false; resume(); } });
    });
    root.addEventListener('focusin', function () { holds.focus = true; });
    root.addEventListener('focusout', function (e) { if (!root.contains(e.relatedTarget)) { holds.focus = false; resume(); } });
    if (toggle) toggle.addEventListener('click', function () {
      holds.user = !holds.user;
      toggle.setAttribute('aria-pressed', String(holds.user));
      toggle.setAttribute('aria-label', holds.user ? 'Play the service tour' : 'Pause the service tour');
      resume();
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        holds.offscreen = !entries[0].isIntersecting;
        resume();
      }, { threshold: 0.25 }).observe(root);
    }
    resume();
  });

  /* ---------- Leadership team: "See more" opens the full profile in a dialog ---------- */
  var leaderDialog = $('.leader-dialog');
  if (leaderDialog && leaderDialog.showModal) {
    var lastOpener = null;
    var closeTimer = 0;
    var closeLeader = function () {
      leaderDialog.classList.add('is-closing');
      window.clearTimeout(closeTimer);
      closeTimer = window.setTimeout(function () {
        leaderDialog.classList.remove('is-closing');
        leaderDialog.close();
      }, reduceMotion ? 0 : 220);
    };
    $$('[data-leader-open]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var card = btn.closest('.team-card');
        lastOpener = btn;
        // initials, or the leader's photo when one has been uploaded
        var avatar = $('.team-card__avatar', card);
        var dAvatar = $('.leader-dialog__avatar', leaderDialog);
        dAvatar.innerHTML = avatar.innerHTML;
        dAvatar.classList.toggle('team-card__avatar--photo', avatar.classList.contains('team-card__avatar--photo'));
        $('.leader-dialog__name', leaderDialog).textContent = $('.team-card__name', card).textContent;
        $('.leader-dialog__role', leaderDialog).textContent = $('.team-card__role', card).textContent;
        var li = $('.team-card__linkedin', card);
        var dli = $('.leader-dialog__linkedin', leaderDialog);
        if (dli) {
          dli.hidden = !li; // no LinkedIn profile added for this leader
          if (li) dli.setAttribute('href', li.getAttribute('href'));
        }
        var bio = $('.leader-dialog__bio', leaderDialog);
        bio.innerHTML = '';
        // the full bio sits in a hidden div (a <template> in the static site)
        var src = $('.team-card__bio', card);
        Array.prototype.forEach.call((src.content || src).childNodes, function (n) { bio.appendChild(n.cloneNode(true)); });
        // the hidden copy was picked up by the scroll animations; the dialog copy must show at once
        $$('[data-anim]', bio).forEach(finish);
        window.clearTimeout(closeTimer);
        leaderDialog.classList.remove('is-closing');
        if (!leaderDialog.open) leaderDialog.showModal();
      });
    });
    $('[data-leader-close]', leaderDialog).addEventListener('click', closeLeader);
    // click on the dimmed backdrop closes it
    leaderDialog.addEventListener('click', function (e) { if (e.target === leaderDialog) closeLeader(); });
    leaderDialog.addEventListener('cancel', function (e) { e.preventDefault(); closeLeader(); });
    leaderDialog.addEventListener('close', function () { if (lastOpener) lastOpener.focus(); });
  }

  /* ---------- Service pages: keep the current service in view in the sticky strip ---------- */
  var svcCurrent = $('.svc-nav__list [aria-current="page"]');
  if (svcCurrent) {
    var list = svcCurrent.closest('.svc-nav__list');
    list.scrollLeft = svcCurrent.offsetLeft - (list.clientWidth - svcCurrent.offsetWidth) / 2;
  }

  // Laptop and up: the strip appears once the hero card listing the services has scrolled away
  var svcNav = $('.svc-nav');
  var svcCard = $('.cycle-card');
  if (svcNav && svcCard && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      var e = entries[0];
      svcNav.classList.toggle('is-shown', !e.isIntersecting && e.boundingClientRect.top < 0);
    }).observe(svcCard);
  }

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

  // Phones: the second featured bio starts collapsed so the team cards stay close
  if (isPhone.matches) {
    $$('.profile--featured [data-mobile-only]').slice(1).forEach(function (trigger) {
      trigger.setAttribute('aria-expanded', 'false');
      document.getElementById(trigger.getAttribute('aria-controls')).hidden = true;
      trigger.closest('.profile').classList.add('is-collapsed');
    });
  }

  // Bios collapsed on a phone must not stay stuck closed once the screen is wider
  isPhone.addEventListener('change', function (mq) {
    if (mq.matches) return;
    $$('[data-mobile-only]').forEach(function (trigger) {
      trigger.setAttribute('aria-expanded', 'true');
      document.getElementById(trigger.getAttribute('aria-controls')).hidden = false;
      var profile = trigger.closest('.profile');
      if (profile) profile.classList.remove('is-collapsed');
    });
  });

  /* ---------- Tabs (Technology page) ----------
     Click or arrow keys switch tabs; they also advance on their own when the
     active tab's progress bar (a CSS animation) completes. Paused while hovered,
     focused or off screen. */
  $$('[role="tablist"]').forEach(function (list) {
    var root = list.parentElement;
    var tabs = $$('[role="tab"]', list);
    var holds = {};
    function hold(key, on) {
      if (on) holds[key] = true; else delete holds[key];
      root.classList.toggle('is-paused', Object.keys(holds).length > 0);
    }
    function select(tab) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab); });
      tab.addEventListener('keydown', function (e) {
        var step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!step) return;
        e.preventDefault();
        var next = tabs[(i + step + tabs.length) % tabs.length];
        select(next);
        next.focus();
      });
      tab.addEventListener('animationend', function (e) {
        if (e.animationName === 'tab-progress') select(tabs[(i + 1) % tabs.length]);
      });
    });
    root.addEventListener('mouseenter', function () { hold('hover', true); });
    root.addEventListener('mouseleave', function () { hold('hover', false); });
    root.addEventListener('focusin', function () { hold('focus', true); });
    root.addEventListener('focusout', function (e) { if (!root.contains(e.relatedTarget)) hold('focus', false); });
    hold('offscreen', true);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        hold('offscreen', !entries[0].isIntersecting);
      }, { threshold: 0.4 }).observe(root);
    } else {
      hold('offscreen', false);
    }
  });

  /* ---------- Back to top (appears after the 2nd fold) ---------- */
  var toTop = $('.back-to-top');
  if (toTop) {
    var ticking = false;
    var updateTop = function () {
      ticking = false;
      var y = window.scrollY;
      toTop.classList.toggle('is-visible', y > window.innerHeight * 2);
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

  /* ---------- Careers: the role being applied for ----------
     A job's Apply button fills Position and the form says "Apply for …";
     "Change" takes the visitor to the Position field. */
  var roleField = document.getElementById('position');
  var roleNote = $('.apply-role');
  var setRole = function (value) {
    if (!roleField) return;
    roleField.value = value;
    roleField.dispatchEvent(new Event('change'));
  };
  if (roleField && roleNote) {
    var roleHeading = $('#apply-form h3');
    var roleHeadingText = roleHeading.textContent;
    roleField.addEventListener('change', function () {
      var v = roleField.value;
      var specific = !!v && v !== 'General application';
      roleNote.hidden = !specific;
      $('strong', roleNote).textContent = specific ? v : '';
      roleHeading.textContent = specific ? 'Apply for ' + v : roleHeadingText;
    });
    $('.apply-role__change', roleNote).addEventListener('click', function () {
      roleField.focus({ preventScroll: true });
      roleField.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    });
  }

  /* ---------- Job cards: tap the header to open; each job has its own link ---------- */
  $$('.job').forEach(function (job) {
    var toggle = $('.job__toggle', job);
    var main = $('.job__main', job);
    var title = $('h3', job).textContent.trim();
    if (toggle && main) main.addEventListener('click', function () { toggle.click(); });
    // an open job puts its own address in the URL, so it can be shared
    if (toggle) toggle.addEventListener('click', function () {
      if (toggle.getAttribute('aria-expanded') === 'true') history.replaceState(null, '', location.href.split('#')[0] + '#' + job.id);
    });
    if (toggle && location.hash === '#' + job.id) toggle.click(); // opened from a shared link
    $$('a[href="#apply-form"]', job).forEach(function (a) {
      a.addEventListener('click', function () { setRole(title); });
    });
    var share = $('.job__share', job);
    if (share) share.addEventListener('click', function () {
      var url = location.href.split('#')[0] + '#' + job.id;
      if (navigator.share) { navigator.share({ title: title + ' – FHRM Careers', url: url }).catch(function () {}); return; }
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(url).then(function () {
        var label = $('.link-text', share);
        label.textContent = 'Link copied';
        window.setTimeout(function () { label.textContent = 'Share this role'; }, 2000);
      });
    });
  });

  /* ---------- Job openings: filter by department ---------- */
  var jobFilter = $('.job-filter');
  if (jobFilter) {
    var chips = $$('button', jobFilter);
    var jobStatus = $('[data-job-status]');
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var dept = chip.getAttribute('data-dept');
        var shown = 0;
        chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip); });
        $$('.job').forEach(function (job) {
          var match = dept === 'all' || job.getAttribute('data-dept') === dept;
          job.hidden = !match;
          if (match) shown++;
        });
        jobStatus.textContent = shown + (shown === 1 ? ' role' : ' roles') + ' shown';
      });
    });
  }

  /* ---------- Careers: business-function tiles open the matching openings ---------- */
  $$('.roles__item').forEach(function (item) {
    item.addEventListener('click', function () {
      var dept = item.getAttribute('data-dept');
      if (!dept) {
        setRole('General application');
        return; // the link itself scrolls to the form
      }
      var chip = $('.job-filter__chip[data-dept="' + dept + '"]');
      if (chip) chip.click();
      document.getElementById('openings').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    });
  });

  /* ---------- Cookie notice: shown until the visitor chooses; "Cookie Preferences" reopens it ---------- */
  var cookie = $('.cookie-banner');
  if (cookie) {
    var stored = null;
    try { stored = window.localStorage.getItem('fhrm-cookie-choice'); } catch (e) { /* storage unavailable */ }
    if (!stored) cookie.classList.add('is-visible');
    $$('[data-cookie]', cookie).forEach(function (btn) {
      btn.addEventListener('click', function () {
        try { window.localStorage.setItem('fhrm-cookie-choice', btn.getAttribute('data-cookie')); } catch (e) { /* ignore */ }
        cookie.classList.remove('is-visible');
      });
    });
    $$('[data-cookie-open]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        cookie.classList.add('is-visible');
        $('[data-cookie="all"]', cookie).focus();
      });
    });
  }

  /* ---------- Forms: input filtering + instant validation ----------
     - phone fields accept digits, spaces, + and - only; name/city fields
       accept letters, spaces and . ' - only (typed or pasted)
     - a field is checked when the visitor leaves it, then re-checked on
       every keystroke until it's valid; submit checks everything and
       moves focus to the first problem
     - text may not contain HTML tags or script links (the saved data is also
       checked by the database rules); long text boxes show a character count */
  // What each kind of field may contain (anything else is removed as it's typed or pasted).
  // Fields get a kind from their type/autocomplete, or from data-kind in the markup.
  var KINDS = {
    phone: { bad: /[^\d\s+\-()]/g, msg: 'Only numbers are allowed here.' },
    name: { bad: /[^\p{L}\p{M}\s]/gu, msg: 'Only letters and spaces are allowed here.' },
    text: { bad: /[^\p{L}\p{M}\p{N}\s.,&'()\/+\-]/gu, msg: "Only letters, numbers and . , & ' ( ) / + - are allowed here." },
    short: { bad: /[^\p{L}\p{M}\p{N}\s.+\-\/]/gu, msg: 'Only letters and numbers are allowed here.' },
    // years.months: 3 = 3 years, 3.6 = 3 years 6 months, 0.11 = 11 months
    experience: { bad: /[^\d.]/g, msg: 'Only numbers are allowed here.' },
    // notice period in days
    days: { bad: /\D/g, msg: 'Only numbers are allowed here.' },
  };
  var MAX_YEARS = 60;
  var MAX_DAYS = 365;
  // What is wrong with a years.months value, in words; '' when it is fine
  function experienceProblem(v) {
    var m = /^(\d{1,2})(?:\.(\d{1,2}))?$/.exec(v);
    if (!m) {
      var p = /^(\d+)(?:\.(\d+))?$/.exec(v);
      if (!p) return 'Enter years or years.months, like 3 or 3.6.';
      m = p; // too many digits: still say which part is out of range
    }
    var years = Number(m[1]);
    var months = m[2] === undefined ? 0 : Number(m[2]);
    var badYears = years > MAX_YEARS;
    var badMonths = months > 11;
    if (badYears && badMonths) return 'Years can be 0 to ' + MAX_YEARS + ' and months 0 to 11.';
    if (badYears) return 'Years can be 0 to ' + MAX_YEARS + '.';
    if (badMonths) return 'Months can be 0 to 11 (after the point, e.g. 22.11).';
    if (years === MAX_YEARS && months > 0) return 'Maximum is ' + MAX_YEARS + ' years.';
    return '';
  }
  var EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var CODE_BAD = /<\s*[a-z!\/?]|javascript\s*:/i;

  $$('form.form').forEach(function (form) {
    form.setAttribute('novalidate', '');
    var iconTpl = $('.field__error svg', form);

    function errorEl(control) {
      var field = control.closest('.field, .check');
      var err = field && field.querySelector('.field__error');
      if (!err && field) {
        err = document.createElement('p');
        err.className = 'field__error';
        err.id = (control.id || control.name) + '-error';
        err.setAttribute('aria-live', 'polite');
        if (iconTpl) err.appendChild(iconTpl.cloneNode(true));
        err.appendChild(document.createElement('span'));
        if (field.classList.contains('check')) field.insertAdjacentElement('afterend', err);
        else field.appendChild(err);
      }
      if (err && !err.querySelector('span')) err.appendChild(document.createElement('span'));
      if (err) err.setAttribute('aria-live', 'polite');
      return err;
    }

    function labelOf(control) {
      var l = control.id && form.querySelector('label[for="' + control.id + '"]');
      var text = l ? l.childNodes[0].textContent : (control.name || 'this field');
      return text.trim().toLowerCase();
    }

    function message(control) {
      var v = control.type === 'file' ? control.files.length : control.value.trim();
      if (control.type === 'checkbox') return control.required && !control.checked ? 'Please confirm to continue.' : '';
      if (control.required && !v) {
        if (control.tagName === 'SELECT') return 'Please select a ' + labelOf(control) + '.';
        if (control.type === 'file') return 'Please upload your resume.';
        return 'Please enter your ' + labelOf(control) + '.';
      }
      if (!v) return '';
      if (control.type !== 'file' && control.type !== 'checkbox' && CODE_BAD.test(v)) {
        return 'Please remove code or HTML tags (anything like <tag>).';
      }
      if (control.maxLength > 0 && v.length > control.maxLength) {
        return 'Please keep this to ' + control.maxLength + ' characters or fewer.';
      }
      if (control.type === 'file') {
        var file = control.files[0];
        var okType = /\.(pdf|docx?)$/i.test(file.name);
        if (!okType) return 'Upload a PDF, DOC or DOCX file.';
        var max = parseFloat(control.dataset.maxMb || '0');
        if (max && file.size > max * 1048576) return 'This file is ' + (file.size / 1048576).toFixed(1) + ' MB. The maximum size is ' + max + ' MB.';
      }
      if (control.type === 'email' && !EMAIL_OK.test(v)) return 'Enter a valid email address, like name@example.com.';
      if (control.dataset.kind === 'experience') {
        var problem = experienceProblem(v);
        if (problem) return problem;
      }
      if (control.dataset.kind === 'days' && Number(v) > MAX_DAYS) return 'Notice period can be 0 to ' + MAX_DAYS + ' days.';
      if (control.type === 'tel') {
        var digits = v.replace(/\D/g, '').length;
        if (digits < 7 || digits > 15) return 'Enter a valid phone number (7–15 digits).';
      }
      if (control.dataset.kind === 'name' && v.replace(/\s/g, '').length < 2) return 'Please enter at least 2 letters.';
      if ((control.dataset.kind === 'text' || control.dataset.kind === 'short') && !/[\p{L}\p{N}]/u.test(v)) {
        return 'Please enter a valid ' + labelOf(control) + '.';
      }
      if (control.minLength > 0 && v.length < control.minLength) {
        return 'Please write at least ' + control.minLength + ' characters.';
      }
      return '';
    }

    function show(control, text) {
      var field = control.closest('.field, .check');
      var err = errorEl(control);
      if (!field || !err) return;
      field.classList.toggle('has-error', !!text);
      // green "done" state for a field that has a value and passed its check
      var filled = control.type === 'file' ? control.files.length > 0 : control.type !== 'checkbox' && control.value.trim() !== '';
      field.classList.toggle('is-valid', !text && filled);
      err.querySelector('span').textContent = text;
      if (text) {
        control.setAttribute('aria-invalid', 'true');
        var hint = control.closest('.field') && control.closest('.field').querySelector('.upload__hint');
        if (hint && !hint.id) hint.id = err.id.replace(/-error$/, '-hint');
        control.setAttribute('aria-describedby', err.id + (hint ? ' ' + hint.id : ''));
      } else {
        control.removeAttribute('aria-invalid');
      }
    }

    function check(control) {
      var text = message(control);
      show(control, text);
      return !text;
    }

    var controls = $$('input, select, textarea', form);
    controls.forEach(function (control) {
      // what each field may contain
      if (control.type === 'tel') control.dataset.kind = 'phone';
      if (/^(name|address-level2)$/.test(control.getAttribute('autocomplete') || '')) control.dataset.kind = 'name';

      // long text boxes: a live "120 / 1000" count under the box
      var counter = null;
      if (control.tagName === 'TEXTAREA' && control.maxLength > 0) {
        counter = document.createElement('p');
        counter.className = 'field__count';
        counter.setAttribute('aria-hidden', 'true');
        control.insertAdjacentElement('afterend', counter);
      }
      function count() {
        if (!counter) return;
        var n = control.value.length;
        counter.textContent = n + ' / ' + control.maxLength;
        counter.classList.toggle('is-near', n >= control.maxLength * 0.9);
      }
      count();
      form.addEventListener('reset', function () { setTimeout(count, 0); });

      control.addEventListener('input', function () {
        count();
        var kind = KINDS[control.dataset.kind];
        var bad = kind ? kind.bad : null;
        if (bad && bad.test(control.value)) {
          bad.lastIndex = 0;
          var pos = control.selectionStart;
          var before = control.value.length;
          control.value = control.value.replace(bad, '');
          if (pos != null) control.setSelectionRange(pos - (before - control.value.length), pos - (before - control.value.length));
          show(control, kind.msg);
          control.dataset.touched = '1';
          return;
        }
        if (bad) bad.lastIndex = 0;
        if (control.dataset.touched) check(control);
      });
      control.addEventListener('blur', function () {
        if (control.type === 'checkbox' || control.type === 'file') return;
        if (control.dataset.kind) control.value = control.value.replace(/\s+/g, ' ').trim(); // tidy stray spaces
        if (control.dataset.kind === 'days' && control.value) control.value = String(Number(control.value)); // 054 -> 54
        control.dataset.touched = '1';
        check(control);
      });
      control.addEventListener('change', function () {
        if (control.tagName === 'SELECT' || control.type === 'checkbox' || control.type === 'file') {
          control.dataset.touched = '1';
          check(control);
        }
      });
    });

    // After a reset (e.g. once an enquiry is sent) the fields are empty again: drop the
    // green ticks, errors and "touched" state so the form looks new
    form.addEventListener('reset', function () {
      setTimeout(function () {
        controls.forEach(function (control) {
          delete control.dataset.touched;
          control.removeAttribute('aria-invalid');
          var field = control.closest('.field, .check');
          if (!field) return;
          field.classList.remove('has-error', 'is-valid');
          var next = field.nextElementSibling;
          var err = field.querySelector('.field__error') || (next && next.classList.contains('field__error') ? next : null);
          var text = err && err.querySelector('span');
          if (text) text.textContent = '';
        });
        $$('.upload__file', form).forEach(function (l) { l.textContent = ''; });
      }, 0);
    });

    form.addEventListener('submit', function (e) {
      var firstBad = null;
      controls.forEach(function (control) {
        control.dataset.touched = '1';
        if (!check(control) && !firstBad) firstBad = control;
      });
      if (firstBad) {
        e.preventDefault();
        firstBad.focus({ preventScroll: true });
        firstBad.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        return;
      }
      // Valid: hand over to the site's form handler (FormSubmit component),
      // which saves the data and shows the result. Ignore double clicks.
      if (form.hasAttribute('data-form')) {
        e.preventDefault();
        if (form.getAttribute('aria-busy') === 'true') return;
        form.dispatchEvent(new CustomEvent('site:submit', { bubbles: true }));
      }
    });
  });

  /* ---------- Application confirmation: name the role that was applied for ---------- */
  var appliedRole = $('[data-applied-role]');
  if (appliedRole) {
    var applied = null;
    try { applied = window.sessionStorage.getItem('fhrm-applied-role'); } catch (err) { /* storage unavailable */ }
    if (applied && applied !== 'General application') appliedRole.textContent = ' for the ' + applied + ' role';
  }

  /* ---------- File upload label ---------- */
  $$('.upload input[type="file"]').forEach(function (input) {
    var zone = input.closest('.upload');
    var label = $('.upload__file', zone);
    input.addEventListener('change', function () {
      var f = input.files[0];
      // small files read as KB, so a resume never shows as "0.0 MB"
      var size = f && (f.size < 1048576 ? Math.max(1, Math.round(f.size / 1024)) + ' KB' : (f.size / 1048576).toFixed(1) + ' MB');
      if (label) label.textContent = f ? f.name + ' \u00b7 ' + size : '';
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
      ['.home-hero__image, .cycle-card, .media, .why-card--photo, ' +
       '.gallery > li, .rewards__image, .profile__photo, .svc-card__image', 'zoom'],
      ['.card, .glance__item, .org-card, .why-card, .inquiry-card, .office, .job, .profile, .team-card, .svc-card, ' +
       '.cap-card, .story, .focus, .tech-tabs, .mv__card, .svc-show__tab, .form-card, .policy__toc, ' +
       '.policy__body section, .confirm__card, .notice-404__panel, .steps__item', 'up'],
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
    // On slow phones/networks this script can run after the page has already painted:
    // then whatever is on screen stays as it is instead of vanishing and fading back in
    if (performance.getEntriesByName && performance.getEntriesByName('first-contentful-paint').length) {
      units.forEach(function (el) {
        if (el.hasAttribute('data-anim') && el.getBoundingClientRect().top < vh) finish(el);
      });
    }
    void document.body.offsetHeight; // apply the hidden start state now, with no transition
    root.classList.remove('anim-setup');
    root.classList.remove('anim-pending');

    var STEP = 50;      // ms between units that enter together
    var MAX_STEPS = 4;  // cap so long lists never wait too long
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
      else if (el.matches('.home-hero__image, .hero__image, .strip-hero__bg')) el.setAttribute('data-anim', 'settle');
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

    // keyboard users must never land on something still hidden
    document.addEventListener('focusin', function (e) {
      var unit = e.target.closest && e.target.closest('[data-anim]:not(.is-in)');
      if (unit) { io.unobserve(unit); reveal([unit]); }
    });
  }

  /* ---------- Live panels: a short sequence that plays once when it scrolls into view ----------
     Content is fully visible without JS or with reduced motion; only then is it
     "armed" (start state) and played on first sight. */
  var lives = $$('[data-live]');
  if (lives.length && !reduceMotion && 'IntersectionObserver' in window) {
    var liveIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-live');
        liveIo.unobserve(e.target);
      });
    }, { threshold: 0.45 });
    lives.forEach(function (el) {
      el.classList.add('is-armed');
      liveIo.observe(el);
    });
  }

  /* ---------- Odometer for numeric stats (e.g. 20+) ----------
     Each digit rolls up through 0–9 (twice) into place, left to right; the
     red "+" and a "K" stay put. The plain figure stays for screen readers. */
  var counters = $$('.stat__value, .home-hero__stat strong').filter(function (el) {
    return /^\d+K?\+?$/.test(el.textContent.trim()) && el.firstChild.nodeType === 3; // e.g. 20+, 240K+
  });
  if (counters.length && !reduceMotion && 'IntersectionObserver' in window) {
    var DIGIT_STRIP = '01234567890123456789'.replace(/\d/g, '<span>$&</span>');
    var countIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        countIO.unobserve(entry.target);
        var el = entry.target;
        window.setTimeout(function () { el.classList.add('is-live'); }, 250);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) {
      var node = el.firstChild;
      var odo = document.createElement('span');
      odo.className = 'odo';
      odo.setAttribute('aria-hidden', 'true');
      // the hidden real digit sizes each column; the strip rolls past it
      odo.innerHTML = node.data.replace(/\d/g, function (d, i) {
        return '<span class="odo__digit"><span class="odo__ghost">' + d + '</span><span class="odo__strip" style="--to:' +
          -(10 + +d) * 5 + '%;transition-delay:' + i * 120 + 'ms">' + DIGIT_STRIP + '</span></span>';
      });
      var sr = document.createElement('span');
      sr.className = 'sr-only';
      el.insertBefore(sr, node);
      sr.appendChild(node);
      el.insertBefore(odo, sr.nextSibling);
      el.classList.add('has-odo');
      countIO.observe(el);
    });
  }
})();
