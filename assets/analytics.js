(() => {
  const siteCode = 'shitdroid';

  if (!siteCode || window.location.origin !== 'https://shitdroid.github.io') return;

  const script = document.createElement('script');
  script.dataset.goatcounter = `https://${siteCode}.goatcounter.com/count`;
  script.async = true;
  script.src = 'https://gc.zgo.at/count.js';
  document.head.append(script);
})();
