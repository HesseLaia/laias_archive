// This selector belongs to the local typography trial, not the final navigation.
(() => {
  const select = document.getElementById('font-choice');
  const allowed = ['zhuque', 'wenkai', 'noto'];
  let saved;
  try { saved = localStorage.getItem('laia-font-trial'); } catch {}
  const query = new URLSearchParams(location.search).get('font');
  function setFont(value, updateUrl = false) {
    const choice = allowed.includes(value) ? value : 'zhuque';
    document.body.dataset.font = choice;
    select.value = choice;
    try { localStorage.setItem('laia-font-trial', choice); } catch {}
    if (updateUrl) {
      const url = new URL(location.href);
      url.searchParams.set('font', choice);
      try { history.replaceState(null, '', url); } catch {}
    }
  }
  setFont(query || saved);
  select.addEventListener('change', () => setFont(select.value, true));
})();
