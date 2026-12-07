/* ==========================================================================
   OLYMPIA OFITZONE — Pure Logic Utilities, Validation & Crisp SVG Icons
   ========================================================================== */

(function (root) {
  'use strict';

  /**
   * Filters Lucknow centers by search text (matching name, address, zone,
   * pincode, or highlights) and selected Lucknow zone.
   */
  function filterCenters(centers, query, zone) {
    var normalizedQuery = String(query || '').trim().toLowerCase();
    return centers.filter(function (center) {
      var matchesZone = zone === 'All' || center.zone === zone;
      if (!matchesZone) return false;
      if (!normalizedQuery) return true;
      var haystack = [
        center.name,
        center.shortName,
        center.address,
        center.pincode,
        center.zone,
      ]
        .concat(center.highlights || [])
        .join(' ')
        .toLowerCase();
      return haystack.indexOf(normalizedQuery) !== -1;
    });
  }

  /**
   * Computes counts per Lucknow zone for segmented zone filter controls.
   */
  function getZoneCounts(centers) {
    var counts = {
      All: centers.length,
      'Aliganj & Central': 0,
      'Jankipuram & North': 0,
      'Indira Nagar & East': 0,
      'Sitapur Rd & IIM': 0,
    };
    for (var i = 0; i < centers.length; i += 1) {
      var zone = centers[i].zone;
      if (Object.prototype.hasOwnProperty.call(counts, zone)) {
        counts[zone] += 1;
      }
    }
    return counts;
  }

  /**
   * Wraps an index cyclically for review deck & gallery navigation.
   */
  function cycleIndex(current, delta, total) {
    if (total <= 0) return 0;
    return (((current + delta) % total) + total) % total;
  }

  /**
   * Normalizes an Indian mobile number and checks for 10 valid digits
   * (with optional +91 or leading 0 prefix).
   */
  function isValidIndianPhone(raw) {
    var digitsOnly = String(raw || '').replace(/\D/g, '');
    if (digitsOnly.length === 10) {
      return /^[6-9]\d{9}$/.test(digitsOnly);
    }
    if (digitsOnly.length === 11 && digitsOnly.charAt(0) === '0') {
      return /^[6-9]\d{9}$/.test(digitsOnly.slice(1));
    }
    if (digitsOnly.length === 12 && digitsOnly.slice(0, 2) === '91') {
      return /^[6-9]\d{9}$/.test(digitsOnly.slice(2));
    }
    return false;
  }

  /**
   * Validates the Contact / Enquiry form with explicit user-friendly errors.
   */
  function validateTrialBooking(form) {
    var errors = {};

    if (!form.fullName || form.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    if (!form.phone || !isValidIndianPhone(form.phone)) {
      errors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }

    if (!form.centerId || form.centerId.trim() === '') {
      errors.centerId = 'Please select your nearest Lucknow center.';
    }

    if (!form.goal || form.goal.trim() === '') {
      errors.goal = 'Select a primary fitness goal.';
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors: errors,
    };
  }

  /**
   * Escapes text safely for HTML attribute & node interpolation.
   */
  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Inline SVG emblem matching the iconic red-oval OFITZONE logo.
   */
  function getOlympiaEmblemSvg(sizeClass) {
    return (
      '<svg viewBox="0 0 100 100" class="olympia-emblem ' +
      (sizeClass || 'olympia-emblem--sm') +
      '" role="img" aria-label="Olympia Ofitzone emblem">' +
      '<rect width="100" height="100" rx="16" fill="#141312" />' +
      '<path d="M 24 43 C 26 20 37 11 50 11 C 63 11 74 20 76 43 L 64 43 C 62 28 57 22 50 22 C 43 22 38 28 36 43 Z" fill="#E11D1D" />' +
      '<path d="M 24 57 C 26 80 37 89 50 89 C 63 89 74 80 76 57 L 64 57 C 62 72 57 78 50 78 C 43 78 38 72 36 57 Z" fill="#E11D1D" />' +
      '<text x="50" y="55.5" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="800" font-family="Georgia, \'Times New Roman\', serif" letter-spacing="0.8">OFITZONE</text>' +
      '</svg>'
    );
  }

  /**
   * Attaches graceful fallback surfaces to any <img> inside a container if loading fails.
   */
  function attachImageFallbacks(container) {
    if (!container) return;
    var imgs = container.querySelectorAll('img[data-safe-img]');
    for (var i = 0; i < imgs.length; i += 1) {
      (function (img) {
        if (img.dataset.fallbackBound === '1') return;
        img.dataset.fallbackBound = '1';
        img.addEventListener('error', function () {
          var fallback = document.createElement('div');
          fallback.className = 'safe-image-fallback';
          fallback.setAttribute('role', 'img');
          fallback.setAttribute('aria-label', img.alt || 'Olympia Ofitzone');
          fallback.innerHTML =
            getOlympiaEmblemSvg('olympia-emblem--sm') +
            '<span class="safe-image-fallback__label">' +
            escapeHtml(img.dataset.fallbackLabel || img.alt || 'Olympia Ofitzone') +
            '</span>';
          if (img.parentNode) {
            img.parentNode.replaceChild(fallback, img);
          }
        });
      })(imgs[i]);
    }
  }

  /**
   * Crisp Lucide-style inline SVG icon builder (zero external icon library required).
   */
  function icon(name, extraClass) {
    var cls = extraClass ? ' class="' + extraClass + '"' : '';
    var common =
      ' viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';

    var paths = {
      menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
      x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
      arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
      arrowUpRight: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
      mapPin:
        '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
      check: '<path d="M20 6 9 17l-5-5"/>',
      expand:
        '<path d="m21 21-6-6m6 6v-4.8m0 4.8h-4.8"/><path d="M3 16.2V21m0 0h4.8M3 21l6-6"/><path d="M21 7.8V3m0 0h-4.8M21 3l-6 6"/><path d="M3 7.8V3m0 0h4.8M3 3l6 6"/>',
      chevronLeft: '<path d="m15 18-6-6 6-6"/>',
      chevronRight: '<path d="m9 18 6-6-6-6"/>',
      star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="currentColor"/>',
      search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
      phone:
        '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
      clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
      externalLink:
        '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
      messageCircle:
        '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
      instagram:
        '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>',
      mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
      checkCircle2:
        '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    };

    return '<svg' + cls + common + '>' + (paths[name] || '') + '</svg>';
  }

  var utilsExport = {
    filterCenters: filterCenters,
    getZoneCounts: getZoneCounts,
    cycleIndex: cycleIndex,
    isValidIndianPhone: isValidIndianPhone,
    validateTrialBooking: validateTrialBooking,
    escapeHtml: escapeHtml,
    getOlympiaEmblemSvg: getOlympiaEmblemSvg,
    attachImageFallbacks: attachImageFallbacks,
    icon: icon,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = utilsExport;
  }
  if (root) {
    root.OfitzoneUtils = utilsExport;
  }
})(typeof window !== 'undefined' ? window : null);
