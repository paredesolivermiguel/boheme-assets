(function () {
  console.log('[Boheme] JS loaded');

  if (location.pathname.startsWith('/epages')) {
    console.log('[Boheme] Admin detected, abort');
    return;
  }

  const observer = new MutationObserver(() => {
    if (document.getElementById('boheme-test')) return;

    if (document.body) {
      console.log('[Boheme] Body ready, injecting test popup');

      const d = document.createElement('div');
      d.id = 'boheme-test';
      d.textContent = 'POPUP BOHEME OK';
      d.style.position = 'fixed';
      d.style.top = '20px';
      d.style.right = '20px';
      d.style.zIndex = '999999';
      d.style.background = 'black';
      d.style.color = 'white';
      d.style.padding = '15px';

      document.body.appendChild(d);
    }
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true
  });
})();
