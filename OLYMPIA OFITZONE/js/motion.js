/* ==========================================================================
   OLYMPIA OFITZONE — Vanilla JS Motion Graphics Engine
   Scroll progress ribbon, hero parallax, reveals, counters, sliding pills & confetti
   ========================================================================== */

(function (root) {
  'use strict';

  var prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /**
   * Positions a sliding active/hover pill inside a relative container.
   */
  function positionSlidingPill(pillEl, targetEl, instant) {
    if (!pillEl || !targetEl) return;
    if (instant) {
      var prevTransition = pillEl.style.transition;
      pillEl.style.transition = 'none';
      pillEl.style.width = targetEl.offsetWidth + 'px';
      pillEl.style.height = targetEl.offsetHeight + 'px';
      pillEl.style.transform =
        'translate3d(' + targetEl.offsetLeft + 'px, ' + targetEl.offsetTop + 'px, 0)';
      pillEl.offsetHeight; // force reflow
      pillEl.style.transition = prevTransition || '';
      return;
    }
    pillEl.style.width = targetEl.offsetWidth + 'px';
    pillEl.style.height = targetEl.offsetHeight + 'px';
    pillEl.style.transform =
      'translate3d(' + targetEl.offsetLeft + 'px, ' + targetEl.offsetTop + 'px, 0)';
  }

  /**
   * Scroll progress ribbon + subtle hero frame parallax (runs on scroll, sleeps when idle).
   */
  function initScrollMotion() {
    var progressBar = document.getElementById('scroll-progress-bar');
    var heroSection = document.getElementById('top');
    var parallaxEl = document.getElementById('hero-showcase-parallax');

    var currentProgress = 0;
    var targetProgress = 0;
    var rafId = 0;

    function computeTargets() {
      var docEl = document.documentElement;
      var scrollTop = window.scrollY || docEl.scrollTop || 0;
      var maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);
      targetProgress = Math.min(1, Math.max(0, scrollTop / maxScroll));

      if (parallaxEl && heroSection && !prefersReducedMotion) {
        var rect = heroSection.getBoundingClientRect();
        var height = Math.max(1, heroSection.offsetHeight);
        var heroRatio = Math.min(1, Math.max(0, -rect.top / height));
        var offsetY = -(heroRatio * 32);
        parallaxEl.style.transform = 'translate3d(0, ' + offsetY.toFixed(2) + 'px, 0)';
      }
    }

    function step() {
      rafId = 0;
      if (prefersReducedMotion) {
        currentProgress = targetProgress;
      } else {
        currentProgress += (targetProgress - currentProgress) * 0.22;
        if (Math.abs(targetProgress - currentProgress) < 0.001) {
          currentProgress = targetProgress;
        }
      }

      if (progressBar) {
        progressBar.style.transform = 'scaleX(' + currentProgress.toFixed(4) + ')';
      }

      if (Math.abs(targetProgress - currentProgress) >= 0.001) {
        rafId = window.requestAnimationFrame(step);
      }
    }

    function onScrollOrResize() {
      computeTargets();
      if (!rafId) {
        rafId = window.requestAnimationFrame(step);
      }
    }

    computeTargets();
    if (progressBar) {
      progressBar.style.transform = 'scaleX(' + targetProgress.toFixed(4) + ')';
      currentProgress = targetProgress;
    }

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
  }

  /**
   * IntersectionObserver scroll reveals for editorial blocks, timeline rail, and waves.
   */
  function initScrollReveals() {
    var nodes = document.querySelectorAll(
      '.reveal, .timeline-rail, .milestone-row, .wave-accent-path'
    );
    if (!nodes.length) return;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      for (var i = 0; i < nodes.length; i += 1) {
        nodes[i].classList.add('is-visible');
      }
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        for (var j = 0; j < entries.length; j += 1) {
          var entry = entries[j];
          if (entry.isIntersecting) {
            var delay = entry.target.getAttribute('data-reveal-delay');
            if (delay) {
              entry.target.style.transitionDelay = delay + 'ms';
            }
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 }
    );

    for (var k = 0; k < nodes.length; k += 1) {
      observer.observe(nodes[k]);
    }
  }

  /**
   * Cubic ease-out count-up animation for [data-counter] proof metrics.
   */
  function initAnimatedCounters() {
    var counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    function animateCounter(el) {
      var target = Number(el.getAttribute('data-counter')) || 0;
      var suffix = el.getAttribute('data-suffix') || '';
      var durationMs = Number(el.getAttribute('data-duration')) || 1000;

      if (prefersReducedMotion) {
        el.textContent = String(target) + suffix;
        return;
      }

      var startTime = performance.now();
      var startVal = Math.max(0, Math.floor(target * 0.2));

      function tick(now) {
        var progress = Math.min((now - startTime) / durationMs, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        var current = Math.round(startVal + (target - startVal) * eased);
        el.textContent = String(current) + suffix;
        if (progress < 1) {
          window.requestAnimationFrame(tick);
        } else {
          el.textContent = String(target) + suffix;
        }
      }

      window.requestAnimationFrame(tick);
    }

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      for (var i = 0; i < counters.length; i += 1) {
        animateCounter(counters[i]);
      }
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        for (var j = 0; j < entries.length; j += 1) {
          if (entries[j].isIntersecting) {
            animateCounter(entries[j].target);
            observer.unobserve(entries[j].target);
          }
        }
      },
      { threshold: 0.5 }
    );

    for (var k = 0; k < counters.length; k += 1) {
      observer.observe(counters[k]);
    }
  }

  /**
   * Celebratory earthy confetti burst played on successful enquiry submission.
   */
  var CONFETTI_PIECES = [
    { x: -64, y: -48, rotate: -40, color: '#C83226', size: 8 },
    { x: -34, y: -68, rotate: 28, color: '#C99252', size: 7 },
    { x: 4, y: -74, rotate: -18, color: '#8EA38B', size: 9 },
    { x: 42, y: -64, rotate: 45, color: '#E5D8C5', size: 7 },
    { x: 68, y: -40, rotate: -32, color: '#C83226', size: 8 },
    { x: 74, y: -6, rotate: 60, color: '#C99252', size: 6 },
    { x: -72, y: -12, rotate: -55, color: '#8EA38B', size: 7 },
    { x: 24, y: -42, rotate: 20, color: '#C83226', size: 6 },
  ];

  function playEnquiryConfetti(originEl) {
    if (!originEl || prefersReducedMotion) return;
    originEl.innerHTML = '';
    for (var i = 0; i < CONFETTI_PIECES.length; i += 1) {
      var p = CONFETTI_PIECES[i];
      var span = document.createElement('span');
      span.className = 'confetti-piece';
      span.style.width = p.size + 'px';
      span.style.height = p.size + 'px';
      span.style.backgroundColor = p.color;
      span.style.setProperty('--cx', p.x + 'px');
      span.style.setProperty('--cy', p.y + 'px');
      span.style.setProperty('--cr', p.rotate + 'deg');
      span.style.setProperty('--cd', (i * 0.03).toFixed(2) + 's');
      originEl.appendChild(span);
    }
  }

  if (root) {
    root.OfitzoneMotion = {
      positionSlidingPill: positionSlidingPill,
      initScrollMotion: initScrollMotion,
      initScrollReveals: initScrollReveals,
      initAnimatedCounters: initAnimatedCounters,
      playEnquiryConfetti: playEnquiryConfetti,
    };
  }
})(typeof window !== 'undefined' ? window : null);
