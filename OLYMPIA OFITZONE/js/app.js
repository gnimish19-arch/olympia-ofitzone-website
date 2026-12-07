/* ==========================================================================
   OLYMPIA OFITZONE — Vanilla JS Application Controller
   All state management, interactive UI, drag physics, lightbox & form validation
   ========================================================================== */

(function () {
  'use strict';

  var Data = window.OfitzoneData;
  var Utils = window.OfitzoneUtils;
  var Motion = window.OfitzoneMotion;

  var LUCKNOW_CENTERS = Data.LUCKNOW_CENTERS;
  var TRAINING_PROGRAMS = Data.TRAINING_PROGRAMS;
  var GALLERY_ITEMS = Data.GALLERY_ITEMS;
  var GALLERY_CATEGORIES = Data.GALLERY_CATEGORIES;
  var MILESTONES = Data.MILESTONES;
  var CORE_LEADERSHIP = Data.CORE_LEADERSHIP;
  var MEMBER_REVIEWS = Data.MEMBER_REVIEWS;
  var ZONES = Data.ZONES;
  var INTEREST_OPTIONS = Data.INTEREST_OPTIONS;
  var TIME_SLOTS = Data.TIME_SLOTS;

  var escapeHtml = Utils.escapeHtml;
  var icon = Utils.icon;
  var filterCenters = Utils.filterCenters;
  var getZoneCounts = Utils.getZoneCounts;
  var cycleIndex = Utils.cycleIndex;
  var validateTrialBooking = Utils.validateTrialBooking;
  var attachImageFallbacks = Utils.attachImageFallbacks;
  var positionSlidingPill = Motion.positionSlidingPill;

  /* ------------------------------------------------------------------------
     Shared Application State
     ------------------------------------------------------------------------ */
  var state = {
    mobileOpen: false,
    activeProgramId: TRAINING_PROGRAMS[0].id,
    selectedCategory: 'All Spaces',
    lightboxIndex: null,
    activeReviewIdx: 2,
    selectedCenterId: LUCKNOW_CENTERS[0].id,
    searchQuery: '',
    activeZone: 'All',
    preferredTime: TIME_SLOTS[0],
  };

  function getFilteredGallery() {
    if (state.selectedCategory === 'All Spaces') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter(function (item) {
      return item.category === state.selectedCategory;
    });
  }

  function getFilteredCenters() {
    return filterCenters(LUCKNOW_CENTERS, state.searchQuery, state.activeZone);
  }

  function getActiveCenter(filtered) {
    var list = filtered || getFilteredCenters();
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].id === state.selectedCenterId) return list[i];
    }
    return list[0] || LUCKNOW_CENTERS[0];
  }

  function scrollToSection(sectionId) {
    var el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  /* ------------------------------------------------------------------------
     1. Header Dock (Scroll Glass, Sliding Hover Pill, Mobile Drawer)
     ------------------------------------------------------------------------ */
  function initHeaderDock() {
    var dockShell = document.getElementById('dock-shell');
    var dockNav = document.getElementById('dock-nav');
    var navPill = document.getElementById('dock-nav-pill');
    var navLinks = dockNav ? dockNav.querySelectorAll('.dock-nav__link') : [];
    var menuBtn = document.getElementById('mobile-menu-btn');
    var mobileDrawer = document.getElementById('mobile-drawer');

    function syncScrolled() {
      if (!dockShell) return;
      dockShell.classList.toggle('is-scrolled', window.scrollY > 32);
    }
    syncScrolled();
    window.addEventListener('scroll', syncScrolled, { passive: true });

    if (dockNav && navPill) {
      for (var i = 0; i < navLinks.length; i += 1) {
        (function (link) {
          function showHoverPill() {
            positionSlidingPill(navPill, link, !navPill.classList.contains('is-visible'));
            navPill.classList.add('is-visible');
          }
          link.addEventListener('mouseenter', showHoverPill);
          link.addEventListener('focus', showHoverPill);
        })(navLinks[i]);
      }

      dockNav.addEventListener('mouseleave', function () {
        navPill.classList.remove('is-visible');
      });
      dockNav.addEventListener('focusout', function (e) {
        if (!dockNav.contains(e.relatedTarget)) {
          navPill.classList.remove('is-visible');
        }
      });
    }

    function setMobileOpen(open) {
      state.mobileOpen = open;
      if (!menuBtn || !mobileDrawer) return;
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.setAttribute(
        'aria-label',
        open ? 'Close navigation menu' : 'Open navigation menu'
      );
      menuBtn.innerHTML = open
        ? icon('x', 'w-5 h-5')
        : icon('menu', 'w-5 h-5');

      var svgEl = menuBtn.querySelector('svg');
      if (svgEl) {
        svgEl.setAttribute('width', '20');
        svgEl.setAttribute('height', '20');
      }

      if (open) {
        mobileDrawer.hidden = false;
        window.requestAnimationFrame(function () {
          mobileDrawer.classList.add('is-open');
        });
      } else {
        mobileDrawer.classList.remove('is-open');
        window.setTimeout(function () {
          if (!state.mobileOpen) {
            mobileDrawer.hidden = true;
          }
        }, 260);
      }
    }

    if (menuBtn) {
      menuBtn.addEventListener('click', function () {
        setMobileOpen(!state.mobileOpen);
      });
    }

    if (mobileDrawer) {
      var drawerLinks = mobileDrawer.querySelectorAll('a');
      for (var j = 0; j < drawerLinks.length; j += 1) {
        drawerLinks[j].addEventListener('click', function () {
          setMobileOpen(false);
        });
      }
    }

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && state.mobileOpen) {
        setMobileOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Kinetic Lucknow Marquee Ticker
     ------------------------------------------------------------------------ */
  function initHeroTicker() {
    var track = document.getElementById('lucknow-ticker-track');
    if (!track) return;
    var doubled = LUCKNOW_CENTERS.concat(LUCKNOW_CENTERS);
    var html = '';
    for (var i = 0; i < doubled.length; i += 1) {
      var c = doubled[i];
      html +=
        '<a href="#centers" class="ticker-item" data-ticker-center="' +
        escapeHtml(c.id) +
        '">' +
        '<span class="ticker-name">' +
        escapeHtml(c.shortName) +
        '</span>' +
        '<span aria-hidden="true" class="ticker-dot"></span>' +
        '</a>';
    }
    track.innerHTML = html;

    track.addEventListener('click', function (e) {
      var link = e.target.closest('[data-ticker-center]');
      if (!link) return;
      var centerId = link.getAttribute('data-ticker-center');
      if (centerId) {
        selectCenter(centerId);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Programs Menu Switcher
     ------------------------------------------------------------------------ */
  var programsTablistEl = null;
  var programsPillEl = null;

  function renderProgramTabs(instantPill) {
    programsTablistEl = document.getElementById('program-tablist');
    programsPillEl = document.getElementById('program-active-pill');
    if (!programsTablistEl || !programsPillEl) return;

    var existingTabs = programsTablistEl.querySelectorAll('.program-tab');
    if (!existingTabs.length) {
      var frag = document.createDocumentFragment();
      for (var i = 0; i < TRAINING_PROGRAMS.length; i += 1) {
        var prog = TRAINING_PROGRAMS[i];
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('role', 'tab');
        btn.setAttribute('data-program-id', prog.id);
        btn.className = 'program-tab';
        btn.innerHTML =
          '<div class="program-tab__info">' +
          '<span class="program-tab__num">' +
          escapeHtml(prog.number) +
          '.</span>' +
          '<div class="program-tab__text">' +
          '<span class="program-tab__title">' +
          escapeHtml(prog.title) +
          '</span>' +
          '<span class="program-tab__meta">' +
          escapeHtml(prog.audience) +
          ' · ' +
          escapeHtml(prog.duration) +
          '</span>' +
          '</div>' +
          '</div>' +
          '<span class="program-tab__arrow">' +
          icon('arrowUpRight', 'btn-arrow-ur') +
          '</span>';
        frag.appendChild(btn);
      }
      programsTablistEl.appendChild(frag);
      existingTabs = programsTablistEl.querySelectorAll('.program-tab');
    }

    var activeTabEl = null;
    for (var j = 0; j < existingTabs.length; j += 1) {
      var tab = existingTabs[j];
      var isActive = tab.getAttribute('data-program-id') === state.activeProgramId;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
      if (isActive) activeTabEl = tab;
    }

    if (activeTabEl) {
      positionSlidingPill(programsPillEl, activeTabEl, !!instantPill);
    }
  }

  function renderProgramDetail() {
    var mount = document.getElementById('program-detail-mount');
    if (!mount) return;
    var active = TRAINING_PROGRAMS[0];
    for (var i = 0; i < TRAINING_PROGRAMS.length; i += 1) {
      if (TRAINING_PROGRAMS[i].id === state.activeProgramId) {
        active = TRAINING_PROGRAMS[i];
        break;
      }
    }

    var focusHtml = '';
    for (var f = 0; f < active.focusPoints.length; f += 1) {
      focusHtml +=
        '<li class="program-focus-item" style="--item-delay: ' +
        (0.08 + f * 0.06).toFixed(2) +
        's">' +
        icon('check', 'program-focus-icon') +
        '<span>' +
        escapeHtml(active.focusPoints[f]) +
        '</span>' +
        '</li>';
    }

    mount.innerHTML =
      '<div class="panel-enter">' +
      '<div class="program-detail__media">' +
      '<div class="panel-image-settle" style="width:100%;height:100%">' +
      '<img src="' +
      escapeHtml(active.image) +
      '" alt="' +
      escapeHtml(active.title) +
      ' at Olympia Ofitzone" loading="lazy" referrerpolicy="no-referrer" data-safe-img class="program-detail__img" />' +
      '</div>' +
      '<div class="program-detail__scrim"></div>' +
      '<div class="program-detail__meta">' +
      '<span>' +
      escapeHtml(active.category) +
      ' · ' +
      escapeHtml(active.intensity) +
      '</span>' +
      '<span class="font-mono">' +
      escapeHtml(active.duration) +
      '</span>' +
      '</div>' +
      '</div>' +
      '<div class="program-detail__body">' +
      '<h3 class="program-detail__title">' +
      escapeHtml(active.title) +
      '</h3>' +
      '<p class="program-detail__summary">' +
      escapeHtml(active.summary) +
      '</p>' +
      '<ul class="program-focus-list">' +
      focusHtml +
      '</ul>' +
      '<div class="program-detail__footer">' +
      '<span class="program-detail__note">Available across Olympia Ofitzone Lucknow centers</span>' +
      '<button type="button" class="btn-cream-pill spring-btn" data-enquire-program="' +
      escapeHtml(active.title) +
      '">' +
      'Enquire about this program' +
      icon('arrowUpRight', 'btn-arrow-ur') +
      '</button>' +
      '</div>' +
      '</div>' +
      '</div>';

    attachImageFallbacks(mount);
  }

  function initPrograms() {
    renderProgramTabs(true);
    renderProgramDetail();

    var tablist = document.getElementById('program-tablist');
    if (tablist) {
      tablist.addEventListener('click', function (e) {
        var btn = e.target.closest('.program-tab');
        if (!btn) return;
        var nextId = btn.getAttribute('data-program-id');
        if (nextId && nextId !== state.activeProgramId) {
          state.activeProgramId = nextId;
          renderProgramTabs(false);
          renderProgramDetail();
        }
      });
    }

    var detailMount = document.getElementById('program-detail-mount');
    if (detailMount) {
      detailMount.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-enquire-program]');
        if (!btn) return;
        var programTitle = btn.getAttribute('data-enquire-program');
        prefillContactGoal(programTitle);
        scrollToSection('contact');
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Gallery Filter & Keyboard-Accessible Lightbox
     ------------------------------------------------------------------------ */
  function renderGalleryFilters(instantPill) {
    var bar = document.getElementById('gallery-filter-bar');
    var pill = document.getElementById('gallery-filter-pill');
    if (!bar || !pill) return;

    var tabs = bar.querySelectorAll('.gallery-filter-tab');
    if (!tabs.length) {
      var frag = document.createDocumentFragment();
      for (var i = 0; i < GALLERY_CATEGORIES.length; i += 1) {
        var cat = GALLERY_CATEGORIES[i];
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('role', 'tab');
        btn.setAttribute('data-gallery-cat', cat);
        btn.className = 'gallery-filter-tab';
        btn.textContent = cat;
        frag.appendChild(btn);
      }
      bar.appendChild(frag);
      tabs = bar.querySelectorAll('.gallery-filter-tab');
    }

    var activeTab = null;
    for (var j = 0; j < tabs.length; j += 1) {
      var t = tabs[j];
      var isActive = t.getAttribute('data-gallery-cat') === state.selectedCategory;
      t.classList.toggle('is-active', isActive);
      t.setAttribute('aria-selected', isActive ? 'true' : 'false');
      if (isActive) activeTab = t;
    }

    if (activeTab) {
      positionSlidingPill(pill, activeTab, !!instantPill);
    }
  }

  function renderGalleryGrid() {
    var grid = document.getElementById('gallery-grid');
    if (!grid) return;
    var items = getFilteredGallery();
    var html = '';

    for (var i = 0; i < items.length; i += 1) {
      var item = items[i];
      var mod = i % 4;
      var restRotate = mod === 0 ? -1.8 : mod === 1 ? 1.5 : mod === 2 ? -1.2 : 1.9;
      var restY = mod === 1 || mod === 3 ? 12 : 0;

      html +=
        '<article class="gallery-card gallery-card-fade" style="--rest-rot:' +
        restRotate +
        'deg; --rest-y:' +
        restY +
        'px;">' +
        '<button type="button" class="gallery-card__btn" data-lightbox-idx="' +
        i +
        '" aria-label="Inspect photo: ' +
        escapeHtml(item.title) +
        ' at ' +
        escapeHtml(item.branch) +
        '">' +
        '<div class="gallery-card__media">' +
        '<img src="' +
        escapeHtml(item.image) +
        '" alt="' +
        escapeHtml(item.title) +
        ' — ' +
        escapeHtml(item.branch) +
        '" loading="lazy" referrerpolicy="no-referrer" data-safe-img class="gallery-card__img" />' +
        '<div class="gallery-card__overlay">' +
        '<span class="gallery-card__expand">' +
        icon('expand', 'btn-arrow') +
        '</span>' +
        '</div>' +
        '</div>' +
        '<div class="gallery-card__copy">' +
        '<p class="gallery-card__meta">' +
        escapeHtml(item.branch) +
        ' · ' +
        escapeHtml(item.category) +
        '</p>' +
        '<h3 class="gallery-card__title">' +
        escapeHtml(item.title) +
        '</h3>' +
        '<p class="gallery-card__caption">' +
        escapeHtml(item.caption) +
        '</p>' +
        '</div>' +
        '</button>' +
        '</article>';
    }

    grid.innerHTML = html;
    attachImageFallbacks(grid);
  }

  function syncLightbox() {
    var backdrop = document.getElementById('gallery-lightbox');
    if (!backdrop) return;
    var items = getFilteredGallery();
    var img = document.getElementById('lightbox-img');

    if (state.lightboxIndex === null || !items[state.lightboxIndex]) {
      backdrop.classList.add('is-hidden');
      document.body.style.overflow = '';
      if (img) {
        img.removeAttribute('src');
      }
      return;
    }

    var item = items[state.lightboxIndex];
    backdrop.setAttribute('aria-label', item.title);
    document.getElementById('lightbox-meta').textContent =
      item.branch + ' · ' + item.category;
    document.getElementById('lightbox-title').textContent = item.title;
    document.getElementById('lightbox-caption').textContent = item.caption;
    document.getElementById('lightbox-counter').textContent =
      state.lightboxIndex + 1 + ' / ' + items.length;

    if (img) {
      img.src = item.image;
      img.alt = item.title;
    }

    backdrop.classList.remove('is-hidden');
    document.body.style.overflow = 'hidden';
  }

  function initGallery() {
    renderGalleryFilters(true);
    renderGalleryGrid();

    var bar = document.getElementById('gallery-filter-bar');
    if (bar) {
      bar.addEventListener('click', function (e) {
        var btn = e.target.closest('.gallery-filter-tab');
        if (!btn) return;
        var cat = btn.getAttribute('data-gallery-cat');
        if (cat && cat !== state.selectedCategory) {
          state.selectedCategory = cat;
          state.lightboxIndex = null;
          renderGalleryFilters(false);
          renderGalleryGrid();
          syncLightbox();
        }
      });
    }

    var grid = document.getElementById('gallery-grid');
    if (grid) {
      grid.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-lightbox-idx]');
        if (!btn) return;
        state.lightboxIndex = Number(btn.getAttribute('data-lightbox-idx'));
        syncLightbox();
        var closeBtn = document.getElementById('lightbox-close-btn');
        if (closeBtn) closeBtn.focus();
      });
    }

    var backdrop = document.getElementById('gallery-lightbox');
    var dialog = document.getElementById('lightbox-dialog');
    var closeBtn = document.getElementById('lightbox-close-btn');
    var prevBtn = document.getElementById('lightbox-prev-btn');
    var nextBtn = document.getElementById('lightbox-next-btn');

    if (backdrop) {
      backdrop.addEventListener('click', function () {
        state.lightboxIndex = null;
        syncLightbox();
      });
    }
    if (dialog) {
      dialog.addEventListener('click', function (e) {
        e.stopPropagation();
      });
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        state.lightboxIndex = null;
        syncLightbox();
      });
    }
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        if (state.lightboxIndex === null) return;
        var items = getFilteredGallery();
        state.lightboxIndex = cycleIndex(state.lightboxIndex, -1, items.length);
        syncLightbox();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (state.lightboxIndex === null) return;
        var items = getFilteredGallery();
        state.lightboxIndex = cycleIndex(state.lightboxIndex, 1, items.length);
        syncLightbox();
      });
    }

    window.addEventListener('keydown', function (e) {
      if (state.lightboxIndex === null) return;
      var items = getFilteredGallery();
      if (e.key === 'Escape') {
        state.lightboxIndex = null;
        syncLightbox();
      } else if (e.key === 'ArrowRight') {
        state.lightboxIndex = cycleIndex(state.lightboxIndex, 1, items.length);
        syncLightbox();
      } else if (e.key === 'ArrowLeft') {
        state.lightboxIndex = cycleIndex(state.lightboxIndex, -1, items.length);
        syncLightbox();
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Story Timeline & Core Leadership
     ------------------------------------------------------------------------ */
  function initStoryAndLeadership() {
    var milestonesList = document.getElementById('milestones-list');
    if (milestonesList) {
      var frag = document.createDocumentFragment();
      for (var i = 0; i < MILESTONES.length; i += 1) {
        var m = MILESTONES[i];
        var row = document.createElement('div');
        row.className = 'milestone-row reveal reveal-left';
        row.setAttribute('data-reveal-delay', String(i * 90));
        row.innerHTML =
          '<span aria-hidden="true" class="milestone-dot" style="transition-delay:' +
          (120 + i * 90) +
          'ms"></span>' +
          '<span class="milestone-year">' +
          escapeHtml(m.year) +
          '</span>' +
          '<div class="milestone-body">' +
          '<h3 class="milestone-title">' +
          escapeHtml(m.title) +
          '</h3>' +
          '<p class="milestone-detail">' +
          escapeHtml(m.detail) +
          '</p>' +
          '</div>';
        frag.appendChild(row);
      }
      milestonesList.appendChild(frag);
    }

    var leadershipGrid = document.getElementById('leadership-grid');
    if (leadershipGrid) {
      var html = '';
      for (var j = 0; j < CORE_LEADERSHIP.length; j += 1) {
        html +=
          '<div class="leader-item reveal" data-reveal-delay="' +
          j * 40 +
          '">' +
          '<p class="leader-name">' +
          escapeHtml(CORE_LEADERSHIP[j].name) +
          '</p>' +
          '</div>';
      }
      leadershipGrid.innerHTML = html;
    }
  }

  /* ------------------------------------------------------------------------
     6. Playful Draggable Fanned Review Deck
     ------------------------------------------------------------------------ */
  var reviewCardNodes = [];

  function layoutReviewDeck() {
    var total = MEMBER_REVIEWS.length;
    for (var i = 0; i < reviewCardNodes.length; i += 1) {
      var card = reviewCardNodes[i];
      var offset = (i - state.activeReviewIdx + total) % total;
      if (offset > Math.floor(total / 2)) offset -= total;

      var isFront = offset === 0;
      var rotateDeg =
        offset === 0
          ? 0
          : offset === 1
            ? 6
            : offset === -1
              ? -6
              : offset > 0
                ? 11
                : -11;
      var translateX = offset * 20;
      var translateY = Math.abs(offset) * 9;
      var scale = isFront ? 1 : Math.abs(offset) === 1 ? 0.95 : 0.9;
      var zIndex = total - Math.abs(offset);
      var opacity = Math.abs(offset) > 2 ? 0 : 1;

      card.classList.toggle('is-front', isFront);
      card.setAttribute('aria-hidden', isFront ? 'false' : 'true');
      card.style.zIndex = String(zIndex);
      card.style.opacity = String(opacity);
      card.style.transform =
        'translate3d(' +
        translateX +
        'px, ' +
        translateY +
        'px, 0) scale(' +
        scale +
        ') rotate(' +
        rotateDeg +
        'deg)';
    }

    var mobileCount = document.getElementById('review-mobile-count');
    if (mobileCount) {
      mobileCount.textContent = state.activeReviewIdx + 1 + ' / ' + total;
    }
  }

  function stepReview(delta) {
    state.activeReviewIdx = cycleIndex(
      state.activeReviewIdx,
      delta,
      MEMBER_REVIEWS.length
    );
    layoutReviewDeck();
  }

  function initReviewsDeck() {
    var deck = document.getElementById('review-deck');
    if (!deck) return;

    var total = MEMBER_REVIEWS.length;
    reviewCardNodes = [];

    for (var i = 0; i < total; i += 1) {
      var review = MEMBER_REVIEWS[i];
      var article = document.createElement('article');
      article.className = 'review-card' + (review.isDark ? ' review-card--dark-bg' : '');
      article.style.backgroundColor = review.cardBg;
      article.style.color = review.textColor;

      var starsHtml = '';
      for (var s = 0; s < 5; s += 1) {
        starsHtml +=
          '<span class="review-star" style="--star-delay:' +
          (s * 0.05).toFixed(2) +
          's">' +
          icon('star', 'btn-arrow') +
          '</span>';
      }

      article.innerHTML =
        '<div>' +
        '<div class="review-card__top">' +
        '<div>' +
        '<h3 class="review-card__name">' +
        escapeHtml(review.name) +
        '</h3>' +
        '<p class="review-card__handle" style="color:' +
        escapeHtml(review.mutedColor) +
        '">' +
        escapeHtml(review.handle) +
        ' · ' +
        escapeHtml(review.branch) +
        '</p>' +
        '</div>' +
        '<span class="review-card__index" style="color:' +
        escapeHtml(review.mutedColor) +
        '">' +
        (i + 1) +
        ' / ' +
        total +
        '</span>' +
        '</div>' +
        '<div class="review-stars" aria-label="5 out of 5 stars">' +
        starsHtml +
        '</div>' +
        '<p class="review-card__quote">“' +
        escapeHtml(review.quote) +
        '”</p>' +
        '</div>' +
        '<div class="review-card__footer" style="color:' +
        escapeHtml(review.mutedColor) +
        '">' +
        '<span>' +
        escapeHtml(review.role) +
        '</span>' +
        '<span class="font-mono">' +
        escapeHtml(review.date) +
        '</span>' +
        '</div>';

      deck.appendChild(article);
      reviewCardNodes.push(article);
    }

    layoutReviewDeck();

    // Pointer / Touch horizontal drag physics on the front card
    var dragState = null;

    deck.addEventListener('pointerdown', function (e) {
      var frontCard = reviewCardNodes[state.activeReviewIdx];
      if (!frontCard || !frontCard.contains(e.target)) return;
      dragState = {
        card: frontCard,
        pointerId: e.pointerId,
        startX: e.clientX,
        lastX: e.clientX,
        lastTime: performance.now(),
        velocityX: 0,
      };
      frontCard.classList.add('is-dragging');
      if (frontCard.setPointerCapture) {
        try {
          frontCard.setPointerCapture(e.pointerId);
        } catch (_err) {
          // ignore synthetic pointer events without capture
        }
      }
    });

    deck.addEventListener('pointermove', function (e) {
      if (!dragState || e.pointerId !== dragState.pointerId) return;
      var now = performance.now();
      var dx = e.clientX - dragState.startX;
      var dt = Math.max(1, now - dragState.lastTime);
      dragState.velocityX = ((e.clientX - dragState.lastX) / dt) * 1000;
      dragState.lastX = e.clientX;
      dragState.lastTime = now;

      var elasticX = dx * 0.6;
      var tilt = Math.max(-10, Math.min(10, elasticX * 0.045));
      dragState.card.style.transform =
        'translate3d(' +
        elasticX.toFixed(1) +
        'px, 0, 0) scale(1.03) rotate(' +
        tilt.toFixed(2) +
        'deg)';
    });

    function finishDrag(e) {
      if (!dragState || e.pointerId !== dragState.pointerId) return;
      var dx = e.clientX - dragState.startX;
      var vx = dragState.velocityX;
      dragState.card.classList.remove('is-dragging');
      dragState = null;

      if (dx < -55 || vx < -300) {
        stepReview(1);
      } else if (dx > 55 || vx > 300) {
        stepReview(-1);
      } else {
        layoutReviewDeck();
      }
    }

    deck.addEventListener('pointerup', finishDrag);
    deck.addEventListener('pointercancel', finishDrag);

    var prevDesktop = document.getElementById('review-prev-desktop');
    var nextDesktop = document.getElementById('review-next-desktop');
    var prevMobile = document.getElementById('review-prev-mobile');
    var nextMobile = document.getElementById('review-next-mobile');

    if (prevDesktop) prevDesktop.addEventListener('click', function () { stepReview(-1); });
    if (nextDesktop) nextDesktop.addEventListener('click', function () { stepReview(1); });
    if (prevMobile) prevMobile.addEventListener('click', function () { stepReview(-1); });
    if (nextMobile) nextMobile.addEventListener('click', function () { stepReview(1); });
  }

  /* ------------------------------------------------------------------------
     7. Lucknow Centers Map, Zone Tabs, Inspector & 13-Branch Directory
     ------------------------------------------------------------------------ */
  var zoneCounts = getZoneCounts(LUCKNOW_CENTERS);

  function renderZoneTabs(instantPill) {
    var tablist = document.getElementById('zone-tablist');
    var pill = document.getElementById('zone-active-pill');
    if (!tablist || !pill) return;

    var tabs = tablist.querySelectorAll('.zone-tab');
    if (!tabs.length) {
      var frag = document.createDocumentFragment();
      for (var i = 0; i < ZONES.length; i += 1) {
        var zone = ZONES[i];
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('role', 'tab');
        btn.setAttribute('data-zone', zone);
        btn.className = 'zone-tab';
        btn.innerHTML =
          escapeHtml(zone) +
          ' <span class="zone-tab__count">(' +
          zoneCounts[zone] +
          ')</span>';
        frag.appendChild(btn);
      }
      tablist.appendChild(frag);
      tabs = tablist.querySelectorAll('.zone-tab');
    }

    var activeTab = null;
    for (var j = 0; j < tabs.length; j += 1) {
      var t = tabs[j];
      var isSelected = t.getAttribute('data-zone') === state.activeZone;
      t.classList.toggle('is-active', isSelected);
      t.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      if (isSelected) activeTab = t;
    }

    if (activeTab) {
      positionSlidingPill(pill, activeTab, !!instantPill);
    }
  }

  function renderCentersMapAndInspector() {
    var filtered = getFilteredCenters();
    var activeCenter = getActiveCenter(filtered);

    var shownCount = document.getElementById('map-shown-count');
    if (shownCount) {
      shownCount.textContent = filtered.length + ' shown';
    }

    // 1. Render 13 Map Pins (decluttered on mobile: only active badge visible < 640px)
    var pinsMount = document.getElementById('map-pins-mount');
    if (pinsMount) {
      var visibleMap = {};
      for (var v = 0; v < filtered.length; v += 1) {
        visibleMap[filtered[v].id] = true;
      }

      var pinsHtml = '';
      for (var i = 0; i < LUCKNOW_CENTERS.length; i += 1) {
        var center = LUCKNOW_CENTERS[i];
        var isVisible = !!visibleMap[center.id];
        var isActive = activeCenter.id === center.id;
        var labelBelow =
          center.id === 'madiyaon' ||
          center.id === 'tiwari-chouraha' ||
          center.id === 'kapoorthala' ||
          center.id === 'malhaur' ||
          center.id === 'faizullaganj';
        var alignClass =
          center.mapX > 80
            ? 'map-pin__label--right'
            : center.mapX < 20
              ? 'map-pin__label--left'
              : 'map-pin__label--center';

        var pinClasses =
          'map-pin' +
          (center.isHeadOffice ? ' map-pin--ho' : '') +
          (isActive ? ' is-active' : '') +
          (!isVisible ? ' is-dimmed' : '');

        pinsHtml +=
          '<button type="button" class="' +
          pinClasses +
          '" data-center-pin="' +
          escapeHtml(center.id) +
          '" aria-label="Select ' +
          escapeHtml(center.name) +
          ' center" aria-pressed="' +
          (isActive ? 'true' : 'false') +
          '" style="left:' +
          center.mapX +
          '%; top:' +
          center.mapY +
          '%;">' +
          (isActive
            ? '<span aria-hidden="true" class="map-pin__radar animate-radar-pulse"></span>'
            : '') +
          '<span class="map-pin__dot">' +
          (isActive ? icon('mapPin', 'w-3.5 h-3.5') : '') +
          '</span>' +
          '<span class="map-pin__label ' +
          alignClass +
          ' ' +
          (labelBelow ? 'map-pin__label--below' : 'map-pin__label--above') +
          '">' +
          escapeHtml(center.shortName) +
          '</span>' +
          '</button>';
      }
      pinsMount.innerHTML = pinsHtml;

      var activePinSvg = pinsMount.querySelector('.map-pin.is-active .map-pin__dot svg');
      if (activePinSvg) {
        activePinSvg.setAttribute('width', '14');
        activePinSvg.setAttribute('height', '14');
      }
    }

    // 2. Render Right Inspector Card
    var inspectorMount = document.getElementById('center-inspector-mount');
    if (inspectorMount) {
      if (filtered.length === 0) {
        inspectorMount.innerHTML =
          '<div class="inspector-empty">' +
          '<p class="inspector-empty__title">No centers match “' +
          escapeHtml(state.searchQuery) +
          '”</p>' +
          '<p class="inspector-empty__desc">Try searching a nearby locality like Aliganj, Indira Nagar, BBD, or Jankipuram.</p>' +
          '<button type="button" id="reset-center-search-btn" class="inspector-empty__btn spring-btn">Reset search</button>' +
          '</div>';
      } else {
        var mapsHref =
          'https://www.google.com/maps/search/?api=1&query=' +
          encodeURIComponent(activeCenter.mapsQuery);
        var waHref =
          'https://wa.me/919307413571?text=' +
          encodeURIComponent(
            'Hi Olympia Ofitzone, I would like to enquire about membership at the ' +
              activeCenter.name +
              ' center.'
          );

        inspectorMount.innerHTML =
          '<div class="inspector-card panel-enter">' +
          '<div>' +
          '<div class="inspector-media">' +
          '<div class="panel-image-settle" style="width:100%;height:100%">' +
          '<img src="' +
          escapeHtml(activeCenter.image) +
          '" alt="' +
          escapeHtml(activeCenter.name) +
          ' gym interior in Lucknow" loading="lazy" referrerpolicy="no-referrer" data-safe-img class="inspector-img" />' +
          '</div>' +
          '<div class="inspector-scrim"></div>' +
          '<div class="inspector-badges">' +
          '<span>' +
          escapeHtml(activeCenter.zone) +
          '</span>' +
          (activeCenter.isHeadOffice
            ? '<span class="inspector-ho-tag">Head Office</span>'
            : '') +
          '</div>' +
          '</div>' +
          '<div class="inspector-body">' +
          '<h3 class="inspector-name">' +
          escapeHtml(activeCenter.name) +
          '</h3>' +
          '<p class="inspector-address">' +
          icon('mapPin', 'inspector-icon-ochre') +
          '<span>' +
          escapeHtml(activeCenter.address) +
          '</span>' +
          '</p>' +
          '<div class="inspector-details">' +
          '<p class="inspector-detail-row font-mono">' +
          icon('phone', 'inspector-icon-sage') +
          '<span>' +
          escapeHtml(activeCenter.phone) +
          ' · HO: ' +
          escapeHtml(activeCenter.secondaryPhone) +
          '</span>' +
          '</p>' +
          '<p class="inspector-detail-row inspector-hours-row">' +
          icon('clock', 'inspector-icon-sage') +
          '<span>Mon–Sat: ' +
          escapeHtml(activeCenter.hours) +
          '</span>' +
          '</p>' +
          '</div>' +
          '<div class="inspector-highlights">' +
          '<p>' +
          escapeHtml(activeCenter.highlights.join(' · ')) +
          '</p>' +
          '</div>' +
          '</div>' +
          '</div>' +
          '<div class="inspector-actions">' +
          '<button type="button" class="btn-crimson-full spring-btn" data-enquire-center="' +
          escapeHtml(activeCenter.id) +
          '">Enquire at ' +
          escapeHtml(activeCenter.shortName) +
          '</button>' +
          '<div class="inspector-links">' +
          '<a href="' +
          escapeHtml(mapsHref) +
          '" target="_blank" rel="noopener noreferrer" class="btn-outline-pill btn-outline-pill--maps">' +
          icon('externalLink', 'w-3.5 h-3.5') +
          'Google Maps</a>' +
          '<a href="' +
          escapeHtml(waHref) +
          '" target="_blank" rel="noopener noreferrer" class="btn-outline-pill btn-outline-pill--wa">' +
          icon('messageCircle', 'w-3.5 h-3.5') +
          'WhatsApp</a>' +
          '</div>' +
          '</div>' +
          '</div>';

        var linkIcons = inspectorMount.querySelectorAll('.inspector-links svg');
        for (var li = 0; li < linkIcons.length; li += 1) {
          linkIcons[li].setAttribute('width', '14');
          linkIcons[li].setAttribute('height', '14');
        }
        attachImageFallbacks(inspectorMount);
      }
    }

    // 3. Render Quick Switcher Directory Grid
    var dirGrid = document.getElementById('centers-directory-grid');
    if (dirGrid) {
      var dirHtml = '';
      for (var d = 0; d < filtered.length; d += 1) {
        var c = filtered[d];
        var activeDir = activeCenter.id === c.id;
        dirHtml +=
          '<button type="button" class="directory-btn spring-card-btn' +
          (activeDir ? ' is-active' : '') +
          '" data-center-dir="' +
          escapeHtml(c.id) +
          '">' +
          '<p class="directory-btn__name">' +
          escapeHtml(c.shortName) +
          '</p>' +
          '<p class="directory-btn__phone">' +
          escapeHtml(c.phone) +
          '</p>' +
          '</button>';
      }
      dirGrid.innerHTML = dirHtml;
    }
  }

  function selectCenter(centerId) {
    state.selectedCenterId = centerId;
    renderCentersMapAndInspector();
    var centerSelect = document.getElementById('trial-center');
    if (centerSelect) {
      centerSelect.value = centerId;
    }
  }

  function initCenters() {
    renderZoneTabs(true);
    renderCentersMapAndInspector();

    var searchInput = document.getElementById('center-search');
    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        state.searchQuery = e.target.value;
        renderCentersMapAndInspector();
      });
    }

    var zoneTablist = document.getElementById('zone-tablist');
    if (zoneTablist) {
      zoneTablist.addEventListener('click', function (e) {
        var btn = e.target.closest('.zone-tab');
        if (!btn) return;
        var zone = btn.getAttribute('data-zone');
        if (zone && zone !== state.activeZone) {
          state.activeZone = zone;
          renderZoneTabs(false);
          renderCentersMapAndInspector();
        }
      });
    }

    var pinsMount = document.getElementById('map-pins-mount');
    if (pinsMount) {
      pinsMount.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-center-pin]');
        if (!btn) return;
        selectCenter(btn.getAttribute('data-center-pin'));
      });
    }

    var dirGrid = document.getElementById('centers-directory-grid');
    if (dirGrid) {
      dirGrid.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-center-dir]');
        if (!btn) return;
        selectCenter(btn.getAttribute('data-center-dir'));
      });
    }

    var inspectorMount = document.getElementById('center-inspector-mount');
    if (inspectorMount) {
      inspectorMount.addEventListener('click', function (e) {
        var resetBtn = e.target.closest('#reset-center-search-btn');
        if (resetBtn) {
          state.searchQuery = '';
          state.activeZone = 'All';
          if (searchInput) searchInput.value = '';
          renderZoneTabs(false);
          renderCentersMapAndInspector();
          return;
        }
        var enquireBtn = e.target.closest('[data-enquire-center]');
        if (enquireBtn) {
          var cid = enquireBtn.getAttribute('data-enquire-center');
          selectCenter(cid);
          scrollToSection('contact');
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. Contact Enquiry Form & Validation + Celebration Burst
     ------------------------------------------------------------------------ */
  function renderTimeSlots(instantPill) {
    var grid = document.getElementById('time-slots-grid');
    var pill = document.getElementById('time-slot-pill');
    if (!grid || !pill) return;

    var btns = grid.querySelectorAll('.time-slot-btn');
    if (!btns.length) {
      var frag = document.createDocumentFragment();
      for (var i = 0; i < TIME_SLOTS.length; i += 1) {
        var slot = TIME_SLOTS[i];
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'time-slot-btn';
        btn.setAttribute('data-time-slot', slot);
        btn.textContent = slot;
        frag.appendChild(btn);
      }
      grid.appendChild(frag);
      btns = grid.querySelectorAll('.time-slot-btn');
    }

    var activeBtn = null;
    for (var j = 0; j < btns.length; j += 1) {
      var b = btns[j];
      var isActive = b.getAttribute('data-time-slot') === state.preferredTime;
      b.classList.toggle('is-active', isActive);
      b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      if (isActive) activeBtn = b;
    }

    if (activeBtn) {
      positionSlidingPill(pill, activeBtn, !!instantPill);
    }
  }

  function prefillContactGoal(goalLabel) {
    var goalSelect = document.getElementById('enquiry-goal');
    if (!goalSelect || !goalLabel) return;
    goalSelect.value = goalLabel;
  }

  function setFieldError(fieldKey, inputEl, message) {
    var errEl = document.getElementById('error-' + fieldKey);
    if (errEl) {
      if (message) {
        errEl.textContent = message;
        errEl.classList.remove('is-hidden');
      } else {
        errEl.textContent = '';
        errEl.classList.add('is-hidden');
      }
    }
    if (inputEl) {
      inputEl.classList.toggle('has-error', !!message);
    }
  }

  function initContactForm() {
    var formEl = document.getElementById('enquiry-form');
    var confirmEl = document.getElementById('enquiry-confirmation');
    var nameInput = document.getElementById('trial-name');
    var phoneInput = document.getElementById('trial-phone');
    var centerSelect = document.getElementById('trial-center');
    var goalSelect = document.getElementById('enquiry-goal');
    var timeSlotsGrid = document.getElementById('time-slots-grid');
    var resetBtn = document.getElementById('reset-enquiry-btn');

    if (centerSelect) {
      var centerHtml = '';
      for (var i = 0; i < LUCKNOW_CENTERS.length; i += 1) {
        var c = LUCKNOW_CENTERS[i];
        centerHtml +=
          '<option value="' +
          escapeHtml(c.id) +
          '">' +
          escapeHtml(c.name) +
          '</option>';
      }
      centerSelect.innerHTML = centerHtml;
      centerSelect.value = state.selectedCenterId;
    }

    if (goalSelect) {
      var goalHtml = '';
      for (var g = 0; g < INTEREST_OPTIONS.length; g += 1) {
        var opt = INTEREST_OPTIONS[g];
        goalHtml +=
          '<option value="' + escapeHtml(opt) + '">' + escapeHtml(opt) + '</option>';
      }
      goalSelect.innerHTML = goalHtml;
      goalSelect.value = INTEREST_OPTIONS[0];
    }

    renderTimeSlots(true);

    if (timeSlotsGrid) {
      timeSlotsGrid.addEventListener('click', function (e) {
        var btn = e.target.closest('.time-slot-btn');
        if (!btn) return;
        state.preferredTime = btn.getAttribute('data-time-slot');
        renderTimeSlots(false);
      });
    }

    if (nameInput) {
      nameInput.addEventListener('input', function () {
        setFieldError('fullName', nameInput, '');
      });
    }
    if (phoneInput) {
      phoneInput.addEventListener('input', function () {
        setFieldError('phone', phoneInput, '');
      });
    }

    if (formEl) {
      formEl.addEventListener('submit', function (e) {
        e.preventDefault();
        var payload = {
          fullName: nameInput ? nameInput.value : '',
          phone: phoneInput ? phoneInput.value : '',
          centerId: centerSelect ? centerSelect.value : '',
          goal: goalSelect ? goalSelect.value : '',
          preferredTime: state.preferredTime,
        };

        var result = validateTrialBooking(payload);
        setFieldError('fullName', nameInput, result.errors.fullName || '');
        setFieldError('phone', phoneInput, result.errors.phone || '');
        setFieldError('centerId', centerSelect, result.errors.centerId || '');
        setFieldError('goal', goalSelect, result.errors.goal || '');

        if (!result.valid) return;

        var chosen = LUCKNOW_CENTERS[0];
        for (var k = 0; k < LUCKNOW_CENTERS.length; k += 1) {
          if (LUCKNOW_CENTERS[k].id === payload.centerId) {
            chosen = LUCKNOW_CENTERS[k];
            break;
          }
        }

        document.getElementById('confirm-name').textContent = payload.fullName.trim();
        document.getElementById('confirm-center').textContent = chosen.name;
        document.getElementById('confirm-goal').textContent = payload.goal;
        document.getElementById('confirm-time').textContent = payload.preferredTime;
        document.getElementById('confirm-branch-name').textContent = chosen.name;
        document.getElementById('confirm-branch-addr').textContent = chosen.address;
        document.getElementById('confirm-branch-phone').textContent =
          'Branch Contact: ' + chosen.phone;

        var waLink = document.getElementById('confirm-whatsapp-link');
        if (waLink) {
          waLink.href =
            'https://wa.me/919307413571?text=' +
            encodeURIComponent(
              'Hi Olympia Ofitzone! I am ' +
                payload.fullName.trim() +
                ' enquiring about ' +
                payload.goal +
                ' at ' +
                chosen.name +
                ' (' +
                payload.preferredTime +
                ').'
            );
        }

        formEl.classList.add('is-hidden');
        if (confirmEl) {
          confirmEl.classList.remove('is-hidden');
          confirmEl.classList.add('panel-enter');
          Motion.playEnquiryConfetti(document.getElementById('confetti-origin'));
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (confirmEl) {
          confirmEl.classList.add('is-hidden');
        }
        if (formEl) {
          formEl.classList.remove('is-hidden');
        }
        if (nameInput) nameInput.value = '';
        if (phoneInput) phoneInput.value = '';
        renderTimeSlots(true);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Resize sync for all sliding active pills
     ------------------------------------------------------------------------ */
  function syncAllSlidingPills() {
    renderProgramTabs(true);
    renderGalleryFilters(true);
    renderZoneTabs(true);
    renderTimeSlots(true);
  }

  /* ------------------------------------------------------------------------
     Bootstrap on DOMContentLoaded
     ------------------------------------------------------------------------ */
  function bootstrap() {
    var yearEl = document.getElementById('footer-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    initHeaderDock();
    initHeroTicker();
    initPrograms();
    initGallery();
    initStoryAndLeadership();
    initReviewsDeck();
    initCenters();
    initContactForm();

    attachImageFallbacks(document);
    Motion.initScrollMotion();
    Motion.initScrollReveals();
    Motion.initAnimatedCounters();

    // Reposition sliding pills cleanly once fonts load or viewport resizes
    window.addEventListener('resize', syncAllSlidingPills, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncAllSlidingPills);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
