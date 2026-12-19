// Public site token from the existing Cloudflare Web Analytics installation.
(() => {
  if (location.protocol !== 'https:' ||
      !['nicolaijoshua.com', 'www.nicolaijoshua.com'].includes(location.hostname) ||
      window.top !== window || new URLSearchParams(location.search).has('layout') ||
      document.querySelector('script[data-cf-beacon], script[src*="static.cloudflareinsights.com/beacon"]')) return;

  const beacon = document.createElement('script');
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  beacon.dataset.cfBeacon = JSON.stringify({ token: 'ebe53291910f4ebea6fbabf977471f56' });
  document.head.append(beacon);
})();
