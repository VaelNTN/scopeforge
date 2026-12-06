/* === ScopeForge Visual & UX Upgrades (2026-12) ===
 * Handles:
 *  1. Mobile hamburger drawer (exposes Templates, Tools, Compare, Offline App, Pricing on <=860px)
 *  2. Auto-sizing multi-line deliverable textareas inside ScopeForge Studio
 *  3. Calmer collapsible footer links & 18-language bar (keeps all SEO links in DOM)
 */
(function () {
  'use strict';

  function initMobileNav() {
    var header = document.querySelector('.site-header');
    var nav = header && header.querySelector('.nav-links');
    if (!header || !nav || nav.querySelector('.sf-mob-toggle')) return;

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sf-mob-toggle';
    btn.setAttribute('aria-label', 'Toggle navigation menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML =
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<line x1="4" y1="7" x2="20" y2="7"></line>' +
        '<line x1="4" y1="12" x2="20" y2="12"></line>' +
        '<line x1="4" y1="17" x2="20" y2="17"></line>' +
      '</svg>';

    var drawer = document.createElement('nav');
    drawer.className = 'sf-mob-drawer';
    drawer.setAttribute('aria-label', 'Mobile navigation');
    drawer.innerHTML =
      '<a href="/templates/"><span>150 SOW Templates</span><span>→</span></a>' +
      '<a href="/#toolkit"><span>24 Free Freelance Tools</span><span>→</span></a>' +
      '<a href="/compare/"><span>Compare vs. Bonsai / HoneyBook</span><span>→</span></a>' +
      '<a href="/download/"><span>Offline Desktop App</span><span>→</span></a>' +
      '<a href="/pricing/"><span>Pricing ($24 One-Time)</span><span>→</span></a>';

    btn.addEventListener('click', function () {
      var open = drawer.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        drawer.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        drawer.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
        var proClose = document.querySelector('[data-pro-modal][aria-hidden="false"] [data-close-pro-modal], [data-pro-modal].open [data-close-pro-modal], [data-pro-modal].is-open [data-close-pro-modal]');
        if (proClose) proClose.click();
      }
    });

    nav.appendChild(btn);
    header.appendChild(drawer);
  }

  function resizeTextarea(el) {
    if (!el || el.tagName !== 'TEXTAREA') return;
    el.style.height = 'auto';
    el.style.height = Math.max(34, el.scrollHeight) + 'px';
  }

  function syncDeliverableTextareas() {
    document.querySelectorAll('textarea.sf-auto-ta').forEach(resizeTextarea);
  }

  function initAutoTextareas() {
    var container = document.querySelector('[data-deliverables-editor]');
    if (!container) return;

    syncDeliverableTextareas();
    container.addEventListener('input', function (e) {
      if (e.target && e.target.classList && e.target.classList.contains('sf-auto-ta')) {
        resizeTextarea(e.target);
      }
    });

    var obs = new MutationObserver(function () {
      requestAnimationFrame(syncDeliverableTextareas);
    });
    obs.observe(container, { childList: true, subtree: true });
    window.addEventListener('resize', syncDeliverableTextareas);
  }

  function initCalmFooter() {
    var footer = document.querySelector('.site-footer');
    if (!footer || footer.dataset.sfCalmDone) return;
    footer.dataset.sfCalmDone = '1';

    var grid = footer.querySelector('.footer-grid-pro');
    if (grid) {
      var hasExtra = false;
      grid.querySelectorAll('ul').forEach(function (ul) {
        if (ul.children.length > 6) hasExtra = true;
      });
      if (hasExtra) {
        grid.classList.add('sf-footer-calm');
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sf-footer-more-btn';
        btn.textContent = 'Show all calculators & regional guides ▾';
        btn.addEventListener('click', function () {
          var expanded = grid.classList.toggle('sf-footer-expanded');
          btn.textContent = expanded
            ? 'Show fewer footer links ▴'
            : 'Show all calculators & regional guides ▾';
        });
        grid.insertAdjacentElement('afterend', btn);
      }
    }

    var langBar = footer.querySelector('.footer-lang-bar');
    if (langBar && langBar.parentElement) {
      var details = document.createElement('details');
      details.className = 'sf-footer-details';
      var summary = document.createElement('summary');
      summary.textContent = '18 Localized Language Hubs (EN, NL, ES, DE, FR, JA, and 12 more)';
      details.appendChild(summary);
      langBar.parentElement.insertBefore(details, langBar);
      details.appendChild(langBar);
    }
  }

  function init() {
    initMobileNav();
    initAutoTextareas();
    initCalmFooter();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
