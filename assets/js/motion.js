// Route changes have one owner. A new request cancels the previous transition.
// No frame loop, scroll hijacking, or 3D rendering dependency is needed.
(() => {
  let generation = 0;
  const running = new Set();
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  function cancel() {
    running.forEach(animation => animation.cancel());
    running.clear();
    document.querySelectorAll('.file-lid').forEach(el => el.remove());
  }
  async function animate(el, frames, duration, delay = 0) {
    if (!el || !el.animate || reduceMotion.matches) return;
    const animation = el.animate(frames, {
      duration, delay, easing: 'cubic-bezier(.33,1,.68,1)', fill: 'both'
    });
    running.add(animation);
    try { await animation.finished; } catch {}
    running.delete(animation);
    animation.cancel();
  }
  function lidFor(folder) {
    const lid = document.createElement('div');
    lid.className = 'file-lid';
    lid.setAttribute('aria-hidden', 'true');
    const title = document.createElement('span');
    title.className = 'lid-name';
    title.textContent = document.querySelector('.file-meta h2').textContent;
    const caption = document.createElement('span');
    caption.className = 'lid-caption';
    caption.textContent = 'LAIA’S FILES / PERSONAL ARCHIVE';
    lid.append(caption, title);
    folder.append(lid);
    return lid;
  }
  async function navigate() {
    const token = ++generation;
    cancel();
    let id;
    try { id = decodeURIComponent(location.hash.replace(/^#file\//, '')); } catch { id = ''; }
    const next = files.find(file => file.id === id);
    const oldFolder = document.querySelector('#case:not([hidden]) .opened-file');
    if (reduceMotion.matches) { render(); return; }
    if (oldFolder && !next) {
      const lid = lidFor(oldFolder);
      // At the bottom of a long file, keep the return short and visible.
      const visible = oldFolder.getBoundingClientRect().top > -100;
      if (visible) {
        await animate(lid, [
          {transform:'rotateY(-100deg)', opacity:0},
          {transform:'rotateY(-60deg)', opacity:1, offset:.18},
          {transform:'rotateY(0deg)', opacity:1}
        ], 320);
      } else {
        lid.remove();
        await animate(document.querySelector('.case-page'), [{opacity:1},{opacity:0}], 160);
      }
      if (token !== generation) return;
      render();
      cancel();
      await animate(document.querySelector('#home'), [{opacity:.7},{opacity:1}], 180);
      return;
    }
    if (oldFolder && next) {
      await animate(oldFolder, [{opacity:1},{opacity:0}], 100);
      if (token !== generation) return;
    }
    render();
    if (!next || token !== generation) return;
    const folder = document.querySelector('.opened-file');
    const lid = lidFor(folder);
    await Promise.all([
      animate(lid, [
        {transform:'rotateY(0deg)',opacity:1},
        {transform:'rotateY(-82deg)',opacity:1,offset:.8},
        {transform:'rotateY(-105deg)',opacity:0}
      ], 480),
      animate(folder.querySelector('.sheet'), [
        {opacity:.3,transform:'translateX(-8px)'},
        {opacity:1,transform:'translateX(0)'}
      ], 350, 110)
    ]);
    if (token === generation) lid.remove();
  }
  addEventListener('hashchange', navigate);
})();
