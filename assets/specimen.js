/*! lymph-ui 1.0.0 | (c) 2026 Vxrcel | MIT | https://github.com/kleenpulse/lymph-ui */
// The specimen's only script. A classic script (not a module) so the page also opens from file://.
// In an app, use theme.ts and SegTabs.tsx instead; this is the same logic without React.
//
// URL switches for screenshots: ?theme=light|dark  ?modal=open  ?sheet=open  ?toasts=off
(function () {
  var KEY = 'lymph-theme';
  var params = new URLSearchParams(location.search);

  // 1. The theme, before the first paint (this file is loaded in <head>, without defer).
  function readTheme() {
    var forced = params.get('theme');
    if (forced === 'light' || forced === 'dark') return forced;
    try {
      var saved = localStorage.getItem(KEY);
      return saved === 'light' || saved === 'dark' ? saved : 'system';
    } catch (e) {
      return 'system';
    }
  }
  function applyTheme(theme) {
    if (theme === 'system') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = theme;
  }
  function switchTheme(theme) {
    var save = function () {
      try {
        if (theme === 'system') localStorage.removeItem(KEY);
        else localStorage.setItem(KEY, theme);
      } catch (e) { /* storage off: the theme still applies for this visit */ }
      applyTheme(theme);
    };
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!still && document.startViewTransition) document.startViewTransition(save);
    else save();
  }
  applyTheme(readTheme());

  // 2. The motion tabs: measure the chosen button, write its place on the track, let CSS slide the pill.
  function placePill(track) {
    var on = track.querySelector('[aria-selected="true"], [aria-pressed="true"]');
    track.style.setProperty('--pill-x', (on ? on.offsetLeft : 0) + 'px');
    track.style.setProperty('--pill-w', (on ? on.offsetWidth : 0) + 'px');
  }
  function wireSeg(track) {
    var attr = track.getAttribute('role') === 'tablist' ? 'aria-selected' : 'aria-pressed';
    track.addEventListener('click', function (event) {
      var button = event.target.closest('button');
      if (!button || !track.contains(button)) return;
      track.querySelectorAll('button').forEach(function (b) { b.setAttribute(attr, String(b === button)); });
      placePill(track);
      if (track.hasAttribute('data-theme-picker')) switchTheme(button.value);
    });
    placePill(track);
    track.dataset.pill = ''; // first placement: the pill appears in place, without sliding
    if (typeof ResizeObserver === 'function') new ResizeObserver(function () { placePill(track); }).observe(track);
  }

  // 3. Values set as custom properties, never as style attributes (CSP-safe): data-at="62" gives --at: 62%.
  function setPlaces() {
    document.querySelectorAll('[data-at]').forEach(function (el) {
      el.style.setProperty('--at', el.getAttribute('data-at') + '%');
    });
  }

  // 4. The modal: opened by [data-open="id"], closed by [data-close], Escape, or a click on the scrim.
  function wireModals() {
    var opener = null;
    function open(back, from) {
      opener = from || null;
      back.hidden = false;
      var first = back.querySelector('input, select, textarea, button');
      if (first) first.focus();
    }
    function close(back) {
      back.hidden = true;
      if (opener) opener.focus();
    }
    document.querySelectorAll('[data-open]').forEach(function (button) {
      button.addEventListener('click', function () { open(document.getElementById(button.getAttribute('data-open')), button); });
    });
    document.querySelectorAll('.modal-back').forEach(function (back) {
      back.addEventListener('click', function (event) {
        if (event.target === back || event.target.closest('[data-close]')) close(back);
      });
    });
    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') return;
      document.querySelectorAll('.modal-back:not([hidden])').forEach(close);
    });
    if (params.get('modal') === 'open') {
      var first = document.querySelector('.modal-back');
      if (first) first.hidden = false;
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var theme = readTheme();
    document.querySelectorAll('[data-theme-picker] button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.value === theme));
    });
    document.querySelectorAll('.seg').forEach(wireSeg);
    setPlaces();
    wireModals();
    var active = document.querySelector('.side nav a[aria-current="page"]');
    if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest', inline: 'center' });
    if (params.get('toasts') === 'off') document.querySelectorAll('.toasts').forEach(function (t) { t.hidden = true; });
    if (params.get('sheet') === 'open') {
      var sheet = document.getElementById('account');
      if (sheet && sheet.showPopover && window.matchMedia('(max-width: 1023.98px)').matches) sheet.showPopover();
    }
  });
})();
