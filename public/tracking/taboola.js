(function () {
  const scriptId = 'tb_tfa_script';
  const pixelId = 2144015;
  if (document.getElementById(scriptId)) return;

  const events = window._tfa = window._tfa || [];
  const sent = new Set();

  function trackOnce(name) {
    if (sent.has(name)) return;
    sent.add(name);
    events.push({ notify: 'event', name, id: pixelId });
  }

  const script = document.createElement('script');
  script.id = scriptId;
  script.async = true;
  script.src = 'https://cdn.taboola.com/libtrc/unip/' + pixelId + '/tfa.js';
  document.head.appendChild(script);

  trackOnce('page_view');
  trackOnce('view_content');
  document.addEventListener('memovance:video-play', () => trackOnce('video_play'));
  document.addEventListener('click', event => {
    if (event.target instanceof Element && event.target.closest('a[data-taboola-checkout]')) {
      trackOnce('start_checkout');
    }
  }, true);
})();
